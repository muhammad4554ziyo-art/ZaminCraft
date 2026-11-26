// ============================================================
// types/index.ts — ZaminCraft unified type definitions
// ============================================================

export type Language = 'uz' | 'ru' | 'en';
export type SatelliteLayer = 'moisture' | 'ndvi' | 'ndwi' | 'lst';
export type AppMode = 'monitor' | 'simulator';
export type GrazingStatus = 'Tayyor' | "O'rtacha" | 'Xavf';
export type CropId = 'wheat' | 'corn' | 'cotton' | 'alfalfa' | 'sorghum';
export type ClimateScenario = 'normal' | 'moderate_drought' | 'severe_scarcity';
export type CropStage =
  | "Urug'"
  | "Ko'chat"
  | 'Vegetativ'
  | 'Gullash'
  | 'Pishib yetilish'
  | 'Hosil';

export interface ClimateScenarioMetrics {
  temp_delta_c: number;
  precip_pct_change: number;
  et0_increase_pct: number;
}

export interface Region {
  region_id: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  center_lat: number;
  center_lon: number;
  area_km2: number;
  elevation_m: number;
  soil_type: string;
  baseline_moisture_pct: number;
  ndvi: number;
  ndwi: number;
  lst_celsius: number;
  grazing_status: GrazingStatus;
  weekly_trend_12w: number[];
  et0_mm_per_day: number;
  annual_precip_mm: number;
  crop_yield_multiplier: number;
  climate_2028: Record<ClimateScenario, ClimateScenarioMetrics>;
  water_saving_tips: Record<Language, string>;
  grazing_description: Record<Language, string>;
}

export interface SatelliteData {
  region_id: string;
  layer: SatelliteLayer;
  value: number;
  unit: string;
  timestamp: string;
  source: 'gee' | 'planetary_computer' | 'offline';
  weekly_trend: number[];
  color_stops: Array<{ value: number; color: string }>;
  description: string;
}

export interface PastureAdvisory {
  region_id: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  grazing_status: GrazingStatus;
  ndvi: number;
  ndwi: number;
  lst_celsius: number;
  baseline_moisture_pct: number;
  weekly_trend_12w: number[];
  grazing_description: Record<Language, string>;
  water_saving_tips: Record<Language, string>;
  et0_mm_per_day: number;
  annual_precip_mm: number;
}

export interface WeeklyState {
  week: number;
  soil_moisture_pct: number;
  crop_stage: CropStage;
  et0_mm: number;
  kc: number;
  etc_mm: number;
  water_stress_coef: number;
  irrigation_applied_mm: number;
  fertilizer_applied: boolean;
  yield_potential_pct: number;
  health_score: number;
  warnings: string[];
}

export interface SimSession {
  session_id: string;
  region_id: string;
  crop_id: CropId;
  plot_size_ha: number;
  climate_scenario: ClimateScenario;
  water_quota_m3: number;
  budget_uzs: number;
  irrigation_cost_per_m3: number;
  fertilizer_cost_per_app: number;
  initial_moisture_pct: number;
  water_used_m3: number;
  budget_remaining_uzs: number;
  weekly_states: WeeklyState[];
  current_week: number;
}

export interface WeekActionResponse {
  session_id: string;
  week_state: WeeklyState;
  total_et_actual_mm: number;
  total_et_max_mm: number;
  water_used_m3: number;
  budget_remaining_uzs: number;
  current_week: number;
  is_last_week: boolean;
  message: string;
}

export interface AutoSimResponse {
  session_id: string;
  region_id: string;
  crop_id: string;
  plot_size_ha: number;
  climate_scenario: ClimateScenario;
  water_quota_m3: number;
  budget_uzs: number;
  weekly_states: WeeklyState[];
  total_et_actual_mm: number;
  total_et_max_mm: number;
  water_used_m3: number;
  budget_remaining_uzs: number;
  current_week: number;
}

export interface CropAlternative {
  crop_id: string;
  crop_name: Record<Language, string>;
  yield_sentner_per_ha: number;
  water_used_m3: number;
  water_efficiency_kg_m3: number;
  net_profit_uzs: number;
  recommendation_text: Record<Language, string>;
}

export interface HarvestResult {
  session_id: string;
  crop_id: string;
  region_id: string;
  plot_size_ha: number;
  climate_scenario: ClimateScenario;
  yield_sentner_per_ha: number;
  total_yield_sentner: number;
  water_used_m3: number;
  water_efficiency_kg_m3: number;
  gross_income_uzs: number;
  total_costs_uzs: number;
  net_profit_uzs: number;
  xp_earned: number;
  performance_grade: string;
  alternatives: CropAlternative[];
}

export interface CropDetail {
  crop_id: CropId;
  crop_name: Record<Language, string>;
  kc_initial: number;
  kc_mid: number;
  kc_late: number;
  max_yield_sentner_per_ha: number;
  water_need_m3_per_ha: number;
  yield_response_factor_ky: number;
  price_uzs_per_kg: number;
  season_weeks: number;
}
