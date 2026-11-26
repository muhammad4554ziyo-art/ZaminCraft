// ============================================================
// components/simulator/SimSetup.tsx
// ============================================================
import React, { useState } from 'react';
import {
  Sprout,
  CloudRain,
  Droplets,
  Wallet,
  Play,
  Zap,
  MapPin,
  Maximize2,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation, getRegionName, formatUZS } from '../../i18n';
import { autoSimulate, fetchHarvest, setupSimulation } from '../../api/client';
import type { ClimateScenario, CropId } from '../../types';

const CROP_ICONS: Record<CropId, string> = {
  wheat: '🌾',
  corn: '🌽',
  cotton: '☁️',
  alfalfa: '🌿',
  sorghum: '🌱',
};

const SCENARIOS: Array<{
  id: ClimateScenario;
  color: string;
  badge: 'emerald' | 'amber' | 'red';
}> = [
  { id: 'normal', color: 'border-emerald-500/40 bg-emerald-500/10', badge: 'emerald' },
  { id: 'moderate_drought', color: 'border-amber-500/40 bg-amber-500/10', badge: 'amber' },
  { id: 'severe_scarcity', color: 'border-red-500/40 bg-red-500/10', badge: 'red' },
];

export const SimSetup: React.FC = () => {
  const {
    language,
    regions,
    crops,
    selectedRegion,
    setSelectedRegion,
    setSimSession,
    setHarvestResult,
    isSimulating,
    setIsSimulating,
  } = useGameStore();
  const { t } = useTranslation(language);

  const [cropId, setCropId] = useState<CropId>('corn');
  const [scenario, setScenario] = useState<ClimateScenario>('moderate_drought');
  const [plotSizeHa, setPlotSizeHa] = useState<number>(2);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeRegion =
    selectedRegion ?? regions.find((r) => r.region_id === 'fargona') ?? regions[0] ?? null;

  const scenarioFactor =
    scenario === 'normal' ? 1.1 : scenario === 'moderate_drought' ? 0.78 : 0.55;
  const hydroFactor = activeRegion
    ? Math.max(0.75, Math.min(1.25, activeRegion.crop_yield_multiplier))
    : 1.0;
  const estQuotaM3 = Math.round(5600 * hydroFactor * scenarioFactor * plotSizeHa);
  const estBudgetUzs = Math.round(4_000_000 * plotSizeHa);

  const handleStartManual = async () => {
    if (!activeRegion) return;
    setErrorMsg(null);
    setIsSimulating(true);
    try {
      const session = await setupSimulation({
        region_id: activeRegion.region_id,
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
        crop_id: cropId,
        plot_size_ha: plotSizeHa,
        climate_scenario: scenario,
        irrigate_threshold_pct: 60,
      });
      setSelectedRegion(activeRegion);
      setSimSession({
        session_id: res.session_id,
        region_id: res.region_id,
        crop_id: res.crop_id as CropId,
        plot_size_ha: res.plot_size_ha,
        climate_scenario: res.climate_scenario,
        water_quota_m3: res.water_quota_m3,
        budget_uzs: res.budget_uzs,
        irrigation_cost_per_m3: 350,
        fertilizer_cost_per_app: Math.round(250_000 * res.plot_size_ha),
        initial_moisture_pct: activeRegion.baseline_moisture_pct,
        water_used_m3: res.water_used_m3,
        budget_remaining_uzs: res.budget_remaining_uzs,
        weekly_states: res.weekly_states,
        current_week: res.current_week,
      });
      const harvest = await fetchHarvest(res.session_id);
      setHarvestResult(harvest);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('general.error'));
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <GlassCard className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sprout size={18} className="text-emerald-400" />
          <h2 className="text-base font-bold text-slate-100">{t('sim.setup.title')}</h2>
        </div>
        <Badge variant="emerald" size="sm">
          {t('sim.fergana_spotlight')}
        </Badge>
      </div>

      {errorMsg && (
        <div className="rounded-lg bg-red-500/15 border border-red-500/40 px-3 py-2 text-xs text-red-300">
          {errorMsg}
        </div>
      )}

      {/* Region & Plot Size */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            className="w-full rounded-lg bg-slate-800 border border-slate-600/60 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
          >
            {regions.map((r) => (
              <option key={r.region_id} value={r.region_id}>
                {getRegionName(r, language)} ({r.soil_type}, {r.baseline_moisture_pct}%)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="flex items-center justify-between text-xs font-medium text-slate-300 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Maximize2 size={13} className="text-sky-400" />
              {t('sim.plot_size')}
            </span>
            <span className="font-mono font-bold text-emerald-400">{plotSizeHa} ha</span>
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
          <div className="flex justify-between text-[10px] text-slate-500 mt-0.5">
            <span>0.5 ha</span>
            <span>10 ha</span>
            <span>20 ha</span>
          </div>
        </div>
      </div>

      {/* Crop selector */}
      <div>
        <p className="text-xs font-medium text-slate-300 mb-2">{t('sim.crop_select')}</p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {(crops.length > 0
            ? crops
            : (['wheat', 'corn', 'cotton', 'alfalfa', 'sorghum'] as CropId[]).map((id) => ({
                crop_id: id,
                crop_name: { uz: t(`crops.${id}`), ru: t(`crops.${id}`), en: t(`crops.${id}`) },
                max_yield_sentner_per_ha: 60,
                water_need_m3_per_ha: 5000,
              }))
          ).map((crop) => {
            const active = cropId === crop.crop_id;
            return (
              <button
                key={crop.crop_id}
                type="button"
                onClick={() => setCropId(crop.crop_id)}
                className={`rounded-xl border p-2.5 text-left transition-all ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/15 shadow-md shadow-emerald-950/50'
                    : 'border-slate-700/50 bg-slate-800/40 hover:bg-slate-800/80'
                }`}
              >
                <div className="text-xl mb-1">{CROP_ICONS[crop.crop_id]}</div>
                <p className="text-xs font-semibold text-slate-100 truncate">
                  {crop.crop_name[language] ?? t(`crops.${crop.crop_id}`)}
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  💧 {crop.water_need_m3_per_ha.toLocaleString()} m³/ha
                </p>
                <p className="text-[10px] text-emerald-400/90">
                  📈 {crop.max_yield_sentner_per_ha} s/ha
                </p>
              </button>
            );
          })}
        </div>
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
                    : 'border-slate-700/50 bg-slate-800/40 hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-100">
                    {t(`climate.${sc.id}`)}
                  </span>
                </div>
                {metrics && (
                  <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-slate-300">
                    <span>+{metrics.temp_delta_c}°C</span>
                    <span>{metrics.precip_pct_change}% rain</span>
                    <span>+{metrics.et0_increase_pct}% ET₀</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Resource quota preview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-slate-800/50 border border-slate-700/40 p-3">
        <div className="flex items-center gap-2.5">
          <Droplets size={18} className="text-sky-400" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              {t('sim.water_quota')}
            </p>
            <p className="text-sm font-bold text-slate-100">
              {estQuotaM3.toLocaleString()} m³
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Wallet size={18} className="text-amber-400" />
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              {t('sim.budget')}
            </p>
            <p className="text-sm font-bold text-slate-100">{formatUZS(estBudgetUzs)}</p>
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
