"""
Comprehensive backend tests for ZaminCraft API & FAO-56 Simulation Engine.
"""

from __future__ import annotations

import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.services.regional_data import list_regions
from app.services.simulation_engine import SIMULATION_WEEKS, run_full_season

client = TestClient(app)


def test_health_endpoint() -> None:
    resp = client.get("/health")
    assert resp.status_code == 200
    body = resp.json()
    assert body["status"] == "ok"


def test_exactly_13_regions_loaded() -> None:
    regions = list_regions()
    assert len(regions) == 13
    expected_ids = {
        "andijon",
        "buxoro",
        "fargona",
        "jizzax",
        "qashqadaryo",
        "xorazm",
        "namangan",
        "navoiy",
        "samarqand",
        "sirdaryo",
        "surxondaryo",
        "toshkent",
        "qoraqalpogiston",
    }
    assert {r.region_id for r in regions} == expected_ids

    resp = client.get("/api/regions")
    assert resp.status_code == 200
    data = resp.json()
    assert data["count"] == 13
    assert len(data["regions"]) == 13


def test_region_detail_and_validation() -> None:
    resp = client.get("/api/regions/fargona")
    assert resp.status_code == 200
    data = resp.json()
    assert data["name_en"] == "Fergana Region"
    assert len(data["weekly_trend_12w"]) == 12

    bad = client.get("/api/regions/unknown_region")
    assert bad.status_code == 404


def test_satellite_layers_and_pasture_advisory() -> None:
    for layer in ("moisture", "ndvi", "ndwi", "lst"):
        resp = client.get(f"/api/satellite/fargona?layer={layer}")
        assert resp.status_code == 200
        body = resp.json()
        assert body["region_id"] == "fargona"
        assert body["layer"] == layer
        assert len(body["weekly_trend"]) == 12
        assert len(body["color_stops"]) == 3

    bad_layer = client.get("/api/satellite/fargona?layer=invalid")
    assert bad_layer.status_code == 400

    pasture = client.get("/api/pastures/buxoro")
    assert pasture.status_code == 200
    p_body = pasture.json()
    assert p_body["grazing_status"] == "Xavf"
    assert set(p_body["water_saving_tips"].keys()) == {"uz", "ru", "en"}


def test_crops_catalogue() -> None:
    resp = client.get("/api/crops")
    assert resp.status_code == 200
    body = resp.json()
    assert body["count"] == 5
    crop_ids = {c["crop_id"] for c in body["crops"]}
    assert crop_ids == {"wheat", "corn", "cotton", "alfalfa", "sorghum"}


def test_sorghum_beats_corn_water_efficiency_under_severe_scarcity() -> None:
    _, corn_harvest = run_full_season("fargona", "corn", 2.0, "severe_scarcity")
    _, sorghum_harvest = run_full_season("fargona", "sorghum", 2.0, "severe_scarcity")
    assert sorghum_harvest.water_efficiency_kg_m3 > corn_harvest.water_efficiency_kg_m3
    assert sorghum_harvest.net_profit_uzs > 0


def test_interactive_simulation_lifecycle() -> None:
    setup = client.post(
        "/api/simulate/setup",
        json={
            "region_id": "fargona",
            "crop_id": "corn",
            "plot_size_ha": 2,
            "climate_scenario": "moderate_drought",
        },
    )
    assert setup.status_code == 200
    session_data = setup.json()
    session_id = session_data["session_id"]

    # Step 3 weeks manually
    for week_idx in range(1, 4):
        step = client.post(
            "/api/simulate/week",
            json={
                "session_id": session_id,
                "irrigate_mm": 30 if week_idx == 2 else 0,
                "fertilize": week_idx == 3,
            },
        )
        assert step.status_code == 200
        step_body = step.json()
        assert step_body["week_state"]["week"] == week_idx
        assert step_body["is_last_week"] is False

    # Premature harvest must return 409
    early_harvest = client.get(f"/api/simulate/harvest/{session_id}")
    assert early_harvest.status_code == 409

    # Finish remaining weeks using auto-simulate on existing session
    auto = client.post(
        "/api/simulate/auto",
        json={"session_id": session_id},
    )
    assert auto.status_code == 200
    auto_body = auto.json()
    assert len(auto_body["weekly_states"]) == SIMULATION_WEEKS

    # Now harvest succeeds
    harvest = client.get(f"/api/simulate/harvest/{session_id}")
    assert harvest.status_code == 200
    h_body = harvest.json()
    assert h_body["crop_id"] == "corn"
    assert len(h_body["alternatives"]) == 4
    assert h_body["xp_earned"] >= 500


def test_reject_invalid_inputs_strictly() -> None:
    bad_setup = client.post(
        "/api/simulate/setup",
        json={
            "region_id": "fargona",
            "crop_id": "corn",
            "plot_size_ha": 2,
            "climate_scenario": "normal",
            "unexpected_field": "injection",
        },
    )
    assert bad_setup.status_code == 422

    bad_harvest = client.get("/api/simulate/harvest/not-a-uuid")
    assert bad_harvest.status_code == 422
