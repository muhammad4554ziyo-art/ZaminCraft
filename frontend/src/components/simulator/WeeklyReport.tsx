// ============================================================
// components/simulator/WeeklyReport.tsx
// ============================================================
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { AlertTriangle, CheckCircle2, Droplets, Activity, Sprout } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { ProgressBar } from '../ui/ProgressBar';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation, translateCropStage } from '../../i18n';
import type { WeeklyState } from '../../types';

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
        <div className="rounded-lg bg-slate-800/40 border border-slate-700/40 p-2.5">
          <p className="text-[10px] text-slate-400">{t('sim.soil_moisture')}</p>
          <p className="text-sm font-bold text-sky-400 mt-0.5">
            {latest.soil_moisture_pct.toFixed(1)}%
          </p>
        </div>
        <div className="rounded-lg bg-slate-800/40 border border-slate-700/40 p-2.5">
          <p className="text-[10px] text-slate-400">{t('sim.etc')}</p>
          <p className="text-sm font-bold text-amber-400 mt-0.5">
            {latest.etc_mm.toFixed(1)} mm
          </p>
        </div>
        <div className="rounded-lg bg-slate-800/40 border border-slate-700/40 p-2.5">
          <p className="text-[10px] text-slate-400">{t('sim.et0')}</p>
          <p className="text-sm font-bold text-slate-200 mt-0.5">
            {latest.et0_mm.toFixed(1)} mm
          </p>
        </div>
        <div className="rounded-lg bg-slate-800/40 border border-slate-700/40 p-2.5">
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

      {/* Season trajectory mini chart */}
      {chartData.length > 1 && (
        <div className="h-32 w-full pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 4, right: 6, left: -22, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="week" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
              />
              <Line
                type="monotone"
                dataKey="moisture"
                name={t('sim.soil_moisture')}
                stroke="#38bdf8"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="yield"
                name={t('sim.yield_potential')}
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Agronomic warnings */}
      <div className="rounded-lg bg-slate-800/40 border border-slate-700/40 p-3">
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
