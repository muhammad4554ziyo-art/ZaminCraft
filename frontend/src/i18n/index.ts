// ============================================================
// i18n/index.ts — i18n engine, helpers & translation hook
// ============================================================
import { useMemo } from 'react';
import type { CropStage, GrazingStatus, Language } from '../types';
import { uz } from './uz';
import { ru } from './ru';
import { en } from './en';

const translations: Record<Language, Record<string, string>> = { uz, ru, en };

export function useTranslation(lang: Language) {
  const t = useMemo(() => {
    const dict = translations[lang] ?? translations['uz'];
    return (key: string, params?: Record<string, string | number>): string => {
      let value = dict[key] ?? translations['en'][key] ?? key;
      if (params) {
        Object.entries(params).forEach(([k, v]) => {
          value = value.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
        });
      }
      return value;
    };
  }, [lang]);

  return { t, lang };
}

export function getRegionName(
  region: { name_uz: string; name_ru: string; name_en: string },
  lang: Language
): string {
  if (lang === 'uz') return region.name_uz;
  if (lang === 'ru') return region.name_ru;
  return region.name_en;
}

export function translateGrazingStatus(status: GrazingStatus, t: (k: string) => string): string {
  if (status === 'Tayyor') return t('advisory.ready');
  if (status === "O'rtacha") return t('advisory.moderate');
  return t('advisory.risk');
}

export function translateSoilType(soilType: string, t: (k: string) => string): string {
  const key = `soil.${soilType}`;
  const translated = t(key);
  return translated === key ? soilType : translated;
}

export function translateCropStage(stage: CropStage, t: (k: string) => string): string {
  switch (stage) {
    case "Urug'":
      return t('stages.seed');
    case "Ko'chat":
      return t('stages.sprout');
    case 'Vegetativ':
      return t('stages.vegetative');
    case 'Gullash':
      return t('stages.flowering');
    case 'Pishib yetilish':
      return t('stages.ripening');
    case 'Hosil':
      return t('stages.harvest');
    default:
      return stage;
  }
}

export function formatUZS(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  })
    .format(Math.round(amount))
    .replace(/,/g, ' ');
  return `${formatted} UZS`;
}
