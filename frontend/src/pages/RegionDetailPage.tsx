// ============================================================
// pages/RegionDetailPage.tsx — Page 2: /regions/:regionId
// Dedicated Region Dashboard: Soil Profile, Satellite Telemetry,
// Statistical Top Crops vs Excluded Crops, and District Cards Grid.
// ============================================================
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  Droplets,
  Gamepad2,
  MapPin,
  Mountain,
  Sprout,
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { UzbekistanMap3D } from '../components/map/UzbekistanMap3D';
import { SatellitePanel } from '../components/monitor/SatellitePanel';
import { fetchRegionDetail, fetchRegionDistricts } from '../api/client';
import { CROP_ICON_MAP } from '../data/cropsCatalog';
import { getDistrictName, getDistrictsByRegion } from '../data/districtsMeta';
import { REGIONS_AGRO_META } from '../data/regionsAgroMeta';
import { useGameStore } from '../stores/useGameStore';
import {
  getRegionName,
  translateGrazingStatus,
  translateSoilType,
  useTranslation,
} from '../i18n';
import type { District, GrazingStatus } from '../types';

function grazingVariant(s: GrazingStatus) {
  if (s === 'Tayyor') return 'emerald' as const;
  if (s === "O'rtacha") return 'amber' as const;
  return 'red' as const;
}

export const RegionDetailPage: React.FC = () => {
  const { regionId } = useParams<{ regionId: string }>();
  const navigate = useNavigate();
  const {
    language,
    regions,
    selectedRegion,
    setSelectedRegion,
    setSelectedDistrict,
    resetSimulation,
    setMode,
  } = useGameStore();
  const { t } = useTranslation(language);

  const fallbackRegion = regions.find((r) => r.region_id === regionId);

  const { data: fetchedRegion } = useQuery({
    queryKey: ['regionDetail', regionId, language],
    queryFn: () => fetchRegionDetail(regionId!),
    enabled: Boolean(regionId),
    staleTime: 10 * 60 * 1000,
    placeholderData: fallbackRegion,
  });

  const activeRegion = fetchedRegion ?? fallbackRegion;

  const fallbackDistricts = regionId ? getDistrictsByRegion(regionId) : [];
  const { data: fetchedDistricts } = useQuery({
    queryKey: ['districts', regionId, language],
    queryFn: () => fetchRegionDistricts(regionId!, language),
    enabled: Boolean(regionId),
    staleTime: 10 * 60 * 1000,
    placeholderData: fallbackDistricts,
  });

  const districts: District[] =
    fetchedDistricts && fetchedDistricts.length > 0 ? fetchedDistricts : fallbackDistricts;

  useEffect(() => {
    if (activeRegion && selectedRegion?.region_id !== activeRegion.region_id) {
      setSelectedRegion(activeRegion);
    }
  }, [activeRegion, selectedRegion?.region_id, setSelectedRegion]);

  if (!activeRegion || !regionId) {
    return (
      <GlassCard className="p-8 text-center text-sm text-slate-400">
        {t('map.loading')}
      </GlassCard>
    );
  }

  const agroMeta = REGIONS_AGRO_META[regionId];
  const topCrops = activeRegion.top_crops ?? agroMeta?.top_crops ?? [];
  const excludedCrops = activeRegion.excluded_crops ?? agroMeta?.excluded_crops ?? [];

  const handleOpenDistrict = (d: District) => {
    setSelectedDistrict(d);
    navigate(`/regions/${regionId}/districts/${d.id}`);
  };

  return (
    <div className="space-y-4">
      {/* Regional Header Banner */}
      <GlassCard className="flex flex-wrap items-center justify-between gap-4 border-emerald-400/25">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-400/35">
            <MapPin size={22} className="text-emerald-400" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-extrabold text-slate-100">
                {getRegionName(activeRegion, language)}
              </h2>
              <Badge variant={grazingVariant(activeRegion.grazing_status)}>
                {translateGrazingStatus(activeRegion.grazing_status, t)}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1 tabular-nums">
              <span>{activeRegion.area_km2.toLocaleString()} km²</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Mountain size={12} /> {activeRegion.elevation_m} m
              </span>
              <span>·</span>
              <span>
                {t('advisory.soil')}: <strong className="text-slate-200">{translateSoilType(activeRegion.soil_type, t)}</strong>
              </span>
              <span>·</span>
              <span className="text-sky-300">
                💧 {activeRegion.baseline_moisture_pct.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            resetSimulation();
            setMode('simulator');
            navigate(`/simulator/${regionId}`);
          }}
          className="btn-primary inline-flex items-center gap-2 text-xs sm:text-sm"
        >
          <Gamepad2 size={16} />
          <span>{t('myfarm.cta_sim')}</span>
        </button>
      </GlassCard>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* Left: Focused 3D Map + Regional Top Cultivated Crops vs Exclusions */}
        <section className="xl:col-span-6 space-y-4">
          <div className="h-[360px] rounded-2xl overflow-hidden border border-emerald-400/25 bg-slate-950/75 backdrop-blur-xl shadow-2xl">
            <UzbekistanMap3D
              onRegionSelect={(reg) => navigate(`/regions/${reg.region_id}`)}
              onDistrictSelect={handleOpenDistrict}
            />
          </div>

          {/* Regional Top Cultivated Crops */}
          <GlassCard className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Sprout size={16} className="text-emerald-400" />
                <span>{t('region.top_crops_title')}</span>
              </h3>
              <Badge variant="emerald" size="sm">{topCrops.length} crops</Badge>
            </div>
            <div className="space-y-2">
              {topCrops.map((tc) => (
                <div key={tc.crop_id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-slate-200 font-medium">
                      <span>{CROP_ICON_MAP[tc.crop_id]}</span>
                      <span>{t(`crops.${tc.crop_id}`)}</span>
                    </span>
                    <span className="font-mono font-bold text-emerald-400 tabular-nums">
                      {tc.share_pct}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800/80 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400"
                      style={{ width: `${Math.min(100, tc.share_pct * 2.2)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Excluded / Restricted Crops Guardrail Card */}
          <GlassCard className="space-y-2.5 border-amber-400/20">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              {excludedCrops.length > 0 ? (
                <AlertTriangle size={16} className="text-red-400" />
              ) : (
                <CheckCircle2 size={16} className="text-emerald-400" />
              )}
              <span>{t('region.excluded_crops_title')}</span>
            </h3>
            {excludedCrops.length === 0 ? (
              <p className="text-xs text-emerald-300/90">{t('region.no_exclusions')}</p>
            ) : (
              <div className="space-y-2">
                {excludedCrops.map((ex) => (
                  <div
                    key={ex.crop_id}
                    className="rounded-xl bg-red-500/10 border border-red-400/30 p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-red-300 flex items-center gap-1.5">
                        <span>{CROP_ICON_MAP[ex.crop_id]}</span>
                        <span>{t(`crops.${ex.crop_id}`)}</span>
                      </span>
                      <Badge variant="red" size="sm">{t('suitability.not_grown_badge')}</Badge>
                    </div>
                    <p className="text-xs text-red-100/90 leading-snug">
                      {ex.reason[language] ?? ex.reason.uz}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </section>

        {/* Right: Districts Drill-Down Cards + Regional Satellite Telemetry */}
        <section className="xl:col-span-6 space-y-4">
          <GlassCard className="space-y-3 border-emerald-400/25">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Compass size={16} className="text-sky-400" />
                <span>{t('region.districts_grid_title')}</span>
              </h3>
              <Badge variant="sky" size="sm">{districts.length} {t('district.label').toLowerCase()}</Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {districts.map((dist) => {
                const moistureCol =
                  dist.soil_moisture_pct >= 42
                    ? 'text-emerald-400 border-emerald-400/35 bg-emerald-500/10'
                    : dist.soil_moisture_pct >= 32
                    ? 'text-amber-400 border-amber-400/35 bg-amber-500/10'
                    : 'text-red-400 border-red-400/35 bg-red-500/10';
                return (
                  <button
                    key={dist.id}
                    type="button"
                    onClick={() => handleOpenDistrict(dist)}
                    className="rounded-xl border border-slate-700/60 bg-slate-900/70 hover:border-sky-400/50 hover:bg-slate-800/80 p-3 text-left transition-all flex flex-col justify-between space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="text-xs font-bold text-slate-100 truncate">
                        {getDistrictName(dist, language)}
                      </span>
                      <span
                        className={`rounded-md border px-1.5 py-0.5 text-[10px] font-mono font-bold tabular-nums ${moistureCol}`}
                      >
                        {dist.soil_moisture_pct.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 w-full">
                      <span>{dist.soil_type[language] ?? dist.soil_type.en} · NDVI {dist.ndvi.toFixed(2)}</span>
                      <span className="inline-flex items-center gap-1 text-sky-400 font-medium">
                        <Droplets size={11} /> {dist.water_cost_per_m3_uzs} UZS
                        <ArrowRight size={12} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </GlassCard>

          <SatellitePanel />
        </section>
      </div>
    </div>
  );
};
