// ============================================================
// pages/StatisticsPage.tsx — Page 5: /statistics
// Regional Crop Statistics & 10-Crop Agronomic Atlas Matrix
// ============================================================
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Droplets, Sprout } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Badge } from '../components/ui/Badge';
import { CROP_CATALOG, CROP_ICON_MAP } from '../data/cropsCatalog';
import { REGIONS_AGRO_META } from '../data/regionsAgroMeta';
import { useGameStore } from '../stores/useGameStore';
import { formatUZS, getRegionName, useTranslation } from '../i18n';

function droughtVariant(tol: string) {
  if (tol === 'very_high' || tol === 'high') return 'emerald' as const;
  if (tol === 'moderate') return 'amber' as const;
  return 'red' as const;
}

export const StatisticsPage: React.FC = () => {
  const navigate = useNavigate();
  const { language, regions, setSelectedRegion } = useGameStore();
  const { t } = useTranslation(language);

  return (
    <div className="space-y-5">
      {/* Header Card */}
      <GlassCard className="flex flex-wrap items-center justify-between gap-3 border-emerald-400/25">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-400/35">
            <BarChart3 size={20} className="text-emerald-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100">{t('stats.title')}</h2>
            <p className="text-xs text-slate-400 mt-0.5">{t('stats.subtitle')}</p>
          </div>
        </div>
        <Badge variant="emerald">10 crops × {regions.length || 13} regions</Badge>
      </GlassCard>

      {/* Part A: 10-Crop Agronomic Atlas Table */}
      <GlassCard className="space-y-3 overflow-hidden">
        <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
          <Sprout size={16} className="text-emerald-400" />
          <span>{t('stats.atlas_table')}</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-2.5 pr-4">{t('advisor.crop')}</th>
                <th className="py-2.5 px-3 text-right">{t('stats.kc_col')}</th>
                <th className="py-2.5 px-3 text-right">{t('stats.water_need_col')}</th>
                <th className="py-2.5 px-3 text-right">{t('stats.max_yield_col')}</th>
                <th className="py-2.5 px-3 text-right">{t('stats.season_col')}</th>
                <th className="py-2.5 px-3 text-right">UZS/kg</th>
                <th className="py-2.5 pl-3 text-center">{t('stats.drought_col')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {CROP_CATALOG.map((c) => (
                <tr key={c.crop_id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-2.5 pr-4 font-semibold text-slate-100 whitespace-nowrap">
                    <span className="mr-2">{c.icon}</span>
                    {t(`crops.${c.crop_id}`)}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-sky-300 tabular-nums">
                    {c.kc_mid.toFixed(2)}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-slate-200 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Droplets size={11} className="text-sky-400" />
                      {c.water_need_m3_per_ha.toLocaleString()} m³/{t('unit.ha')}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-emerald-300 tabular-nums">
                    {c.max_yield_sentner_per_ha} {t('unit.yield_spha')}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-slate-300 tabular-nums">
                    {c.season_weeks} {t('general.week')}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-amber-300 tabular-nums">
                    {formatUZS(c.price_uzs_per_kg)}
                  </td>
                  <td className="py-2.5 pl-3 text-center">
                    <Badge variant={droughtVariant(c.drought_tolerance)} size="sm">
                      {t(`drought_tol.${c.drought_tolerance}`)}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Part B: 13 Regions × 10 Crops Specialization & Restriction Matrix */}
      <GlassCard className="space-y-3 overflow-hidden">
        <h3 className="text-sm font-bold text-slate-100">{t('stats.matrix_title')}</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 pr-3 sticky left-0 bg-slate-950/90 z-10">{t('sim.region_label')}</th>
                {CROP_CATALOG.map((c) => (
                  <th key={c.crop_id} className="py-2 px-2 text-center whitespace-nowrap">
                    <div className="text-sm">{c.icon}</div>
                    <div className="text-[10px] font-medium truncate max-w-[74px]">
                      {t(`crops.${c.crop_id}`)}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {regions.map((reg) => {
                const agro = REGIONS_AGRO_META[reg.region_id];
                const topList = reg.top_crops ?? agro?.top_crops ?? [];
                const exclList = reg.excluded_crops ?? agro?.excluded_crops ?? [];
                const shareMap = new Map(topList.map((tc) => [tc.crop_id, tc.share_pct]));
                const exclSet = new Set(exclList.map((ec) => ec.crop_id));

                return (
                  <tr key={reg.region_id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-2 pr-3 sticky left-0 bg-slate-950/90 z-10">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRegion(reg);
                          navigate(`/regions/${reg.region_id}`);
                        }}
                        className="font-semibold text-slate-200 hover:text-emerald-400 whitespace-nowrap transition-colors"
                      >
                        {getRegionName(reg, language)}
                      </button>
                    </td>
                    {CROP_CATALOG.map((c) => {
                      const isExcl = exclSet.has(c.crop_id);
                      const share = shareMap.get(c.crop_id);
                      return (
                        <td key={c.crop_id} className="py-2 px-2 text-center tabular-nums">
                          {isExcl ? (
                            <span className="inline-block rounded bg-red-500/15 border border-red-400/35 px-1.5 py-0.5 text-[9px] font-semibold text-red-300">
                              ✕ {t('stats.restricted_cell')}
                            </span>
                          ) : share !== undefined ? (
                            <span
                              className={`inline-block rounded px-1.5 py-0.5 font-mono font-bold ${
                                share >= 20
                                  ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40'
                                  : 'bg-sky-500/15 text-sky-300 border border-sky-400/25'
                              }`}
                            >
                              {CROP_ICON_MAP[c.crop_id]} {share}%
                            </span>
                          ) : (
                            <span className="text-slate-600">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};
