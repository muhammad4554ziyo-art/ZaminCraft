// ============================================================
// pages/DistrictDetailPage.tsx — Page 3: /regions/:regionId/districts/:districtId
// Dedicated District Dashboard: Calibrated Telemetry (7.5km AOI),
// Mahallalar Directory, Registered Fermer Xo'jaliklari, & "Mening Xo'jaligim".
// ============================================================
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  AlertTriangle,
  Building2,
  Gamepad2,
  Home,
  Sprout,
  Tractor,
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { MyFarmAdvisoryCard } from '../components/MyFarmAdvisoryCard';
import { SatellitePanel } from '../components/monitor/SatellitePanel';
import { fetchDistrictDetail } from '../api/client';
import { CROP_ICON_MAP } from '../data/cropsCatalog';
import { getDistrictById, getDistrictName } from '../data/districtsMeta';
import { useGameStore } from '../stores/useGameStore';
import { getRegionName, useTranslation } from '../i18n';
import type { CropId, PastureStatus } from '../types';

function farmStatusVariant(status: PastureStatus) {
  if (status === 'optimal') return 'emerald' as const;
  if (status === 'moderate') return 'amber' as const;
  return 'red' as const;
}

export const DistrictDetailPage: React.FC = () => {
  const { regionId, districtId } = useParams<{ regionId: string; districtId: string }>();
  const navigate = useNavigate();
  const {
    language,
    regions,
    selectedRegion,
    setSelectedRegion,
    selectedDistrict,
    setSelectedDistrict,
    resetSimulation,
    setMode,
  } = useGameStore();
  const { t } = useTranslation(language);

  const staticRegion = regions.find((r) => r.region_id === regionId);
  const staticDistrict = districtId ? getDistrictById(districtId) : undefined;

  const { data: fetchedDistrict } = useQuery({
    queryKey: ['districtDetail', regionId, districtId, language],
    queryFn: () => fetchDistrictDetail(regionId!, districtId!, language),
    enabled: Boolean(regionId && districtId),
    staleTime: 10 * 60 * 1000,
    placeholderData: staticDistrict,
  });

  const district = fetchedDistrict ?? staticDistrict;

  useEffect(() => {
    if (staticRegion && selectedRegion?.region_id !== staticRegion.region_id) {
      setSelectedRegion(staticRegion);
    }
  }, [staticRegion, selectedRegion?.region_id, setSelectedRegion]);

  useEffect(() => {
    if (district && selectedDistrict?.id !== district.id) {
      setSelectedDistrict(district);
    }
  }, [district, selectedDistrict?.id, setSelectedDistrict]);

  if (!district || !staticRegion || !regionId || !districtId) {
    return (
      <GlassCard className="p-8 text-center text-sm text-slate-400">
        {t('map.loading')}
      </GlassCard>
    );
  }

  const mahallas = district.mahallas ?? [];
  const farms = district.fermer_xojaliklari ?? [];
  const topCrops = district.top_crops ?? staticRegion.top_crops ?? [];
  const excludedCrops = district.excluded_crops ?? staticRegion.excluded_crops ?? [];

  const launchSimulator = (cropId?: CropId) => {
    resetSimulation();
    setMode('simulator');
    const q = cropId ? `?crop=${cropId}` : '';
    navigate(`/simulator/${regionId}/${districtId}${q}`);
  };

  return (
    <div className="space-y-4">
      {/* District Hero Header */}
      <GlassCard className="flex flex-wrap items-center justify-between gap-4 border-sky-400/25">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
            {getRegionName(staticRegion, language)} · {t('district.aoi_district')}
          </p>
          <h2 className="text-lg font-extrabold text-slate-100 mt-0.5">
            {getDistrictName(district, language)}
          </h2>
          <p className="text-xs text-slate-400 mt-1 tabular-nums">
            {district.lat.toFixed(2)}°N, {district.lng.toFixed(2)}°E ·{' '}
            {district.soil_type[language] ?? district.soil_type.en} ·{' '}
            <strong className="text-sky-300">{district.water_cost_per_m3_uzs} UZS/m³</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={() => launchSimulator()}
          className="btn-primary inline-flex items-center gap-2 text-xs sm:text-sm"
        >
          <Gamepad2 size={16} />
          <span>{t('myfarm.cta_sim')}</span>
        </button>
      </GlassCard>

      {/* Main Layout: Left Advisory & Crops vs Right Telemetry + Mahallas/Farms */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <section className="xl:col-span-6 space-y-4">
          <MyFarmAdvisoryCard />

          {/* District Cultivated Crops vs Exclusions */}
          <GlassCard className="space-y-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Sprout size={16} className="text-emerald-400" />
              <span>{t('region.top_crops_title')}</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {topCrops.slice(0, 8).map((tc) => (
                <div
                  key={tc.crop_id}
                  className="rounded-xl bg-slate-900/65 border border-emerald-400/20 p-2.5 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base">{CROP_ICON_MAP[tc.crop_id]}</span>
                    <span className="font-mono text-[11px] font-bold text-emerald-400">
                      {tc.share_pct}%
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-slate-100 truncate">
                    {t(`crops.${tc.crop_id}`)}
                  </p>
                </div>
              ))}
            </div>

            {excludedCrops.length > 0 && (
              <div className="pt-2 border-t border-slate-800/80 space-y-2">
                <p className="text-xs font-semibold text-red-300 flex items-center gap-1.5">
                  <AlertTriangle size={13} />
                  <span>{t('region.excluded_crops_title')}</span>
                </p>
                {excludedCrops.map((ex) => (
                  <div
                    key={ex.crop_id}
                    className="rounded-lg bg-red-500/10 border border-red-400/25 px-3 py-2 text-xs text-red-100/90"
                  >
                    <strong className="text-red-300">
                      {CROP_ICON_MAP[ex.crop_id]} {t(`crops.${ex.crop_id}`)}:
                    </strong>{' '}
                    {ex.reason[language] ?? ex.reason.uz}
                  </div>
                ))}
              </div>
            )}
          </GlassCard>

          {/* Mahallalar Directory */}
          <GlassCard className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Home size={16} className="text-amber-400" />
                <span>{t('district.mahallas_title')}</span>
              </h3>
              <Badge variant="amber" size="sm">{mahallas.length}</Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {mahallas.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl bg-slate-900/70 border border-slate-700/60 p-3 space-y-1.5"
                >
                  <p className="text-xs font-bold text-slate-100 leading-snug">
                    {language === 'uz' ? m.name_uz : language === 'ru' ? m.name_ru : m.name_en}
                  </p>
                  <p className="text-[11px] text-slate-400 tabular-nums">
                    {m.households_farming} {t('district.households')}
                  </p>
                  <p className="text-xs font-mono font-semibold text-sky-300 tabular-nums">
                    💧 {m.soil_moisture_pct.toFixed(1)}%
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </section>

        <section className="xl:col-span-6 space-y-4">
          <SatellitePanel />

          {/* Fermer Xo'jaliklari Registered Farms Directory */}
          <GlassCard className="space-y-3 border-emerald-400/25">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Tractor size={16} className="text-emerald-400" />
                <span>{t('district.farms_title')}</span>
              </h3>
              <Badge variant="emerald" size="sm">
                <Building2 size={11} />
                <span>{farms.length}</span>
              </Badge>
            </div>

            <div className="space-y-2.5">
              {farms.map((farm) => {
                const fName =
                  language === 'uz'
                    ? farm.name_uz
                    : language === 'ru'
                    ? farm.name_ru
                    : farm.name_en;
                return (
                  <div
                    key={farm.id}
                    className="rounded-xl border border-slate-700/60 bg-slate-900/75 p-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-slate-100">{fName}</span>
                        <Badge variant={farmStatusVariant(farm.status)} size="sm">
                          {t(`pasture.${farm.status}`)}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 tabular-nums">
                        <span className="text-emerald-300">
                          {CROP_ICON_MAP[farm.specialization]} {t(`crops.${farm.specialization}`)}
                        </span>
                        <span>
                          {t('district.irrigated_ha')}:{' '}
                          <strong className="text-slate-200">{farm.irrigated_ha} {t('unit.ha')}</strong>
                        </span>
                        <span className="text-sky-300 font-mono">
                          💧 {farm.soil_moisture_pct.toFixed(1)}%
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => launchSimulator(farm.specialization)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <Gamepad2 size={13} />
                      <span>{t('district.test_farm_sim')}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </section>
      </div>
    </div>
  );
};
