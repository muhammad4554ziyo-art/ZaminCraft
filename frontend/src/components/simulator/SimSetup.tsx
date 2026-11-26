// ============================================================
// components/simulator/SimSetup.tsx
// 10-Crop Regional/District Calibrated 2028 Virtual Farm Setup
// Includes Top Cultivated % tags & "Not Cultivated Here" Guardrails
// ============================================================
import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CloudRain,
  Compass,
  Droplets,
  MapPin,
  Maximize2,
  Play,
  Sprout,
  Wallet,
  Zap,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { CROP_CATALOG, CROP_ICON_MAP } from '../../data/cropsCatalog';
import { getDistrictName, getDistrictsByRegion } from '../../data/districtsMeta';
import { REGIONS_AGRO_META } from '../../data/regionsAgroMeta';
import { useGameStore } from '../../stores/useGameStore';
import {
  formatUZS,
  getRegionName,
  translateSoilType,
  useTranslation,
} from '../../i18n';
import { autoSimulate, fetchHarvest, setupSimulation } from '../../api/client';
import type { ClimateScenario, CropId } from '../../types';

interface SimSetupProps {
  initialCropId?: CropId;
}

const SCENARIOS: Array<{
  id: ClimateScenario;
  color: string;
  badge: 'emerald' | 'amber' | 'red';
}> = [
  { id: 'normal', color: 'border-emerald-500/40 bg-emerald-500/10', badge: 'emerald' },
  { id: 'moderate_drought', color: 'border-amber-500/40 bg-amber-500/10', badge: 'amber' },
  { id: 'severe_scarcity', color: 'border-red-500/40 bg-red-500/10', badge: 'red' },
];

export const SimSetup: React.FC<SimSetupProps> = ({ initialCropId }) => {
  const {
    language,
    regions,
    crops,
    selectedRegion,
    setSelectedRegion,
    selectedDistrict,
    setSelectedDistrict,
    setSimSession,
    setHarvestResult,
    isSimulating,
    setIsSimulating,
  } = useGameStore();
  const { t } = useTranslation(language);

  const [cropId, setCropId] = useState<CropId>(initialCropId ?? 'wheat');
  const [scenario, setScenario] = useState<ClimateScenario>('moderate_drought');
  const [plotSizeHa, setPlotSizeHa] = useState<number>(2);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialCropId) {
      setCropId(initialCropId);
    }
  }, [initialCropId]);

  const activeRegion =
    selectedRegion ?? regions.find((r) => r.region_id === 'fargona') ?? regions[0] ?? null;

  const regionDistricts = activeRegion ? getDistrictsByRegion(activeRegion.region_id) : [];
  const activeDistrict =
    selectedDistrict && selectedDistrict.region_id === activeRegion?.region_id
      ? selectedDistrict
      : null;

  const agroMeta = activeRegion ? REGIONS_AGRO_META[activeRegion.region_id] : undefined;
  const topCropsList = activeDistrict?.top_crops ?? activeRegion?.top_crops ?? agroMeta?.top_crops ?? [];
  const excludedList =
    activeDistrict?.excluded_crops ?? activeRegion?.excluded_crops ?? agroMeta?.excluded_crops ?? [];

  const topShareMap = new Map<CropId, number>();
  topCropsList.forEach((tc) => topShareMap.set(tc.crop_id, tc.share_pct));
  const exclusionMap = new Map<CropId, Record<string, string>>();
  excludedList.forEach((ex) => exclusionMap.set(ex.crop_id, ex.reason));

  const selectedExclusionReason = exclusionMap.get(cropId);

  const scenarioFactor =
    scenario === 'normal' ? 1.1 : scenario === 'moderate_drought' ? 0.78 : 0.55;

  const districtMeanMult = activeDistrict
    ? Object.values(activeDistrict.crop_multipliers).reduce((a, b) => a + b, 0) /
      Math.max(1, Object.values(activeDistrict.crop_multipliers).length)
    : null;

  const hydroFactor = activeRegion
    ? Math.max(0.75, Math.min(1.25, districtMeanMult ?? activeRegion.crop_yield_multiplier))
    : 1.0;

  const estQuotaM3 = Math.round(5600 * hydroFactor * scenarioFactor * plotSizeHa);
  const estBudgetUzs = Math.round(4_000_000 * plotSizeHa);
  const waterCostPerM3 = activeDistrict?.water_cost_per_m3_uzs ?? 350;
  const effMoisturePct = activeDistrict
    ? activeDistrict.soil_moisture_pct
    : activeRegion?.baseline_moisture_pct ?? 45;

  const handleStartManual = async () => {
    if (!activeRegion) return;
    setErrorMsg(null);
    setIsSimulating(true);
    try {
      const session = await setupSimulation({
        region_id: activeRegion.region_id,
        district_id: activeDistrict?.id ?? null,
        crop_id: cropId,
        plot_size_ha: plotSizeHa,
        climate_scenario: scenario,
      });
      setSelectedRegion(activeRegion);
      setHarvestResult(null);
      setSimSession(session);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('general.error'));
    } finally {
      setIsSimulating(false);
    }
  };

  const handleAutoSimulate = async () => {
    if (!activeRegion) return;
    setErrorMsg(null);
    setIsSimulating(true);
    try {
      const res = await autoSimulate({
        region_id: activeRegion.region_id,
        district_id: activeDistrict?.id ?? null,
        crop_id: cropId,
        plot_size_ha: plotSizeHa,
        climate_scenario: scenario,
        irrigate_threshold_pct: 60,
      });
      setSelectedRegion(activeRegion);
      setSimSession({
        session_id: res.session_id,
        region_id: res.region_id,
        district_id: res.district_id ?? activeDistrict?.id ?? null,
        crop_id: res.crop_id as CropId,
        plot_size_ha: res.plot_size_ha,
        climate_scenario: res.climate_scenario,
        water_quota_m3: res.water_quota_m3,
        budget_uzs: res.budget_uzs,
        irrigation_cost_per_m3: waterCostPerM3,
        fertilizer_cost_per_app: Math.round(250_000 * res.plot_size_ha),
        initial_moisture_pct: effMoisturePct,
        water_used_m3: res.water_used_m3,
        budget_remaining_uzs: res.budget_remaining_uzs,
        weekly_states: res.weekly_states,
        current_week: res.current_week,
        suitability_warning: selectedExclusionReason
          ? (selectedExclusionReason as Record<'uz' | 'ru' | 'en', string>)
          : null,
      });
      const harvest = await fetchHarvest(res.session_id);
      setHarvestResult(harvest);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('general.error'));
    } finally {
      setIsSimulating(false);
    }
  };

  const cropItems =
    crops.length === 10
      ? crops
      : CROP_CATALOG.map((c) => ({
          crop_id: c.crop_id,
          crop_name: {
            uz: t(`crops.${c.crop_id}`),
            ru: t(`crops.${c.crop_id}`),
            en: t(`crops.${c.crop_id}`),
          },
          max_yield_sentner_per_ha: c.max_yield_sentner_per_ha,
          water_need_m3_per_ha: c.water_need_m3_per_ha,
        }));

  return (
    <GlassCard className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-xs font-bold">
            4
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-100">{t('flow.step4_title')}</h2>
            <p className="text-[11px] text-slate-400">{t('sim.setup.title')}</p>
          </div>
        </div>
        <Badge variant={activeDistrict ? 'sky' : 'emerald'} size="sm">
          {activeDistrict ? getDistrictName(activeDistrict, language) : t('sim.fergana_spotlight')}
        </Badge>
      </div>

      {errorMsg && (
        <div className="rounded-lg bg-red-500/15 border border-red-500/40 px-3 py-2 text-xs text-red-300">
          {errorMsg}
        </div>
      )}

      {/* Region, District & Plot Size */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-1.5">
            <MapPin size={13} className="text-emerald-400" />
            {t('sim.region_label')}
          </label>
          <select
            value={activeRegion?.region_id ?? ''}
            onChange={(e) => {
              const found = regions.find((r) => r.region_id === e.target.value);
              if (found) setSelectedRegion(found);
            }}
            className="w-full rounded-lg bg-slate-900 border border-slate-700/70 px-2.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
          >
            {regions.map((r) => (
              <option key={r.region_id} value={r.region_id}>
                {getRegionName(r, language)} ({translateSoilType(r.soil_type, t)}, {r.baseline_moisture_pct}%)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-1.5">
            <Compass size={13} className="text-sky-400" />
            {t('district.label')}
          </label>
          <select
            value={activeDistrict?.id ?? '__all__'}
            onChange={(e) => {
              if (e.target.value === '__all__') {
                setSelectedDistrict(null);
              } else {
                const foundDist = regionDistricts.find((d) => d.id === e.target.value) ?? null;
                setSelectedDistrict(foundDist);
              }
            }}
            className="w-full rounded-lg bg-slate-900 border border-slate-700/70 px-2.5 py-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
          >
            <option value="__all__">{t('district.whole_region')} (15 km AOI)</option>
            {regionDistricts.map((d) => (
              <option key={d.id} value={d.id}>
                {getDistrictName(d, language)} ({d.soil_moisture_pct.toFixed(0)}%)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="flex items-center justify-between text-xs font-medium text-slate-300 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Maximize2 size={13} className="text-emerald-400" />
              {t('sim.plot_size')}
            </span>
            <span className="font-mono font-bold text-emerald-400 tabular-nums">
              {plotSizeHa} {t('unit.ha')}
            </span>
          </label>
          <input
            type="range"
            min={0.5}
            max={20}
            step={0.5}
            value={plotSizeHa}
            onChange={(e) => setPlotSizeHa(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer mt-2"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-0.5 tabular-nums">
            <span>0.5 {t('unit.ha')}</span>
            <span>10 {t('unit.ha')}</span>
            <span>20 {t('unit.ha')}</span>
          </div>
        </div>
      </div>

      {/* 10-Crop Selector with Statistical Share & Not-Cultivated Warnings */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <p className="text-xs font-medium text-slate-300">{t('sim.crop_select')}</p>
          <span className="text-[10px] text-emerald-400">{t('region.top_crops_title')} (%)</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {cropItems.map((crop) => {
            const active = cropId === crop.crop_id;
            const sharePct = topShareMap.get(crop.crop_id);
            const isExcluded = exclusionMap.has(crop.crop_id);

            return (
              <button
                key={crop.crop_id}
                type="button"
                onClick={() => setCropId(crop.crop_id)}
                className={`rounded-xl border p-2.5 text-left transition-all flex flex-col justify-between ${
                  active
                    ? isExcluded
                      ? 'border-red-400 bg-red-500/15 shadow-md shadow-red-950/50'
                      : 'border-emerald-500 bg-emerald-500/15 shadow-md shadow-emerald-950/50'
                    : isExcluded
                    ? 'border-red-500/30 bg-red-950/20 hover:bg-red-950/35'
                    : 'border-slate-700/50 bg-slate-900/50 hover:bg-slate-800/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-lg">{CROP_ICON_MAP[crop.crop_id] ?? '🌱'}</span>
                    {isExcluded ? (
                      <span className="rounded bg-red-500/20 border border-red-400/40 px-1 py-0.5 text-[9px] font-semibold text-red-300 leading-none">
                        ✕
                      </span>
                    ) : sharePct !== undefined ? (
                      <span className="rounded bg-emerald-500/20 border border-emerald-400/30 px-1.5 py-0.5 text-[9px] font-mono font-semibold text-emerald-300 leading-none">
                        {sharePct}%
                      </span>
                    ) : null}
                  </div>
                  <p className="text-xs font-semibold text-slate-100 line-clamp-1">
                    {crop.crop_name[language] ?? t(`crops.${crop.crop_id}`)}
                  </p>
                </div>

                <p className="text-[10px] text-slate-400 mt-1 tabular-nums">
                  💧 {crop.water_need_m3_per_ha.toLocaleString()} m³/{t('unit.ha')}
                </p>
              </button>
            );
          })}
        </div>

        {/* Non-cultivated crop agronomic warning */}
        {selectedExclusionReason && (
          <div className="mt-2.5 rounded-xl bg-red-500/15 border border-red-400/40 p-3 flex items-start gap-2.5">
            <AlertTriangle size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-red-300">
                {t('suitability.not_grown_badge')} — {t(`crops.${cropId}`)}
              </p>
              <p className="text-xs text-red-200/90 leading-snug">
                {selectedExclusionReason[language] ?? selectedExclusionReason.uz}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 2028 Climate Scenario selector */}
      <div>
        <p className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-2">
          <CloudRain size={13} className="text-sky-400" />
          {t('sim.climate_select')}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {SCENARIOS.map((sc) => {
            const active = scenario === sc.id;
            const metrics = activeRegion?.climate_2028[sc.id];
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenario(sc.id)}
                className={`rounded-xl border p-3 text-left transition-all ${
                  active
                    ? sc.color
                    : 'border-slate-700/50 bg-slate-900/50 hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-100">
                    {t(`climate.${sc.id}`)}
                  </span>
                </div>
                {metrics && (
                  <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-slate-300 tabular-nums">
                    <span>+{metrics.temp_delta_c}°C</span>
                    <span>
                      {metrics.precip_pct_change}% {t('unit.rain_short')}
                    </span>
                    <span>+{metrics.et0_increase_pct}% ET₀</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Calibrated Resource Quota & District Water Cost Preview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 rounded-xl bg-slate-900/65 border border-slate-700/40 p-3">
        <div className="flex items-center gap-2">
          <Droplets size={16} className="text-sky-400 flex-shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              {t('sim.water_quota')}
            </p>
            <p className="text-xs font-bold text-slate-100 tabular-nums">
              {estQuotaM3.toLocaleString()} m³
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Wallet size={16} className="text-amber-400 flex-shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              {t('sim.budget')}
            </p>
            <p className="text-xs font-bold text-slate-100 tabular-nums">
              {formatUZS(estBudgetUzs)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Sprout size={16} className="text-emerald-400 flex-shrink-0" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              {t('myfarm.water_cost')}
            </p>
            <p className="text-xs font-bold text-sky-300 tabular-nums">
              {waterCostPerM3} UZS/m³ · {effMoisturePct.toFixed(0)}%
            </p>
          </div>
        </div>
      </div>

      {/* Start actions */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleStartManual}
          disabled={!activeRegion || isSimulating}
          className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm"
        >
          <Play size={16} />
          <span>{isSimulating ? t('sim.simulating') : t('sim.start')}</span>
        </button>

        <button
          type="button"
          onClick={handleAutoSimulate}
          disabled={!activeRegion || isSimulating}
          className="btn-secondary flex items-center justify-center gap-2 text-sm border border-sky-500/40 text-sky-300 hover:bg-sky-500/20"
        >
          <Zap size={16} />
          <span>{t('sim.auto_sim')}</span>
        </button>
      </div>
    </GlassCard>
  );
};
