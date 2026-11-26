// ============================================================
// components/layout/Sidebar.tsx
// ============================================================
import React from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { useGameStore } from '../../stores/useGameStore';
import { getDistrictName } from '../../data/districtsMeta';
import { useTranslation, getRegionName, translateGrazingStatus, translateSoilType } from '../../i18n';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import type { GrazingStatus } from '../../types';

const grazingVariant = (s: GrazingStatus) => {
  if (s === 'Tayyor') return 'emerald' as const;
  if (s === "O'rtacha") return 'amber' as const;
  return 'red' as const;
};

export const Sidebar: React.FC = () => {
  const {
    language,
    sidebarOpen,
    setSidebarOpen,
    selectedRegion,
    selectedDistrict,
    setSelectedRegion,
    regions,
  } = useGameStore();
  const { t } = useTranslation(language);

  return (
    <aside
      className={`
        relative hidden lg:flex flex-col border-r border-emerald-400/15 bg-slate-950/75 backdrop-blur-xl
        transition-all duration-300 ease-in-out
        ${sidebarOpen ? 'w-60' : 'w-12'}
      `}
    >
      <button
        type="button"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle sidebar"
        className="absolute -right-3 top-4 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 border border-slate-600 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition-colors shadow-lg"
      >
        {sidebarOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
      </button>

      <div className={`flex flex-col gap-3 p-3 overflow-y-auto h-full ${sidebarOpen ? '' : 'items-center'}`}>
        <div className={`flex items-center gap-2 ${sidebarOpen ? '' : 'justify-center'}`}>
          <MapPin size={15} className="text-emerald-400 flex-shrink-0" />
          {sidebarOpen && (
            <span className="text-xs font-medium text-slate-300 whitespace-nowrap">
              {regions.length} {t('map.regions_loaded')}
            </span>
          )}
        </div>

        {selectedRegion && sidebarOpen && (
          <GlassCard padding="sm" className="border-emerald-500/30 space-y-1">
            <p className="text-xs font-semibold text-slate-100 truncate">
              {getRegionName(selectedRegion, language)}
            </p>
            {selectedDistrict && (
              <p className="text-[11px] font-medium text-sky-300 truncate">
                · {getDistrictName(selectedDistrict, language)}
              </p>
            )}
            <p className="text-[11px] text-slate-400 mt-0.5">
              {selectedDistrict
                ? `${selectedDistrict.soil_type[language] ?? selectedDistrict.soil_type.en} · ${selectedDistrict.soil_moisture_pct.toFixed(1)}%`
                : `${selectedRegion.area_km2.toLocaleString()} km² · ${translateSoilType(selectedRegion.soil_type, t)}`}
            </p>
            <div className="pt-1">
              <Badge variant={grazingVariant(selectedRegion.grazing_status)} size="sm">
                {translateGrazingStatus(selectedRegion.grazing_status, t)}
              </Badge>
            </div>
          </GlassCard>
        )}

        {sidebarOpen && regions.length > 0 && (
          <div className="mt-1 space-y-1">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 px-1">
              {t('map.quick_select')}
            </p>
            {regions.map((r) => {
              const active = selectedRegion?.region_id === r.region_id;
              return (
                <button
                  key={r.region_id}
                  type="button"
                  onClick={() => setSelectedRegion(r)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-xs transition-colors ${
                    active
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-medium'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                  }`}
                >
                  <span className="truncate">{getRegionName(r, language)}</span>
                  <span className="text-[10px] font-mono text-slate-400 ml-2">
                    {r.baseline_moisture_pct.toFixed(0)}%
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
};
