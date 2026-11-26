// ============================================================
// components/simulator/HarvestReport.tsx
// ============================================================
import React from 'react';
import { Trophy, Droplets, Wheat, TrendingUp, RotateCcw, Sparkles } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { GradeBadge } from '../ui/Badge';
import { CropAdvisor } from './CropAdvisor';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation, formatUZS, getRegionName } from '../../i18n';
import type { HarvestResult } from '../../types';

interface HarvestReportProps {
  harvest: HarvestResult;
}

export const HarvestReport: React.FC<HarvestReportProps> = ({ harvest }) => {
  const { language, regions, resetSimulation } = useGameStore();
  const { t } = useTranslation(language);

  const region = regions.find((r) => r.region_id === harvest.region_id);
  const regionLabel = region ? getRegionName(region, language) : harvest.region_id;

  return (
    <div className="space-y-4 animate-fade-in">
      <GlassCard className="space-y-4 border-emerald-500/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-500/30">
              <Trophy size={22} className="text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">{t('harvest.title')}</h2>
              <p className="text-xs text-slate-400">
                {regionLabel} · {t(`crops.${harvest.crop_id}`)} ({harvest.plot_size_ha} ha) ·{' '}
                {t(`climate.${harvest.climate_scenario}`)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                {t('harvest.xp')}
              </p>
              <p className="text-lg font-extrabold text-amber-400 xp-animate flex items-center gap-1">
                <Sparkles size={15} />+{harvest.xp_earned} XP
              </p>
            </div>
            <GradeBadge grade={harvest.performance_grade} />
          </div>
        </div>

        {/* Summary KPI grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-slate-800/50 border border-slate-700/40 p-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Wheat size={14} className="text-emerald-400" />
              <span>{t('harvest.yield')}</span>
            </div>
            <p className="text-lg font-bold text-slate-100 mt-1">
              {harvest.yield_sentner_per_ha.toFixed(1)} s/ga
            </p>
            <p className="text-[11px] text-slate-400">
              {t('harvest.total_yield')}: {harvest.total_yield_sentner.toFixed(1)} s
            </p>
          </div>

          <div className="rounded-xl bg-slate-800/50 border border-slate-700/40 p-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Droplets size={14} className="text-sky-400" />
              <span>{t('harvest.efficiency')}</span>
            </div>
            <p className="text-lg font-bold text-sky-400 mt-1">
              {harvest.water_efficiency_kg_m3.toFixed(2)} kg/m³
            </p>
            <p className="text-[11px] text-slate-400">
              {t('harvest.water')}: {Math.round(harvest.water_used_m3).toLocaleString()} m³
            </p>
          </div>

          <div className="rounded-xl bg-slate-800/50 border border-slate-700/40 p-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <TrendingUp size={14} className="text-amber-400" />
              <span>{t('harvest.gross')}</span>
            </div>
            <p className="text-base font-bold text-slate-100 mt-1">
              {formatUZS(harvest.gross_income_uzs)}
            </p>
            <p className="text-[11px] text-slate-400">
              {t('harvest.costs')}: {formatUZS(harvest.total_costs_uzs)}
            </p>
          </div>

          <div className="rounded-xl bg-slate-800/50 border border-slate-700/40 p-3">
            <p className="text-xs text-slate-400">{t('harvest.profit')}</p>
            <p
              className={`text-base font-bold mt-1 ${
                harvest.net_profit_uzs >= 0 ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {formatUZS(harvest.net_profit_uzs)}
            </p>
            <p className="text-[11px] text-slate-400">2028 ROI</p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={resetSimulation}
            className="btn-primary inline-flex items-center gap-2 text-sm"
          >
            <RotateCcw size={15} />
            <span>{t('harvest.play_again')}</span>
          </button>
        </div>
      </GlassCard>

      <CropAdvisor harvest={harvest} />
    </div>
  );
};
