// ============================================================
// components/layout/TopNavbar.tsx
// Persistent Top Main Navigation Bar for Multi-Page ZaminCraft
// ============================================================
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  BarChart3,
  Gamepad2,
  Globe,
  Map,
  Navigation,
  Satellite,
  Sprout,
} from 'lucide-react';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation } from '../../i18n';
import type { Language } from '../../types';

export const TopNavbar: React.FC = () => {
  const { language, setLanguage, selectedRegion, selectedDistrict } = useGameStore();
  const { t } = useTranslation(language);

  const languages: { code: Language; label: string }[] = [
    { code: 'uz', label: 'UZ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  const simPath = selectedRegion
    ? selectedDistrict
      ? `/simulator/${selectedRegion.region_id}/${selectedDistrict.id}`
      : `/simulator/${selectedRegion.region_id}`
    : '/simulator';

  const navItems = [
    { to: '/', label: t('nav.home'), icon: <Map size={14} />, end: true },
    { to: '/regions', label: t('nav.regions'), icon: <Navigation size={14} />, end: false },
    { to: simPath, label: t('nav.simulator'), icon: <Gamepad2 size={14} />, end: false },
    { to: '/statistics', label: t('nav.statistics'), icon: <BarChart3 size={14} />, end: false },
    { to: '/satellites', label: t('nav.satellites'), icon: <Satellite size={14} />, end: false },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-400/20 bg-slate-950/85 backdrop-blur-xl">
      <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
        {/* Brand Logo -> Home */}
        <NavLink to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-500/35 shadow-inner group-hover:bg-emerald-500/30 transition-colors">
            <Sprout size={19} className="text-emerald-400" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-100 leading-none">
              {t('app.title')}
            </h1>
            <p className="text-[10px] text-slate-400 leading-none mt-1 hidden xl:block">
              {t('app.subtitle')}
            </p>
          </div>
        </NavLink>

        {/* Center Multi-Page Main Nav Links */}
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-900/90 border border-slate-700/60 p-1"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950/60'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/75'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Right: UZ | RU | EN Switcher */}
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
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide transition-all duration-150 ${
                  language === l.code
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70'
                }`}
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
