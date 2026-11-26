"""
ZaminCraft – Crops API Routes
GET /api/crops           → list all supported crops with full details
GET /api/crops/{crop_id} → get one crop detail
"""

from __future__ import annotations

from fastapi import APIRouter, HTTPException, Path

from app.models.schemas import CropDetail, CropListResponse
from app.services.simulation_engine import (
    CROP_DROUGHT_TOLERANCE,
    CROP_KC,
    CROP_KY,
    CROP_NAMES,
    CROP_PRICE_UZS_PER_KG,
    CROP_SEASON_WEEKS,
    CROP_WATER_NEED,
    CROP_YIELD_MAX,
)

router = APIRouter(prefix="/crops", tags=["Crops"])


def _build_crop_detail(crop_id: str) -> CropDetail:
    kc = CROP_KC[crop_id]
    return CropDetail(
        crop_id=crop_id,
        crop_name=CROP_NAMES[crop_id],
        kc_initial=kc[0],
        kc_mid=kc[1],
        kc_late=kc[2],
        max_yield_sentner_per_ha=CROP_YIELD_MAX[crop_id],
        water_need_m3_per_ha=CROP_WATER_NEED[crop_id],
        yield_response_factor_ky=CROP_KY[crop_id],
        price_uzs_per_kg=CROP_PRICE_UZS_PER_KG[crop_id],
        season_weeks=CROP_SEASON_WEEKS[crop_id],
        drought_tolerance=CROP_DROUGHT_TOLERANCE[crop_id],
    )


@router.get("", response_model=CropListResponse, summary="List all supported crops")
async def list_crops() -> CropListResponse:
    """Return the full catalogue of crops supported by ZaminCraft simulation engine."""
    crops = [_build_crop_detail(cid) for cid in CROP_KC]
    return CropListResponse(count=len(crops), crops=crops)


@router.get(
    "/{crop_id}",
    response_model=CropDetail,
    summary="Get details for one crop",
)
async def get_crop(
    crop_id: str = Path(..., pattern=r"^[a-z_]+$", description="Crop identifier"),
) -> CropDetail:
    """Return full agronomic parameters for one crop including Kc table, Ky, and pricing."""
    if crop_id not in CROP_KC:
        raise HTTPException(
            status_code=404,
            detail=f"Crop '{crop_id}' not found. Valid: {list(CROP_KC.keys())}",
        )
    return _build_crop_detail(crop_id)
