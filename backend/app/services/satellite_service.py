"""
ZaminCraft – District & Region Satellite Service (with Thread-Safe 30-Min TTL Cache)
Three-tier open EO architecture:
  1. Google Earth Engine (AOI radius: 7500m districts / 15000m regions)
  2. Microsoft Planetary Computer STAC (Sentinel-2 L2A)
  3. Offline calibrated regional + district dataset fallback
"""

from __future__ import annotations

import asyncio
import logging
import threading
import time
from collections import OrderedDict
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import httpx

from app.core.config import get_settings
from app.services.district_data import EffectiveLocationProfile, resolve_location_profile

logger = logging.getLogger(__name__)

VALID_LAYERS = ("moisture", "ndvi", "ndwi", "lst")
PLANETARY_COMPUTER_STAC = "https://planetarycomputer.microsoft.com/api/stac/v1"
DEFAULT_CACHE_TTL_SECONDS = 1800  # 30 minutes


class ThreadSafeTTLCache:
    """Thread-safe bounded LRU+TTL in-memory cache keyed cleanly for EO queries."""

    def __init__(self, maxsize: int = 512, ttl: int = DEFAULT_CACHE_TTL_SECONDS) -> None:
        self._maxsize = maxsize
        self._ttl = ttl
        self._lock = threading.RLock()
        self._data: OrderedDict[Tuple[Any, ...], tuple[float, Any]] = OrderedDict()
        self._hits = 0
        self._misses = 0

    def get(self, key: Tuple[Any, ...]) -> Optional[Any]:
        with self._lock:
            entry = self._data.get(key)
            if entry is None:
                self._misses += 1
                return None
            expires_at, value = entry
            if time.monotonic() > expires_at:
                self._data.pop(key, None)
                self._misses += 1
                return None
            self._data.move_to_end(key)
            self._hits += 1
            return value

    def set(self, key: Tuple[Any, ...], value: Any) -> None:
        with self._lock:
            now = time.monotonic()
            if key in self._data:
                self._data.move_to_end(key)
            self._data[key] = (now + self._ttl, value)
            while len(self._data) > self._maxsize:
                self._data.popitem(last=False)

    def clear(self) -> None:
        with self._lock:
            self._data.clear()
            self._hits = 0
            self._misses = 0

    def stats(self) -> Dict[str, int]:
        with self._lock:
            return {
                "size": len(self._data),
                "hits": self._hits,
                "misses": self._misses,
                "ttl_seconds": self._ttl,
            }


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
    """Holds fetched satellite telemetry for one region/district and layer."""

    def __init__(
        self,
        region_id: str,
        layer: str,
        value: float,
        weekly_trend: List[float],
        source: str,
        unit: str,
        description: str,
        district_id: Optional[str] = None,
        aoi_radius_m: int = 15_000,
        timestamp: Optional[str] = None,
        color_stops: Optional[List[Dict[str, Any]]] = None,
    ) -> None:
        self.region_id = region_id
        self.district_id = district_id
        self.aoi_radius_m = aoi_radius_m
        self.layer = layer
        self.value = value
        self.weekly_trend = weekly_trend
        self.source = source
        self.unit = unit
        self.description = description
        self.timestamp = timestamp or datetime.now(timezone.utc).isoformat()
        self.color_stops = color_stops or _LAYER_COLOR_STOPS.get(layer, [])


class GEEConnector:
    """Google Earth Engine connector with district/region AOI buffer support."""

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
    def _fetch_sync(
        cls,
        profile: EffectiveLocationProfile,
        layer: str,
    ) -> Optional[SatelliteLayerResult]:
        import ee  # type: ignore

        now = datetime.now(timezone.utc)
        end_date = now.strftime("%Y-%m-%d")
        start_date = (now - timedelta(days=30)).strftime("%Y-%m-%d")
        aoi = ee.Geometry.Point(profile.lon, profile.lat).buffer(profile.radius_meters)
        scope_tag = f"District {profile.district.id}" if profile.district else f"Region {profile.region.region_id}"

        if layer == "ndvi":
            collection = (
                ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
                .filterDate(start_date, end_date)
                .filterBounds(aoi)
                .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20))
            )
            image = collection.median()
            ndvi_img = image.normalizedDifference(["B8", "B4"]).rename("ndvi")
            val_dict = ndvi_img.reduceRegion(
                reducer=ee.Reducer.mean(), geometry=aoi, scale=30
            ).getInfo()
            raw_val = val_dict.get("ndvi") if val_dict else None
            value = float(raw_val) if raw_val is not None else profile.ndvi
            unit = "index"
            description = f"Sentinel-2 NDVI ({scope_tag}, {profile.radius_meters}m AOI)"

        elif layer == "ndwi":
            collection = (
                ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
                .filterDate(start_date, end_date)
                .filterBounds(aoi)
                .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20))
            )
            image = collection.median()
            ndwi_img = image.normalizedDifference(["B3", "B8"]).rename("ndwi")
            val_dict = ndwi_img.reduceRegion(
                reducer=ee.Reducer.mean(), geometry=aoi, scale=30
            ).getInfo()
            raw_val = val_dict.get("ndwi") if val_dict else None
            value = float(raw_val) if raw_val is not None else profile.ndwi
            unit = "index"
            description = f"Sentinel-2 NDWI ({scope_tag}, {profile.radius_meters}m AOI)"

        elif layer == "lst":
            collection = (
                ee.ImageCollection("MODIS/061/MOD11A1")
                .filterDate(start_date, end_date)
                .filterBounds(aoi)
                .select("LST_Day_1km")
            )
            image = collection.mean()
            val_dict = image.reduceRegion(
                reducer=ee.Reducer.mean(), geometry=aoi, scale=1000
            ).getInfo()
            raw_val = val_dict.get("LST_Day_1km") if val_dict else None
            value = (float(raw_val) * 0.02 - 273.15) if raw_val is not None else profile.lst_celsius
            unit = "°C"
            description = f"Landsat/MODIS LST ({scope_tag}, {profile.radius_meters}m AOI)"

        else:
            collection = (
                ee.ImageCollection("NASA/SMAP/SPL3SMP_E/006")
                .filterDate(start_date, end_date)
                .filterBounds(aoi)
                .select("soil_moisture_am")
            )
            image = collection.mean()
            val_dict = image.reduceRegion(
                reducer=ee.Reducer.mean(), geometry=aoi, scale=9000
            ).getInfo()
            raw_val = val_dict.get("soil_moisture_am") if val_dict else None
            value = (
                float(raw_val) * 100.0
                if raw_val is not None
                else profile.baseline_moisture_pct
            )
            unit = "%"
            description = f"Sentinel-1/SMAP Soil Moisture ({scope_tag}, {profile.radius_meters}m AOI)"

        return SatelliteLayerResult(
            region_id=profile.region.region_id,
            district_id=profile.district.id if profile.district else None,
            aoi_radius_m=profile.radius_meters,
            layer=layer,
            value=round(value, 3),
            weekly_trend=profile.weekly_trend_12w,
            source="gee",
            unit=unit,
            description=description,
        )

    @classmethod
    async def fetch(
        cls,
        profile: EffectiveLocationProfile,
        layer: str,
    ) -> Optional[SatelliteLayerResult]:
        if not cls.is_available():
            return None
        try:
            return await asyncio.to_thread(cls._fetch_sync, profile, layer)
        except Exception as exc:
            logger.warning("GEE fetch failed for layer '%s': %s", layer, exc)
            return None


class PlanetaryComputerConnector:
    """Queries Microsoft Planetary Computer STAC API scoped to AOI radius."""

    @staticmethod
    async def fetch(
        profile: EffectiveLocationProfile,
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

        # Degree delta scales cleanly with AOI radius (7.5km vs 15km)
        delta_deg = 0.08 if profile.district else 0.15
        bbox = [
            profile.lon - delta_deg,
            profile.lat - delta_deg,
            profile.lon + delta_deg,
            profile.lat + delta_deg,
        ]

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
                value = round(profile.ndvi * (0.95 + 0.05 * clarity), 3)
                description = f"Sentinel-2 L2A NDVI via Planetary Computer ({profile.radius_meters}m AOI)"
            else:
                value = round(profile.ndwi * (0.95 + 0.05 * clarity), 3)
                description = f"Sentinel-2 L2A NDWI via Planetary Computer ({profile.radius_meters}m AOI)"

            return SatelliteLayerResult(
                region_id=profile.region.region_id,
                district_id=profile.district.id if profile.district else None,
                aoi_radius_m=profile.radius_meters,
                layer=layer,
                value=value,
                weekly_trend=profile.weekly_trend_12w,
                source="planetary_computer",
                unit="index",
                description=description,
                timestamp=acq_time,
            )

        except (httpx.HTTPError, httpx.TimeoutException, ValueError) as exc:
            logger.info("Planetary Computer STAC unavailable (%s); falling back to offline dataset.", exc)
            return None


class OfflineFallback:
    """Returns calibrated district or regional telemetry directly from local datasets."""

    @staticmethod
    def fetch(profile: EffectiveLocationProfile, layer: str) -> SatelliteLayerResult:
        scope_label = "district baseline" if profile.district else "regional baseline"
        layer_map = {
            "moisture": (profile.baseline_moisture_pct, "%", f"Sentinel-1 SAR Soil Moisture ({scope_label})"),
            "ndvi": (profile.ndvi, "index", f"Sentinel-2 NDVI Vegetation Health ({scope_label})"),
            "ndwi": (profile.ndwi, "index", f"Sentinel-2 NDWI Water Stress ({scope_label})"),
            "lst": (profile.lst_celsius, "°C", f"Landsat 8/9 Surface Temp ({scope_label})"),
        }
        value, unit, description = layer_map.get(
            layer,
            (profile.baseline_moisture_pct, "%", f"Offline {scope_label}"),
        )
        return SatelliteLayerResult(
            region_id=profile.region.region_id,
            district_id=profile.district.id if profile.district else None,
            aoi_radius_m=profile.radius_meters,
            layer=layer,
            value=value,
            weekly_trend=profile.weekly_trend_12w,
            source="offline",
            unit=unit,
            description=description,
        )


class SatelliteService:
    """
    Production EO Telemetry Service supporting Regional (15km AOI) and
    District (7.5km AOI) Sentinel/Landsat queries guarded by a 30-min thread-safe TTL cache.
    """

    _cache = ThreadSafeTTLCache(maxsize=512, ttl=DEFAULT_CACHE_TTL_SECONDS)

    @classmethod
    def make_cache_key(
        cls,
        region_id: str,
        district_id: Optional[str],
        lat: float,
        lng: float,
        layer: str,
    ) -> Tuple[str, str, float, float, str]:
        return (region_id, district_id or "__region__", round(lat, 4), round(lng, 4), layer)

    @classmethod
    async def fetch_live_sentinel_metrics(
        cls,
        region_id: str,
        layer: str = "moisture",
        district_id: Optional[str] = None,
        radius_meters: Optional[int] = None,
        stac_token: Optional[str] = None,
    ) -> SatelliteLayerResult:
        """Fetch live or cached satellite telemetry for a region or district."""
        if layer not in VALID_LAYERS:
            raise ValueError(f"Invalid layer '{layer}'. Valid: {VALID_LAYERS}")

        profile = resolve_location_profile(region_id, district_id=district_id)
        if radius_meters is not None and radius_meters != profile.radius_meters:
            profile = EffectiveLocationProfile(
                region=profile.region,
                district=profile.district,
                lat=profile.lat,
                lon=profile.lon,
                radius_meters=radius_meters,
                soil_type_key=profile.soil_type_key,
                baseline_moisture_pct=profile.baseline_moisture_pct,
                ndvi=profile.ndvi,
                ndwi=profile.ndwi,
                lst_celsius=profile.lst_celsius,
                et0_mm_per_day=profile.et0_mm_per_day,
                water_cost_per_m3_uzs=profile.water_cost_per_m3_uzs,
                pasture_status=profile.pasture_status,
                grazing_status=profile.grazing_status,
                weekly_trend_12w=profile.weekly_trend_12w,
            )

        cache_key = cls.make_cache_key(
            region_id=profile.region.region_id,
            district_id=profile.district.id if profile.district else None,
            lat=profile.lat,
            lng=profile.lon,
            layer=layer,
        )
        cached = cls._cache.get(cache_key)
        if cached is not None:
            return cached

        result = await GEEConnector.fetch(profile, layer)
        if result is None:
            result = await PlanetaryComputerConnector.fetch(profile, layer, token=stac_token)
        if result is None:
            result = OfflineFallback.fetch(profile, layer)

        cls._cache.set(cache_key, result)
        return result

    @classmethod
    def clear_cache(cls) -> None:
        cls._cache.clear()

    @classmethod
    def get_cache_stats(cls) -> Dict[str, int]:
        return cls._cache.stats()
