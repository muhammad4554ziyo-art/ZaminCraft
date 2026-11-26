// ============================================================
// components/layout/Breadcrumbs.tsx
// Interactive Hierarchical Breadcrumb Trail:
// Uzbekistan > Region > District > Mahalla / Fermer Xo'jaliklari
// ============================================================
import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { getDistrictById, getDistrictName } from '../../data/districtsMeta';
import { useGameStore } from '../../stores/useGameStore';
import { getRegionName, useTranslation } from '../../i18n';

interface Crumb {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC = () => {
  const { regionId, districtId } = useParams<{ regionId?: string; districtId?: string }>();
  const location = useLocation();
  const { language, regions } = useGameStore();
  const { t } = useTranslation(language);

  const path = location.pathname;
  const activeRegion = regionId ? regions.find((r) => r.region_id === regionId) : undefined;
  const activeDistrict = districtId ? getDistrictById(districtId) : undefined;

  const crumbs: Crumb[] = [{ label: t('breadcrumbs.uzbekistan'), to: '/' }];

  if (path.startsWith('/regions')) {
    crumbs.push({ label: t('nav.regions'), to: '/regions' });
    if (activeRegion) {
      crumbs.push({
        label: getRegionName(activeRegion, language),
        to: `/regions/${activeRegion.region_id}`,
      });
    }
    if (activeDistrict) {
      crumbs.push({
        label: getDistrictName(activeDistrict, language),
        to: `/regions/${activeDistrict.region_id}/districts/${activeDistrict.id}`,
      });
      crumbs.push({ label: t('breadcrumbs.mahalla_farms') });
    }
  } else if (path.startsWith('/simulator')) {
    if (activeRegion) {
      crumbs.push({
        label: getRegionName(activeRegion, language),
        to: `/regions/${activeRegion.region_id}`,
      });
    }
    if (activeDistrict) {
      crumbs.push({
        label: getDistrictName(activeDistrict, language),
        to: `/regions/${activeDistrict.region_id}/districts/${activeDistrict.id}`,
      });
    }
    crumbs.push({ label: t('nav.simulator') });
  } else if (path.startsWith('/statistics')) {
    crumbs.push({ label: t('nav.statistics') });
  } else if (path.startsWith('/satellites')) {
    crumbs.push({ label: t('nav.satellites') });
  }

  return (
    <div className="border-b border-slate-800/70 bg-slate-950/60 backdrop-blur-md">
      <div className="max-w-[1600px] mx-auto px-4 py-2 flex items-center gap-1.5 text-xs overflow-x-auto no-scrollbar">
        <Home size={12} className="text-emerald-400 flex-shrink-0 mr-1" />
        {crumbs.map((c, idx) => {
          const isLast = idx === crumbs.length - 1;
          return (
            <React.Fragment key={`${c.label}-${idx}`}>
              {idx > 0 && <ChevronRight size={12} className="text-slate-600 flex-shrink-0" />}
              {c.to && !isLast ? (
                <Link
                  to={c.to}
                  className="text-slate-400 hover:text-emerald-300 transition-colors whitespace-nowrap font-medium"
                >
                  {c.label}
                </Link>
              ) : (
                <span className="text-emerald-300 font-semibold whitespace-nowrap">{c.label}</span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
