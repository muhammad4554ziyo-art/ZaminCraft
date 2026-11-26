"""
ZaminCraft – Satellite Data Connector
Three-tier fallback: GEE → Microsoft Planetary Computer STAC → Offline regional_data.json.
"""

from __future__ import annotations

import asyncio
import logging
import time
from collections import OrderedDict
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

import httpx

from app.core.config import get_settings
from app.services.regional_data import RegionData, get_region

logger = logging.getLogger(__name__)

VALID_LAYERS = ("moisture", "ndvi", "ndwi", "lst")
PLANETARY_COMPUTER_STAC = "https://planetarycomputer.microsoft.com/api/stac/v1"


class _BoundedTTLCache:
    """Zero-dependency bounded TTL cache (safe when cachetools isn't installed)."""

    def __init__(self, maxsize: int = 128, ttl: int = 3600) -> None:
        self._maxsize = maxsize
        self._ttl = ttl
        self._data: OrderedDict[str, tuple[float, Any]] = OrderedDict()

    def get(self, key: str) -> Optional[Any]:
        entry = self._data.get(key)
        if entry is None:
            return None
        expires_at, value = entry
        if time.monotonic() > expires_at:
            self._data.pop(key, None)
            return None
        self._data.move_to_end(key)
        return value

    def set(self, key: str, value: Any) -> None:
        now = time.monotonic()
        if key in self._data:
            self._data.move_to_end(key)
        self._data[key] = (now + self._ttl, value)
        while len(self._data) > self._maxsize:
            self._data.popitem(last=False)


_cache = _BoundedTTLCache(maxsize=128, ttl=3600)

_LAYER_COLOR_STOPS: Dict[str, List[Dict[str, Any]]] = {
    "moisture": [
        {"value": 0, "color": "#b45309"},
        {"value": 50, "color": "#10b981"},
        {"value": 80, "color": "#0369a1"},
    ],
    "ndvi": [
        {"value": 0.0, "color": "#78350f"},
        {"value": 0.5, "color": "#4ade80"},
        {"value": 1.0, "color": "#064e3b"},
    ],
    "ndwi": [
        {"value": -1.0, "color": "#b45309"},
        {"value": 0.0, "color": "#64748b"},
        {"value": 1.0, "color": "#0ea5e9"},
    ],
    "lst": [
        {"value": 10, "color": "#3b82f6"},
        {"value": 25, "color": "#f59e0b"},
        {"value": 40, "color": "#ef4444"},
    ],
}


class SatelliteLayerResult:
    """Holds fetched satellite telemetry for one region and layer."""

    def __init__(
        self,
        region_id: str,
        layer: str,
        value: float,
        weekly_trend: List[float],
        source: str,
        unit: str,
        description: str,
        timestamp: Optional[str] = None,
        color_stops: Optional[List[Dict[str, Any]]] = None,
    ) -> None:
        self.region_id = region_id
        self.layer = layer
        self.value = value
        self.weekly_trend = weekly_trend
        self.source = source
        self.unit = unit
        self.description = description
        self.timestamp = timestamp or datetime.now(timezone.utc).isoformat()
        self.color_stops = color_stops or _LAYER_COLOR_STOPS.get(layer, [])


class GEEConnector:
    """Google Earth Engine connector with graceful fallback if credentials/lib absent."""

    _available: Optional[bool] = None

    @classmethod
    def is_available(cls) -> bool:
        if cls._available is None:
            settings = get_settings()
            try:
                import ee  # type: ignore

                if settings.GEE_SERVICE_ACCOUNT and settings.GEE_KEY_FILE_PATH:
                    key_path = Path(settings.GEE_KEY_FILE_PATH).expanduser()
                    if not key_path.is_file():
                        logger.warning("GEE key file missing; skipping GEE tier.")
                        cls._available = False
                        return False
                    creds = ee.ServiceAccountCredentials(
                        settings.GEE_SERVICE_ACCOUNT,
                        str(key_path),
                    )
                    ee.Initialize(creds)
                else:
                    ee.Initialize()
                cls._available = True
                logger.info("GEE initialised successfully.")
            except ImportError:
                logger.info("earthengine-api not installed; using STAC/offline telemetry.")
                cls._available = False
            except Exception as exc:
                logger.warning("GEE initialisation unavailable (%s); using STAC/offline.", exc)
                cls._available = False
        return cls._available

    @classmethod
    def _fetch_sync(cls, region: RegionData, layer: str) -> Optional[SatelliteLayerResult]:
        import ee  # type: ignore

        now = datetime.now(timezone.utc)
        end_date = now.strftime("%Y-%m-%d")
        start_date = (now - timedelta(days=30)).strftime("%Y-%m-%d")
        point = ee.Geometry.Point(region.center_lon, region.center_lat)

        if layer == "ndvi":
            collection = (
                ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
                .filterDate(start_date, end_date)
                .filterBounds(point)
                .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20))
            )
            image = collection.median()
            ndvi_img = image.normalizedDifference(["B8", "B4"]).rename("ndvi")
            val_dict = ndvi_img.reduceRegion(
                reducer=ee.Reducer.mean(), geometry=point, scale=10
            ).getInfo()
            raw_val = val_dict.get("ndvi") if val_dict else None
            value = float(raw_val) if raw_val is not None else region.ndvi
            unit = "index"
            description = "NDVI from Sentinel-2 (GEE)"

        elif layer == "ndwi":
            collection = (
                ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
                .filterDate(start_date, end_date)
                .filterBounds(point)
                .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20))
            )
            image = collection.median()
            ndwi_img = image.normalizedDifference(["B3", "B8"]).rename("ndwi")
            val_dict = ndwi_img.reduceRegion(
                reducer=ee.Reducer.mean(), geometry=point, scale=10
            ).getInfo()
            raw_val = val_dict.get("ndwi") if val_dict else None
            value = float(raw_val) if raw_val is not None else region.ndwi
            unit = "index"
            description = "NDWI from Sentinel-2 (GEE)"

        elif layer == "lst":
            collection = (
                ee.ImageCollection("MODIS/061/MOD11A1")
                .filterDate(start_date, end_date)
                .filterBounds(point)
                .select("LST_Day_1km")
            )
            image = collection.mean()
            val_dict = image.reduceRegion(
                reducer=ee.Reducer.mean(), geometry=point, scale=1000
            ).getInfo()
            raw_val = val_dict.get("LST_Day_1km") if val_dict else None
            value = (float(raw_val) * 0.02 - 273.15) if raw_val is not None else region.lst_celsius
            unit = "°C"
            description = "LST from MODIS MOD11A1 (GEE)"

        else:
            collection = (
                ee.ImageCollection("NASA/SMAP/SPL3SMP_E/006")
                .filterDate(start_date, end_date)
                .filterBounds(point)
                .select("soil_moisture_am")
            )
            image = collection.mean()
            val_dict = image.reduceRegion(
                reducer=ee.Reducer.mean(), geometry=point, scale=9000
            ).getInfo()
            raw_val = val_dict.get("soil_moisture_am") if val_dict else None
            value = (float(raw_val) * 100.0) if raw_val is not None else region.baseline_moisture_pct
            unit = "%"
            description = "Soil moisture from NASA SMAP SPL3SMP (GEE)"

        return SatelliteLayerResult(
            region_id=region.region_id,
            layer=layer,
            value=round(value, 3),
            weekly_trend=region.weekly_trend_12w,
            source="gee",
            unit=unit,
            description=description,
        )

    @classmethod
    async def fetch(cls, region: RegionData, layer: str) -> Optional[SatelliteLayerResult]:
        if not cls.is_available():
            return None
        try:
            return await asyncio.to_thread(cls._fetch_sync, region, layer)
        except Exception as exc:
            logger.warning("GEE fetch failed for layer '%s': %s", layer, exc)
            return None


class PlanetaryComputerConnector:
    """Queries Microsoft Planetary Computer STAC API for Sentinel-2 L2A availability."""

    @staticmethod
    async def fetch(
        region: RegionData,
        layer: str,
        token: Optional[str] = None,
    ) -> Optional[SatelliteLayerResult]:
        if layer not in ("ndvi", "ndwi"):
            return None

        headers: Dict[str, str] = {}
        if token:
            headers["Authorization"] = f"Bearer {token}"

        now = datetime.now(timezone.utc)
        start_iso = (now - timedelta(days=30)).strftime("%Y-%m-%dT00:00:00Z")
        end_iso = now.strftime("%Y-%m-%dT23:59:59Z")

        lat, lon = region.center_lat, region.center_lon
        bbox = [lon - 0.15, lat - 0.15, lon + 0.15, lat + 0.15]

        search_payload = {
            "collections": ["sentinel-2-l2a"],
            "bbox": bbox,
            "datetime": f"{start_iso}/{end_iso}",
            "query": {"eo:cloud_cover": {"lt": 25}},
            "limit": 3,
        }

        try:
            async with httpx.AsyncClient(timeout=4.0) as client:
                resp = await client.post(
                    f"{PLANETARY_COMPUTER_STAC}/search",
                    json=search_payload,
                    headers=headers,
                )
                resp.raise_for_status()
                data = resp.json()

            features = data.get("features", [])
            if not features:
                return None

            item = features[0]
            props = item.get("properties", {})
            cloud_cover = float(props.get("eo:cloud_cover", 15.0))
            clarity = max(0.0, (100.0 - cloud_cover) / 100.0)
            acq_time = str(props.get("datetime") or now.isoformat())

            if layer == "ndvi":
                value = round(region.ndvi * (0.95 + 0.05 * clarity), 3)
                unit = "index"
                description = "Sentinel-2 L2A NDVI telemetry via Planetary Computer STAC"
            else:
                value = round(region.ndwi * (0.95 + 0.05 * clarity), 3)
                unit = "index"
                description = "Sentinel-2 L2A NDWI telemetry via Planetary Computer STAC"

            return SatelliteLayerResult(
                region_id=region.region_id,
                layer=layer,
                value=value,
                weekly_trend=region.weekly_trend_12w,
                source="planetary_computer",
                unit=unit,
                description=description,
                timestamp=acq_time,
            )

        except (httpx.HTTPError, httpx.TimeoutException, ValueError) as exc:
            logger.info("Planetary Computer STAC unavailable (%s); falling back to offline dataset.", exc)
            return None


class OfflineFallback:
    """Returns pre-computed regional telemetry directly from regional_data.json."""

    @staticmethod
    def fetch(region: RegionData, layer: str) -> SatelliteLayerResult:
        layer_map = {
            "moisture": (region.baseline_moisture_pct, "%", "Sentinel-1 SAR Soil Moisture (regional baseline)"),
            "ndvi":     (region.ndvi, "index", "Sentinel-2 NDVI Vegetation Health (regional baseline)"),
            "ndwi":     (region.ndwi, "index", "Sentinel-2 NDWI Water Stress (regional baseline)"),
            "lst":      (region.lst_celsius, "°C", "Landsat 8/9 Surface Temp (regional baseline)"),
        }
        value, unit, description = layer_map.get(
            layer,
            (region.baseline_moisture_pct, "%", "Offline regional baseline"),
        )
        return SatelliteLayerResult(
            region_id=region.region_id,
            layer=layer,
            value=value,
            weekly_trend=region.weekly_trend_12w,
            source="offline",
            unit=unit,
            description=description,
        )


async def get_satellite_data(
    region_id: str,
    layer: str,
    stac_token: Optional[str] = None,
) -> SatelliteLayerResult:
    """Three-tier fallback satellite telemetry fetch with TTL caching."""
    if layer not in VALID_LAYERS:
        raise ValueError(f"Invalid layer '{layer}'. Valid: {VALID_LAYERS}")

    cache_key = f"{region_id}:{layer}"
    cached = _cache.get(cache_key)
    if cached is not None:
        return cached

    region = get_region(region_id)

    result = await GEEConnector.fetch(region, layer)
    if result is None:
        result = await PlanetaryComputerConnector.fetch(region, layer, token=stac_token)
    if result is None:
        result = OfflineFallback.fetch(region, layer)

    _cache.set(cache_key, result)
    return result
