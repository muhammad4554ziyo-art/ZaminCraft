// ============================================================
// pages/RegionsIndexPage.tsx — /regions
// Dedicated Gallery of Uzbekistan's 12 Regions + Karakalpakstan
// ============================================================
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Droplets, Leaf, MapPin } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { CROP_ICON_MAP } from '../data/cropsCatalog';
import { getDistrictsByRegion } from '../data/districtsMeta';
import { REGIONS_AGRO_META } from '../data/regionsAgroMeta';
import { useGameStore } from '../stores/useGameStore';
import {
  getRegionName,
  translateGrazingStatus,
  translateSoilType,
  useTranslation,
} from '../i18n';
import type { GrazingStatus } from '../types';

function grazingVariant(s: GrazingStatus) {
  if (s === 'Tayyor') return 'emerald' as const;
  if (s === "O'rtacha") return 'amber' as const;
  return 'red' as const;
}

export const RegionsIndexPage: React.FC = () => {
  const navigate = useNavigate();
  const { language, regions, setSelectedRegion } = useGameStore();
  const { t } = useTranslation(language);

  return (
    <div className="space-y-4">
      <GlassCard className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-400/35">
            <MapPin size={18} className="text-emerald-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">{t('nav.regions')}</h2>
            <p className="text-xs text-slate-400">{t('home.click_region_cta')}</p>
          </div>
        </div>
        <Badge variant="emerald">{regions.length} {t('map.regions_loaded')}</Badge>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {regions.map((region) => {
          const agro = REGIONS_AGRO_META[region.region_id];
          const topCrops = (region.top_crops ?? agro?.top_crops ?? []).slice(0, 3);
          const excluded = region.excluded_crops ?? agro?.excluded_crops ?? [];
          const distCount = getDistrictsByRegion(region.region_id).length;

          return (
            <GlassCard
              key={region.region_id}
              hover
              onClick={() => {
                setSelectedRegion(region);
                navigate(`/regions/${region.region_id}`);
              }}
              className="flex flex-col justify-between space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-100">
                    {getRegionName(region, language)}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {region.area_km2.toLocaleString()} km² · {translateSoilType(region.soil_type, t)}
                  </p>
                </div>
                <Badge variant={grazingVariant(region.grazing_status)} size="sm">
                  {translateGrazingStatus(region.grazing_status, t)}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center rounded-xl bg-slate-900/60 border border-slate-800 p-2">
                <div>
                  <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                    <Droplets size={10} className="text-sky-400" /> Moisture
                  </p>
                  <p className="text-xs font-bold text-sky-300 tabular-nums mt-0.5">
                    {region.baseline_moisture_pct.toFixed(0)}%
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                    <Leaf size={10} className="text-emerald-400" /> NDVI
                  </p>
                  <p className="text-xs font-bold text-emerald-300 tabular-nums mt-0.5">
                    {region.ndvi.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                    <Compass size={10} className="text-amber-400" /> {t('district.label')}
                  </p>
                  <p className="text-xs font-bold text-amber-300 tabular-nums mt-0.5">
                    {distCount}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {topCrops.map((tc) => (
                  <span
                    key={tc.crop_id}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 border border-emerald-400/25 px-2 py-0.5 text-[10px] text-emerald-200"
                  >
                    <span>{CROP_ICON_MAP[tc.crop_id]}</span>
                    <span>{t(`crops.${tc.crop_id}`)}</span>
                    <span className="font-mono text-emerald-400">{tc.share_pct}%</span>
                  </span>
                ))}
                {excluded.map((ec) => (
                  <span
                    key={ec.crop_id}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-500/10 border border-red-400/25 px-2 py-0.5 text-[10px] text-red-300"
                  >
                    ✕ {t(`crops.${ec.crop_id}`)}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-end text-xs font-semibold text-emerald-400 pt-1 border-t border-slate-800/70">
                <span className="inline-flex items-center gap-1">
                  {t('region.open_district')} <ArrowRight size={13} />
                </span>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};
