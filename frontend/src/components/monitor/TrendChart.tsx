// ============================================================
// components/monitor/TrendChart.tsx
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
  return (
    <div className="bg-slate-900/95 border border-slate-600/60 rounded-lg px-3 py-2 shadow-xl backdrop-blur-sm">
      <p className="text-xs text-slate-400 mb-0.5">
        {weekWord} {label}
      </p>
      <p className="text-sm font-semibold text-emerald-400">
        {Number(payload[0].value).toFixed(1)} {unit}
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
  ndwi: { unit: '%', min: 0, max: 100, color: '#3b82f6', gradientId: 'ndwiGrad' },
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
      {title && <p className="text-xs text-slate-400 mb-2 font-medium">{title}</p>}
      <ResponsiveContainer width="100%" height={135}>
        <AreaChart data={chartData} margin={{ top: 4, right: 6, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={config.gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={config.color} stopOpacity={0.4} />
              <stop offset="95%" stopColor={config.color} stopOpacity={0.0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />

          <XAxis
            dataKey="week"
            tick={{ fill: '#64748b', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `W${v}`}
          />

          <YAxis
            domain={[config.min, config.max]}
            tick={{ fill: '#64748b', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickCount={4}
          />

          <Tooltip
            content={<CustomTooltip unit={config.unit} weekWord={t('sim.week')} />}
            cursor={{ stroke: config.color, strokeWidth: 1, strokeDasharray: '3 3' }}
          />

          <ReferenceLine
            y={avg}
            stroke={config.color}
            strokeDasharray="4 4"
            strokeOpacity={0.4}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke={config.color}
            strokeWidth={2}
            fill={`url(#${config.gradientId})`}
            dot={false}
            activeDot={{ r: 4, fill: config.color, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
