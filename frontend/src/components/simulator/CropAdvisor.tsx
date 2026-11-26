// ============================================================
// components/simulator/CropAdvisor.tsx
// Smart Crop Alternative Engine comparison table
// ============================================================
import React from 'react';
import { Sparkles, Check } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation, formatUZS } from '../../i18n';
import type { HarvestResult } from '../../types';

interface CropAdvisorProps {
  harvest: HarvestResult;
}

export const CropAdvisor: React.FC<CropAdvisorProps> = ({ harvest }) => {
  const { language } = useGameStore();
  const { t } = useTranslation(language);

  const bestAlt = harvest.alternatives[0];

  const rows = [
    {
      crop_id: harvest.crop_id,
      name: t(`crops.${harvest.crop_id}`),
      yield_spha: harvest.yield_sentner_per_ha,
      water_m3: harvest.water_used_m3,
      efficiency: harvest.water_efficiency_kg_m3,
      profit: harvest.net_profit_uzs,
      advice:
        bestAlt && bestAlt.water_efficiency_kg_m3 > harvest.water_efficiency_kg_m3
          ? `${t('advisor.your_crop')} · ${bestAlt.recommendation_text[language]}`
          : t('advisor.your_crop'),
      isPlayer: true,
      isBest: false,
    },
    ...harvest.alternatives.map((alt, idx) => ({
      crop_id: alt.crop_id,
      name: alt.crop_name[language] ?? t(`crops.${alt.crop_id}`),
      yield_spha: alt.yield_sentner_per_ha,
      water_m3: alt.water_used_m3,
      efficiency: alt.water_efficiency_kg_m3,
      profit: alt.net_profit_uzs,
      advice: alt.recommendation_text[language] ?? alt.recommendation_text.uz,
      isPlayer: false,
      isBest: idx === 0 && alt.water_efficiency_kg_m3 > harvest.water_efficiency_kg_m3,
    })),
  ];

  return (
    <GlassCard className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-emerald-400" />
          <h3 className="text-sm font-bold text-slate-100">{t('harvest.alternatives')}</h3>
        </div>
        {bestAlt && bestAlt.water_efficiency_kg_m3 > harvest.water_efficiency_kg_m3 && (
          <Badge variant="emerald" size="sm">
            <Check size={11} />
            <span>
              {t('harvest.better_crop')}: {bestAlt.crop_name[language]} (
              {bestAlt.water_efficiency_kg_m3.toFixed(2)} kg/m³)
            </span>
          </Badge>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-700/60 text-[11px] text-slate-400">
              <th className="py-2 pr-3 font-medium">{t('advisor.crop')}</th>
              <th className="py-2 px-2 font-medium text-right">{t('advisor.yield')}</th>
              <th className="py-2 px-2 font-medium text-right">{t('advisor.water')}</th>
              <th className="py-2 px-2 font-medium text-right">{t('advisor.efficiency')}</th>
              <th className="py-2 px-2 font-medium text-right">{t('advisor.profit')}</th>
              <th className="py-2 pl-3 font-medium">{t('advisor.recommendation')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {rows.map((row) => (
              <tr
                key={row.crop_id}
                className={
                  row.isBest
                    ? 'bg-emerald-900/35 text-emerald-100'
                    : row.isPlayer
                    ? 'bg-slate-800/75 text-slate-100'
                    : 'text-slate-300 hover:bg-slate-800/30'
                }
              >
                <td className="py-2.5 pr-3 font-semibold whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <span>{row.name}</span>
                    {row.isPlayer && (
                      <Badge variant="slate" size="sm">
                        {t('advisor.your_crop')}
                      </Badge>
                    )}
                    {row.isBest && (
                      <Badge variant="emerald" size="sm">
                        {t('advisor.best_alt')}
                      </Badge>
                    )}
                  </div>
                </td>
                <td className="py-2.5 px-2 text-right font-mono">{row.yield_spha.toFixed(1)}</td>
                <td className="py-2.5 px-2 text-right font-mono">
                  {Math.round(row.water_m3).toLocaleString()}
                </td>
                <td className="py-2.5 px-2 text-right font-mono font-semibold text-sky-300">
                  {row.efficiency.toFixed(2)}
                </td>
                <td
                  className={`py-2.5 px-2 text-right font-mono whitespace-nowrap ${
                    row.profit >= 0 ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {formatUZS(row.profit)}
                </td>
                <td className="py-2.5 pl-3 text-[11px] text-slate-300 max-w-xs">
                  {row.advice}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
};
