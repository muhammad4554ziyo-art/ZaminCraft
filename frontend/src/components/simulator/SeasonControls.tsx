// ============================================================
// components/simulator/SeasonControls.tsx
// ============================================================
import React, { useState } from 'react';
import {
  Droplets,
  Sparkles,
  FastForward,
  Zap,
  Award,
  RotateCcw,
  Wallet,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { ProgressBar } from '../ui/ProgressBar';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation, formatUZS } from '../../i18n';
import { advanceWeek, autoSimulate, fetchHarvest } from '../../api/client';

export const SeasonControls: React.FC = () => {
  const {
    language,
    simSession,
    setSimSession,
    setHarvestResult,
    isSimulating,
    setIsSimulating,
    plannedIrrigateMm: irrigateMm,
    setPlannedIrrigateMm: setIrrigateMm,
    plannedFertilize: fertilize,
    setPlannedFertilize: setFertilize,
    setIsAutoPlaying,
    setReplayWeekIndex,
    resetSimulation,
  } = useGameStore();
  const { t } = useTranslation(language);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!simSession) return null;

  const isComplete = simSession.weekly_states.length >= 24;
  const waterRemainingM3 = Math.max(0, simSession.water_quota_m3 - simSession.water_used_m3);
  const irrCostEstimate = Math.round(
    (irrigateMm / 1000) * simSession.plot_size_ha * 10000 * simSession.irrigation_cost_per_m3
  );

  const handleNextWeek = async () => {
    if (isComplete || isSimulating) return;
    setIsAutoPlaying(false);
    setReplayWeekIndex(null);
    setErrorMsg(null);
    setIsSimulating(true);
    try {
      const res = await advanceWeek(simSession.session_id, irrigateMm, fertilize);
      const updatedStates = [...simSession.weekly_states, res.week_state];
      setSimSession({
        ...simSession,
        weekly_states: updatedStates,
        water_used_m3: res.water_used_m3,
        budget_remaining_uzs: res.budget_remaining_uzs,
        current_week: res.current_week,
      });
      setFertilize(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('general.error'));
    } finally {
      setIsSimulating(false);
    }
  };

  const handleAutoFinish = async () => {
    if (isComplete || isSimulating) return;
    setIsAutoPlaying(false);
    setReplayWeekIndex(null);
    setErrorMsg(null);
    setIsSimulating(true);
    try {
      const res = await autoSimulate({
        session_id: simSession.session_id,
        irrigate_threshold_pct: 60,
      });
      setSimSession({
        ...simSession,
        weekly_states: res.weekly_states,
        water_used_m3: res.water_used_m3,
        budget_remaining_uzs: res.budget_remaining_uzs,
        current_week: res.current_week,
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('general.error'));
    } finally {
      setIsSimulating(false);
    }
  };

  const handleViewHarvest = async () => {
    setErrorMsg(null);
    setIsSimulating(true);
    try {
      const result = await fetchHarvest(simSession.session_id);
      setHarvestResult(result);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('general.error'));
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <GlassCard className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-100">
            {t('sim.week')} {simSession.weekly_states.length} / 24 ·{' '}
            {t(`crops.${simSession.crop_id}`)} ({simSession.plot_size_ha} {t('unit.ha')})
          </h3>
          <p className="text-[11px] text-slate-400">
            {t(`climate.${simSession.climate_scenario}`)}
          </p>
        </div>

        <button
          type="button"
          onClick={resetSimulation}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2.5 py-1 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw size={12} />
          <span>{t('sim.reset')}</span>
        </button>
      </div>

      <ProgressBar
        value={simSession.weekly_states.length}
        max={24}
        label={t('sim.week')}
        colorScheme="yield"
        height="md"
      />

      {/* Water Quota & Budget indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-800/50 border border-slate-700/40 p-2.5">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="flex items-center gap-1 text-sky-400 font-medium">
              <Droplets size={13} />
              {t('sim.remaining_water')}
            </span>
            <span className="font-mono text-slate-200">
              {Math.round(waterRemainingM3).toLocaleString()} /{' '}
              {Math.round(simSession.water_quota_m3).toLocaleString()} m³
            </span>
          </div>
          <ProgressBar
            value={waterRemainingM3}
            max={Math.max(1, simSession.water_quota_m3)}
            showValue={false}
            colorScheme="moisture"
            height="xs"
          />
        </div>

        <div className="rounded-lg bg-slate-800/50 border border-slate-700/40 p-2.5">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="flex items-center gap-1 text-amber-400 font-medium">
              <Wallet size={13} />
              {t('sim.remaining_budget')}
            </span>
            <span
              className={`font-mono ${
                simSession.budget_remaining_uzs < 0 ? 'text-red-400' : 'text-slate-200'
              }`}
            >
              {formatUZS(simSession.budget_remaining_uzs)}
            </span>
          </div>
          <ProgressBar
            value={Math.max(0, simSession.budget_remaining_uzs)}
            max={Math.max(1, simSession.budget_uzs)}
            showValue={false}
            colorScheme="health"
            height="xs"
          />
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-lg bg-red-500/15 border border-red-500/40 px-3 py-2 text-xs text-red-300">
          {errorMsg}
        </div>
      )}

      {!isComplete ? (
        <div className="space-y-3">
          {/* Irrigation & Fertilization controls */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="sm:col-span-8 rounded-lg bg-slate-800/40 border border-slate-700/40 p-2.5">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-300 font-medium">
                  {t('sim.irrigate')}: <strong className="text-sky-400">{irrigateMm} mm</strong>
                </span>
                <span className="text-[11px] text-slate-400">{formatUZS(irrCostEstimate)}</span>
              </div>
              <div className="flex items-center gap-2">
                {[0, 15, 30, 50, 75].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setIrrigateMm(preset)}
                    className={`flex-1 py-1 rounded text-xs font-mono transition-colors ${
                      irrigateMm === preset
                        ? 'bg-sky-500 text-white font-semibold'
                        : 'bg-slate-700/60 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFertilize(!fertilize)}
              className={`sm:col-span-4 h-full rounded-lg border px-3 py-2.5 text-left transition-all ${
                fertilize
                  ? 'border-amber-400 bg-amber-500/20 text-amber-300'
                  : 'border-slate-700/50 bg-slate-800/40 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold">
                  <Sparkles size={14} />
                  {t('sim.fertilize')}
                </span>
                <span className="text-[10px]">{fertilize ? 'ON' : 'OFF'}</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                {formatUZS(simSession.fertilizer_cost_per_app)}
              </p>
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleNextWeek}
              disabled={isSimulating}
              className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm"
            >
              <FastForward size={16} />
              <span>{t('sim.next_week')}</span>
            </button>

            <button
              type="button"
              onClick={handleAutoFinish}
              disabled={isSimulating}
              className="btn-secondary flex items-center justify-center gap-2 text-sm border border-sky-500/40 text-sky-300 hover:bg-sky-500/20"
            >
              <Zap size={16} />
              <span>{t('sim.auto_sim')}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 p-3">
          <span className="text-sm font-semibold text-emerald-300">
            {t('sim.season_complete')}
          </span>
          <button
            type="button"
            onClick={handleViewHarvest}
            disabled={isSimulating}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <Award size={16} />
            <span>{t('sim.view_harvest')}</span>
          </button>
        </div>
      )}
    </GlassCard>
  );
};
