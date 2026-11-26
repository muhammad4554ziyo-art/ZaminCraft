// ============================================================
// components/simulator/WeeklyReport.tsx
// Upgraded Recharts seasonal soil moisture trajectory (with 28%
// drought threshold line) + dark glassmorphic tooltips.
// ============================================================
import React from 'react';
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { AlertTriangle, CheckCircle2, Droplets, Activity, Sprout } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { ProgressBar } from '../ui/ProgressBar';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation, translateCropStage } from '../../i18n';
import type { WeeklyState } from '../../types';

interface TrajectoryTooltipItem {
  name?: string;
  value?: number;
  color?: string;
}

interface TrajectoryTooltipProps {
  active?: boolean;
  payload?: TrajectoryTooltipItem[];
  label?: string;
  weekWord: string;
}

const GlassTrajectoryTooltip: React.FC<TrajectoryTooltipProps> = ({
  active,
  payload,
  label,
  weekWord,
}) => {
  if (!active || !payload?.length) return null;
  const weekNum = label?.replace(/^W/i, '') ?? label;
  return (
    <div className="bg-slate-950/95 border border-emerald-400/30 rounded-xl px-3 py-2 shadow-2xl backdrop-blur-xl space-y-1">
      <p className="text-[11px] font-semibold text-slate-300 border-b border-slate-800 pb-1">
        {weekWord} {weekNum}
      </p>
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 text-[11px] tabular-nums">
          <span className="flex items-center gap-1.5 text-slate-300">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color ?? '#38bdf8' }}
            />
            {entry.name}
          </span>
          <span className="font-mono font-bold text-slate-100">
            {Number(entry.value ?? 0).toFixed(1)}%
          </span>
        </div>
      ))}
    </div>
  );
};

interface WeeklyReportProps {
  weeklyStates: WeeklyState[];
}

export const WeeklyReport: React.FC<WeeklyReportProps> = ({ weeklyStates }) => {
  const { language } = useGameStore();
  const { t } = useTranslation(language);

  const latest = weeklyStates[weeklyStates.length - 1];
  if (!latest) return null;

  const chartData = weeklyStates.map((w) => ({
    week: `W${w.week}`,
    moisture: w.soil_moisture_pct,
    yield: w.yield_potential_pct,
  }));

  return (
    <GlassCard className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-emerald-400" />
          <h3 className="text-sm font-semibold text-slate-100">
            {t('sim.week')} {latest.week} — {translateCropStage(latest.crop_stage, t)}
          </h3>
        </div>
        <span className="text-xs font-mono text-slate-400">
          Kc={latest.kc.toFixed(2)} · Ks={latest.water_stress_coef.toFixed(2)}
        </span>
      </div>

      {/* Key weekly agronomic indicators */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-lg bg-slate-900/70 border border-slate-700/50 p-2.5">
          <p className="text-[10px] text-slate-400">{t('sim.soil_moisture')}</p>
          <p
            className={`text-sm font-bold mt-0.5 ${
              latest.soil_moisture_pct < 28 ? 'text-red-400' : 'text-sky-400'
            }`}
          >
            {latest.soil_moisture_pct.toFixed(1)}%
          </p>
        </div>
        <div className="rounded-lg bg-slate-900/70 border border-slate-700/50 p-2.5">
          <p className="text-[10px] text-slate-400">{t('sim.etc')}</p>
          <p className="text-sm font-bold text-amber-400 mt-0.5">
            {latest.etc_mm.toFixed(1)} mm
          </p>
        </div>
        <div className="rounded-lg bg-slate-900/70 border border-slate-700/50 p-2.5">
          <p className="text-[10px] text-slate-400">{t('sim.et0')}</p>
          <p className="text-sm font-bold text-slate-200 mt-0.5">
            {latest.et0_mm.toFixed(1)} mm
          </p>
        </div>
        <div className="rounded-lg bg-slate-900/70 border border-slate-700/50 p-2.5">
          <p className="text-[10px] text-slate-400">{t('sim.yield_potential')}</p>
          <p className="text-sm font-bold text-emerald-400 mt-0.5">
            {latest.yield_potential_pct.toFixed(1)}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <ProgressBar
          value={latest.health_score}
          label={t('sim.health')}
          colorScheme="health"
          height="sm"
        />
        <ProgressBar
          value={latest.yield_potential_pct}
          label={t('sim.yield_potential')}
          colorScheme="yield"
          height="sm"
        />
      </div>

      {/* Season trajectory chart with 28% drought threshold */}
      {chartData.length >= 1 && (
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>{t('harvest.trajectory_chart')}</span>
            <span className="text-red-400 font-medium">{t('sim.drought_threshold')}</span>
          </div>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="weeklyMoistGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.42} />
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="weeklyYieldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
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
                  content={<GlassTrajectoryTooltip weekWord={t('sim.week')} />}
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
                  fill="url(#weeklyMoistGrad)"
                  dot={chartData.length < 4}
                  activeDot={{ r: 4, fill: '#38bdf8', strokeWidth: 1, stroke: '#020617' }}
                />
                <Line
                  type="monotone"
                  dataKey="yield"
                  name={`${t('sim.yield_potential')} (%)`}
                  stroke="#10b981"
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  dot={chartData.length < 4}
                  activeDot={{ r: 4, fill: '#10b981', strokeWidth: 1, stroke: '#020617' }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Agronomic warnings */}
      <div className="rounded-lg bg-slate-900/60 border border-slate-700/50 p-3">
        <p className="text-[11px] font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
          {latest.warnings.length > 0 ? (
            <AlertTriangle size={13} className="text-amber-400" />
          ) : (
            <CheckCircle2 size={13} className="text-emerald-400" />
          )}
          {t('sim.warnings')}
        </p>

        {latest.warnings.length === 0 ? (
          <p className="text-xs text-emerald-400/90 flex items-center gap-1.5">
            <Sprout size={12} />
            <span>{t('sim.no_warnings')}</span>
          </p>
        ) : (
          <ul className="space-y-1">
            {latest.warnings.map((code) => (
              <li key={code} className="text-xs text-amber-300 flex items-start gap-1.5">
                <Droplets size={12} className="mt-0.5 flex-shrink-0 text-amber-400" />
                <span>{t(`warning.${code}`)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </GlassCard>
  );
};
