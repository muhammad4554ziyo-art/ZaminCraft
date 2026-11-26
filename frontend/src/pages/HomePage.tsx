// ============================================================
// pages/HomePage.tsx — Page 1: National Overview (/)
// Full interactive 3D Uzbekistan Choropleth + Hydrography Map,
// National Pasture Readiness KPIs & Direct Region Drill-Down.
// ============================================================
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Droplets,
  MapPin,
  Sprout,
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { LayerToggle } from '../components/map/LayerToggle';
import { UzbekistanMap3D } from '../components/map/UzbekistanMap3D';
import { CROP_ICON_MAP } from '../data/cropsCatalog';
import { REGIONS_AGRO_META } from '../data/regionsAgroMeta';
import { useGameStore } from '../stores/useGameStore';
import { getRegionName, translateGrazingStatus, useTranslation } from '../i18n';
import type { GrazingStatus, Region } from '../types';

function badgeVariant(status: GrazingStatus) {
  if (status === 'Tayyor') return 'emerald' as const;
  if (status === "O'rtacha") return 'amber' as const;
  return 'red' as const;
}

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { language, regions, activeLayer, setActiveLayer, setSelectedRegion } = useGameStore();
  const { t } = useTranslation(language);

  const optimalCount = regions.filter((r) => r.baseline_moisture_pct >= 42).length;
  const moderateCount = regions.filter(
    (r) => r.baseline_moisture_pct >= 32 && r.baseline_moisture_pct < 42
  ).length;
  const droughtCount = regions.filter((r) => r.baseline_moisture_pct < 32).length;
  const avgMoisture =
    regions.length > 0
      ? regions.reduce((sum, r) => sum + r.baseline_moisture_pct, 0) / regions.length
      : 36;

  const handleOpenRegion = (region: Region) => {
    setSelectedRegion(region);
    navigate(`/regions/${region.region_id}`);
  };

  return (
    <div className="space-y-4">
      {/* National Pasture & Hydrological KPI Ribbon */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <GlassCard padding="sm" className="flex items-center justify-between border-sky-400/25">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              {t('home.kpi_avg_moisture')}
            </p>
            <p className="text-2xl font-extrabold text-sky-400 mt-0.5 tabular-nums">
              {avgMoisture.toFixed(1)}%
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30">
            <Droplets size={20} className="text-sky-400" />
          </div>
        </GlassCard>

        <GlassCard padding="sm" className="flex items-center justify-between border-emerald-400/25">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              {t('home.kpi_optimal')}
            </p>
            <p className="text-2xl font-extrabold text-emerald-400 mt-0.5 tabular-nums">
              {optimalCount} <span className="text-xs font-normal text-slate-400">/ 13</span>
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/30">
            <CheckCircle2 size={20} className="text-emerald-400" />
          </div>
        </GlassCard>

        <GlassCard padding="sm" className="flex items-center justify-between border-amber-400/25">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              {t('home.kpi_moderate')}
            </p>
            <p className="text-2xl font-extrabold text-amber-400 mt-0.5 tabular-nums">
              {moderateCount} <span className="text-xs font-normal text-slate-400">/ 13</span>
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/30">
            <Sprout size={20} className="text-amber-400" />
          </div>
        </GlassCard>

        <GlassCard padding="sm" className="flex items-center justify-between border-red-400/25">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              {t('home.kpi_drought')}
            </p>
            <p className="text-2xl font-extrabold text-red-400 mt-0.5 tabular-nums">
              {droughtCount} <span className="text-xs font-normal text-slate-400">/ 13</span>
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/15 border border-red-400/30">
            <AlertTriangle size={20} className="text-red-400" />
          </div>
        </GlassCard>
      </div>

      {/* Main Split Stage: Left 3D Hydrographic Map + Right Quick Region Drill Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <section className="xl:col-span-8 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-950/75 backdrop-blur-xl border border-emerald-400/20 px-4 py-2.5">
            <div>
              <h2 className="text-sm font-bold text-slate-100">{t('map.title')}</h2>
              <p className="text-[11px] text-slate-400">{t('home.click_region_cta')}</p>
            </div>
            <LayerToggle
              activeLayer={activeLayer}
              onLayerChange={setActiveLayer}
              language={language}
            />
          </div>

          <div className="h-[460px] xl:h-[580px] rounded-2xl overflow-hidden border border-emerald-400/25 bg-slate-950/75 backdrop-blur-xl shadow-2xl">
            <UzbekistanMap3D onRegionSelect={handleOpenRegion} />
          </div>
        </section>

        <section className="xl:col-span-4 flex flex-col gap-2.5 max-h-[640px] overflow-y-auto pr-1 scrollbar-thin">
          <GlassCard padding="sm" className="sticky top-0 z-10 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
              <MapPin size={13} />
              {t('map.quick_select')} (13)
            </span>
            <span className="text-[11px] text-slate-400">{t('region.top_crops_title')}</span>
          </GlassCard>

          {regions.map((region) => {
            const topCrop = (region.top_crops ?? REGIONS_AGRO_META[region.region_id]?.top_crops)?.[0];
            return (
              <GlassCard
                key={region.region_id}
                padding="sm"
                hover
                onClick={() => handleOpenRegion(region)}
                className="flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-slate-100 truncate">
                      {getRegionName(region, language)}
                    </p>
                    <Badge variant={badgeVariant(region.grazing_status)} size="sm">
                      {translateGrazingStatus(region.grazing_status, t)}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-400 tabular-nums">
                    <span className="text-sky-300 font-mono">
                      💧 {region.baseline_moisture_pct.toFixed(1)}%
                    </span>
                    <span>NDVI {region.ndvi.toFixed(2)}</span>
                    {topCrop && (
                      <span className="text-emerald-300 truncate">
                        {CROP_ICON_MAP[topCrop.crop_id]} {t(`crops.${topCrop.crop_id}`)} ({topCrop.share_pct}%)
                      </span>
                    )}
                  </div>
                </div>
                <ArrowRight size={15} className="text-slate-500 flex-shrink-0" />
              </GlassCard>
            );
          })}
        </section>
      </div>
    </div>
  );
};
