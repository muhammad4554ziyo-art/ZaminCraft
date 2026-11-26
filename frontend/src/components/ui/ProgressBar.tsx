// ============================================================
// components/ui/ProgressBar.tsx
// ============================================================
import React from 'react';

interface ProgressBarProps {
  value: number; // 0-100
  max?: number;
  label?: string;
  showValue?: boolean;
  colorScheme?: 'moisture' | 'health' | 'yield' | 'stress' | 'custom';
  customColor?: string;
  height?: 'xs' | 'sm' | 'md';
  animated?: boolean;
  className?: string;
}

function getColor(scheme: string, value: number, customColor?: string): string {
  if (scheme === 'custom' && customColor) return customColor;
  if (scheme === 'moisture') {
    if (value < 30) return '#ef4444'; // red
    if (value < 60) return '#f59e0b'; // amber
    return '#10b981'; // emerald
  }
  if (scheme === 'health') {
    if (value < 40) return '#ef4444';
    if (value < 70) return '#f59e0b';
    return '#10b981';
  }
  if (scheme === 'yield') {
    if (value < 50) return '#f59e0b';
    if (value < 80) return '#38bdf8';
    return '#10b981';
  }
  if (scheme === 'stress') {
    // For water stress: low = good (green), high = bad (red)
    if (value > 70) return '#ef4444';
    if (value > 40) return '#f59e0b';
    return '#10b981';
  }
  return '#10b981';
}

const heightClasses = { xs: 'h-1', sm: 'h-1.5', md: 'h-2.5' };

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showValue = true,
  colorScheme = 'health',
  customColor,
  height = 'sm',
  animated = true,
  className = '',
}) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const color = getColor(colorScheme, pct, customColor);

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-xs text-slate-400">{label}</span>}
          {showValue && (
            <span className="text-xs font-medium text-slate-300">
              {value.toFixed(0)}{max !== 100 ? `/${max}` : '%'}
            </span>
          )}
        </div>
      )}
      <div className={`w-full bg-slate-700/50 rounded-full overflow-hidden ${heightClasses[height]}`}>
        <div
          className={`${heightClasses[height]} rounded-full ${animated ? 'transition-all duration-700 ease-out' : ''}`}
          style={{
            width: `${pct}%`,
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
      </div>
    </div>
  );
};
