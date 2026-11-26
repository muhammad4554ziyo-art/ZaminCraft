"""
ZaminCraft – FAO-56 Agronomic Simulation Engine
Implements the soil-water-crop balance model from FAO Irrigation and Drainage Paper 56.
"""

from __future__ import annotations

import uuid
from dataclasses import dataclass, field
from typing import Dict, List

from app.services.regional_data import RegionData, get_region

# ---------------------------------------------------------------------------
# Crop catalogue
# ---------------------------------------------------------------------------

CROP_NAMES: Dict[str, Dict[str, str]] = {
    "wheat":   {"uz": "Bug'doy",      "ru": "Пшеница",  "en": "Wheat"},
    "corn":    {"uz": "Makkajo'xori", "ru": "Кукуруза", "en": "Corn"},
    "cotton":  {"uz": "Paxta",        "ru": "Хлопок",   "en": "Cotton"},
    "alfalfa": {"uz": "Beda",         "ru": "Люцерна",  "en": "Alfalfa"},
    "sorghum": {"uz": "Jo'xori (Sorgo)", "ru": "Сорго", "en": "Sorghum"},
}

# Kc: [initial, mid-season, late-season]  (FAO-56 Table 12)
CROP_KC: Dict[str, List[float]] = {
    "wheat":   [0.40, 1.15, 0.40],
    "corn":    [0.30, 1.20, 0.50],
    "cotton":  [0.35, 1.15, 0.60],
    "alfalfa": [0.40, 1.05, 1.05],
    "sorghum": [0.30, 1.00, 0.55],
}

# Maximum attainable yield (sentner/ha) – 1 sentner = 100 kg
CROP_YIELD_MAX: Dict[str, float] = {
    "wheat":   50.0,
    "corn":    80.0,
    "cotton":  35.0,
    "alfalfa": 120.0,
    "sorghum": 65.0,
}

# Total seasonal water requirement (m³/ha)
CROP_WATER_NEED: Dict[str, float] = {
    "wheat":   4500.0,
    "corn":    6000.0,
    "cotton":  7000.0,
    "alfalfa": 9000.0,
    "sorghum": 3500.0,
}

# Yield response factors Ky (FAO-56 Table 25)
CROP_KY: Dict[str, float] = {
    "wheat":   1.00,
    "corn":    1.25,
    "cotton":  0.85,
    "alfalfa": 1.10,
    "sorghum": 0.90,
}

# Crop selling price (UZS / kg)
CROP_PRICE_UZS_PER_KG: Dict[str, int] = {
    "wheat":   3500,
    "corn":    2800,
    "cotton":  8000,
    "alfalfa": 1200,
    "sorghum": 2200,
}

# Growing season length in weeks (within 24-week simulation window)
CROP_SEASON_WEEKS: Dict[str, int] = {
    "wheat":   20,
    "corn":    18,
    "cotton":  22,
    "alfalfa": 16,
    "sorghum": 18,
}

# Field capacity by soil type (mm per metre of depth, FAO-56 Table 19)
FIELD_CAPACITY_MM: Dict[str, float] = {
    "Clay":       180.0,
    "Loamy":      150.0,
    "Sandy":       90.0,
    "Sandy-Loam": 120.0,
    "Silty":      160.0,
}

# Root zone depth assumed (metres)
ROOT_ZONE_DEPTH_M = 1.0

# Realistic Uzbekistan agricultural input economics (UZS)
IRRIGATION_COST_PER_M3_UZS: int = 350
EXCESS_WATER_MULTIPLIER: float = 2.5
FERTILIZER_COST_PER_HA_UZS: int = 250_000
STARTING_BUDGET_PER_HA_UZS: int = 4_000_000

# Simulation constants
SIMULATION_WEEKS = 24
DAYS_PER_WEEK = 7

# Climate scenario identifiers & 2028 regional water allocation multipliers
VALID_SCENARIOS = ("normal", "moderate_drought", "severe_scarcity")
SCENARIO_WATER_QUOTA_FACTOR: Dict[str, float] = {
    "normal": 1.10,
    "moderate_drought": 0.78,
    "severe_scarcity": 0.55,
}
BASE_REGIONAL_WATER_ALLOC_M3_HA = 5600.0


# ---------------------------------------------------------------------------
# Agronomic helpers
# ---------------------------------------------------------------------------

def _stage_name(week: int, season_weeks: int) -> str:
    """Return canonical Uzbek crop stage key for a given week."""
    if week < 1:
        return "Urug'"
    frac = (week - 1) / max(season_weeks - 1, 1)
    if frac < 0.10:
        return "Urug'"
    if frac < 0.25:
        return "Ko'chat"
    if frac < 0.50:
        return "Vegetativ"
    if frac < 0.70:
        return "Gullash"
    if frac < 0.90:
        return "Pishib yetilish"
    return "Hosil"


def _kc_for_week(week: int, season_weeks: int, kc_table: List[float]) -> float:
    """Interpolate Kc across the season using FAO-56 three-stage linear model."""
    if week > season_weeks:
        return kc_table[2]

    frac = (week - 1) / max(season_weeks - 1, 1)
    kc_ini, kc_mid, kc_end = kc_table[0], kc_table[1], kc_table[2]

    if frac <= 0.20:
        return kc_ini
    if frac <= 0.50:
        t = (frac - 0.20) / 0.30
        return kc_ini + t * (kc_mid - kc_ini)
    if frac <= 0.80:
        return kc_mid
    t = (frac - 0.80) / 0.20
    return kc_mid + t * (kc_end - kc_mid)


def _nutrient_factor(fertilizer_count: int) -> float:
    """Deterministic nutrient response multiplier (0.85 baseline up to 1.05 optimal)."""
    if fertilizer_count <= 0:
        return 0.85
    if fertilizer_count == 1:
        return 0.92
    if fertilizer_count == 2:
        return 0.99
    return 1.05


# ---------------------------------------------------------------------------
# Data classes
# ---------------------------------------------------------------------------

@dataclass
class WeeklyState:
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
    warnings: List[str] = field(default_factory=list)


@dataclass
class SimulationSession:
    session_id: str
    region_id: str
    crop_id: str
    plot_size_ha: float
    climate_scenario: str
    water_quota_m3: float
    budget_uzs: int
    irrigation_cost_per_m3: int
    fertilizer_cost_per_app: int
    weekly_states: List[WeeklyState]
    total_et_actual_mm: float
    total_et_max_mm: float
    _current_week: int = field(default=1, repr=False)
    _sm_mm: float = field(default=0.0, repr=False)
    _water_used_m3: float = field(default=0.0, repr=False)
    _budget_remaining_uzs: int = field(default=0, repr=False)
    _total_ky_stress: float = field(default=0.0, repr=False)
    _season_weeks: int = field(default=20, repr=False)
    _fertilizer_count: int = field(default=0, repr=False)


@dataclass
class CropAlternative:
    crop_id: str
    crop_name: Dict[str, str]
    yield_sentner_per_ha: float
    water_used_m3: float
    water_efficiency_kg_m3: float
    net_profit_uzs: int
    recommendation_text: Dict[str, str]


@dataclass
class HarvestResult:
    crop_id: str
    region_id: str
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
    alternatives: List[CropAlternative]


# ---------------------------------------------------------------------------
# Scenario helpers
# ---------------------------------------------------------------------------

def _apply_scenario(region: RegionData, scenario: str) -> tuple[float, float]:
    """Return (adjusted_et0_mm_per_day, adjusted_weekly_precip_mm)."""
    s = getattr(region.climate_2028, scenario)
    et0_adjusted = region.et0_mm_per_day * (1.0 + s.et0_increase_pct / 100.0)
    weekly_precip_base = region.annual_precip_mm / 52.0
    weekly_precip = weekly_precip_base * (1.0 + s.precip_pct_change / 100.0)
    return et0_adjusted, max(0.0, weekly_precip)


def compute_regional_water_quota_m3(
    region: RegionData,
    plot_size_ha: float,
    climate_scenario: str,
) -> float:
    """
    Compute realistic regional water allocation for 2028 scenarios.
    Water scarcity shrinks available basin water uniformly regardless of crop choice,
    naturally rewarding water-efficient crops like sorghum under drought.
    """
    scenario_factor = SCENARIO_WATER_QUOTA_FACTOR[climate_scenario]
    regional_hydro_factor = max(0.75, min(1.25, region.crop_yield_multiplier))
    return round(
        BASE_REGIONAL_WATER_ALLOC_M3_HA * regional_hydro_factor * scenario_factor * plot_size_ha,
        1,
    )


# ---------------------------------------------------------------------------
# Engine functions
# ---------------------------------------------------------------------------

def create_session(
    region_id: str,
    crop_id: str,
    plot_size_ha: float,
    climate_scenario: str,
) -> SimulationSession:
    """Initialise a new FAO-56 simulation session."""
    if crop_id not in CROP_KC:
        raise ValueError(f"Unknown crop '{crop_id}'. Valid: {list(CROP_KC.keys())}")
    if climate_scenario not in VALID_SCENARIOS:
        raise ValueError(f"Unknown scenario '{climate_scenario}'. Valid: {list(VALID_SCENARIOS)}")

    region = get_region(region_id)
    fc_mm = FIELD_CAPACITY_MM[region.soil_type] * ROOT_ZONE_DEPTH_M
    sm_mm = fc_mm * (region.baseline_moisture_pct / 100.0)
    water_quota_m3 = compute_regional_water_quota_m3(region, plot_size_ha, climate_scenario)
    budget_uzs = int(STARTING_BUDGET_PER_HA_UZS * plot_size_ha)
    fert_cost_total = int(FERTILIZER_COST_PER_HA_UZS * plot_size_ha)
    season_weeks = CROP_SEASON_WEEKS[crop_id]

    return SimulationSession(
        session_id=str(uuid.uuid4()),
        region_id=region_id,
        crop_id=crop_id,
        plot_size_ha=plot_size_ha,
        climate_scenario=climate_scenario,
        water_quota_m3=water_quota_m3,
        budget_uzs=budget_uzs,
        irrigation_cost_per_m3=IRRIGATION_COST_PER_M3_UZS,
        fertilizer_cost_per_app=fert_cost_total,
        weekly_states=[],
        total_et_actual_mm=0.0,
        total_et_max_mm=0.0,
        _current_week=1,
        _sm_mm=sm_mm,
        _water_used_m3=0.0,
        _budget_remaining_uzs=budget_uzs,
        _total_ky_stress=0.0,
        _season_weeks=season_weeks,
        _fertilizer_count=0,
    )


def step_week(
    session: SimulationSession,
    irrigate_mm: float,
    fertilize: bool,
) -> WeeklyState:
    """Advance simulation by one week applying irrigation and fertilizer actions."""
    region = get_region(session.region_id)
    fc_mm = FIELD_CAPACITY_MM[region.soil_type] * ROOT_ZONE_DEPTH_M
    et0_adj, precip_weekly = _apply_scenario(region, session.climate_scenario)
    week = session._current_week
    crop_id = session.crop_id
    kc = _kc_for_week(week, session._season_weeks, CROP_KC[crop_id])
    etc_mm = et0_adj * kc * DAYS_PER_WEEK
    et0_weekly_mm = et0_adj * DAYS_PER_WEEK

    irrigate_mm = max(0.0, irrigate_mm)

    # Soil-moisture balance
    sm_new = session._sm_mm + precip_weekly + irrigate_mm - etc_mm
    sm_new = max(0.0, min(fc_mm, sm_new))

    # Water stress coefficient Ks (0-1)
    ks = sm_new / fc_mm if fc_mm > 0 else 0.0

    # Actual ET (ETa)
    et_actual = etc_mm * ks
    et_max_this_week = etc_mm

    if week <= session._season_weeks:
        session.total_et_actual_mm += et_actual
        session.total_et_max_mm += et_max_this_week
        stress_fraction = 1.0 - (et_actual / et_max_this_week) if et_max_this_week > 0 else 0.0
        session._total_ky_stress += CROP_KY[crop_id] * stress_fraction

    if fertilize:
        session._fertilizer_count += 1

    nutrient_mult = _nutrient_factor(session._fertilizer_count)
    n_active_weeks = session._season_weeks
    ya_ym_so_far = max(0.0, 1.0 - session._total_ky_stress / max(n_active_weeks, 1))
    yield_potential_pct = round(min(100.0, ya_ym_so_far * nutrient_mult * 100.0), 1)

    sm_pct = (sm_new / fc_mm) * 100.0
    health_score = round(
        0.4 * (ks * 100.0) + 0.4 * yield_potential_pct + 0.2 * sm_pct,
        1,
    )
    health_score = max(0.0, min(100.0, health_score))

    # Water usage & cost (over-quota water carries penalty tariff)
    irr_m3 = (irrigate_mm / 1000.0) * session.plot_size_ha * 10_000.0
    prev_water = session._water_used_m3
    session._water_used_m3 += irr_m3

    if session._water_used_m3 <= session.water_quota_m3:
        irr_cost = int(irr_m3 * session.irrigation_cost_per_m3)
    else:
        within_quota = max(0.0, session.water_quota_m3 - prev_water)
        excess_m3 = max(0.0, irr_m3 - within_quota)
        irr_cost = int(
            within_quota * session.irrigation_cost_per_m3
            + excess_m3 * session.irrigation_cost_per_m3 * EXCESS_WATER_MULTIPLIER
        )

    fert_cost = session.fertilizer_cost_per_app if fertilize else 0
    session._budget_remaining_uzs -= irr_cost + fert_cost

    warnings: List[str] = []
    if ks < 0.4:
        warnings.append("SEVERE_WATER_STRESS")
    elif ks < 0.65:
        warnings.append("MODERATE_WATER_STRESS")
    if sm_pct > 90.0:
        warnings.append("WATERLOGGING_RISK")
    if session._budget_remaining_uzs < 0:
        warnings.append("BUDGET_EXCEEDED")
    if session._water_used_m3 > session.water_quota_m3:
        warnings.append("QUOTA_EXCEEDED")
    if fertilize and session._fertilizer_count > 3:
        warnings.append("OVER_FERTILIZATION")
    if week > session._season_weeks:
        warnings.append("POST_SEASON")

    state = WeeklyState(
        week=week,
        soil_moisture_pct=round(sm_pct, 1),
        crop_stage=_stage_name(week, session._season_weeks),
        et0_mm=round(et0_weekly_mm, 2),
        kc=round(kc, 3),
        etc_mm=round(etc_mm, 2),
        water_stress_coef=round(ks, 3),
        irrigation_applied_mm=round(irrigate_mm, 1),
        fertilizer_applied=fertilize,
        yield_potential_pct=yield_potential_pct,
        health_score=health_score,
        warnings=warnings,
    )

    session._sm_mm = sm_new
    session.weekly_states.append(state)
    session._current_week += 1
    return state


def compute_harvest(session: SimulationSession) -> HarvestResult:
    """Compute final harvest metrics using FAO-56 yield response equation."""
    crop_id = session.crop_id
    region = get_region(session.region_id)

    et_max = session.total_et_max_mm
    et_actual = session.total_et_actual_mm
    relative_et_deficit = 1.0 - (et_actual / et_max) if et_max > 0 else 0.0

    ky = CROP_KY[crop_id]
    nutrient_mult = _nutrient_factor(session._fertilizer_count)
    management_efficiency = max(0.0, 1.0 - ky * relative_et_deficit) * nutrient_mult
    ya_ym = management_efficiency * region.crop_yield_multiplier

    ym = CROP_YIELD_MAX[crop_id]
    yield_spha = round(ya_ym * ym, 2)
    total_yield_s = round(yield_spha * session.plot_size_ha, 2)
    yield_kg = total_yield_s * 100.0

    water_used = session._water_used_m3
    water_eff = round(yield_kg / water_used, 3) if water_used > 0 else 0.0

    price_per_kg = CROP_PRICE_UZS_PER_KG[crop_id]
    gross_income = int(yield_kg * price_per_kg)

    total_costs = max(0, session.budget_uzs - session._budget_remaining_uzs)
    net_profit = gross_income - total_costs

    efficiency_bonus = int(min(1500, water_eff * 250))
    yield_bonus = int(min(800, management_efficiency * 350))
    xp = 500 + efficiency_bonus + yield_bonus

    if management_efficiency >= 0.92:
        grade = "A+"
    elif management_efficiency >= 0.80:
        grade = "A"
    elif management_efficiency >= 0.65:
        grade = "B"
    elif management_efficiency >= 0.45:
        grade = "C"
    else:
        grade = "D"

    from app.services.crop_advisor import compare_all_crops  # noqa: PLC0415

    alternatives = compare_all_crops(
        region_id=session.region_id,
        climate_scenario=session.climate_scenario,
        plot_size_ha=session.plot_size_ha,
        exclude_crop=crop_id,
    )

    return HarvestResult(
        crop_id=crop_id,
        region_id=session.region_id,
        plot_size_ha=session.plot_size_ha,
        climate_scenario=session.climate_scenario,
        yield_sentner_per_ha=yield_spha,
        total_yield_sentner=total_yield_s,
        water_used_m3=round(water_used, 1),
        water_efficiency_kg_m3=water_eff,
        gross_income_uzs=gross_income,
        total_costs_uzs=total_costs,
        net_profit_uzs=net_profit,
        xp_earned=xp,
        performance_grade=grade,
        alternatives=alternatives,
    )


def auto_simulate_remaining(
    session: SimulationSession,
    irrigate_threshold_pct: float = 60.0,
) -> SimulationSession:
    """Auto-complete remaining weeks of an existing session within remaining water quota."""
    region = get_region(session.region_id)
    fc_mm = FIELD_CAPACITY_MM[region.soil_type] * ROOT_ZONE_DEPTH_M

    while session._current_week <= SIMULATION_WEEKS:
        week_num = session._current_week
        irrigate_mm = 0.0
        if week_num <= session._season_weeks:
            sm_pct = (session._sm_mm / fc_mm) * 100.0 if fc_mm > 0 else 0.0
            if sm_pct < irrigate_threshold_pct:
                remaining_quota_m3 = max(0.0, session.water_quota_m3 - session._water_used_m3)
                max_irr_mm = (remaining_quota_m3 / (session.plot_size_ha * 10_000.0)) * 1000.0
                deficit_mm = max(0.0, fc_mm - session._sm_mm)
                irrigate_mm = min(deficit_mm, max_irr_mm)

        fertilize = week_num in (4, 8, 14) and session._budget_remaining_uzs >= session.fertilizer_cost_per_app
        step_week(session, irrigate_mm, fertilize)

    return session


def run_full_season(
    region_id: str,
    crop_id: str,
    plot_size_ha: float,
    climate_scenario: str,
    auto_irrigate: bool = True,
    irrigate_threshold_pct: float = 60.0,
) -> tuple[SimulationSession, HarvestResult]:
    """Run all 24 weeks automatically from week 1 respecting regional water quota."""
    session = create_session(region_id, crop_id, plot_size_ha, climate_scenario)
    if auto_irrigate:
        auto_simulate_remaining(session, irrigate_threshold_pct=irrigate_threshold_pct)
    else:
        while session._current_week <= SIMULATION_WEEKS:
            step_week(session, 0.0, False)

    result = compute_harvest(session)
    return session, result
