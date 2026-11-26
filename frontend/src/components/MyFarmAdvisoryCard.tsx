// ============================================================
// components/MyFarmAdvisoryCard.tsx
// Step 3 Flagship Card: "Mening Xo'jaligim / Моё хозяйство / My Farm Advisory"
// Highlights: (1) Recommended Top Crop, (2) Pasture Readiness,
// (3) 2028 Water Risk & UZS/m3 Irrigation Cost + Simulator CTA.
// ============================================================
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Cloud,
  Droplets,
  FlaskConical,
  Gamepad2,
  Leaf,
  MapPin,
  Sprout,
  Thermometer,
  Waves,
} from 'lucide-react';
import { GlassCard } from './ui/GlassCard';
import { Badge } from './ui/Badge';
import { CROP_ICON_MAP } from '../data/cropsCatalog';
import {
  computeWaterRiskLevel,
  getDistrictName,
  recommendTopCropForLocation,
  type WaterRiskLevel,
} from '../data/districtsMeta';
import { useGameStore } from '../stores/useGameStore';
import {
  getRegionName,
  translateSoilType,
  useTranslation,
} from '../i18n';
import type { PastureStatus } from '../types';

function pastureVisuals(status: PastureStatus) {
  if (status === 'optimal') {
    return {
      variant: 'emerald' as const,
      icon: <CheckCircle size={13} />,
      key: 'pasture.optimal',
      accentBox: 'border-emerald-400/30 bg-emerald-500/10',
      textCol: 'text-emerald-300',
    };
  }
  if (status === 'moderate') {
    return {
      variant: 'amber' as const,
      icon: <AlertCircle size={13} />,
      key: 'pasture.moderate',
      accentBox: 'border-amber-400/30 bg-amber-500/10',
      textCol: 'text-amber-300',
    };
  }
  return {
    variant: 'red' as const,
    icon: <AlertTriangle size={13} />,
    key: 'pasture.drought_risk',
    accentBox: 'border-red-400/30 bg-red-500/10',
    textCol: 'text-red-300',
  };
}

function waterRiskVisuals(risk: WaterRiskLevel) {
  if (risk === 'low') {
    return {
      labelKey: 'myfarm.risk_low',
      box: 'border-sky-400/30 bg-sky-500/10',
      text: 'text-sky-300',
      badge: 'sky' as const,
    };
  }
  if (risk === 'moderate') {
    return {
      labelKey: 'myfarm.risk_moderate',
      box: 'border-amber-400/30 bg-amber-500/10',
      text: 'text-amber-300',
      badge: 'amber' as const,
    };
  }
  return {
    labelKey: 'myfarm.risk_high',
    box: 'border-red-400/35 bg-red-500/10',
    text: 'text-red-300',
    badge: 'red' as const,
  };
}

export const MyFarmAdvisoryCard: React.FC = () => {
  const navigate = useNavigate();
  const { language, selectedRegion, selectedDistrict, setMode, resetSimulation } =
    useGameStore();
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
  const dist = selectedDistrict;

  const moisturePct = dist ? dist.soil_moisture_pct : region.baseline_moisture_pct;
  const ndviVal = dist ? dist.ndvi : region.ndvi;
  const lstVal = dist ? dist.surface_temp_c : region.lst_celsius;
  const et0Val = dist ? dist.base_et0_mm_day : region.et0_mm_per_day;
  const waterCost = dist ? dist.water_cost_per_m3_uzs : 350;
  const soilLabel = dist
    ? dist.soil_type[language] ?? dist.soil_type.en
    : translateSoilType(region.soil_type, t);

  const pastureStatus: PastureStatus = dist
    ? dist.pasture_status
    : region.grazing_status === 'Tayyor'
    ? 'optimal'
    : region.grazing_status === "O'rtacha"
    ? 'moderate'
    : 'drought_risk';

  const pastureMeta = pastureVisuals(pastureStatus);
  const { cropId: topCrop, score: cropScore } = recommendTopCropForLocation(region, dist);
  const waterRisk = computeWaterRiskLevel(moisturePct, et0Val, region.annual_precip_mm);
  const waterMeta = waterRiskVisuals(waterRisk);

  const locationTitle = dist
    ? `${getRegionName(region, language)} · ${getDistrictName(dist, language)}`
    : `${getRegionName(region, language)} (${t('district.whole_region')})`;

  const waterTip = region.water_saving_tips[language] ?? region.water_saving_tips.uz;

  const handleLaunchSim = () => {
    resetSimulation();
    setMode('simulator');
    const targetPath = dist
      ? `/simulator/${region.region_id}/${dist.id}?crop=${topCrop}`
      : `/simulator/${region.region_id}?crop=${topCrop}`;
    navigate(targetPath);
  };

  return (
    <GlassCard className="space-y-4 border-emerald-400/25">
      {/* Header + Scope Badge + Direct CTA */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 flex-shrink-0">
            <Sprout size={18} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-100">{t('myfarm.title')}</h3>
              <Badge variant={dist ? 'sky' : 'emerald'} size="sm">
                {dist ? t('district.aoi_district') : t('district.aoi_region')}
              </Badge>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 truncate">{locationTitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLaunchSim}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-emerald-950/60 transition-all active:scale-95"
        >
          <Gamepad2 size={14} />
          <span>{t('myfarm.cta_sim')}</span>
        </button>
      </div>

      {/* 3 Primary Executive Insights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {/* Insight 1: Top Recommended Crop */}
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 flex flex-col justify-between space-y-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300/90">
            {t('myfarm.top_crop')}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xl leading-none">{CROP_ICON_MAP[topCrop] ?? '🌱'}</span>
            <p className="text-sm font-bold text-slate-100 truncate">
              {t(`crops.${topCrop}`)}
            </p>
          </div>
          <p className="text-[10px] text-slate-400 tabular-nums">
            {t('myfarm.compatibility')}:{' '}
            <strong className="text-emerald-300">{cropScore.toFixed(2)}×</strong>
          </p>
        </div>

        {/* Insight 2: Pasture Grazing Readiness */}
        <div className={`rounded-xl border p-3 flex flex-col justify-between space-y-1.5 ${pastureMeta.accentBox}`}>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
            {t('myfarm.pasture_status')}
          </span>
          <div>
            <Badge variant={pastureMeta.variant} size="md">
              {pastureMeta.icon}
              <span>{t(pastureMeta.key)}</span>
            </Badge>
          </div>
          <p className="text-[10px] text-slate-400 tabular-nums">
            NDVI <strong className={pastureMeta.textCol}>{ndviVal.toFixed(2)}</strong> ·{' '}
            {moisturePct.toFixed(1)}%
          </p>
        </div>

        {/* Insight 3: 2028 Water Risk & Cost */}
        <div className={`rounded-xl border p-3 flex flex-col justify-between space-y-1.5 ${waterMeta.box}`}>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
            {t('myfarm.water_risk')}
          </span>
          <div>
            <Badge variant={waterMeta.badge} size="md">
              <Waves size={12} />
              <span>{t(waterMeta.labelKey)}</span>
            </Badge>
          </div>
          <p className="text-[10px] text-slate-400 tabular-nums">
            {t('myfarm.water_cost')}:{' '}
            <strong className={waterMeta.text}>{waterCost} UZS/m³</strong>
          </p>
        </div>
      </div>

      {/* Supporting Micro-Climate & Soil Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="flex items-center gap-2 rounded-lg bg-slate-900/65 border border-slate-700/40 px-2.5 py-2">
          <FlaskConical size={13} className="text-violet-400 flex-shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] text-slate-400 leading-none">{t('advisory.soil')}</p>
            <p className="text-xs font-semibold text-slate-100 mt-0.5 truncate">{soilLabel}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-slate-900/65 border border-slate-700/40 px-2.5 py-2">
          <Droplets size={13} className="text-sky-400 flex-shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] text-slate-400 leading-none">{t('advisory.et0')}</p>
            <p className="text-xs font-semibold text-slate-100 mt-0.5 tabular-nums">
              {et0Val.toFixed(1)} {t('unit.mm_per_day')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-slate-900/65 border border-slate-700/40 px-2.5 py-2">
          <Thermometer size={13} className="text-orange-400 flex-shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] text-slate-400 leading-none">LST</p>
            <p className="text-xs font-semibold text-slate-100 mt-0.5 tabular-nums">
              {lstVal.toFixed(1)}°C
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-slate-900/65 border border-slate-700/40 px-2.5 py-2">
          <Cloud size={13} className="text-blue-400 flex-shrink-0" />
          <div className="min-w-0">
            <p className="text-[10px] text-slate-400 leading-none">{t('advisory.precip')}</p>
            <p className="text-xs font-semibold text-slate-100 mt-0.5 tabular-nums">
              {region.annual_precip_mm} mm
            </p>
          </div>
        </div>
      </div>

      {/* Actionable Water-Saving Recommendation */}
      {waterTip && (
        <div className="rounded-xl bg-sky-500/10 border border-sky-500/25 px-3 py-2.5 flex items-start gap-2">
          <Leaf size={14} className="text-sky-400 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-sky-100/90 leading-relaxed">{waterTip}</p>
        </div>
      )}
    </GlassCard>
  );
};
