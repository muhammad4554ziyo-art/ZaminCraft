// ============================================================
// components/monitor/MoistureGauge.tsx
// ============================================================
import React, { useEffect, useState } from 'react';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation } from '../../i18n';

interface MoistureGaugeProps {
  value: number; // 0-100
  displayValue?: string;
  unit?: string;
  label?: string;
  size?: number;
}

function getGaugeColor(pct: number): string {
  if (pct < 30) return '#ef4444';
  if (pct < 60) return '#f59e0b';
  return '#10b981';
}

function getGaugeGradientColors(pct: number): [string, string] {
  if (pct < 30) return ['#ef4444', '#b91c1c'];
  if (pct < 60) return ['#f59e0b', '#d97706'];
  return ['#10b981', '#059669'];
}

export const MoistureGauge: React.FC<MoistureGaugeProps> = ({
  value,
  displayValue,
  unit = '%',
  label,
  size = 160,
}) => {
  const { language } = useGameStore();
  const { t } = useTranslation(language);
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 80);
    return () => clearTimeout(timer);
  }, [value]);

  const pct = Math.min(100, Math.max(0, animatedValue));
  const color = getGaugeColor(pct);
  const [colorStart, colorEnd] = getGaugeGradientColors(pct);

  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 16;
  const strokeWidth = 10;
  const circumference = Math.PI * radius;
  const filled = (pct / 100) * circumference;

  const displayLabel = label ?? t('layer.moisture');
  const gradientId = `gaugeGrad-${displayLabel.replace(/[^a-zA-Z0-9]/g, '')}`;
  const statusText =
    pct < 30 ? t('gauge.dry') : pct < 60 ? t('gauge.normal') : t('gauge.moist');

  return (
    <div className="flex flex-col items-center gap-1" style={{ width: size }}>
      <div className="relative" style={{ width: size, height: size / 2 + 20 }}>
        <svg
          width={size}
          height={size / 2 + 24}
          viewBox={`0 0 ${size} ${size / 2 + 24}`}
          overflow="visible"
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colorStart} />
              <stop offset="100%" stopColor={colorEnd} />
            </linearGradient>
          </defs>

          <path
            d={`M ${cx - radius},${cy} A ${radius},${radius} 0 0 1 ${cx + radius},${cy}`}
            fill="none"
            stroke="#1e293b"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          <path
            d={`M ${cx - radius},${cy} A ${radius},${radius} 0 0 1 ${cx + radius},${cy}`}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${filled} ${circumference}`}
            style={{
              transition: 'stroke-dasharray 0.9s cubic-bezier(0.4, 0, 0.2, 1)',
              filter: `drop-shadow(0 0 8px ${color}66)`,
            }}
          />

          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={size * 0.18}
            fontWeight="700"
            fontFamily="Inter, sans-serif"
            fill={color}
          >
            {displayValue ?? pct.toFixed(1)}
          </text>

          <text
            x={cx}
            y={cy + size * 0.13}
            textAnchor="middle"
            fontSize={size * 0.1}
            fontFamily="Inter, sans-serif"
            fill="#64748b"
          >
            {unit}
          </text>
        </svg>
      </div>

      <p className="text-xs text-slate-300 font-medium text-center -mt-1">{displayLabel}</p>

      <div
        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium"
        style={{
          backgroundColor: `${color}20`,
          color,
          border: `1px solid ${color}40`,
        }}
      >
        <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ backgroundColor: color }} />
        {statusText}
      </div>
    </div>
  );
};
