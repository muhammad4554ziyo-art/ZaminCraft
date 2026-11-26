// ============================================================
// data/cropsCatalog.ts
// Canonical client-side 10-crop visual & agronomic reference
// Synced cleanly with backend simulation_engine.py
// ============================================================
import type { CropId } from '../types';

export interface CropCatalogEntry {
  crop_id: CropId;
  icon: string;
  kc_mid: number;
  water_need_m3_per_ha: number;
  max_yield_sentner_per_ha: number;
  season_weeks: number;
  price_uzs_per_kg: number;
  drought_tolerance: 'very_high' | 'high' | 'moderate' | 'low' | 'very_low';
}

export const CROP_CATALOG: ReadonlyArray<CropCatalogEntry> = [
  {
    crop_id: 'cotton',
    icon: '☁️',
    kc_mid: 1.15,
    water_need_m3_per_ha: 7000,
    max_yield_sentner_per_ha: 36,
    season_weeks: 22,
    price_uzs_per_kg: 8500,
    drought_tolerance: 'moderate',
  },
  {
    crop_id: 'wheat',
    icon: '🌾',
    kc_mid: 1.15,
    water_need_m3_per_ha: 4500,
    max_yield_sentner_per_ha: 55,
    season_weeks: 20,
    price_uzs_per_kg: 3600,
    drought_tolerance: 'high',
  },
  {
    crop_id: 'corn',
    icon: '🌽',
    kc_mid: 1.2,
    water_need_m3_per_ha: 6000,
    max_yield_sentner_per_ha: 82,
    season_weeks: 18,
    price_uzs_per_kg: 2900,
    drought_tolerance: 'moderate',
  },
  {
    crop_id: 'alfalfa',
    icon: '🌿',
    kc_mid: 1.05,
    water_need_m3_per_ha: 9000,
    max_yield_sentner_per_ha: 125,
    season_weeks: 16,
    price_uzs_per_kg: 1350,
    drought_tolerance: 'moderate',
  },
  {
    crop_id: 'sorghum',
    icon: '🌱',
    kc_mid: 1.0,
    water_need_m3_per_ha: 3500,
    max_yield_sentner_per_ha: 68,
    season_weeks: 18,
    price_uzs_per_kg: 2400,
    drought_tolerance: 'very_high',
  },
  {
    crop_id: 'rice',
    icon: '🍚',
    kc_mid: 1.2,
    water_need_m3_per_ha: 14500,
    max_yield_sentner_per_ha: 62,
    season_weeks: 20,
    price_uzs_per_kg: 9500,
    drought_tolerance: 'very_low',
  },
  {
    crop_id: 'vineyard',
    icon: '🍇',
    kc_mid: 0.85,
    water_need_m3_per_ha: 4800,
    max_yield_sentner_per_ha: 140,
    season_weeks: 22,
    price_uzs_per_kg: 5200,
    drought_tolerance: 'high',
  },
  {
    crop_id: 'orchard',
    icon: '🍎',
    kc_mid: 0.95,
    water_need_m3_per_ha: 5400,
    max_yield_sentner_per_ha: 155,
    season_weeks: 22,
    price_uzs_per_kg: 4800,
    drought_tolerance: 'moderate',
  },
  {
    crop_id: 'melon',
    icon: '🍉',
    kc_mid: 1.0,
    water_need_m3_per_ha: 4200,
    max_yield_sentner_per_ha: 240,
    season_weeks: 16,
    price_uzs_per_kg: 2600,
    drought_tolerance: 'high',
  },
  {
    crop_id: 'vegetable',
    icon: '🍅',
    kc_mid: 1.15,
    water_need_m3_per_ha: 5800,
    max_yield_sentner_per_ha: 260,
    season_weeks: 18,
    price_uzs_per_kg: 3400,
    drought_tolerance: 'low',
  },
];

export const CROP_ICON_MAP: Record<CropId, string> = CROP_CATALOG.reduce(
  (acc, c) => {
    acc[c.crop_id] = c.icon;
    return acc;
  },
  {} as Record<CropId, string>
);
