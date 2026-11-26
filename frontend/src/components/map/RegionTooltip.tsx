// ============================================================
// components/map/RegionTooltip.tsx
// ============================================================
import React from 'react';
import type { Region, Language } from '../../types';
import { getRegionName, translateGrazingStatus, useTranslation } from '../../i18n';

interface RegionTooltipProps {
  region: Region;
  language: Language;
}

function getMoistureColor(pct: number): string {
  if (pct < 30) return '#ef4444';
  if (pct < 60) return '#f59e0b';
  return '#10b981';
}

function getGrazingColor(status: string): string {
  if (status === 'Tayyor') return '#10b981';
  if (status === "O'rtacha") return '#f59e0b';
  return '#ef4444';
}

export const RegionTooltip: React.FC<RegionTooltipProps> = ({ region, language }) => {
  const { t } = useTranslation(language);
  const name = getRegionName(region, language);
  const moistureColor = getMoistureColor(region.baseline_moisture_pct);
  const grazingColor = getGrazingColor(region.grazing_status);

  return (
    <div className="min-w-[180px] font-sans">
      <div className="font-bold text-sm text-slate-100 mb-2 pb-1.5 border-b border-slate-600">
        {name}
      </div>
      <div className="space-y-1 text-xs">
        <div className="flex justify-between gap-3">
          <span className="text-slate-400">{t('layer.moisture')}</span>
          <span style={{ color: moistureColor }} className="font-semibold">
            {region.baseline_moisture_pct.toFixed(1)}%
          </span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-400">NDVI</span>
          <span className="text-green-400 font-semibold">{region.ndvi.toFixed(2)}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-400">LST</span>
          <span className="text-orange-400 font-semibold">{region.lst_celsius.toFixed(1)}°C</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-400">{t('advisory.grazing_status')}</span>
          <span style={{ color: grazingColor }} className="font-semibold">
            {translateGrazingStatus(region.grazing_status, t)}
          </span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-slate-400">{t('advisory.area')}</span>
          <span className="text-slate-300">{region.area_km2.toLocaleString()} km²</span>
        </div>
      </div>
      <div className="mt-2 text-[10px] text-slate-500 text-center">{t('map.click_hint')}</div>
    </div>
  );
};
