// ============================================================
// components/DistrictSelector.tsx
// Step 2: Regional Drill-Down -> District (Tuman) Selector
// Supports "Whole Region" (15 km AOI) or 5-8 Districts (7.5 km AOI)
// ============================================================
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Compass, Layers, MapPin } from 'lucide-react';
import { GlassCard } from './ui/GlassCard';
import { Badge } from './ui/Badge';
import { fetchRegionDistricts } from '../api/client';
import { getDistrictName, getDistrictsByRegion } from '../data/districtsMeta';
import { useGameStore } from '../stores/useGameStore';
import { getRegionName, useTranslation } from '../i18n';
import type { District } from '../types';

function moisturePillClass(pct: number): string {
  if (pct >= 42) return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35';
  if (pct >= 32) return 'bg-amber-500/15 text-amber-300 border-amber-400/35';
  return 'bg-red-500/15 text-red-300 border-red-400/35';
}

export const DistrictSelector: React.FC = () => {
  const { language, selectedRegion, selectedDistrict, setSelectedDistrict } = useGameStore();
  const { t } = useTranslation(language);

  const regionId = selectedRegion?.region_id ?? 'fargona';
  const fallbackDistricts = getDistrictsByRegion(regionId);

  const { data: fetchedDistricts } = useQuery({
    queryKey: ['districts', regionId, language],
    queryFn: () => fetchRegionDistricts(regionId, language),
    enabled: Boolean(selectedRegion?.region_id),
    staleTime: 10 * 60 * 1000,
    placeholderData: fallbackDistricts,
  });

  if (!selectedRegion) {
    return (
      <GlassCard className="p-4 text-center text-xs text-slate-400">
        {t('district.select_hint')}
      </GlassCard>
    );
  }

  const districts: District[] =
    fetchedDistricts && fetchedDistricts.length > 0 ? fetchedDistricts : fallbackDistricts;

  return (
    <GlassCard padding="sm" className="space-y-3 border-emerald-400/25">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
            2
          </div>
          <div className="min-w-0">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 truncate">
              {t('flow.step2_title')}
            </h3>
            <p className="text-[11px] text-slate-400 truncate">
              {getRegionName(selectedRegion, language)} ·{' '}
              <span className="text-emerald-400">
                {selectedDistrict
                  ? `${getDistrictName(selectedDistrict, language)} (${t('district.aoi_district')})`
                  : `${t('district.whole_region')} (${t('district.aoi_region')})`}
              </span>
            </p>
          </div>
        </div>

        <Badge variant={selectedDistrict ? 'sky' : 'emerald'} size="sm">
          <Compass size={11} />
          <span>{districts.length} {t('district.label').toLowerCase()}</span>
        </Badge>
      </div>

      {/* Whole Region + Curated 5-8 Districts Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedDistrict(null)}
          className={`flex flex-col justify-between rounded-xl border px-2.5 py-2 text-left transition-all ${
            selectedDistrict === null
              ? 'border-emerald-400 bg-emerald-500/20 shadow-[0_0_16px_rgba(16,185,129,0.2)]'
              : 'border-slate-700/60 bg-slate-900/65 hover:border-slate-500/70 hover:bg-slate-800/70'
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-semibold text-slate-100 truncate">
              {t('district.whole_region')}
            </span>
            <Layers size={11} className="text-emerald-400 flex-shrink-0" />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[10px]">
            <span className="text-slate-400">15 km AOI</span>
            <span
              className={`rounded px-1.5 py-0.2 font-mono font-semibold border ${moisturePillClass(
                selectedRegion.baseline_moisture_pct
              )}`}
            >
              {selectedRegion.baseline_moisture_pct.toFixed(0)}%
            </span>
          </div>
        </button>

        {districts.map((dist) => {
          const active = selectedDistrict?.id === dist.id;
          return (
            <button
              key={dist.id}
              type="button"
              onClick={() => setSelectedDistrict(dist)}
              className={`flex flex-col justify-between rounded-xl border px-2.5 py-2 text-left transition-all ${
                active
                  ? 'border-sky-400 bg-sky-500/20 shadow-[0_0_16px_rgba(56,189,248,0.24)]'
                  : 'border-slate-700/60 bg-slate-900/65 hover:border-emerald-400/40 hover:bg-slate-800/75'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-semibold text-slate-100 truncate">
                  {getDistrictName(dist, language)}
                </span>
                {active && <MapPin size={11} className="text-sky-400 flex-shrink-0" />}
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] gap-1">
                <span className="text-slate-400 truncate">
                  {dist.soil_type[language] ?? dist.soil_type.en}
                </span>
                <span
                  className={`rounded px-1.5 font-mono font-semibold border tabular-nums ${moisturePillClass(
                    dist.soil_moisture_pct
                  )}`}
                >
                  {dist.soil_moisture_pct.toFixed(0)}%
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </GlassCard>
  );
};
