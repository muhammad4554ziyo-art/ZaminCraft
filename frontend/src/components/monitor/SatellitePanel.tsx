// ============================================================
// components/monitor/SatellitePanel.tsx
// Step 3: District/Region Calibrated Open Satellite Telemetry
// (7.5 km district AOI vs 15 km region AOI with 30-min backend TTL cache)
// ============================================================
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Clock,
  Database,
  Droplets,
  Leaf,
  Satellite,
  Thermometer,
  Waves,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { MoistureGauge } from './MoistureGauge';
import { TrendChart } from './TrendChart';
import { fetchSatelliteData } from '../../api/client';
import { getDistrictName } from '../../data/districtsMeta';
import { useGameStore } from '../../stores/useGameStore';
import { getRegionName, useTranslation } from '../../i18n';
import type { SatelliteLayer } from '../../types';

export const SatellitePanel: React.FC = () => {
  const { language, selectedRegion, selectedDistrict, activeLayer, setActiveLayer } =
    useGameStore();
  const { t } = useTranslation(language);

  const { data: satData, isLoading } = useQuery({
    queryKey: ['satellite', selectedRegion?.region_id, selectedDistrict?.id ?? '__all__', activeLayer],
    queryFn: () =>
      fetchSatelliteData(selectedRegion!.region_id, activeLayer, selectedDistrict?.id),
    enabled: Boolean(selectedRegion?.region_id),
    staleTime: 5 * 60 * 1000,
  });

  if (!selectedRegion) {
    return (
      <GlassCard className="flex items-center justify-center min-h-[240px]">
        <div className="text-center space-y-2">
          <Satellite size={32} className="text-slate-600 mx-auto" />
          <p className="text-sm text-slate-400">{t('satellite.select_region')}</p>
        </div>
      </GlassCard>
    );
  }

  const dist = selectedDistrict;
  const effMoisture = dist ? dist.soil_moisture_pct : selectedRegion.baseline_moisture_pct;
  const effNdvi = dist ? dist.ndvi : selectedRegion.ndvi;
  const effNdwi = dist ? dist.ndwi : selectedRegion.ndwi;
  const effLst = dist ? dist.surface_temp_c : selectedRegion.lst_celsius;

  const sourceLabel = (src?: string) => {
    if (src === 'gee') return t('satellite.gee');
    if (src === 'planetary_computer') return t('satellite.planetary_computer');
    return t('satellite.offline');
  };

  const quickMetrics: Array<{
    layer: SatelliteLayer;
    label: string;
    value: string;
    icon: React.ReactNode;
    accent: string;
  }> = [
    {
      layer: 'moisture',
      label: t('layer.moisture'),
      value: `${effMoisture.toFixed(1)}%`,
      icon: <Droplets size={14} className="text-sky-400" />,
      accent: 'border-sky-500/40 bg-sky-500/10',
    },
    {
      layer: 'ndvi',
      label: 'NDVI',
      value: effNdvi.toFixed(2),
      icon: <Leaf size={14} className="text-emerald-400" />,
      accent: 'border-emerald-500/40 bg-emerald-500/10',
    },
    {
      layer: 'ndwi',
      label: 'NDWI',
      value: effNdwi.toFixed(2),
      icon: <Waves size={14} className="text-blue-400" />,
      accent: 'border-blue-500/40 bg-blue-500/10',
    },
    {
      layer: 'lst',
      label: 'LST',
      value: `${effLst.toFixed(1)}°C`,
      icon: <Thermometer size={14} className="text-orange-400" />,
      accent: 'border-orange-500/40 bg-orange-500/10',
    },
  ];

  const rawVal =
    satData?.value ??
    (activeLayer === 'moisture'
      ? effMoisture
      : activeLayer === 'ndvi'
      ? effNdvi
      : activeLayer === 'ndwi'
      ? effNdwi
      : effLst);

  const gaugeValue =
    activeLayer === 'moisture'
      ? rawVal
      : activeLayer === 'ndvi'
      ? rawVal * 100
      : activeLayer === 'ndwi'
      ? (rawVal + 1) * 50
      : Math.min(100, Math.max(0, (rawVal / 45) * 100));

  const gaugeDisplayValue =
    activeLayer === 'moisture' || activeLayer === 'lst'
      ? rawVal.toFixed(1)
      : rawVal.toFixed(2);

  const gaugeDisplayUnit =
    activeLayer === 'moisture'
      ? '%'
      : activeLayer === 'lst'
      ? '°C'
      : 'index';

  const headingTarget = dist
    ? `${getRegionName(selectedRegion, language)} · ${getDistrictName(dist, language)}`
    : getRegionName(selectedRegion, language);

  return (
    <GlassCard className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Satellite size={17} className="text-emerald-400 flex-shrink-0" />
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-slate-100 truncate">
              {t('satellite.title')} — {headingTarget}
            </h2>
            <p className="text-[11px] text-slate-400 truncate">
              {t(`layer.desc.${activeLayer}`)} ·{' '}
              <span className="text-sky-400">
                {dist ? t('district.aoi_district') : t('district.aoi_region')}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="sky" size="sm">
            <Database size={11} />
            <span>{sourceLabel(satData?.source)}</span>
          </Badge>
          {satData?.timestamp && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-slate-500">
              <Clock size={10} />
              {new Date(satData.timestamp).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>

      {/* 4 interactive telemetry summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {quickMetrics.map((m) => {
          const isActive = activeLayer === m.layer;
          return (
            <button
              key={m.layer}
              type="button"
              onClick={() => setActiveLayer(m.layer)}
              className={`rounded-xl border p-2.5 text-left transition-all ${
                isActive
                  ? `${m.accent} shadow-sm`
                  : 'border-slate-700/40 bg-slate-800/40 hover:bg-slate-800/70'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-400 truncate">{m.label}</span>
                {m.icon}
              </div>
              <p className="text-base font-bold text-slate-100 mt-1 tabular-nums">{m.value}</p>
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-8 text-xs text-slate-400">
          {t('satellite.loading')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-4 flex justify-center">
            <MoistureGauge
              value={gaugeValue}
              displayValue={gaugeDisplayValue}
              unit={gaugeDisplayUnit}
              label={t(`layer.${activeLayer}`)}
              size={156}
            />
          </div>
          <div className="md:col-span-8">
            <TrendChart
              data={satData?.weekly_trend ?? selectedRegion.weekly_trend_12w}
              layer={activeLayer}
              title={t('satellite.trend')}
            />
          </div>
        </div>
      )}
    </GlassCard>
  );
};
