// ============================================================
// components/monitor/AdvisoryCard.tsx
// ============================================================
import React from 'react';
import {
  Droplets,
  Thermometer,
  Cloud,
  Mountain,
  MapPin,
  FlaskConical,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
  Leaf,
  Gamepad2,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation, getRegionName, translateGrazingStatus, translateSoilType } from '../../i18n';
import type { GrazingStatus } from '../../types';

function grazingBadgeVariant(status: GrazingStatus) {
  if (status === 'Tayyor')
    return { variant: 'emerald' as const, icon: <CheckCircle size={12} /> };
  if (status === "O'rtacha")
    return { variant: 'amber' as const, icon: <AlertCircle size={12} /> };
  return { variant: 'red' as const, icon: <AlertTriangle size={12} /> };
}

export const AdvisoryCard: React.FC = () => {
  const { language, selectedRegion, setMode, resetSimulation } = useGameStore();
  const { t } = useTranslation(language);

  if (!selectedRegion) {
    return (
      <GlassCard className="flex items-center justify-center min-h-[180px]">
        <div className="text-center space-y-2">
          <MapPin size={28} className="text-slate-600 mx-auto" />
          <p className="text-slate-400 text-sm">{t('advisory.no_region')}</p>
        </div>
      </GlassCard>
    );
  }

  const region = selectedRegion;
  const { variant, icon } = grazingBadgeVariant(region.grazing_status);
  const advisoryText = region.grazing_description[language] ?? region.grazing_description.uz;
  const waterTip = region.water_saving_tips[language] ?? region.water_saving_tips.uz;

  const stats = [
    {
      icon: <Droplets size={14} className="text-sky-400" />,
      label: t('advisory.et0'),
      value: `${region.et0_mm_per_day.toFixed(1)} ${t('unit.mm_per_day')}`,
    },
    {
      icon: <Cloud size={14} className="text-blue-400" />,
      label: t('advisory.precip'),
      value: `${region.annual_precip_mm} mm`,
    },
    {
      icon: <Thermometer size={14} className="text-orange-400" />,
      label: 'LST',
      value: `${region.lst_celsius.toFixed(1)}°C`,
    },
    {
      icon: <Mountain size={14} className="text-slate-400" />,
      label: t('advisory.elevation'),
      value: `${region.elevation_m} m`,
    },
    {
      icon: <FlaskConical size={14} className="text-violet-400" />,
      label: t('advisory.soil'),
      value: translateSoilType(region.soil_type, t),
    },
    {
      icon: <Leaf size={14} className="text-emerald-400" />,
      label: 'NDVI',
      value: region.ndvi.toFixed(2),
    },
  ];

  const handleLaunchSim = () => {
    resetSimulation();
    setMode('simulator');
  };

  return (
    <GlassCard className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">
            {t('advisory.title')} — {getRegionName(region, language)}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {region.area_km2.toLocaleString()} km² · {region.center_lat.toFixed(2)}°N,{' '}
            {region.center_lon.toFixed(2)}°E
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={variant} size="sm">
            {icon}
            <span>{translateGrazingStatus(region.grazing_status, t)}</span>
          </Badge>
          <button
            type="button"
            onClick={handleLaunchSim}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 px-2.5 py-1 text-xs font-medium text-white transition-colors"
          >
            <Gamepad2 size={13} />
            <span>{t('nav.simulator')}</span>
          </button>
        </div>
      </div>

      {advisoryText && (
        <div className="rounded-lg bg-slate-800/60 border border-slate-700/40 p-3">
          <p className="text-xs text-slate-300 leading-relaxed">{advisoryText}</p>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="flex items-start gap-2 rounded-lg bg-slate-800/40 border border-slate-700/30 p-2.5"
          >
            <div className="mt-0.5">{stat.icon}</div>
            <div className="min-w-0">
              <p className="text-[10px] text-slate-400 leading-none">{stat.label}</p>
              <p className="text-xs font-semibold text-slate-100 mt-1 truncate">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {waterTip && (
        <div className="rounded-lg bg-sky-500/10 border border-sky-500/25 p-3">
          <div className="flex items-start gap-2">
            <Droplets size={14} className="text-sky-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-[11px] font-semibold text-sky-400 mb-1">
                {t('advisory.water_tips')}
              </p>
              <p className="text-xs text-sky-200/90 leading-relaxed">{waterTip}</p>
            </div>
          </div>
        </div>
      )}
    </GlassCard>
  );
};
