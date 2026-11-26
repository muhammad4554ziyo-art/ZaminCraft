// ============================================================
// components/monitor/TrendChart.tsx
// Upgraded dark glassmorphic Recharts moisture/telemetry trend
// with 28% drought threshold indicator.
// ============================================================
import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import type { SatelliteLayer } from '../../types';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation } from '../../i18n';

interface TrendChartProps {
  data: number[];
  layer: SatelliteLayer;
  title?: string;
}

interface TooltipPayload {
  value: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string | number;
  unit: string;
  weekWord: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
  unit,
  weekWord,
}) => {
  if (!active || !payload?.length) return null;
  const val = Number(payload[0].value);
  const isDry = val < 28;
  return (
    <div className="bg-slate-950/95 border border-emerald-400/25 rounded-xl px-3 py-2 shadow-2xl backdrop-blur-xl">
      <p className="text-[11px] text-slate-400 mb-0.5">
        {weekWord} {label}
      </p>
      <p className={`text-sm font-bold ${isDry ? 'text-red-400' : 'text-emerald-400'}`}>
        {val.toFixed(1)} {unit}
      </p>
    </div>
  );
};

const layerConfig: Record<
  SatelliteLayer,
  { unit: string; min: number; max: number; color: string; gradientId: string }
> = {
  moisture: { unit: '%', min: 0, max: 100, color: '#38bdf8', gradientId: 'moistureGrad' },
  ndvi: { unit: '%', min: 0, max: 100, color: '#10b981', gradientId: 'ndviGrad' },
  ndwi: { unit: '%', min: 0, max: 100, color: '#0ea5e9', gradientId: 'ndwiGrad' },
  lst: { unit: '%', min: 0, max: 100, color: '#f97316', gradientId: 'lstGrad' },
};

export const TrendChart: React.FC<TrendChartProps> = ({ data, layer, title }) => {
  const { language } = useGameStore();
  const { t } = useTranslation(language);
  const config = layerConfig[layer];

  const chartData = data.map((val, idx) => ({
    week: idx + 1,
    value: val,
  }));

  const avg = data.length > 0 ? data.reduce((a, b) => a + b, 0) / data.length : 0;

  return (
    <div className="w-full">
      {title && <p className="text-xs text-slate-300 mb-2 font-medium">{title}</p>}
      <ResponsiveContainer width="100%" height={145}>
        <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={config.gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={config.color} stopOpacity={0.42} />
              <stop offset="95%" stopColor={config.color} stopOpacity={0.0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />

          <XAxis
            dataKey="week"
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `W${v}`}
          />

          <YAxis
            domain={[config.min, config.max]}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickCount={5}
          />

          <Tooltip
            content={<CustomTooltip unit={config.unit} weekWord={t('sim.week')} />}
            cursor={{ stroke: config.color, strokeWidth: 1, strokeDasharray: '3 3' }}
          />

          <ReferenceLine
            y={28}
            stroke="#ef4444"
            strokeDasharray="4 4"
            strokeOpacity={0.85}
            label={{
              value: '28%',
              position: 'insideTopRight',
              fill: '#f87171',
              fontSize: 10,
            }}
          />

          <ReferenceLine
            y={avg}
            stroke={config.color}
            strokeDasharray="4 4"
            strokeOpacity={0.35}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke={config.color}
            strokeWidth={2.5}
            strokeLinejoin="round"
            fill={`url(#${config.gradientId})`}
            dot={false}
            activeDot={{ r: 4.5, fill: config.color, strokeWidth: 1.5, stroke: '#020617' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
