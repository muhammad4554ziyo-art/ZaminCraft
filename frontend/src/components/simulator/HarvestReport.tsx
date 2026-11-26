// ============================================================
// components/simulator/HarvestReport.tsx
// Harvest KPI report + upgraded Recharts visualizations:
// 1. Seasonal soil moisture trajectory (with 28% drought line)
// 2. Crop yield & net profit comparison bar chart
// ============================================================
import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Area,
  Line,
  LabelList,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  BarChart3,
  Droplets,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Trophy,
  Wheat,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { GradeBadge } from '../ui/Badge';
import { CropAdvisor } from './CropAdvisor';
import { useGameStore } from '../../stores/useGameStore';
import { getDistrictById, getDistrictName } from '../../data/districtsMeta';
import { useTranslation, formatUZS, getRegionName } from '../../i18n';
import type { HarvestResult } from '../../types';

interface CustomChartItem {
  name?: string;
  value?: number;
  color?: string;
  dataKey?: string;
}

const GlassHarvestTooltip: React.FC<{
  active?: boolean;
  payload?: CustomChartItem[];
  label?: string;
  weekWord?: string;
  isBarChart?: boolean;
}> = ({ active, payload, label, weekWord, isBarChart }) => {
  if (!active || !payload?.length) return null;
  const heading = isBarChart ? label : `${weekWord ?? ''} ${label?.replace(/^W/i, '') ?? ''}`;
  return (
    <div className="bg-slate-950/95 border border-emerald-400/30 rounded-xl px-3 py-2 shadow-2xl backdrop-blur-xl space-y-1">
      <p className="text-[11px] font-semibold text-slate-200 border-b border-slate-800 pb-1">
        {heading}
      </p>
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 text-[11px] tabular-nums">
          <span className="flex items-center gap-1.5 text-slate-300">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color ?? '#10b981' }}
            />
            {entry.name}
          </span>
          <span className="font-mono font-bold text-slate-100">
            {Number(entry.value ?? 0).toFixed(1)}
            {isBarChart ? '' : '%'}
          </span>
        </div>
      ))}
    </div>
  );
};

interface HarvestReportProps {
  harvest: HarvestResult;
}

export const HarvestReport: React.FC<HarvestReportProps> = ({ harvest }) => {
  const { language, regions, simSession, resetSimulation } = useGameStore();
  const { t } = useTranslation(language);

  const region = regions.find((r) => r.region_id === harvest.region_id);
  const district = harvest.district_id ? getDistrictById(harvest.district_id) : undefined;
  const regionLabel = region ? getRegionName(region, language) : harvest.region_id;
  const locationLabel = district
    ? `${regionLabel} · ${getDistrictName(district, language)}`
    : regionLabel;

  const trajectoryData = useMemo(() => {
    const states = simSession?.weekly_states ?? [];
    return states.map((w) => ({
      week: `W${w.week}`,
      moisture: w.soil_moisture_pct,
      yield: w.yield_potential_pct,
    }));
  }, [simSession]);

  const comparisonData = useMemo(() => {
    const entries = [
      {
        cropId: harvest.crop_id,
        name: t(`crops.${harvest.crop_id}`),
        yieldSpha: Number(harvest.yield_sentner_per_ha.toFixed(1)),
        profitMln: Number((harvest.net_profit_uzs / 1_000_000).toFixed(2)),
        efficiency: Number(harvest.water_efficiency_kg_m3.toFixed(2)),
        isPlayer: true,
      },
      ...harvest.alternatives.map((alt) => ({
        cropId: alt.crop_id,
        name: alt.crop_name[language] ?? t(`crops.${alt.crop_id}`),
        yieldSpha: Number(alt.yield_sentner_per_ha.toFixed(1)),
        profitMln: Number((alt.net_profit_uzs / 1_000_000).toFixed(2)),
        efficiency: Number(alt.water_efficiency_kg_m3.toFixed(2)),
        isPlayer: false,
      })),
    ];
    return entries;
  }, [harvest, language, t]);

  return (
    <div className="space-y-4 animate-fade-in">
      <GlassCard className="space-y-4 border-emerald-400/25">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-500/30">
              <Trophy size={22} className="text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">{t('harvest.title')}</h2>
              <p className="text-xs text-slate-400">
                {locationLabel} · {t(`crops.${harvest.crop_id}`)} ({harvest.plot_size_ha} {t('unit.ha')}) ·{' '}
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

        {harvest.suitability_warning && (
          <div className="rounded-xl bg-red-500/15 border border-red-400/40 p-3 flex items-start gap-2.5">
            <AlertTriangle size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-red-300">
                {t('suitability.warning_title')} ({t(`crops.${harvest.crop_id}`)})
              </p>
              <p className="text-xs text-red-100/90 mt-0.5">
                {harvest.suitability_warning[language] ?? harvest.suitability_warning.uz}
              </p>
            </div>
          </div>
        )}

        {/* Summary KPI grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-slate-900/70 border border-slate-700/50 p-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <Wheat size={14} className="text-emerald-400" />
              <span>{t('harvest.yield')}</span>
            </div>
            <p className="text-lg font-bold text-slate-100 mt-1">
              {harvest.yield_sentner_per_ha.toFixed(1)} {t('unit.yield_spha')}
            </p>
            <p className="text-[11px] text-slate-400">
              {t('harvest.total_yield')}: {harvest.total_yield_sentner.toFixed(1)} s
            </p>
          </div>

          <div className="rounded-xl bg-slate-900/70 border border-slate-700/50 p-3">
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

          <div className="rounded-xl bg-slate-900/70 border border-slate-700/50 p-3">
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

          <div className="rounded-xl bg-slate-900/70 border border-slate-700/50 p-3">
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

      {/* Recharts Analytics Pair */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {trajectoryData.length > 0 && (
          <GlassCard className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Droplets size={15} className="text-sky-400" />
                <h3 className="text-xs font-semibold text-slate-100">
                  {t('harvest.trajectory_chart')}
                </h3>
              </div>
              <span className="text-[10px] text-red-400 font-medium">
                {t('sim.drought_threshold')}
              </span>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={trajectoryData}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="harvestMoistGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.38} />
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: '#94a3b8', fontSize: 10 }}
                    axisLine={false}
                  />
                  <Tooltip
                    content={<GlassHarvestTooltip weekWord={t('sim.week')} />}
                    cursor={{ stroke: '#34d399', strokeWidth: 1, strokeDasharray: '3 3' }}
                  />
                  <ReferenceLine
                    y={28}
                    stroke="#ef4444"
                    strokeDasharray="4 4"
                    strokeWidth={1.5}
                    label={{
                      value: '28%',
                      position: 'insideTopRight',
                      fill: '#f87171',
                      fontSize: 10,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="moisture"
                    name={`${t('sim.soil_moisture')} (%)`}
                    stroke="#38bdf8"
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                    fill="url(#harvestMoistGrad)"
                    activeDot={{ r: 4, fill: '#38bdf8', strokeWidth: 1, stroke: '#020617' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="yield"
                    name={`${t('sim.yield_potential')} (%)`}
                    stroke="#10b981"
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                    dot={false}
                    activeDot={{ r: 4, fill: '#10b981', strokeWidth: 1, stroke: '#020617' }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        )}

        <GlassCard className={`space-y-3 ${trajectoryData.length === 0 ? 'lg:col-span-2' : ''}`}>
          <div className="flex items-center gap-2">
            <BarChart3 size={15} className="text-emerald-400" />
            <h3 className="text-xs font-semibold text-slate-100">
              {t('harvest.comparison_chart')}
            </h3>
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={comparisonData}
                margin={{ top: 20, right: 8, left: -14, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} />
                <Tooltip
                  content={<GlassHarvestTooltip isBarChart />}
                  cursor={{ fill: 'rgba(16, 185, 129, 0.08)' }}
                />
                <Bar
                  dataKey="yieldSpha"
                  name={t('advisor.yield')}
                  radius={[6, 6, 0, 0]}
                >
                  <LabelList
                    dataKey="yieldSpha"
                    position="top"
                    fill="#cbd5e1"
                    fontSize={9}
                  />
                  {comparisonData.map((entry) => (
                    <Cell
                      key={entry.cropId}
                      fill={entry.isPlayer ? '#38bdf8' : '#10b981'}
                      fillOpacity={entry.isPlayer ? 0.95 : 0.72}
                    />
                  ))}
                </Bar>
                <Bar
                  dataKey="profitMln"
                  name={t('harvest.profit_mln')}
                  radius={[6, 6, 0, 0]}
                >
                  <LabelList
                    dataKey="profitMln"
                    position="top"
                    fill="#fcd34d"
                    fontSize={9}
                  />
                  {comparisonData.map((entry) => (
                    <Cell
                      key={`${entry.cropId}-profit`}
                      fill={entry.profitMln < 0 ? '#ef4444' : '#f59e0b'}
                      fillOpacity={0.85}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <CropAdvisor harvest={harvest} />
    </div>
  );
};
