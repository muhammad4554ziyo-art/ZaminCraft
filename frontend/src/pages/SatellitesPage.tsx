// ============================================================
// pages/SatellitesPage.tsx — /satellites
// Earth Observation Satellites & Multi-Region Telemetry Hub
// ============================================================
import React from 'react';
import { Radio, Satellite } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { DistrictSelector } from '../components/DistrictSelector';
import { SatellitePanel } from '../components/monitor/SatellitePanel';
import { useGameStore } from '../stores/useGameStore';
import { getRegionName, useTranslation } from '../i18n';

export const SatellitesPage: React.FC = () => {
  const { language, regions, selectedRegion, setSelectedRegion } = useGameStore();
  const { t } = useTranslation(language);

  const sensors = [
    {
      name: 'Sentinel-1 SAR',
      band: 'C-band Microwave (10m)',
      metric: t('layer.moisture'),
      badge: 'sky' as const,
    },
    {
      name: 'Sentinel-2 L2A MSI',
      band: 'Bands B3 / B4 / B8 (10m)',
      metric: 'NDVI & NDWI',
      badge: 'emerald' as const,
    },
    {
      name: 'Landsat 8/9 TIRS',
      band: 'Thermal IR Band 10 (30m–100m)',
      metric: t('layer.lst'),
      badge: 'amber' as const,
    },
  ];

  return (
    <div className="space-y-4">
      <GlassCard className="flex flex-wrap items-center justify-between gap-3 border-sky-400/25">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 border border-sky-400/35">
            <Satellite size={20} className="text-sky-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">{t('sat.hub_title')}</h2>
            <p className="text-xs text-slate-400 mt-0.5">{t('sat.hub_subtitle')}</p>
          </div>
        </div>
        <Badge variant="sky" pulse>
          <Radio size={11} />
          <span>TTL = 1800s</span>
        </Badge>
      </GlassCard>

      {/* Constellation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {sensors.map((s) => (
          <GlassCard key={s.name} padding="sm" className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-100">{s.name}</span>
              <Badge variant={s.badge} size="sm">{s.metric}</Badge>
            </div>
            <p className="text-[11px] text-slate-400">{s.band}</p>
          </GlassCard>
        ))}
      </div>

      {/* Region quick switcher + District drill-down + Live SatellitePanel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <section className="xl:col-span-5 space-y-4">
          <GlassCard className="space-y-2.5">
            <p className="text-xs font-bold text-slate-200">{t('map.select_region')}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {regions.map((reg) => {
                const active = selectedRegion?.region_id === reg.region_id;
                return (
                  <button
                    key={reg.region_id}
                    type="button"
                    onClick={() => setSelectedRegion(reg)}
                    className={`rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition-colors truncate ${
                      active
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-slate-700/50 bg-slate-900/60 text-slate-300 hover:bg-slate-800/80'
                    }`}
                  >
                    {getRegionName(reg, language)}
                  </button>
                );
              })}
            </div>
          </GlassCard>

          <DistrictSelector />
        </section>

        <section className="xl:col-span-7">
          <SatellitePanel />
        </section>
      </div>
    </div>
  );
};
