"""
ZaminCraft – Pydantic v2 Schemas
Strict validation schemas for all API request/response models.
"""

from __future__ import annotations

import uuid
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

from app.services.regional_data import get_region_ids


class ClimateScenarioSchema(BaseModel):
    model_config = ConfigDict(extra="forbid")

    temp_delta_c: float = Field(..., description="Temperature delta in °C vs baseline")
    precip_pct_change: float = Field(..., description="Precipitation % change vs baseline")
    et0_increase_pct: float = Field(..., description="ET0 increase % vs baseline")


class Climate2028Schema(BaseModel):
    model_config = ConfigDict(extra="forbid")

    normal: ClimateScenarioSchema
    moderate_drought: ClimateScenarioSchema
    severe_scarcity: ClimateScenarioSchema


class RegionalCropShareSchema(BaseModel):
    model_config = ConfigDict(extra="forbid")

    crop_id: str
    share_pct: int


class CropExclusionSchema(BaseModel):
    model_config = ConfigDict(extra="forbid")

    crop_id: str
    reason: Dict[str, str]


class MahallaSchema(BaseModel):
    model_config = ConfigDict(extra="forbid")

    id: str
    name_uz: str
    name_ru: str
    name_en: str
    households_farming: int
    soil_moisture_pct: float
    dominant_activity: str


class FermerXojalikSchema(BaseModel):
    model_config = ConfigDict(extra="forbid")

    id: str
    name_uz: str
    name_ru: str
    name_en: str
    specialization: str
    irrigated_ha: float
    soil_moisture_pct: float
    status: str


class RegionDetail(BaseModel):
    model_config = ConfigDict(extra="forbid")

    region_id: str
    name_uz: str
    name_ru: str
    name_en: str
    localized_name: Optional[str] = None
    center_lat: float
    center_lon: float
    area_km2: float
    elevation_m: float
    soil_type: str
    baseline_moisture_pct: float
    ndvi: float
    ndwi: float
    lst_celsius: float
    grazing_status: str
    weekly_trend_12w: List[float]
    et0_mm_per_day: float
    annual_precip_mm: float
    crop_yield_multiplier: float
    climate_2028: Climate2028Schema
    water_saving_tips: Dict[str, str]
    grazing_description: Dict[str, str]
    top_crops: List[RegionalCropShareSchema] = Field(default_factory=list)
    excluded_crops: List[CropExclusionSchema] = Field(default_factory=list)


class RegionListResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    count: int
    regions: List[RegionDetail]


class DistrictDetail(BaseModel):
    model_config = ConfigDict(extra="forbid")

    id: str
    region_id: str
    name_uz: str
    name_ru: str
    name_en: str
    localized_name: Optional[str] = None
    lat: float
    lng: float
    soil_type_key: str
    soil_type: Dict[str, str]
    soil_moisture_pct: float
    ndvi: float
    ndwi: float
    surface_temp_c: float
    pasture_status: str
    base_et0_mm_day: float
    water_cost_per_m3_uzs: int
    crop_multipliers: Dict[str, float]
    top_crops: List[RegionalCropShareSchema] = Field(default_factory=list)
    excluded_crops: List[CropExclusionSchema] = Field(default_factory=list)
    mahallas: List[MahallaSchema] = Field(default_factory=list)
    fermer_xojaliklari: List[FermerXojalikSchema] = Field(default_factory=list)


class DistrictListResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    region_id: str
    count: int
    districts: List[DistrictDetail]


class ColorStopSchema(BaseModel):
    model_config = ConfigDict(extra="forbid")

    value: float
    color: str


class SatelliteLayerResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    region_id: str
    district_id: Optional[str] = None
    aoi_radius_m: int = 15_000
    layer: str = Field(..., description="One of: moisture, ndvi, ndwi, lst")
    value: float
    unit: str
    timestamp: str
    source: str = Field(..., description="gee | planetary_computer | offline")
    weekly_trend: List[float] = Field(default_factory=list)
    color_stops: List[ColorStopSchema] = Field(default_factory=list)
    description: str


class PastureAdvisoryResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    region_id: str
    name_uz: str
    name_ru: str
    name_en: str
    grazing_status: str
    ndvi: float
    ndwi: float
    lst_celsius: float
    baseline_moisture_pct: float
    weekly_trend_12w: List[float]
    grazing_description: Dict[str, str]
    water_saving_tips: Dict[str, str]
    et0_mm_per_day: float
    annual_precip_mm: float


def _validate_region_id(v: str) -> str:
    valid_ids = set(get_region_ids())
    if v not in valid_ids:
        raise ValueError(f"region_id must be one of {sorted(valid_ids)}")
    return v


def _validate_crop_id(v: str) -> str:
    valid = {
        "wheat", "corn", "cotton", "alfalfa", "sorghum",
        "rice", "vineyard", "orchard", "melon", "vegetable",
    }
    if v not in valid:
        raise ValueError(f"crop_id must be one of {sorted(valid)}")
    return v


def _validate_scenario(v: str) -> str:
    valid = {"normal", "moderate_drought", "severe_scarcity"}
    if v not in valid:
        raise ValueError(f"climate_scenario must be one of {sorted(valid)}")
    return v


class SimSetupRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    region_id: str = Field(..., description="Snake-case region identifier")
    district_id: Optional[str] = Field(default=None, description="Optional district identifier within region")
    crop_id: str = Field(..., description="One of: wheat, corn, cotton, alfalfa, sorghum")
    plot_size_ha: float = Field(..., gt=0, le=10000, description="Plot size in hectares")
    climate_scenario: str = Field("normal", description="normal | moderate_drought | severe_scarcity")

    @field_validator("region_id")
    @classmethod
    def check_region(cls, v: str) -> str:
        return _validate_region_id(v)

    @field_validator("crop_id")
    @classmethod
    def check_crop(cls, v: str) -> str:
        return _validate_crop_id(v)

    @field_validator("climate_scenario")
    @classmethod
    def check_scenario(cls, v: str) -> str:
        return _validate_scenario(v)


class SimSetupResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    session_id: str
    region_id: str
    district_id: Optional[str] = None
    crop_id: str
    plot_size_ha: float
    climate_scenario: str
    water_quota_m3: float
    budget_uzs: int
    irrigation_cost_per_m3: int
    fertilizer_cost_per_app: int
    initial_moisture_pct: float
    current_week: int
    weekly_states: List[Any] = Field(default_factory=list)
    suitability_warning: Optional[Dict[str, str]] = None
    message: str


class WeeklyStateSchema(BaseModel):
    model_config = ConfigDict(extra="forbid")

    week: int
    soil_moisture_pct: float
    crop_stage: str
    et0_mm: float
    kc: float
    etc_mm: float
    water_stress_coef: float
    irrigation_applied_mm: float
    fertilizer_applied: bool
    yield_potential_pct: float
    health_score: float
    warnings: List[str] = Field(default_factory=list)


class WeekActionRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    session_id: str
    irrigate_mm: float = Field(0.0, ge=0, le=500, description="Irrigation amount in mm")
    fertilize: bool = Field(False, description="Whether to apply fertilizer this week")

    @field_validator("session_id")
    @classmethod
    def check_uuid(cls, v: str) -> str:
        try:
            uuid.UUID(v)
        except ValueError as exc:
            raise ValueError("session_id must be a valid UUID") from exc
        return v


class WeekActionResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    session_id: str
    week_state: WeeklyStateSchema
    total_et_actual_mm: float
    total_et_max_mm: float
    water_used_m3: float
    budget_remaining_uzs: int
    current_week: int
    is_last_week: bool
    message: str


class AutoSimRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    session_id: Optional[str] = Field(default=None, description="Existing session UUID to finish")
    region_id: Optional[str] = Field(default=None)
    district_id: Optional[str] = Field(default=None)
    crop_id: Optional[str] = Field(default=None)
    plot_size_ha: Optional[float] = Field(default=None, gt=0, le=10000)
    climate_scenario: str = Field(default="normal")
    irrigate_threshold_pct: float = Field(60.0, ge=10.0, le=95.0)

    @field_validator("session_id")
    @classmethod
    def check_uuid(cls, v: Optional[str]) -> Optional[str]:
        if v is not None:
            try:
                uuid.UUID(v)
            except ValueError as exc:
                raise ValueError("session_id must be a valid UUID") from exc
        return v

    @field_validator("region_id")
    @classmethod
    def check_region(cls, v: Optional[str]) -> Optional[str]:
        if v is not None:
            return _validate_region_id(v)
        return v

    @field_validator("crop_id")
    @classmethod
    def check_crop(cls, v: Optional[str]) -> Optional[str]:
        if v is not None:
            return _validate_crop_id(v)
        return v

    @field_validator("climate_scenario")
    @classmethod
    def check_scenario(cls, v: str) -> str:
        return _validate_scenario(v)

    @model_validator(mode="after")
    def check_mode(self) -> "AutoSimRequest":
        if self.session_id is None and (
            self.region_id is None or self.crop_id is None or self.plot_size_ha is None
        ):
            raise ValueError(
                "Provide either session_id or (region_id, crop_id, plot_size_ha)"
            )
        return self


class AutoSimResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    session_id: str
    region_id: str
    district_id: Optional[str] = None
    crop_id: str
    plot_size_ha: float
    climate_scenario: str
    water_quota_m3: float
    budget_uzs: int
    weekly_states: List[WeeklyStateSchema]
    total_et_actual_mm: float
    total_et_max_mm: float
    water_used_m3: float
    budget_remaining_uzs: int
    current_week: int


class CropAlternativeSchema(BaseModel):
    model_config = ConfigDict(extra="forbid")

    crop_id: str
    crop_name: Dict[str, str]
    yield_sentner_per_ha: float
    water_used_m3: float
    water_efficiency_kg_m3: float
    net_profit_uzs: int
    recommendation_text: Dict[str, str]


class HarvestResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    session_id: str
    crop_id: str
    region_id: str
    district_id: Optional[str] = None
    plot_size_ha: float
    climate_scenario: str
    yield_sentner_per_ha: float
    total_yield_sentner: float
    water_used_m3: float
    water_efficiency_kg_m3: float
    gross_income_uzs: int
    total_costs_uzs: int
    net_profit_uzs: int
    xp_earned: int
    performance_grade: str
    alternatives: List[CropAlternativeSchema]
    suitability_warning: Optional[Dict[str, str]] = None


class Simulate2028Request(BaseModel):
    model_config = ConfigDict(extra="forbid")

    region_id: str
    district_id: Optional[str] = None
    crop_id: str
    plot_size_ha: float = Field(2.0, gt=0, le=10000)
    climate_scenario: str = Field("normal")
    irrigate_threshold_pct: float = Field(60.0, ge=10.0, le=95.0)

    @field_validator("region_id")
    @classmethod
    def check_region(cls, v: str) -> str:
        return _validate_region_id(v)

    @field_validator("crop_id")
    @classmethod
    def check_crop(cls, v: str) -> str:
        return _validate_crop_id(v)

    @field_validator("climate_scenario")
    @classmethod
    def check_scenario(cls, v: str) -> str:
        return _validate_scenario(v)


class Simulate2028Response(BaseModel):
    model_config = ConfigDict(extra="forbid")

    session_id: str
    region_id: str
    district_id: Optional[str] = None
    crop_id: str
    plot_size_ha: float
    climate_scenario: str
    water_quota_m3: float
    budget_uzs: int
    irrigation_cost_per_m3: int
    weekly_states: List[WeeklyStateSchema]
    harvest: HarvestResponse
    suitability_warning: Optional[Dict[str, str]] = None


class CropDetail(BaseModel):
    model_config = ConfigDict(extra="forbid")

    crop_id: str
    crop_name: Dict[str, str]
    kc_initial: float
    kc_mid: float
    kc_late: float
    max_yield_sentner_per_ha: float
    water_need_m3_per_ha: float
    yield_response_factor_ky: float
    price_uzs_per_kg: int
    season_weeks: int
    drought_tolerance: str = "moderate"


class CropListResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    count: int
    crops: List[CropDetail]
