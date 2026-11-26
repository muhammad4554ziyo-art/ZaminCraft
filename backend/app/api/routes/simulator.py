"""
ZaminCraft – Simulator API Routes
POST /api/v1/simulate-2028
POST /api/simulate/setup
POST /api/simulate/week
POST /api/simulate/auto
GET  /api/simulate/harvest/{session_id}
"""

from __future__ import annotations

import time
import uuid
from collections import OrderedDict
from typing import Optional

from fastapi import APIRouter, HTTPException, Path

from app.models.schemas import (
    AutoSimRequest,
    AutoSimResponse,
    CropAlternativeSchema,
    HarvestResponse,
    SimSetupRequest,
    SimSetupResponse,
    Simulate2028Request,
    Simulate2028Response,
    WeekActionRequest,
    WeekActionResponse,
    WeeklyStateSchema,
)
from app.services import simulation_engine as engine
from app.services.district_data import resolve_location_profile
from app.services.simulation_engine import SIMULATION_WEEKS

router = APIRouter(tags=["Simulator"])


class _BoundedSessionStore:
    """Bounded TTL store preventing unbounded memory growth."""

    def __init__(self, maxsize: int = 1000, ttl_seconds: int = 86400) -> None:
        self._maxsize = maxsize
        self._ttl = ttl_seconds
        self._items: OrderedDict[str, tuple[float, engine.SimulationSession]] = OrderedDict()

    def get(self, session_id: str) -> Optional[engine.SimulationSession]:
        entry = self._items.get(session_id)
        if entry is None:
            return None
        expires_at, session = entry
        if time.monotonic() > expires_at:
            self._items.pop(session_id, None)
            return None
        self._items.move_to_end(session_id)
        return session

    def __setitem__(self, session_id: str, session: engine.SimulationSession) -> None:
        now = time.monotonic()
        if session_id in self._items:
            self._items.move_to_end(session_id)
        self._items[session_id] = (now + self._ttl, session)
        while len(self._items) > self._maxsize:
            self._items.popitem(last=False)


SESSION_STORE = _BoundedSessionStore(maxsize=1000, ttl_seconds=86400)


def _weekly_state_to_schema(ws: engine.WeeklyState) -> WeeklyStateSchema:
    return WeeklyStateSchema(
        week=ws.week,
        soil_moisture_pct=ws.soil_moisture_pct,
        crop_stage=ws.crop_stage,
        et0_mm=ws.et0_mm,
        kc=ws.kc,
        etc_mm=ws.etc_mm,
        water_stress_coef=ws.water_stress_coef,
        irrigation_applied_mm=ws.irrigation_applied_mm,
        fertilizer_applied=ws.fertilizer_applied,
        yield_potential_pct=ws.yield_potential_pct,
        health_score=ws.health_score,
        warnings=ws.warnings,
    )


def _alternative_to_schema(alt: engine.CropAlternative) -> CropAlternativeSchema:
    return CropAlternativeSchema(
        crop_id=alt.crop_id,
        crop_name=alt.crop_name,
        yield_sentner_per_ha=alt.yield_sentner_per_ha,
        water_used_m3=alt.water_used_m3,
        water_efficiency_kg_m3=alt.water_efficiency_kg_m3,
        net_profit_uzs=alt.net_profit_uzs,
        recommendation_text=alt.recommendation_text,
    )


def _harvest_to_schema(session_id: str, result: engine.HarvestResult) -> HarvestResponse:
    return HarvestResponse(
        session_id=session_id,
        crop_id=result.crop_id,
        region_id=result.region_id,
        district_id=result.district_id,
        plot_size_ha=result.plot_size_ha,
        climate_scenario=result.climate_scenario,
        yield_sentner_per_ha=result.yield_sentner_per_ha,
        total_yield_sentner=result.total_yield_sentner,
        water_used_m3=result.water_used_m3,
        water_efficiency_kg_m3=result.water_efficiency_kg_m3,
        gross_income_uzs=result.gross_income_uzs,
        total_costs_uzs=result.total_costs_uzs,
        net_profit_uzs=result.net_profit_uzs,
        xp_earned=result.xp_earned,
        performance_grade=result.performance_grade,
        alternatives=[_alternative_to_schema(a) for a in result.alternatives],
        suitability_warning=result.suitability_warning,
    )


@router.post(
    "/simulate-2028",
    response_model=Simulate2028Response,
    summary="Run full 2028 district or region crop simulation",
)
async def simulate_2028_endpoint(body: Simulate2028Request) -> Simulate2028Response:
    """Runs complete 24-week 2028 simulation calibrated to region + optional district."""
    try:
        session, harvest = engine.run_full_season(
            region_id=body.region_id,
            district_id=body.district_id,
            crop_id=body.crop_id,
            plot_size_ha=body.plot_size_ha,
            climate_scenario=body.climate_scenario,
            auto_irrigate=True,
            irrigate_threshold_pct=body.irrigate_threshold_pct,
        )
    except (KeyError, ValueError) as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc

    SESSION_STORE[session.session_id] = session
    return Simulate2028Response(
        session_id=session.session_id,
        region_id=session.region_id,
        district_id=session.district_id,
        crop_id=session.crop_id,
        plot_size_ha=session.plot_size_ha,
        climate_scenario=session.climate_scenario,
        water_quota_m3=session.water_quota_m3,
        budget_uzs=session.budget_uzs,
        irrigation_cost_per_m3=session.irrigation_cost_per_m3,
        weekly_states=[_weekly_state_to_schema(ws) for ws in session.weekly_states],
        harvest=_harvest_to_schema(session.session_id, harvest),
        suitability_warning=session.suitability_warning,
    )


@router.post("/simulate/setup", response_model=SimSetupResponse, summary="Create a new simulation session")
async def setup_simulation(body: SimSetupRequest) -> SimSetupResponse:
    """Initialises a FAO-56 soil-moisture simulation session (optional district calibration)."""
    try:
        session = engine.create_session(
            region_id=body.region_id,
            district_id=body.district_id,
            crop_id=body.crop_id,
            plot_size_ha=body.plot_size_ha,
            climate_scenario=body.climate_scenario,
        )
    except (KeyError, ValueError) as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc

    SESSION_STORE[session.session_id] = session
    profile = resolve_location_profile(session.region_id, district_id=session.district_id)

    return SimSetupResponse(
        session_id=session.session_id,
        region_id=session.region_id,
        district_id=session.district_id,
        crop_id=session.crop_id,
        plot_size_ha=session.plot_size_ha,
        climate_scenario=session.climate_scenario,
        water_quota_m3=session.water_quota_m3,
        budget_uzs=session.budget_uzs,
        irrigation_cost_per_m3=session.irrigation_cost_per_m3,
        fertilizer_cost_per_app=session.fertilizer_cost_per_app,
        initial_moisture_pct=profile.baseline_moisture_pct,
        current_week=0,
        weekly_states=[],
        suitability_warning=session.suitability_warning,
        message=(
            f"Session created. Run {SIMULATION_WEEKS} weeks then call /harvest. "
            f"Water quota: {session.water_quota_m3:.0f} m³, "
            f"Budget: {session.budget_uzs:,} UZS."
        ),
    )


@router.post("/simulate/week", response_model=WeekActionResponse, summary="Advance simulation by one week")
async def advance_week(body: WeekActionRequest) -> WeekActionResponse:
    """Applies irrigation and fertilizer actions for the current week."""
    session = SESSION_STORE.get(body.session_id)
    if session is None:
        raise HTTPException(status_code=404, detail=f"Session '{body.session_id}' not found.")

    if session._current_week > SIMULATION_WEEKS:
        raise HTTPException(
            status_code=409,
            detail=(
                f"Simulation is complete (all {SIMULATION_WEEKS} weeks run). "
                "Call GET /harvest/{session_id} to retrieve results."
            ),
        )

    state = engine.step_week(session, body.irrigate_mm, body.fertilize)
    is_last = session._current_week > SIMULATION_WEEKS

    return WeekActionResponse(
        session_id=session.session_id,
        week_state=_weekly_state_to_schema(state),
        total_et_actual_mm=round(session.total_et_actual_mm, 2),
        total_et_max_mm=round(session.total_et_max_mm, 2),
        water_used_m3=round(session._water_used_m3, 1),
        budget_remaining_uzs=session._budget_remaining_uzs,
        current_week=state.week,
        is_last_week=is_last,
        message=(
            "Season complete — call /harvest to get final results."
            if is_last
            else f"Week {state.week} completed. Next: week {session._current_week}."
        ),
    )


@router.post("/simulate/auto", response_model=AutoSimResponse, summary="Run or finish full season automatically")
async def auto_simulate(body: AutoSimRequest) -> AutoSimResponse:
    """
    Runs remaining weeks (if session_id is provided) or runs all 24 weeks from scratch
    with auto-irrigation respecting regional/district water quota.
    """
    if body.session_id is not None:
        session = SESSION_STORE.get(body.session_id)
        if session is None:
            raise HTTPException(status_code=404, detail=f"Session '{body.session_id}' not found.")
        engine.auto_simulate_remaining(session, irrigate_threshold_pct=body.irrigate_threshold_pct)
    else:
        assert body.region_id and body.crop_id and body.plot_size_ha
        try:
            session, _harvest = engine.run_full_season(
                region_id=body.region_id,
                district_id=body.district_id,
                crop_id=body.crop_id,
                plot_size_ha=body.plot_size_ha,
                climate_scenario=body.climate_scenario,
                auto_irrigate=True,
                irrigate_threshold_pct=body.irrigate_threshold_pct,
            )
        except (KeyError, ValueError) as exc:
            raise HTTPException(status_code=422, detail=str(exc)) from exc
        SESSION_STORE[session.session_id] = session

    return AutoSimResponse(
        session_id=session.session_id,
        region_id=session.region_id,
        district_id=session.district_id,
        crop_id=session.crop_id,
        plot_size_ha=session.plot_size_ha,
        climate_scenario=session.climate_scenario,
        water_quota_m3=session.water_quota_m3,
        budget_uzs=session.budget_uzs,
        weekly_states=[_weekly_state_to_schema(ws) for ws in session.weekly_states],
        total_et_actual_mm=round(session.total_et_actual_mm, 2),
        total_et_max_mm=round(session.total_et_max_mm, 2),
        water_used_m3=round(session._water_used_m3, 1),
        budget_remaining_uzs=session._budget_remaining_uzs,
        current_week=len(session.weekly_states),
    )


@router.get(
    "/simulate/harvest/{session_id}",
    response_model=HarvestResponse,
    summary="Compute harvest results for a completed session",
)
async def get_harvest(
    session_id: str = Path(..., description="Session UUID from /setup or /auto"),
) -> HarvestResponse:
    """Computes final harvest metrics and crop alternative analysis."""
    try:
        uuid.UUID(session_id)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="session_id must be a valid UUID") from exc

    session = SESSION_STORE.get(session_id)
    if session is None:
        raise HTTPException(status_code=404, detail=f"Session '{session_id}' not found.")

    if len(session.weekly_states) < SIMULATION_WEEKS:
        remaining = SIMULATION_WEEKS - len(session.weekly_states)
        raise HTTPException(
            status_code=409,
            detail=(
                f"Simulation not complete. {remaining} week(s) remaining. "
                "Use POST /week or POST /auto to finish."
            ),
        )

    result = engine.compute_harvest(session)
    return _harvest_to_schema(session_id, result)
