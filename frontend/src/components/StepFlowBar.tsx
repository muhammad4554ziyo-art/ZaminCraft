// ============================================================
// components/StepFlowBar.tsx
// Strict 4-Step User Flow Indicator:
// 1. Viloyat -> 2. Tuman -> 3. Tahlil & Mening Xo'jaligim -> 4. 2028 Simulyator
// ============================================================
import React from 'react';
import { Check, Compass, Gamepad2, MapPin, Satellite } from 'lucide-react';
import { useGameStore } from '../stores/useGameStore';
import { getDistrictName } from '../data/districtsMeta';
import { getRegionName, useTranslation } from '../i18n';

export const StepFlowBar: React.FC = () => {
  const {
    language,
    mode,
    setMode,
    selectedRegion,
    selectedDistrict,
    simSession,
  } = useGameStore();
  const { t } = useTranslation(language);

  const regionDone = Boolean(selectedRegion);
  const districtDone = Boolean(selectedDistrict);
  const simActive = mode === 'simulator';

  const steps = [
    {
      num: 1,
      title: t('flow.step1_short'),
      sub: selectedRegion ? getRegionName(selectedRegion, language) : t('map.select_region'),
      icon: <MapPin size={13} />,
      done: regionDone,
      active: !simActive && !regionDone,
      onClick: () => setMode('monitor'),
    },
    {
      num: 2,
      title: t('flow.step2_short'),
      sub: selectedDistrict
        ? getDistrictName(selectedDistrict, language)
        : t('district.whole_region'),
      icon: <Compass size={13} />,
      done: districtDone,
      active: !simActive && regionDone && !districtDone,
      onClick: () => setMode('monitor'),
    },
    {
      num: 3,
      title: t('flow.step3_short'),
      sub: selectedDistrict ? t('district.aoi_district') : t('district.aoi_region'),
      icon: <Satellite size={13} />,
      done: simActive,
      active: !simActive && regionDone,
      onClick: () => setMode('monitor'),
    },
    {
      num: 4,
      title: t('flow.step4_short'),
      sub: simSession
        ? `${t('sim.week')} ${simSession.weekly_states.length}/24`
        : t('myfarm.cta_sim'),
      icon: <Gamepad2 size={13} />,
      done: false,
      active: simActive,
      onClick: () => setMode('simulator'),
    },
  ];

  return (
    <nav
      aria-label="ZaminCraft 4-step workflow"
      className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4"
    >
      {steps.map((s) => (
        <button
          key={s.num}
          type="button"
          onClick={s.onClick}
          className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all backdrop-blur-xl ${
            s.active
              ? 'border-emerald-400/60 bg-emerald-500/15 shadow-[0_0_20px_rgba(16,185,129,0.18)]'
              : s.done
              ? 'border-emerald-400/25 bg-slate-950/75 hover:border-emerald-400/45'
              : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'
          }`}
        >
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-lg text-[11px] font-bold flex-shrink-0 ${
              s.active
                ? 'bg-emerald-500 text-slate-950'
                : s.done
                ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            {s.done && !s.active ? <Check size={12} /> : s.icon}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-slate-100 truncate">{s.title}</p>
            <p className="text-[10px] text-slate-400 truncate">{s.sub}</p>
          </div>
        </button>
      ))}
    </nav>
  );
};
