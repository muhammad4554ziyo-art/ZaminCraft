// ============================================================
// components/simulator/FarmCanvas.tsx
// 2.5D Isometric-style virtual plot with soil moisture shift
// and progressive crop growth stages
// ============================================================
import React, { useMemo, useState } from 'react';
import { Droplets, Sparkles } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation, translateCropStage } from '../../i18n';
import type { CropId, CropStage } from '../../types';

interface FarmCanvasProps {
  moisturePct: number;
  cropId: CropId;
  cropStage: CropStage;
  irrigationAppliedMm: number;
  fertilizerApplied: boolean;
  healthScore: number;
}

const CELL_VARIATIONS = Array.from({ length: 64 }, (_, i) => {
  // Deterministic micro-topography variation (±6%) so grid doesn't flicker on re-render
  const seed = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return ((seed - Math.floor(seed)) - 0.5) * 12;
});

function interpolateSoilColor(pct: number): string {
  const clamped = Math.max(0, Math.min(100, pct)) / 100;
  // Dry cracked ochre (#9c6b3b) -> optimal loam (#4e3b24) -> wet dark loam (#1f3b2c)
  if (clamped < 0.5) {
    const t = clamped / 0.5;
    const r = Math.round(156 + (78 - 156) * t);
    const g = Math.round(107 + (59 - 107) * t);
    const b = Math.round(59 + (36 - 59) * t);
    return `rgb(${r}, ${g}, ${b})`;
  }
  const t = (clamped - 0.5) / 0.5;
  const r = Math.round(78 + (31 - 78) * t);
  const g = Math.round(59 + (68 - 59) * t);
  const b = Math.round(36 + (48 - 36) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

const MATURE_EMOJI: Record<CropId, string> = {
  wheat: '🌾',
  corn: '🌽',
  cotton: '☁️',
  alfalfa: '🍀',
  sorghum: '🌾',
  rice: '🌾',
  vineyard: '🍇',
  orchard: '🍎',
  melon: '🍉',
  vegetable: '🍅',
};

function cropVisual(stage: CropStage, cropId: CropId, healthScore: number): { emoji: string; scale: number } {
  const stressed = healthScore < 40;
  switch (stage) {
    case "Urug'":
      return { emoji: '🫘', scale: 0.65 };
    case "Ko'chat":
      return { emoji: '🌱', scale: 0.8 };
    case 'Vegetativ':
      return { emoji: stressed ? '🥀' : '🌿', scale: 0.95 };
    case 'Gullash':
      return { emoji: stressed ? '🥀' : cropId === 'cotton' || cropId === 'orchard' ? '🌸' : '🌾', scale: 1.05 };
    case 'Pishib yetilish':
      return {
        emoji: MATURE_EMOJI[cropId] ?? '🌾',
        scale: 1.1,
      };
    case 'Hosil':
      return {
        emoji: MATURE_EMOJI[cropId] ?? '🌾',
        scale: 1.18,
      };
  }
}

export const FarmCanvas: React.FC<FarmCanvasProps> = ({
  moisturePct,
  cropId,
  cropStage,
  irrigationAppliedMm,
  fertilizerApplied,
  healthScore,
}) => {
  const { language } = useGameStore();
  const { t } = useTranslation(language);
  const [hoveredCell, setHoveredCell] = useState<{ idx: number; moisture: number } | null>(null);

  const cells = useMemo(() => {
    return CELL_VARIATIONS.map((delta, idx) => {
      const m = Math.max(0, Math.min(100, moisturePct + delta));
      return { idx, moisture: m, bg: interpolateSoilColor(m) };
    });
  }, [moisturePct]);

  const { emoji, scale } = cropVisual(cropStage, cropId, healthScore);

  return (
    <GlassCard className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-100">{t('sim.canvas_title')}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Badge variant="emerald" size="sm">
            {translateCropStage(cropStage, t)}
          </Badge>
          {irrigationAppliedMm > 0 && (
            <Badge variant="sky" size="sm" pulse>
              <Droplets size={11} />
              <span>+{irrigationAppliedMm} mm</span>
            </Badge>
          )}
          {fertilizerApplied && (
            <Badge variant="amber" size="sm">
              <Sparkles size={11} />
              <span>NPK+</span>
            </Badge>
          )}
        </div>
      </div>

      {/* 2.5D perspective container */}
      <div className="relative flex flex-col items-center justify-center rounded-xl bg-slate-950/70 border border-slate-800/80 p-4 overflow-hidden">
        {irrigationAppliedMm > 0 && (
          <div className="pointer-events-none absolute inset-0 bg-sky-500/5 animate-pulse" />
        )}

        <div
          className="grid grid-cols-8 gap-1.5 w-full max-w-[360px]"
          style={{
            transform: 'perspective(650px) rotateX(18deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          {cells.map((cell) => (
            <div
              key={cell.idx}
              onMouseEnter={() => setHoveredCell({ idx: cell.idx, moisture: cell.moisture })}
              onMouseLeave={() => setHoveredCell(null)}
              className="farm-cell relative aspect-square rounded-md border border-black/25 flex items-center justify-center shadow-inner cursor-crosshair select-none"
              style={{ backgroundColor: cell.bg }}
            >
              <span
                className="transition-transform duration-500 leading-none"
                style={{ transform: `scale(${scale})`, fontSize: '15px' }}
              >
                {emoji}
              </span>
            </div>
          ))}
        </div>

        {/* Cell inspection bar */}
        <div className="mt-4 flex items-center justify-between w-full text-[11px] text-slate-400">
          <span>
            {hoveredCell
              ? `${t('sim.plot_cell')} #${hoveredCell.idx + 1}: ${hoveredCell.moisture.toFixed(1)}%`
              : `${t('sim.soil_moisture')}: ${moisturePct.toFixed(1)}%`}
          </span>
          <span>
            {t('sim.health')}: <strong className="text-emerald-400">{healthScore.toFixed(0)}/100</strong>
          </span>
        </div>
      </div>
    </GlassCard>
  );
};
