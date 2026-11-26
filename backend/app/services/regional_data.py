"""
ZaminCraft – Regional Data Module
Loads all 13 Uzbekistan administrative regions (12 oblasts + Republic of Karakalpakstan)
with 10-crop statistical distributions & factual crop suitability exclusions.
"""

from __future__ import annotations

import json
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Dict, List


@dataclass(frozen=True)
class ClimateScenario:
    temp_delta_c: float
    precip_pct_change: float
    et0_increase_pct: float


@dataclass(frozen=True)
class Climate2028:
    normal: ClimateScenario
    moderate_drought: ClimateScenario
    severe_scarcity: ClimateScenario


@dataclass(frozen=True)
class RegionData:
    region_id: str
    name_uz: str
    name_ru: str
    name_en: str
    center_lat: float
    center_lon: float
    area_km2: float
    elevation_m: float
    soil_type: str  # Clay | Loamy | Sandy | Sandy-Loam | Silty
    baseline_moisture_pct: float
    ndvi: float
    ndwi: float
    lst_celsius: float
    grazing_status: str  # Tayyor | O'rtacha | Xavf
    weekly_trend_12w: List[float]
    et0_mm_per_day: float
    annual_precip_mm: float
    crop_yield_multiplier: float
    climate_2028: Climate2028
    water_saving_tips: Dict[str, str]
    grazing_description: Dict[str, str]
    top_crops: List[Dict[str, Any]] = field(default_factory=list)
    excluded_crops: List[Dict[str, Any]] = field(default_factory=list)


_DATA_FILE = Path(__file__).resolve().parent.parent / "data" / "regional_data.json"


def _load_regions() -> Dict[str, RegionData]:
    if not _DATA_FILE.is_file():
        raise FileNotFoundError(f"Regional geospatial dataset not found: {_DATA_FILE}")

    raw_items = json.loads(_DATA_FILE.read_text(encoding="utf-8"))
    regions: Dict[str, RegionData] = {}
    for item in raw_items:
        c28 = item["climate_2028"]
        climate = Climate2028(
            normal=ClimateScenario(**c28["normal"]),
            moderate_drought=ClimateScenario(**c28["moderate_drought"]),
            severe_scarcity=ClimateScenario(**c28["severe_scarcity"]),
        )
        region = RegionData(
            region_id=str(item["region_id"]),
            name_uz=str(item["name_uz"]),
            name_ru=str(item["name_ru"]),
            name_en=str(item["name_en"]),
            center_lat=float(item["center_lat"]),
            center_lon=float(item["center_lon"]),
            area_km2=float(item["area_km2"]),
            elevation_m=float(item["elevation_m"]),
            soil_type=str(item["soil_type"]),
            baseline_moisture_pct=float(item["baseline_moisture_pct"]),
            ndvi=float(item["ndvi"]),
            ndwi=float(item["ndwi"]),
            lst_celsius=float(item["lst_celsius"]),
            grazing_status=str(item["grazing_status"]),
            weekly_trend_12w=[float(v) for v in item["weekly_trend_12w"]],
            et0_mm_per_day=float(item["et0_mm_per_day"]),
            annual_precip_mm=float(item["annual_precip_mm"]),
            crop_yield_multiplier=float(item["crop_yield_multiplier"]),
            climate_2028=climate,
            water_saving_tips={k: str(v) for k, v in item["water_saving_tips"].items()},
            grazing_description={k: str(v) for k, v in item["grazing_description"].items()},
            top_crops=list(item.get("top_crops", [])),
            excluded_crops=list(item.get("excluded_crops", [])),
        )
        regions[region.region_id] = region
    return regions


REGIONS: Dict[str, RegionData] = _load_regions()


def get_region(region_id: str) -> RegionData:
    """Return a region by its snake_case ID, raise KeyError if not found."""
    region = REGIONS.get(region_id)
    if region is None:
        raise KeyError(f"Region '{region_id}' not found. Valid IDs: {list(REGIONS.keys())}")
    return region


def list_regions() -> List[RegionData]:
    """Return all 13 regions in a stable order."""
    return list(REGIONS.values())


def get_region_ids() -> List[str]:
    """Return all valid region identifiers."""
    return list(REGIONS.keys())
