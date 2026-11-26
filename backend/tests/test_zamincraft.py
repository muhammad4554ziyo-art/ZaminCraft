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
    assert body["count"] == 10
    crop_ids = {c["crop_id"] for c in body["crops"]}
    assert crop_ids == {
        "wheat",
        "corn",
        "cotton",
        "alfalfa",
        "sorghum",
        "rice",
        "vineyard",
        "orchard",
        "melon",
        "vegetable",
    }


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
    assert len(h_body["alternatives"]) == 9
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


def test_districts_dataset_and_v1_endpoints() -> None:
    resp_regions = client.get("/api/v1/regions?lang=en")
    assert resp_regions.status_code == 200
    regions_body = resp_regions.json()
    assert regions_body["count"] == 13

    for r in regions_body["regions"]:
        rid = r["region_id"]
        d_resp = client.get(f"/api/v1/regions/{rid}/districts?lang=uz")
        assert d_resp.status_code == 200
        d_body = d_resp.json()
        assert 5 <= d_body["count"] <= 8, f"{rid} district count out of range: {d_body['count']}"

    fargona = client.get("/api/v1/regions/fargona/districts?lang=uz").json()
    fergana_ids = {d["id"] for d in fargona["districts"]}
    assert {
        "qoshtepa",
        "rishton",
        "oltiariq",
        "quva",
        "bagdod",
        "buvayda",
        "uchkoprik",
        "yozyovon",
    }.issubset(fergana_ids)

    dist_detail = client.get("/api/v1/regions/fargona/districts/oltiariq?lang=ru")
    assert dist_detail.status_code == 200
    assert dist_detail.json()["localized_name"] == "Алтыарыкский район"

    mismatch = client.get("/api/v1/regions/buxoro/districts/oltiariq")
    assert mismatch.status_code == 404


def test_satellite_service_ttl_cache_and_aoi_radius() -> None:
    from app.services.satellite_service import SatelliteService

    SatelliteService.clear_cache()
    res1 = client.get("/api/v1/satellite/fargona?layer=moisture&district_id=rishton")
    assert res1.status_code == 200
    b1 = res1.json()
    assert b1["district_id"] == "rishton"
    assert b1["aoi_radius_m"] == 7500

    stats_after_first = SatelliteService.get_cache_stats()
    assert stats_after_first["misses"] == 1
    assert stats_after_first["ttl_seconds"] == 1800

    res2 = client.get("/api/v1/satellite/fargona?layer=moisture&district_id=rishton")
    assert res2.status_code == 200
    stats_after_second = SatelliteService.get_cache_stats()
    assert stats_after_second["hits"] >= 1


def test_v1_simulate_2028_district_calibration() -> None:
    oltiariq_res = client.post(
        "/api/v1/simulate-2028",
        json={
            "region_id": "fargona",
            "district_id": "oltiariq",
            "crop_id": "corn",
            "plot_size_ha": 2.0,
            "climate_scenario": "moderate_drought",
        },
    )
    yozyovon_res = client.post(
        "/api/v1/simulate-2028",
        json={
            "region_id": "fargona",
            "district_id": "yozyovon",
            "crop_id": "corn",
            "plot_size_ha": 2.0,
            "climate_scenario": "moderate_drought",
        },
    )
    assert oltiariq_res.status_code == 200
    assert yozyovon_res.status_code == 200
    o_body = oltiariq_res.json()
    y_body = yozyovon_res.json()
    assert o_body["district_id"] == "oltiariq"
    assert y_body["district_id"] == "yozyovon"
    assert o_body["harvest"]["yield_sentner_per_ha"] > y_body["harvest"]["yield_sentner_per_ha"]
    assert o_body["irrigation_cost_per_m3"] != y_body["irrigation_cost_per_m3"]


def test_mahallas_farms_and_suitability_warnings() -> None:
    qoshtepa = client.get("/api/v1/regions/fargona/districts/qoshtepa?lang=uz")
    assert qoshtepa.status_code == 200
    q_body = qoshtepa.json()
    assert len(q_body["mahallas"]) == 3
    assert len(q_body["fermer_xojaliklari"]) == 3
    assert len(q_body["crop_multipliers"]) == 10

    # Navoiy explicitly marks Rice as excluded / unsuitable
    navoiy = client.get("/api/v1/regions/navoiy?lang=uz").json()
    excluded_ids = {e["crop_id"] for e in navoiy["excluded_crops"]}
    assert "rice" in excluded_ids

    bad_rice = client.post(
        "/api/v1/simulate-2028",
        json={
            "region_id": "navoiy",
            "district_id": "uchquduq",
            "crop_id": "rice",
            "plot_size_ha": 2.0,
            "climate_scenario": "moderate_drought",
        },
    )
    assert bad_rice.status_code == 200
    assert bad_rice.json()["suitability_warning"] is not None
    assert set(bad_rice.json()["suitability_warning"].keys()) == {"uz", "ru", "en"}

    # Mountain Bostanliq restricts Cotton
    bad_cotton = client.post(
        "/api/v1/simulate-2028",
        json={
            "region_id": "toshkent",
            "district_id": "bostonliq",
            "crop_id": "cotton",
            "plot_size_ha": 1.5,
            "climate_scenario": "normal",
        },
    )
    assert bad_cotton.status_code == 200
    assert bad_cotton.json()["suitability_warning"] is not None
