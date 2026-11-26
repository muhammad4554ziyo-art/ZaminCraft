// ============================================================
// pages/SimulatorPage.tsx — Page 4: /simulator & /simulator/:regionId/:districtId?
// Dedicated 2028 3D Crop Farming Simulator Page
// ============================================================
import React, { useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import { SimSetup } from '../components/simulator/SimSetup';
import { SeasonControls } from '../components/simulator/SeasonControls';
import { FarmScene3D } from '../components/simulator/FarmScene3D';
import { WeeklyReport } from '../components/simulator/WeeklyReport';
import { HarvestReport } from '../components/simulator/HarvestReport';
import { getDistrictById, getDistrictName } from '../data/districtsMeta';
import { CROP_CATALOG } from '../data/cropsCatalog';
import { useGameStore } from '../stores/useGameStore';
import { getRegionName, useTranslation } from '../i18n';
import type { CropId, CropStage } from '../types';

export const SimulatorPage: React.FC = () => {
  const { regionId, districtId } = useParams<{ regionId?: string; districtId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    language,
    regions,
    selectedRegion,
    setSelectedRegion,
    selectedDistrict,
    setSelectedDistrict,
    simSession,
    harvestResult,
    replayWeekIndex,
    resetSimulation,
  } = useGameStore();
  const { t } = useTranslation(language);

  const queryCropRaw = searchParams.get('crop') as CropId | null;
  const initialCropId = CROP_CATALOG.some((c) => c.crop_id === queryCropRaw)
    ? queryCropRaw ?? undefined
    : undefined;

  useEffect(() => {
    if (regionId && regions.length > 0) {
      const targetRegion = regions.find((r) => r.region_id === regionId);
      if (targetRegion && selectedRegion?.region_id !== targetRegion.region_id) {
        setSelectedRegion(targetRegion);
      }
    }
  }, [regionId, regions, selectedRegion?.region_id, setSelectedRegion]);

  useEffect(() => {
    if (districtId) {
      const dist = getDistrictById(districtId);
      if (dist && selectedDistrict?.id !== dist.id) {
        setSelectedDistrict(dist);
      }
    }
  }, [districtId, selectedDistrict?.id, setSelectedDistrict]);

  if (harvestResult) {
    return (
      <div className="max-w-[1280px] mx-auto">
        <HarvestReport harvest={harvestResult} />
      </div>
    );
  }

  if (!simSession) {
    return (
      <div className="max-w-[1060px] mx-auto">
        <SimSetup initialCropId={initialCropId} />
      </div>
    );
  }

  const activeWeekIdx =
    replayWeekIndex !== null &&
    replayWeekIndex >= 0 &&
    replayWeekIndex < simSession.weekly_states.length
      ? replayWeekIndex
      : simSession.weekly_states.length - 1;
  const latestWeek =
    activeWeekIdx >= 0 ? simSession.weekly_states[activeWeekIdx] : undefined;
  const currentMoisture =
    latestWeek?.soil_moisture_pct ?? simSession.initial_moisture_pct ?? 45;
  const currentStage: CropStage = latestWeek?.crop_stage ?? "Urug'";
  const currentHealth = latestWeek?.health_score ?? 82;
  const currentWeekNum = latestWeek?.week ?? 0;

  const activeSimRegion =
    regions.find((r) => r.region_id === simSession.region_id) ?? selectedRegion;
  const activeSimDistrict = simSession.district_id
    ? getDistrictById(simSession.district_id)
    : undefined;
  const baseSimRegionName = activeSimRegion
    ? getRegionName(activeSimRegion, language)
    : simSession.region_id;
  const simRegionName = activeSimDistrict
    ? `${baseSimRegionName} · ${getDistrictName(activeSimDistrict, language)}`
    : baseSimRegionName;

  return (
    <div className="max-w-[1440px] mx-auto space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-950/75 backdrop-blur-xl border border-emerald-400/20 px-4 py-2.5">
        <div className="flex items-center gap-2.5 text-xs">
          <MapPin size={14} className="text-emerald-400" />
          <span className="font-semibold text-slate-100">{simRegionName}</span>
          <span className="text-slate-500">·</span>
          <span className="text-emerald-400 font-medium">
            {t(`crops.${simSession.crop_id}`)} ({simSession.plot_size_ha} {t('unit.ha')})
          </span>
          <span className="hidden sm:inline text-slate-500">·</span>
          <span className="hidden sm:inline text-slate-300">
            {t(`climate.${simSession.climate_scenario}`)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            const backTarget = simSession.district_id
              ? `/regions/${simSession.region_id}/districts/${simSession.district_id}`
              : `/regions/${simSession.region_id}`;
            resetSimulation();
            navigate(backTarget);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-emerald-400/25 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors"
        >
          <ArrowLeft size={13} />
          <span>{t('sim.back_to_hub')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <section className="xl:col-span-7 min-w-0">
          <FarmScene3D
            week={currentWeekNum}
            moisturePct={currentMoisture}
            cropId={simSession.crop_id}
            cropStage={currentStage}
            irrigationAppliedMm={latestWeek?.irrigation_applied_mm ?? 0}
            fertilizerApplied={latestWeek?.fertilizer_applied ?? false}
            healthScore={currentHealth}
            regionName={simRegionName}
          />
        </section>

        <section className="xl:col-span-5 flex flex-col gap-4 min-w-0">
          <SeasonControls />
          {simSession.weekly_states.length > 0 ? (
            <WeeklyReport weeklyStates={simSession.weekly_states} />
          ) : (
            <div className="glass-card p-6 text-center text-sm text-slate-300">
              {t('sim.next_week')} / {t('sim.auto_sim')}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
