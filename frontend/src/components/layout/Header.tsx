// ============================================================
// components/layout/Header.tsx
// ============================================================
import React from 'react';
import { Sprout, Globe, BarChart3, Gamepad2 } from 'lucide-react';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation } from '../../i18n';
import type { Language, AppMode } from '../../types';

export const Header: React.FC = () => {
  const { language, setLanguage, mode, setMode } = useGameStore();
  const { t } = useTranslation(language);

  const languages: { code: Language; label: string }[] = [
    { code: 'uz', label: 'UZ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  const modes: { code: AppMode; icon: React.ReactNode; label: string }[] = [
    { code: 'monitor', icon: <BarChart3 size={15} />, label: t('nav.monitor') },
    { code: 'simulator', icon: <Gamepad2 size={15} />, label: t('nav.simulator') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-400/20 bg-slate-950/80 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-500/30 shadow-inner">
            <Sprout size={19} className="text-emerald-400" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-100 leading-none">
              {t('app.title')}
            </h1>
            <p className="text-[11px] text-slate-400 leading-none mt-1 hidden md:block">
              {t('app.subtitle')}
            </p>
          </div>
        </div>

        {/* Center: Mode toggle */}
        <div className="flex items-center gap-1 rounded-xl bg-slate-900/90 border border-slate-700/60 p-1">
          {modes.map((m) => (
            <button
              key={m.code}
              type="button"
              onClick={() => setMode(m.code)}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200
                ${
                  mode === m.code
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
                }
              `}
            >
              {m.icon}
              <span>{m.label}</span>
            </button>
          ))}
        </div>

        {/* Right: Prominent UZ | RU | EN Switcher */}
        <div className="flex items-center gap-2">
          <Globe size={15} className="text-slate-400 hidden sm:block" />
          <div
            role="group"
            aria-label={t('nav.language')}
            className="flex items-center gap-0.5 rounded-xl bg-slate-900/90 border border-slate-700/60 p-1"
          >
            {languages.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLanguage(l.code)}
                className={`
                  px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200
                  ${
                    language === l.code
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70'
                  }
                `}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
