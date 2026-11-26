// ============================================================
// data/districtsMeta.ts
// Curated Uzbekistan District Dataset (81 Districts x 13 Regions)
// Includes 10-crop multipliers, exclusions, mahallas & fermer xojaliklari
// Auto-synced with backend/app/data/districts_data.json
// ============================================================
import type { CropId, District, Language, Region } from '../types';

export type WaterRiskLevel = 'low' | 'moderate' | 'high';

export const DISTRICTS_META: ReadonlyArray<District> = [
  {
    "id": "qoshtepa",
    "region_id": "fargona",
    "name_uz": "Qo'shtepa tumani",
    "name_ru": "Куштепинский район",
    "name_en": "Kushtepa District",
    "lat": 40.54,
    "lng": 71.62,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 49.5,
    "ndvi": 0.43,
    "ndwi": -0.068,
    "surface_temp_c": 12.2,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.3,
    "water_cost_per_m3_uzs": 340,
    "crop_multipliers": {
      "cotton": 1.24,
      "wheat": 1.18,
      "corn": 1.2,
      "alfalfa": 1.12,
      "sorghum": 1.16,
      "rice": 1.09,
      "vineyard": 1.24,
      "orchard": 0.89,
      "melon": 1.44,
      "vegetable": 1.39
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 17
      },
      {
        "crop_id": "vineyard",
        "share_pct": 12
      },
      {
        "crop_id": "vegetable",
        "share_pct": 10
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "qoshtepa_mahalla_1",
        "name_uz": "Qo'shtepa — Baraka MFY",
        "name_ru": "Куштепинский — МФЙ Барака",
        "name_en": "Kushtepa — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 47.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "qoshtepa_mahalla_2",
        "name_uz": "Qo'shtepa — Chinor MFY",
        "name_ru": "Куштепинский — МФЙ Чинор",
        "name_en": "Kushtepa — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 49.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "qoshtepa_mahalla_3",
        "name_uz": "Qo'shtepa — Yangiyer MFY",
        "name_ru": "Куштепинский — МФЙ Янгиер",
        "name_en": "Kushtepa — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 51.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "qoshtepa_fermer_1",
        "name_uz": "«Qo'shtepa Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Куштепинский Дехконобод Зиёси»",
        "name_en": "Kushtepa Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 51.6,
        "status": "optimal"
      },
      {
        "id": "qoshtepa_fermer_2",
        "name_uz": "«Qo'shtepa Jayxun Hosil» FX",
        "name_ru": "ФХ «Куштепинский Джейхун Хосил»",
        "name_en": "Kushtepa Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 49.5,
        "status": "optimal"
      },
      {
        "id": "qoshtepa_fermer_3",
        "name_uz": "«Qo'shtepa Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Куштепинский Замин Олтин Далалари»",
        "name_en": "Kushtepa Zamin Golden Fields Farm",
        "specialization": "orchard",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 47.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "rishton",
    "region_id": "fargona",
    "name_uz": "Rishton tumani",
    "name_ru": "Риштанский район",
    "name_en": "Rishtan District",
    "lat": 40.35,
    "lng": 71.28,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 54.0,
    "ndvi": 0.48,
    "ndwi": -0.023,
    "surface_temp_c": 11.5,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.0,
    "water_cost_per_m3_uzs": 320,
    "crop_multipliers": {
      "cotton": 1.22,
      "wheat": 1.26,
      "corn": 1.32,
      "alfalfa": 1.25,
      "sorghum": 1.15,
      "rice": 1.14,
      "vineyard": 1.3,
      "orchard": 1.22,
      "melon": 1.29,
      "vegetable": 1.46
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 17
      },
      {
        "crop_id": "vineyard",
        "share_pct": 12
      },
      {
        "crop_id": "vegetable",
        "share_pct": 10
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "rishton_mahalla_1",
        "name_uz": "Rishton — Navbahor MFY",
        "name_ru": "Риштанский — МФЙ Навбахор",
        "name_en": "Rishtan — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 52.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "rishton_mahalla_2",
        "name_uz": "Rishton — Yoshlik MFY",
        "name_ru": "Риштанский — МФЙ Ёшлик",
        "name_en": "Rishtan — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 54.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "rishton_mahalla_3",
        "name_uz": "Rishton — Guliston MFY",
        "name_ru": "Риштанский — МФЙ Гулистон",
        "name_en": "Rishtan — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 55.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "rishton_fermer_1",
        "name_uz": "«Rishton Jayxun Hosil» FX",
        "name_ru": "ФХ «Риштанский Джейхун Хосил»",
        "name_en": "Rishtan Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 56.1,
        "status": "optimal"
      },
      {
        "id": "rishton_fermer_2",
        "name_uz": "«Rishton Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Риштанский Замин Олтин Далалари»",
        "name_en": "Rishtan Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 54.0,
        "status": "optimal"
      },
      {
        "id": "rishton_fermer_3",
        "name_uz": "«Rishton Turon Agro Eko» FX",
        "name_ru": "ФХ «Риштанский Турон Агро Эко»",
        "name_en": "Rishtan Turon Agro Eco Farm",
        "specialization": "orchard",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 51.9,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "oltiariq",
    "region_id": "fargona",
    "name_uz": "Oltiariq tumani",
    "name_ru": "Алтыарыкский район",
    "name_en": "Altiarik District",
    "lat": 40.39,
    "lng": 71.48,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 55.5,
    "ndvi": 0.49,
    "ndwi": -0.014,
    "surface_temp_c": 11.3,
    "pasture_status": "optimal",
    "base_et0_mm_day": 3.9,
    "water_cost_per_m3_uzs": 315,
    "crop_multipliers": {
      "cotton": 1.2,
      "wheat": 1.25,
      "corn": 1.35,
      "alfalfa": 1.3,
      "sorghum": 1.14,
      "rice": 1.15,
      "vineyard": 1.55,
      "orchard": 1.22,
      "melon": 1.3,
      "vegetable": 1.47
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 17
      },
      {
        "crop_id": "vineyard",
        "share_pct": 12
      },
      {
        "crop_id": "vegetable",
        "share_pct": 10
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "oltiariq_mahalla_1",
        "name_uz": "Oltiariq — Yoshlik MFY",
        "name_ru": "Алтыарыкский — МФЙ Ёшлик",
        "name_en": "Altiarik — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 53.7,
        "dominant_activity": "vineyard"
      },
      {
        "id": "oltiariq_mahalla_2",
        "name_uz": "Oltiariq — Guliston MFY",
        "name_ru": "Алтыарыкский — МФЙ Гулистон",
        "name_en": "Altiarik — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 55.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "oltiariq_mahalla_3",
        "name_uz": "Oltiariq — Baraka MFY",
        "name_ru": "Алтыарыкский — МФЙ Барака",
        "name_en": "Altiarik — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 57.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "oltiariq_fermer_1",
        "name_uz": "«Oltiariq Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Алтыарыкский Дехконобод Зиёси»",
        "name_en": "Altiarik Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 57.6,
        "status": "optimal"
      },
      {
        "id": "oltiariq_fermer_2",
        "name_uz": "«Oltiariq Jayxun Hosil» FX",
        "name_ru": "ФХ «Алтыарыкский Джейхун Хосил»",
        "name_en": "Altiarik Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 55.5,
        "status": "optimal"
      },
      {
        "id": "oltiariq_fermer_3",
        "name_uz": "«Oltiariq Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Алтыарыкский Замин Олтин Далалари»",
        "name_en": "Altiarik Zamin Golden Fields Farm",
        "specialization": "orchard",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 53.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "quva",
    "region_id": "fargona",
    "name_uz": "Quva tumani",
    "name_ru": "Кувинский район",
    "name_en": "Kuva District",
    "lat": 40.52,
    "lng": 72.02,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 56.0,
    "ndvi": 0.5,
    "ndwi": -0.005,
    "surface_temp_c": 11.2,
    "pasture_status": "optimal",
    "base_et0_mm_day": 3.9,
    "water_cost_per_m3_uzs": 310,
    "crop_multipliers": {
      "cotton": 1.18,
      "wheat": 1.28,
      "corn": 1.34,
      "alfalfa": 1.32,
      "sorghum": 1.12,
      "rice": 1.15,
      "vineyard": 1.31,
      "orchard": 1.56,
      "melon": 1.3,
      "vegetable": 1.47
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 17
      },
      {
        "crop_id": "vineyard",
        "share_pct": 12
      },
      {
        "crop_id": "vegetable",
        "share_pct": 10
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "quva_mahalla_1",
        "name_uz": "Quva — Baraka MFY",
        "name_ru": "Кувинский — МФЙ Барака",
        "name_en": "Kuva — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 54.2,
        "dominant_activity": "orchard"
      },
      {
        "id": "quva_mahalla_2",
        "name_uz": "Quva — Chinor MFY",
        "name_ru": "Кувинский — МФЙ Чинор",
        "name_en": "Kuva — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 56.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "quva_mahalla_3",
        "name_uz": "Quva — Yangiyer MFY",
        "name_ru": "Кувинский — МФЙ Янгиер",
        "name_en": "Kuva — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 57.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "quva_fermer_1",
        "name_uz": "«Quva Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Кувинский Замин Олтин Далалари»",
        "name_en": "Kuva Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 58.1,
        "status": "optimal"
      },
      {
        "id": "quva_fermer_2",
        "name_uz": "«Quva Turon Agro Eko» FX",
        "name_ru": "ФХ «Кувинский Турон Агро Эко»",
        "name_en": "Kuva Turon Agro Eco Farm",
        "specialization": "cotton",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 56.0,
        "status": "optimal"
      },
      {
        "id": "quva_fermer_3",
        "name_uz": "«Quva Vodiy Barakasi» FX",
        "name_ru": "ФХ «Кувинский Водий Баракаси»",
        "name_en": "Kuva Valley Harvest Farm",
        "specialization": "orchard",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 53.9,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "bagdod",
    "region_id": "fargona",
    "name_uz": "Bag'dod tumani",
    "name_ru": "Багдадский район",
    "name_en": "Bagdad District",
    "lat": 40.46,
    "lng": 71.18,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 53.5,
    "ndvi": 0.47,
    "ndwi": -0.032,
    "surface_temp_c": 11.6,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.1,
    "water_cost_per_m3_uzs": 330,
    "crop_multipliers": {
      "cotton": 1.26,
      "wheat": 1.28,
      "corn": 1.25,
      "alfalfa": 1.22,
      "sorghum": 1.16,
      "rice": 1.14,
      "vineyard": 0.96,
      "orchard": 0.93,
      "melon": 1.28,
      "vegetable": 1.46
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 17
      },
      {
        "crop_id": "vineyard",
        "share_pct": 12
      },
      {
        "crop_id": "vegetable",
        "share_pct": 10
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "bagdod_mahalla_1",
        "name_uz": "Bag'dod — Guliston MFY",
        "name_ru": "Багдадский — МФЙ Гулистон",
        "name_en": "Bagdad — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 51.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "bagdod_mahalla_2",
        "name_uz": "Bag'dod — Baraka MFY",
        "name_ru": "Багдадский — МФЙ Барака",
        "name_en": "Bagdad — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 53.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "bagdod_mahalla_3",
        "name_uz": "Bag'dod — Chinor MFY",
        "name_ru": "Багдадский — МФЙ Чинор",
        "name_en": "Bagdad — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 55.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "bagdod_fermer_1",
        "name_uz": "«Bag'dod Jayxun Hosil» FX",
        "name_ru": "ФХ «Багдадский Джейхун Хосил»",
        "name_en": "Bagdad Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 55.6,
        "status": "optimal"
      },
      {
        "id": "bagdod_fermer_2",
        "name_uz": "«Bag'dod Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Багдадский Замин Олтин Далалари»",
        "name_en": "Bagdad Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 53.5,
        "status": "optimal"
      },
      {
        "id": "bagdod_fermer_3",
        "name_uz": "«Bag'dod Turon Agro Eko» FX",
        "name_ru": "ФХ «Багдадский Турон Агро Эко»",
        "name_en": "Bagdad Turon Agro Eco Farm",
        "specialization": "orchard",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 51.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "buvayda",
    "region_id": "fargona",
    "name_uz": "Buvayda tumani",
    "name_ru": "Бувайдинский район",
    "name_en": "Buvayda District",
    "lat": 40.58,
    "lng": 71.12,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 51.0,
    "ndvi": 0.45,
    "ndwi": -0.05,
    "surface_temp_c": 12.0,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.2,
    "water_cost_per_m3_uzs": 335,
    "crop_multipliers": {
      "cotton": 1.25,
      "wheat": 1.24,
      "corn": 1.22,
      "alfalfa": 1.18,
      "sorghum": 1.18,
      "rice": 1.12,
      "vineyard": 0.95,
      "orchard": 0.91,
      "melon": 1.26,
      "vegetable": 1.43
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 17
      },
      {
        "crop_id": "vineyard",
        "share_pct": 12
      },
      {
        "crop_id": "vegetable",
        "share_pct": 10
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "buvayda_mahalla_1",
        "name_uz": "Buvayda — Guliston MFY",
        "name_ru": "Бувайдинский — МФЙ Гулистон",
        "name_en": "Buvayda — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 49.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "buvayda_mahalla_2",
        "name_uz": "Buvayda — Baraka MFY",
        "name_ru": "Бувайдинский — МФЙ Барака",
        "name_en": "Buvayda — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 51.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "buvayda_mahalla_3",
        "name_uz": "Buvayda — Chinor MFY",
        "name_ru": "Бувайдинский — МФЙ Чинор",
        "name_en": "Buvayda — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 52.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "buvayda_fermer_1",
        "name_uz": "«Buvayda Turon Agro Eko» FX",
        "name_ru": "ФХ «Бувайдинский Турон Агро Эко»",
        "name_en": "Buvayda Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 53.1,
        "status": "optimal"
      },
      {
        "id": "buvayda_fermer_2",
        "name_uz": "«Buvayda Vodiy Barakasi» FX",
        "name_ru": "ФХ «Бувайдинский Водий Баракаси»",
        "name_en": "Buvayda Valley Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 51.0,
        "status": "optimal"
      },
      {
        "id": "buvayda_fermer_3",
        "name_uz": "«Buvayda Nurli Sug'orish» FX",
        "name_ru": "ФХ «Бувайдинский Нурли Сугориш»",
        "name_en": "Buvayda Sunlit Irrigation Farm",
        "specialization": "orchard",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 48.9,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "uchkoprik",
    "region_id": "fargona",
    "name_uz": "Uchko'prik tumani",
    "name_ru": "Учкуприкский район",
    "name_en": "Uchkuprik District",
    "lat": 40.52,
    "lng": 70.95,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 54.5,
    "ndvi": 0.48,
    "ndwi": -0.023,
    "surface_temp_c": 11.5,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.0,
    "water_cost_per_m3_uzs": 325,
    "crop_multipliers": {
      "cotton": 1.21,
      "wheat": 1.3,
      "corn": 1.29,
      "alfalfa": 1.24,
      "sorghum": 1.15,
      "rice": 1.14,
      "vineyard": 1.3,
      "orchard": 1.21,
      "melon": 1.29,
      "vegetable": 1.46
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 17
      },
      {
        "crop_id": "vineyard",
        "share_pct": 12
      },
      {
        "crop_id": "vegetable",
        "share_pct": 10
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "uchkoprik_mahalla_1",
        "name_uz": "Uchko'prik — Guliston MFY",
        "name_ru": "Учкуприкский — МФЙ Гулистон",
        "name_en": "Uchkuprik — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 52.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "uchkoprik_mahalla_2",
        "name_uz": "Uchko'prik — Baraka MFY",
        "name_ru": "Учкуприкский — МФЙ Барака",
        "name_en": "Uchkuprik — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 54.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "uchkoprik_mahalla_3",
        "name_uz": "Uchko'prik — Chinor MFY",
        "name_ru": "Учкуприкский — МФЙ Чинор",
        "name_en": "Uchkuprik — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 56.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "uchkoprik_fermer_1",
        "name_uz": "«Uchko'prik Jayxun Hosil» FX",
        "name_ru": "ФХ «Учкуприкский Джейхун Хосил»",
        "name_en": "Uchkuprik Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 56.6,
        "status": "optimal"
      },
      {
        "id": "uchkoprik_fermer_2",
        "name_uz": "«Uchko'prik Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Учкуприкский Замин Олтин Далалари»",
        "name_en": "Uchkuprik Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 54.5,
        "status": "optimal"
      },
      {
        "id": "uchkoprik_fermer_3",
        "name_uz": "«Uchko'prik Turon Agro Eko» FX",
        "name_ru": "ФХ «Учкуприкский Турон Агро Эко»",
        "name_en": "Uchkuprik Turon Agro Eco Farm",
        "specialization": "orchard",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 52.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "yozyovon",
    "region_id": "fargona",
    "name_uz": "Yozyovon tumani",
    "name_ru": "Язъяванский район",
    "name_en": "Yozyovon District",
    "lat": 40.64,
    "lng": 71.75,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 42.5,
    "ndvi": 0.36,
    "ndwi": -0.131,
    "surface_temp_c": 13.1,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.6,
    "water_cost_per_m3_uzs": 365,
    "crop_multipliers": {
      "cotton": 1.18,
      "wheat": 1.12,
      "corn": 1.05,
      "alfalfa": 1.08,
      "sorghum": 1.22,
      "rice": 0.48,
      "vineyard": 1.19,
      "orchard": 0.85,
      "melon": 1.38,
      "vegetable": 1.33
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 17
      },
      {
        "crop_id": "vineyard",
        "share_pct": 12
      },
      {
        "crop_id": "vegetable",
        "share_pct": 10
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Yozyovon cho'l-qumloq massivida yuqori bug'lanish tufayli suv ko'p talab etuvchi sholi ekilmaydi.",
          "ru": "В песчано-степном массиве Язъявана влагоёмкий рис не возделывается.",
          "en": "High evaporation in Yozyovon's sandy steppe restricts paddy rice cultivation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "yozyovon_mahalla_1",
        "name_uz": "Yozyovon — Yangiyer MFY",
        "name_ru": "Язъяванский — МФЙ Янгиер",
        "name_en": "Yozyovon — Yangiyer Community",
        "households_farming": 185,
        "soil_moisture_pct": 40.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "yozyovon_mahalla_2",
        "name_uz": "Yozyovon — Navbahor MFY",
        "name_ru": "Язъяванский — МФЙ Навбахор",
        "name_en": "Yozyovon — Navbakhor Community",
        "households_farming": 232,
        "soil_moisture_pct": 42.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "yozyovon_mahalla_3",
        "name_uz": "Yozyovon — Yoshlik MFY",
        "name_ru": "Язъяванский — МФЙ Ёшлик",
        "name_en": "Yozyovon — Yoshlik Community",
        "households_farming": 279,
        "soil_moisture_pct": 44.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "yozyovon_fermer_1",
        "name_uz": "«Yozyovon Vodiy Barakasi» FX",
        "name_ru": "ФХ «Язъяванский Водий Баракаси»",
        "name_en": "Yozyovon Valley Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 44.6,
        "status": "optimal"
      },
      {
        "id": "yozyovon_fermer_2",
        "name_uz": "«Yozyovon Nurli Sug'orish» FX",
        "name_ru": "ФХ «Язъяванский Нурли Сугориш»",
        "name_en": "Yozyovon Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 42.5,
        "status": "optimal"
      },
      {
        "id": "yozyovon_fermer_3",
        "name_uz": "«Yozyovon Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Язъяванский Дехконобод Зиёси»",
        "name_en": "Yozyovon Dehkanabad Farm Farm",
        "specialization": "orchard",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 40.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "asaka",
    "region_id": "andijon",
    "name_uz": "Asaka tumani",
    "name_ru": "Асакинский район",
    "name_en": "Asaka District",
    "lat": 40.64,
    "lng": 72.24,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 50.0,
    "ndvi": 0.45,
    "ndwi": -0.053,
    "surface_temp_c": 11.9,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.1,
    "water_cost_per_m3_uzs": 325,
    "crop_multipliers": {
      "cotton": 1.24,
      "wheat": 1.26,
      "corn": 1.3,
      "alfalfa": 1.22,
      "sorghum": 1.14,
      "rice": 1.13,
      "vineyard": 1.29,
      "orchard": 1.21,
      "melon": 1.28,
      "vegetable": 1.45
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 30
      },
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "orchard",
        "share_pct": 14
      },
      {
        "crop_id": "vegetable",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 8
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "asaka_mahalla_1",
        "name_uz": "Asaka — Yoshlik MFY",
        "name_ru": "Асакинский — МФЙ Ёшлик",
        "name_en": "Asaka — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 48.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "asaka_mahalla_2",
        "name_uz": "Asaka — Guliston MFY",
        "name_ru": "Асакинский — МФЙ Гулистон",
        "name_en": "Asaka — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 50.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "asaka_mahalla_3",
        "name_uz": "Asaka — Baraka MFY",
        "name_ru": "Асакинский — МФЙ Барака",
        "name_en": "Asaka — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 51.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "asaka_fermer_1",
        "name_uz": "«Asaka Turon Agro Eko» FX",
        "name_ru": "ФХ «Асакинский Турон Агро Эко»",
        "name_en": "Asaka Turon Agro Eco Farm",
        "specialization": "cotton",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 52.1,
        "status": "optimal"
      },
      {
        "id": "asaka_fermer_2",
        "name_uz": "«Asaka Vodiy Barakasi» FX",
        "name_ru": "ФХ «Асакинский Водий Баракаси»",
        "name_en": "Asaka Valley Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 50.0,
        "status": "optimal"
      },
      {
        "id": "asaka_fermer_3",
        "name_uz": "«Asaka Nurli Sug'orish» FX",
        "name_ru": "ФХ «Асакинский Нурли Сугориш»",
        "name_en": "Asaka Sunlit Irrigation Farm",
        "specialization": "orchard",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 47.9,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "baliqchi",
    "region_id": "andijon",
    "name_uz": "Baliqchi tumani",
    "name_ru": "Балыкчинский район",
    "name_en": "Baliqchi District",
    "lat": 40.82,
    "lng": 72.02,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 51.5,
    "ndvi": 0.46,
    "ndwi": -0.044,
    "surface_temp_c": 11.7,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.1,
    "water_cost_per_m3_uzs": 320,
    "crop_multipliers": {
      "cotton": 1.26,
      "wheat": 1.28,
      "corn": 1.27,
      "alfalfa": 1.25,
      "sorghum": 1.15,
      "rice": 1.14,
      "vineyard": 0.97,
      "orchard": 0.93,
      "melon": 1.29,
      "vegetable": 1.47
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 30
      },
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "orchard",
        "share_pct": 14
      },
      {
        "crop_id": "vegetable",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 8
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "baliqchi_mahalla_1",
        "name_uz": "Baliqchi — Yangiyer MFY",
        "name_ru": "Балыкчинский — МФЙ Янгиер",
        "name_en": "Baliqchi — Yangiyer Community",
        "households_farming": 185,
        "soil_moisture_pct": 49.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "baliqchi_mahalla_2",
        "name_uz": "Baliqchi — Navbahor MFY",
        "name_ru": "Балыкчинский — МФЙ Навбахор",
        "name_en": "Baliqchi — Navbakhor Community",
        "households_farming": 232,
        "soil_moisture_pct": 51.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "baliqchi_mahalla_3",
        "name_uz": "Baliqchi — Yoshlik MFY",
        "name_ru": "Балыкчинский — МФЙ Ёшлик",
        "name_en": "Baliqchi — Yoshlik Community",
        "households_farming": 279,
        "soil_moisture_pct": 53.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "baliqchi_fermer_1",
        "name_uz": "«Baliqchi Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Балыкчинский Замин Олтин Далалари»",
        "name_en": "Baliqchi Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 53.6,
        "status": "optimal"
      },
      {
        "id": "baliqchi_fermer_2",
        "name_uz": "«Baliqchi Turon Agro Eko» FX",
        "name_ru": "ФХ «Балыкчинский Турон Агро Эко»",
        "name_en": "Baliqchi Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 51.5,
        "status": "optimal"
      },
      {
        "id": "baliqchi_fermer_3",
        "name_uz": "«Baliqchi Vodiy Barakasi» FX",
        "name_ru": "ФХ «Балыкчинский Водий Баракаси»",
        "name_en": "Baliqchi Valley Harvest Farm",
        "specialization": "orchard",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 49.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "buloqboshi",
    "region_id": "andijon",
    "name_uz": "Buloqboshi tumani",
    "name_ru": "Булакбашинский район",
    "name_en": "Bulakbashi District",
    "lat": 40.62,
    "lng": 72.52,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 49.5,
    "ndvi": 0.44,
    "ndwi": -0.062,
    "surface_temp_c": 12.0,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.2,
    "water_cost_per_m3_uzs": 330,
    "crop_multipliers": {
      "cotton": 1.19,
      "wheat": 1.25,
      "corn": 1.26,
      "alfalfa": 1.28,
      "sorghum": 1.16,
      "rice": 1.13,
      "vineyard": 1.29,
      "orchard": 1.2,
      "melon": 1.28,
      "vegetable": 1.45
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 30
      },
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "orchard",
        "share_pct": 14
      },
      {
        "crop_id": "vegetable",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 8
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "buloqboshi_mahalla_1",
        "name_uz": "Buloqboshi — Yoshlik MFY",
        "name_ru": "Булакбашинский — МФЙ Ёшлик",
        "name_en": "Bulakbashi — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 47.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "buloqboshi_mahalla_2",
        "name_uz": "Buloqboshi — Guliston MFY",
        "name_ru": "Булакбашинский — МФЙ Гулистон",
        "name_en": "Bulakbashi — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 49.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "buloqboshi_mahalla_3",
        "name_uz": "Buloqboshi — Baraka MFY",
        "name_ru": "Булакбашинский — МФЙ Барака",
        "name_en": "Bulakbashi — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 51.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "buloqboshi_fermer_1",
        "name_uz": "«Buloqboshi Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Булакбашинский Дехконобод Зиёси»",
        "name_en": "Bulakbashi Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 51.6,
        "status": "optimal"
      },
      {
        "id": "buloqboshi_fermer_2",
        "name_uz": "«Buloqboshi Jayxun Hosil» FX",
        "name_ru": "ФХ «Булакбашинский Джейхун Хосил»",
        "name_en": "Bulakbashi Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 49.5,
        "status": "optimal"
      },
      {
        "id": "buloqboshi_fermer_3",
        "name_uz": "«Buloqboshi Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Булакбашинский Замин Олтин Далалари»",
        "name_en": "Bulakbashi Zamin Golden Fields Farm",
        "specialization": "orchard",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 47.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "izboskan",
    "region_id": "andijon",
    "name_uz": "Izboskan tumani",
    "name_ru": "Избасканский район",
    "name_en": "Izboskan District",
    "lat": 40.92,
    "lng": 72.26,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 52.0,
    "ndvi": 0.46,
    "ndwi": -0.044,
    "surface_temp_c": 11.6,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.0,
    "water_cost_per_m3_uzs": 315,
    "crop_multipliers": {
      "cotton": 1.25,
      "wheat": 1.29,
      "corn": 1.32,
      "alfalfa": 1.24,
      "sorghum": 1.12,
      "rice": 1.14,
      "vineyard": 1.31,
      "orchard": 1.22,
      "melon": 1.29,
      "vegetable": 1.47
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 30
      },
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "orchard",
        "share_pct": 14
      },
      {
        "crop_id": "vegetable",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 8
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "izboskan_mahalla_1",
        "name_uz": "Izboskan — Guliston MFY",
        "name_ru": "Избасканский — МФЙ Гулистон",
        "name_en": "Izboskan — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 50.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "izboskan_mahalla_2",
        "name_uz": "Izboskan — Baraka MFY",
        "name_ru": "Избасканский — МФЙ Барака",
        "name_en": "Izboskan — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 52.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "izboskan_mahalla_3",
        "name_uz": "Izboskan — Chinor MFY",
        "name_ru": "Избасканский — МФЙ Чинор",
        "name_en": "Izboskan — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 53.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "izboskan_fermer_1",
        "name_uz": "«Izboskan Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Избасканский Дехконобод Зиёси»",
        "name_en": "Izboskan Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 54.1,
        "status": "optimal"
      },
      {
        "id": "izboskan_fermer_2",
        "name_uz": "«Izboskan Jayxun Hosil» FX",
        "name_ru": "ФХ «Избасканский Джейхун Хосил»",
        "name_en": "Izboskan Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 52.0,
        "status": "optimal"
      },
      {
        "id": "izboskan_fermer_3",
        "name_uz": "«Izboskan Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Избасканский Замин Олтин Далалари»",
        "name_en": "Izboskan Zamin Golden Fields Farm",
        "specialization": "orchard",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 49.9,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "marhamat",
    "region_id": "andijon",
    "name_uz": "Marhamat tumani",
    "name_ru": "Мархаматский район",
    "name_en": "Marhamat District",
    "lat": 40.5,
    "lng": 72.34,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 45.5,
    "ndvi": 0.4,
    "ndwi": -0.098,
    "surface_temp_c": 12.6,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.4,
    "water_cost_per_m3_uzs": 345,
    "crop_multipliers": {
      "cotton": 1.16,
      "wheat": 1.24,
      "corn": 1.18,
      "alfalfa": 1.22,
      "sorghum": 1.2,
      "rice": 0.66,
      "vineyard": 1.26,
      "orchard": 0.9,
      "melon": 1.46,
      "vegetable": 1.42
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 30
      },
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "orchard",
        "share_pct": 14
      },
      {
        "crop_id": "vegetable",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 8
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "marhamat_mahalla_1",
        "name_uz": "Marhamat — Navbahor MFY",
        "name_ru": "Мархаматский — МФЙ Навбахор",
        "name_en": "Marhamat — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 43.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "marhamat_mahalla_2",
        "name_uz": "Marhamat — Yoshlik MFY",
        "name_ru": "Мархаматский — МФЙ Ёшлик",
        "name_en": "Marhamat — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 45.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "marhamat_mahalla_3",
        "name_uz": "Marhamat — Guliston MFY",
        "name_ru": "Мархаматский — МФЙ Гулистон",
        "name_en": "Marhamat — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 47.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "marhamat_fermer_1",
        "name_uz": "«Marhamat Turon Agro Eko» FX",
        "name_ru": "ФХ «Мархаматский Турон Агро Эко»",
        "name_en": "Marhamat Turon Agro Eco Farm",
        "specialization": "cotton",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 47.6,
        "status": "optimal"
      },
      {
        "id": "marhamat_fermer_2",
        "name_uz": "«Marhamat Vodiy Barakasi» FX",
        "name_ru": "ФХ «Мархаматский Водий Баракаси»",
        "name_en": "Marhamat Valley Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 45.5,
        "status": "optimal"
      },
      {
        "id": "marhamat_fermer_3",
        "name_uz": "«Marhamat Nurli Sug'orish» FX",
        "name_ru": "ФХ «Мархаматский Нурли Сугориш»",
        "name_en": "Marhamat Sunlit Irrigation Farm",
        "specialization": "orchard",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 43.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "shahrixon",
    "region_id": "andijon",
    "name_uz": "Shahrixon tumani",
    "name_ru": "Шахриханский район",
    "name_en": "Shakhrikhan District",
    "lat": 40.71,
    "lng": 72.06,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 50.5,
    "ndvi": 0.45,
    "ndwi": -0.053,
    "surface_temp_c": 11.8,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.1,
    "water_cost_per_m3_uzs": 322,
    "crop_multipliers": {
      "cotton": 1.28,
      "wheat": 1.25,
      "corn": 1.29,
      "alfalfa": 1.2,
      "sorghum": 1.14,
      "rice": 1.13,
      "vineyard": 1.29,
      "orchard": 1.21,
      "melon": 1.28,
      "vegetable": 1.45
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 30
      },
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "orchard",
        "share_pct": 14
      },
      {
        "crop_id": "vegetable",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 8
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 2
      },
      {
        "crop_id": "rice",
        "share_pct": 2
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "shahrixon_mahalla_1",
        "name_uz": "Shahrixon — Yoshlik MFY",
        "name_ru": "Шахриханский — МФЙ Ёшлик",
        "name_en": "Shakhrikhan — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 48.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "shahrixon_mahalla_2",
        "name_uz": "Shahrixon — Guliston MFY",
        "name_ru": "Шахриханский — МФЙ Гулистон",
        "name_en": "Shakhrikhan — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 50.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "shahrixon_mahalla_3",
        "name_uz": "Shahrixon — Baraka MFY",
        "name_ru": "Шахриханский — МФЙ Барака",
        "name_en": "Shakhrikhan — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 52.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "shahrixon_fermer_1",
        "name_uz": "«Shahrixon Nurli Sug'orish» FX",
        "name_ru": "ФХ «Шахриханский Нурли Сугориш»",
        "name_en": "Shakhrikhan Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 52.6,
        "status": "optimal"
      },
      {
        "id": "shahrixon_fermer_2",
        "name_uz": "«Shahrixon Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Шахриханский Дехконобод Зиёси»",
        "name_en": "Shakhrikhan Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 50.5,
        "status": "optimal"
      },
      {
        "id": "shahrixon_fermer_3",
        "name_uz": "«Shahrixon Jayxun Hosil» FX",
        "name_ru": "ФХ «Шахриханский Джейхун Хосил»",
        "name_en": "Shakhrikhan Jayhun Harvest Farm",
        "specialization": "orchard",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 48.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "chortoq",
    "region_id": "namangan",
    "name_uz": "Chortoq tumani",
    "name_ru": "Чартакский район",
    "name_en": "Chartak District",
    "lat": 41.07,
    "lng": 71.82,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 53.0,
    "ndvi": 0.48,
    "ndwi": -0.034,
    "surface_temp_c": 11.0,
    "pasture_status": "optimal",
    "base_et0_mm_day": 3.8,
    "water_cost_per_m3_uzs": 320,
    "crop_multipliers": {
      "cotton": 1.15,
      "wheat": 1.25,
      "corn": 1.26,
      "alfalfa": 1.28,
      "sorghum": 1.14,
      "rice": 0.48,
      "vineyard": 1.28,
      "orchard": 1.52,
      "melon": 1.26,
      "vegetable": 1.43
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 18
      },
      {
        "crop_id": "vineyard",
        "share_pct": 11
      },
      {
        "crop_id": "vegetable",
        "share_pct": 9
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Namangan tog' oldi va adir yerlarida nishablik va suv sarfi me'yorlari sababli yirik sholichilik cheklangan.",
          "ru": "На предгорных землях Намангана промышленное рисоводство ограничено из-за уклонов и водных лимитов.",
          "en": "On Namangan's foothill slopes, commercial rice cultivation is restricted by terrain slope and water allocation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "chortoq_mahalla_1",
        "name_uz": "Chortoq — Baraka MFY",
        "name_ru": "Чартакский — МФЙ Барака",
        "name_en": "Chartak — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 51.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "chortoq_mahalla_2",
        "name_uz": "Chortoq — Chinor MFY",
        "name_ru": "Чартакский — МФЙ Чинор",
        "name_en": "Chartak — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 53.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "chortoq_mahalla_3",
        "name_uz": "Chortoq — Yangiyer MFY",
        "name_ru": "Чартакский — МФЙ Янгиер",
        "name_en": "Chartak — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 54.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "chortoq_fermer_1",
        "name_uz": "«Chortoq Vodiy Barakasi» FX",
        "name_ru": "ФХ «Чартакский Водий Баракаси»",
        "name_en": "Chartak Valley Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 55.1,
        "status": "optimal"
      },
      {
        "id": "chortoq_fermer_2",
        "name_uz": "«Chortoq Nurli Sug'orish» FX",
        "name_ru": "ФХ «Чартакский Нурли Сугориш»",
        "name_en": "Chartak Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 53.0,
        "status": "optimal"
      },
      {
        "id": "chortoq_fermer_3",
        "name_uz": "«Chortoq Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Чартакский Дехконобод Зиёси»",
        "name_en": "Chartak Dehkanabad Farm Farm",
        "specialization": "orchard",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 50.9,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "chust",
    "region_id": "namangan",
    "name_uz": "Chust tumani",
    "name_ru": "Чустский район",
    "name_en": "Chust District",
    "lat": 41.0,
    "lng": 71.24,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 46.0,
    "ndvi": 0.4,
    "ndwi": -0.106,
    "surface_temp_c": 12.2,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.3,
    "water_cost_per_m3_uzs": 350,
    "crop_multipliers": {
      "cotton": 1.16,
      "wheat": 1.22,
      "corn": 1.14,
      "alfalfa": 1.18,
      "sorghum": 1.24,
      "rice": 0.48,
      "vineyard": 1.25,
      "orchard": 0.89,
      "melon": 1.45,
      "vegetable": 1.4
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 18
      },
      {
        "crop_id": "vineyard",
        "share_pct": 11
      },
      {
        "crop_id": "vegetable",
        "share_pct": 9
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Namangan tog' oldi va adir yerlarida nishablik va suv sarfi me'yorlari sababli yirik sholichilik cheklangan.",
          "ru": "На предгорных землях Намангана промышленное рисоводство ограничено из-за уклонов и водных лимитов.",
          "en": "On Namangan's foothill slopes, commercial rice cultivation is restricted by terrain slope and water allocation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "chust_mahalla_1",
        "name_uz": "Chust — Chinor MFY",
        "name_ru": "Чустский — МФЙ Чинор",
        "name_en": "Chust — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 44.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "chust_mahalla_2",
        "name_uz": "Chust — Yangiyer MFY",
        "name_ru": "Чустский — МФЙ Янгиер",
        "name_en": "Chust — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 46.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "chust_mahalla_3",
        "name_uz": "Chust — Navbahor MFY",
        "name_ru": "Чустский — МФЙ Навбахор",
        "name_en": "Chust — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 47.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "chust_fermer_1",
        "name_uz": "«Chust Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Чустский Замин Олтин Далалари»",
        "name_en": "Chust Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 48.1,
        "status": "optimal"
      },
      {
        "id": "chust_fermer_2",
        "name_uz": "«Chust Turon Agro Eko» FX",
        "name_ru": "ФХ «Чустский Турон Агро Эко»",
        "name_en": "Chust Turon Agro Eco Farm",
        "specialization": "cotton",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 46.0,
        "status": "optimal"
      },
      {
        "id": "chust_fermer_3",
        "name_uz": "«Chust Vodiy Barakasi» FX",
        "name_ru": "ФХ «Чустский Водий Баракаси»",
        "name_en": "Chust Valley Harvest Farm",
        "specialization": "orchard",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 43.9,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "kosonsoy",
    "region_id": "namangan",
    "name_uz": "Kosonsoy tumani",
    "name_ru": "Касансайский район",
    "name_en": "Kasansay District",
    "lat": 41.25,
    "lng": 71.55,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 54.5,
    "ndvi": 0.49,
    "ndwi": -0.025,
    "surface_temp_c": 10.7,
    "pasture_status": "optimal",
    "base_et0_mm_day": 3.7,
    "water_cost_per_m3_uzs": 315,
    "crop_multipliers": {
      "cotton": 1.1,
      "wheat": 1.28,
      "corn": 1.27,
      "alfalfa": 1.3,
      "sorghum": 1.12,
      "rice": 0.48,
      "vineyard": 1.27,
      "orchard": 1.52,
      "melon": 1.26,
      "vegetable": 1.43
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 18
      },
      {
        "crop_id": "vineyard",
        "share_pct": 11
      },
      {
        "crop_id": "vegetable",
        "share_pct": 9
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Namangan tog' oldi va adir yerlarida nishablik va suv sarfi me'yorlari sababli yirik sholichilik cheklangan.",
          "ru": "На предгорных землях Намангана промышленное рисоводство ограничено из-за уклонов и водных лимитов.",
          "en": "On Namangan's foothill slopes, commercial rice cultivation is restricted by terrain slope and water allocation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "kosonsoy_mahalla_1",
        "name_uz": "Kosonsoy — Yoshlik MFY",
        "name_ru": "Касансайский — МФЙ Ёшлик",
        "name_en": "Kasansay — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 52.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "kosonsoy_mahalla_2",
        "name_uz": "Kosonsoy — Guliston MFY",
        "name_ru": "Касансайский — МФЙ Гулистон",
        "name_en": "Kasansay — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 54.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "kosonsoy_mahalla_3",
        "name_uz": "Kosonsoy — Baraka MFY",
        "name_ru": "Касансайский — МФЙ Барака",
        "name_en": "Kasansay — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 56.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "kosonsoy_fermer_1",
        "name_uz": "«Kosonsoy Jayxun Hosil» FX",
        "name_ru": "ФХ «Касансайский Джейхун Хосил»",
        "name_en": "Kasansay Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 56.6,
        "status": "optimal"
      },
      {
        "id": "kosonsoy_fermer_2",
        "name_uz": "«Kosonsoy Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Касансайский Замин Олтин Далалари»",
        "name_en": "Kasansay Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 54.5,
        "status": "optimal"
      },
      {
        "id": "kosonsoy_fermer_3",
        "name_uz": "«Kosonsoy Turon Agro Eko» FX",
        "name_ru": "ФХ «Касансайский Турон Агро Эко»",
        "name_en": "Kasansay Turon Agro Eco Farm",
        "specialization": "orchard",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 52.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "mingbuloq",
    "region_id": "namangan",
    "name_uz": "Mingbuloq tumani",
    "name_ru": "Мингбулакский район",
    "name_en": "Mingbulak District",
    "lat": 40.79,
    "lng": 71.64,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 44.0,
    "ndvi": 0.38,
    "ndwi": -0.124,
    "surface_temp_c": 12.4,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.4,
    "water_cost_per_m3_uzs": 355,
    "crop_multipliers": {
      "cotton": 1.2,
      "wheat": 1.18,
      "corn": 1.12,
      "alfalfa": 1.14,
      "sorghum": 1.23,
      "rice": 0.48,
      "vineyard": 0.92,
      "orchard": 0.88,
      "melon": 1.22,
      "vegetable": 1.39
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 18
      },
      {
        "crop_id": "vineyard",
        "share_pct": 11
      },
      {
        "crop_id": "vegetable",
        "share_pct": 9
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Namangan tog' oldi va adir yerlarida nishablik va suv sarfi me'yorlari sababli yirik sholichilik cheklangan.",
          "ru": "На предгорных землях Намангана промышленное рисоводство ограничено из-за уклонов и водных лимитов.",
          "en": "On Namangan's foothill slopes, commercial rice cultivation is restricted by terrain slope and water allocation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "mingbuloq_mahalla_1",
        "name_uz": "Mingbuloq — Guliston MFY",
        "name_ru": "Мингбулакский — МФЙ Гулистон",
        "name_en": "Mingbulak — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 42.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "mingbuloq_mahalla_2",
        "name_uz": "Mingbuloq — Baraka MFY",
        "name_ru": "Мингбулакский — МФЙ Барака",
        "name_en": "Mingbulak — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 44.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "mingbuloq_mahalla_3",
        "name_uz": "Mingbuloq — Chinor MFY",
        "name_ru": "Мингбулакский — МФЙ Чинор",
        "name_en": "Mingbulak — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 45.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "mingbuloq_fermer_1",
        "name_uz": "«Mingbuloq Turon Agro Eko» FX",
        "name_ru": "ФХ «Мингбулакский Турон Агро Эко»",
        "name_en": "Mingbulak Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 46.1,
        "status": "optimal"
      },
      {
        "id": "mingbuloq_fermer_2",
        "name_uz": "«Mingbuloq Vodiy Barakasi» FX",
        "name_ru": "ФХ «Мингбулакский Водий Баракаси»",
        "name_en": "Mingbulak Valley Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 44.0,
        "status": "optimal"
      },
      {
        "id": "mingbuloq_fermer_3",
        "name_uz": "«Mingbuloq Nurli Sug'orish» FX",
        "name_ru": "ФХ «Мингбулакский Нурли Сугориш»",
        "name_en": "Mingbulak Sunlit Irrigation Farm",
        "specialization": "orchard",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 41.9,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "pop",
    "region_id": "namangan",
    "name_uz": "Pop tumani",
    "name_ru": "Папский район",
    "name_en": "Pap District",
    "lat": 40.87,
    "lng": 71.08,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 42.5,
    "ndvi": 0.37,
    "ndwi": -0.133,
    "surface_temp_c": 12.6,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.5,
    "water_cost_per_m3_uzs": 365,
    "crop_multipliers": {
      "cotton": 1.15,
      "wheat": 1.19,
      "corn": 1.09,
      "alfalfa": 1.18,
      "sorghum": 1.24,
      "rice": 0.48,
      "vineyard": 1.23,
      "orchard": 0.88,
      "melon": 1.43,
      "vegetable": 1.38
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 18
      },
      {
        "crop_id": "vineyard",
        "share_pct": 11
      },
      {
        "crop_id": "vegetable",
        "share_pct": 9
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Namangan tog' oldi va adir yerlarida nishablik va suv sarfi me'yorlari sababli yirik sholichilik cheklangan.",
          "ru": "На предгорных землях Намангана промышленное рисоводство ограничено из-за уклонов и водных лимитов.",
          "en": "On Namangan's foothill slopes, commercial rice cultivation is restricted by terrain slope and water allocation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "pop_mahalla_1",
        "name_uz": "Pop — Guliston MFY",
        "name_ru": "Папский — МФЙ Гулистон",
        "name_en": "Pap — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 40.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "pop_mahalla_2",
        "name_uz": "Pop — Baraka MFY",
        "name_ru": "Папский — МФЙ Барака",
        "name_en": "Pap — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 42.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "pop_mahalla_3",
        "name_uz": "Pop — Chinor MFY",
        "name_ru": "Папский — МФЙ Чинор",
        "name_en": "Pap — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 44.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "pop_fermer_1",
        "name_uz": "«Pop Jayxun Hosil» FX",
        "name_ru": "ФХ «Папский Джейхун Хосил»",
        "name_en": "Pap Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 44.6,
        "status": "optimal"
      },
      {
        "id": "pop_fermer_2",
        "name_uz": "«Pop Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Папский Замин Олтин Далалари»",
        "name_en": "Pap Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 42.5,
        "status": "optimal"
      },
      {
        "id": "pop_fermer_3",
        "name_uz": "«Pop Turon Agro Eko» FX",
        "name_ru": "ФХ «Папский Турон Агро Эко»",
        "name_en": "Pap Turon Agro Eco Farm",
        "specialization": "orchard",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 40.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "toraqorgon",
    "region_id": "namangan",
    "name_uz": "To'raqo'rg'on tumani",
    "name_ru": "Туракурганский район",
    "name_en": "Turakurgan District",
    "lat": 41.0,
    "lng": 71.51,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 52.0,
    "ndvi": 0.47,
    "ndwi": -0.043,
    "surface_temp_c": 11.3,
    "pasture_status": "optimal",
    "base_et0_mm_day": 3.9,
    "water_cost_per_m3_uzs": 328,
    "crop_multipliers": {
      "cotton": 1.22,
      "wheat": 1.25,
      "corn": 1.28,
      "alfalfa": 1.21,
      "sorghum": 1.14,
      "rice": 0.48,
      "vineyard": 1.28,
      "orchard": 1.2,
      "melon": 1.27,
      "vegetable": 1.44
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "cotton",
        "share_pct": 25
      },
      {
        "crop_id": "orchard",
        "share_pct": 18
      },
      {
        "crop_id": "vineyard",
        "share_pct": 11
      },
      {
        "crop_id": "vegetable",
        "share_pct": 9
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Namangan tog' oldi va adir yerlarida nishablik va suv sarfi me'yorlari sababli yirik sholichilik cheklangan.",
          "ru": "На предгорных землях Намангана промышленное рисоводство ограничено из-за уклонов и водных лимитов.",
          "en": "On Namangan's foothill slopes, commercial rice cultivation is restricted by terrain slope and water allocation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "toraqorgon_mahalla_1",
        "name_uz": "To'raqo'rg'on — Yoshlik MFY",
        "name_ru": "Туракурганский — МФЙ Ёшлик",
        "name_en": "Turakurgan — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 50.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "toraqorgon_mahalla_2",
        "name_uz": "To'raqo'rg'on — Guliston MFY",
        "name_ru": "Туракурганский — МФЙ Гулистон",
        "name_en": "Turakurgan — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 52.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "toraqorgon_mahalla_3",
        "name_uz": "To'raqo'rg'on — Baraka MFY",
        "name_ru": "Туракурганский — МФЙ Барака",
        "name_en": "Turakurgan — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 53.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "toraqorgon_fermer_1",
        "name_uz": "«To'raqo'rg'on Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Туракурганский Дехконобод Зиёси»",
        "name_en": "Turakurgan Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 54.1,
        "status": "optimal"
      },
      {
        "id": "toraqorgon_fermer_2",
        "name_uz": "«To'raqo'rg'on Jayxun Hosil» FX",
        "name_ru": "ФХ «Туракурганский Джейхун Хосил»",
        "name_en": "Turakurgan Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 52.0,
        "status": "optimal"
      },
      {
        "id": "toraqorgon_fermer_3",
        "name_uz": "«To'raqo'rg'on Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Туракурганский Замин Олтин Далалари»",
        "name_en": "Turakurgan Zamin Golden Fields Farm",
        "specialization": "orchard",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 49.9,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "bostonliq",
    "region_id": "toshkent",
    "name_uz": "Bo'stonliq tumani",
    "name_ru": "Бостанлыкский район",
    "name_en": "Bostanliq District",
    "lat": 41.62,
    "lng": 70.05,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 50.5,
    "ndvi": 0.48,
    "ndwi": -0.028,
    "surface_temp_c": 11.4,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.0,
    "water_cost_per_m3_uzs": 305,
    "crop_multipliers": {
      "cotton": 0.48,
      "wheat": 1.24,
      "corn": 1.22,
      "alfalfa": 1.32,
      "sorghum": 1.12,
      "rice": 0.48,
      "vineyard": 1.21,
      "orchard": 1.44,
      "melon": 1.2,
      "vegetable": 1.36
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "vegetable",
        "share_pct": 18
      },
      {
        "crop_id": "orchard",
        "share_pct": 13
      },
      {
        "crop_id": "vineyard",
        "share_pct": 9
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 7
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Tog' oldi zonasida sholichilik ekilmaydi.",
          "ru": "В горной зоне рисоводство не практикуется.",
          "en": "Rice paddies are unsuited to mountain slope terrain."
        }
      },
      {
        "crop_id": "cotton",
        "reason": {
          "uz": "Bo'stonliq tog'li hududi salqin iqlimi va nishab relyefi sababli paxta ekishga yaroqsiz.",
          "ru": "Горный Бостанлыкский район не подходит для хлопчатника из-за прохладного климата и рельефа.",
          "en": "Mountainous Bostanliq District has cool temperatures and slopes unsuitable for cotton."
        }
      }
    ],
    "mahallas": [
      {
        "id": "bostonliq_mahalla_1",
        "name_uz": "Bo'stonliq — Chinor MFY",
        "name_ru": "Бостанлыкский — МФЙ Чинор",
        "name_en": "Bostanliq — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 48.7,
        "dominant_activity": "orchard"
      },
      {
        "id": "bostonliq_mahalla_2",
        "name_uz": "Bo'stonliq — Yangiyer MFY",
        "name_ru": "Бостанлыкский — МФЙ Янгиер",
        "name_en": "Bostanliq — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 50.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "bostonliq_mahalla_3",
        "name_uz": "Bo'stonliq — Navbahor MFY",
        "name_ru": "Бостанлыкский — МФЙ Навбахор",
        "name_en": "Bostanliq — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 52.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "bostonliq_fermer_1",
        "name_uz": "«Bo'stonliq Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Бостанлыкский Замин Олтин Далалари»",
        "name_en": "Bostanliq Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 52.6,
        "status": "optimal"
      },
      {
        "id": "bostonliq_fermer_2",
        "name_uz": "«Bo'stonliq Turon Agro Eko» FX",
        "name_ru": "ФХ «Бостанлыкский Турон Агро Эко»",
        "name_en": "Bostanliq Turon Agro Eco Farm",
        "specialization": "vegetable",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 50.5,
        "status": "optimal"
      },
      {
        "id": "bostonliq_fermer_3",
        "name_uz": "«Bo'stonliq Vodiy Barakasi» FX",
        "name_ru": "ФХ «Бостанлыкский Водий Баракаси»",
        "name_en": "Bostanliq Valley Harvest Farm",
        "specialization": "orchard",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 48.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "chinoz",
    "region_id": "toshkent",
    "name_uz": "Chinoz tumani",
    "name_ru": "Чиназский район",
    "name_en": "Chinoz District",
    "lat": 40.997,
    "lng": 68.951,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 42.5,
    "ndvi": 0.39,
    "ndwi": -0.109,
    "surface_temp_c": 13.5,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.7,
    "water_cost_per_m3_uzs": 345,
    "crop_multipliers": {
      "cotton": 1.22,
      "wheat": 1.18,
      "corn": 1.2,
      "alfalfa": 1.16,
      "sorghum": 1.16,
      "rice": 0.48,
      "vineyard": 0.92,
      "orchard": 0.89,
      "melon": 1.23,
      "vegetable": 1.4
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "cotton",
        "share_pct": 19
      },
      {
        "crop_id": "vegetable",
        "share_pct": 18
      },
      {
        "crop_id": "orchard",
        "share_pct": 13
      },
      {
        "crop_id": "vineyard",
        "share_pct": 9
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 7
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Chirchiq-Ohangaron havzasida ichimlik va sanoat suv ustuvorligi tufayli keng ko'lamli sholi ekish taqiqlangan.",
          "ru": "В Чирчик-Ахангаранском бассейне масштабное рисоводство не практикуется из-за приоритета питьевого водоснабжения.",
          "en": "In the Chirchik-Akhangaran basin, large-scale rice farming is restricted to protect municipal water reserves."
        }
      }
    ],
    "mahallas": [
      {
        "id": "chinoz_mahalla_1",
        "name_uz": "Chinoz — Yoshlik MFY",
        "name_ru": "Чиназский — МФЙ Ёшлик",
        "name_en": "Chinoz — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 40.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "chinoz_mahalla_2",
        "name_uz": "Chinoz — Guliston MFY",
        "name_ru": "Чиназский — МФЙ Гулистон",
        "name_en": "Chinoz — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 42.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "chinoz_mahalla_3",
        "name_uz": "Chinoz — Baraka MFY",
        "name_ru": "Чиназский — МФЙ Барака",
        "name_en": "Chinoz — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 44.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "chinoz_fermer_1",
        "name_uz": "«Chinoz Jayxun Hosil» FX",
        "name_ru": "ФХ «Чиназский Джейхун Хосил»",
        "name_en": "Chinoz Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 44.6,
        "status": "optimal"
      },
      {
        "id": "chinoz_fermer_2",
        "name_uz": "«Chinoz Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Чиназский Замин Олтин Далалари»",
        "name_en": "Chinoz Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 42.5,
        "status": "optimal"
      },
      {
        "id": "chinoz_fermer_3",
        "name_uz": "«Chinoz Turon Agro Eko» FX",
        "name_ru": "ФХ «Чиназский Турон Агро Эко»",
        "name_en": "Chinoz Turon Agro Eco Farm",
        "specialization": "vegetable",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 40.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "ohangaron_t",
    "region_id": "toshkent",
    "name_uz": "Ohangaron tumani",
    "name_ru": "Ахангаранский район",
    "name_en": "Akhangaran District",
    "lat": 40.91,
    "lng": 69.64,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 39.5,
    "ndvi": 0.36,
    "ndwi": -0.136,
    "surface_temp_c": 13.7,
    "pasture_status": "moderate",
    "base_et0_mm_day": 4.8,
    "water_cost_per_m3_uzs": 360,
    "crop_multipliers": {
      "cotton": 1.05,
      "wheat": 1.2,
      "corn": 1.1,
      "alfalfa": 1.18,
      "sorghum": 1.21,
      "rice": 0.48,
      "vineyard": 1.21,
      "orchard": 0.86,
      "melon": 1.4,
      "vegetable": 1.35
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "cotton",
        "share_pct": 19
      },
      {
        "crop_id": "vegetable",
        "share_pct": 18
      },
      {
        "crop_id": "orchard",
        "share_pct": 13
      },
      {
        "crop_id": "vineyard",
        "share_pct": 9
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 7
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Chirchiq-Ohangaron havzasida ichimlik va sanoat suv ustuvorligi tufayli keng ko'lamli sholi ekish taqiqlangan.",
          "ru": "В Чирчик-Ахангаранском бассейне масштабное рисоводство не практикуется из-за приоритета питьевого водоснабжения.",
          "en": "In the Chirchik-Akhangaran basin, large-scale rice farming is restricted to protect municipal water reserves."
        }
      }
    ],
    "mahallas": [
      {
        "id": "ohangaron_t_mahalla_1",
        "name_uz": "Ohangaron — Yoshlik MFY",
        "name_ru": "Ахангаранский — МФЙ Ёшлик",
        "name_en": "Akhangaran — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 37.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "ohangaron_t_mahalla_2",
        "name_uz": "Ohangaron — Guliston MFY",
        "name_ru": "Ахангаранский — МФЙ Гулистон",
        "name_en": "Akhangaran — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 39.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "ohangaron_t_mahalla_3",
        "name_uz": "Ohangaron — Baraka MFY",
        "name_ru": "Ахангаранский — МФЙ Барака",
        "name_en": "Akhangaran — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 41.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "ohangaron_t_fermer_1",
        "name_uz": "«Ohangaron Nurli Sug'orish» FX",
        "name_ru": "ФХ «Ахангаранский Нурли Сугориш»",
        "name_en": "Akhangaran Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 41.6,
        "status": "moderate"
      },
      {
        "id": "ohangaron_t_fermer_2",
        "name_uz": "«Ohangaron Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Ахангаранский Дехконобод Зиёси»",
        "name_en": "Akhangaran Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 39.5,
        "status": "moderate"
      },
      {
        "id": "ohangaron_t_fermer_3",
        "name_uz": "«Ohangaron Jayxun Hosil» FX",
        "name_ru": "ФХ «Ахангаранский Джейхун Хосил»",
        "name_en": "Akhangaran Jayhun Harvest Farm",
        "specialization": "vegetable",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 37.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "oqqorgon",
    "region_id": "toshkent",
    "name_uz": "Oqqo'rg'on tumani",
    "name_ru": "Аккурганский район",
    "name_en": "Akkurgan District",
    "lat": 40.946,
    "lng": 69.18,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 45.5,
    "ndvi": 0.42,
    "ndwi": -0.082,
    "surface_temp_c": 13.2,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.6,
    "water_cost_per_m3_uzs": 335,
    "crop_multipliers": {
      "cotton": 1.23,
      "wheat": 1.2,
      "corn": 1.22,
      "alfalfa": 1.18,
      "sorghum": 1.14,
      "rice": 0.48,
      "vineyard": 1.25,
      "orchard": 1.17,
      "melon": 1.24,
      "vegetable": 1.41
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "cotton",
        "share_pct": 19
      },
      {
        "crop_id": "vegetable",
        "share_pct": 18
      },
      {
        "crop_id": "orchard",
        "share_pct": 13
      },
      {
        "crop_id": "vineyard",
        "share_pct": 9
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 7
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Chirchiq-Ohangaron havzasida ichimlik va sanoat suv ustuvorligi tufayli keng ko'lamli sholi ekish taqiqlangan.",
          "ru": "В Чирчик-Ахангаранском бассейне масштабное рисоводство не практикуется из-за приоритета питьевого водоснабжения.",
          "en": "In the Chirchik-Akhangaran basin, large-scale rice farming is restricted to protect municipal water reserves."
        }
      }
    ],
    "mahallas": [
      {
        "id": "oqqorgon_mahalla_1",
        "name_uz": "Oqqo'rg'on — Baraka MFY",
        "name_ru": "Аккурганский — МФЙ Барака",
        "name_en": "Akkurgan — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 43.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "oqqorgon_mahalla_2",
        "name_uz": "Oqqo'rg'on — Chinor MFY",
        "name_ru": "Аккурганский — МФЙ Чинор",
        "name_en": "Akkurgan — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 45.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "oqqorgon_mahalla_3",
        "name_uz": "Oqqo'rg'on — Yangiyer MFY",
        "name_ru": "Аккурганский — МФЙ Янгиер",
        "name_en": "Akkurgan — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 47.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "oqqorgon_fermer_1",
        "name_uz": "«Oqqo'rg'on Vodiy Barakasi» FX",
        "name_ru": "ФХ «Аккурганский Водий Баракаси»",
        "name_en": "Akkurgan Valley Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 47.6,
        "status": "optimal"
      },
      {
        "id": "oqqorgon_fermer_2",
        "name_uz": "«Oqqo'rg'on Nurli Sug'orish» FX",
        "name_ru": "ФХ «Аккурганский Нурли Сугориш»",
        "name_en": "Akkurgan Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 45.5,
        "status": "optimal"
      },
      {
        "id": "oqqorgon_fermer_3",
        "name_uz": "«Oqqo'rg'on Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Аккурганский Дехконобод Зиёси»",
        "name_en": "Akkurgan Dehkanabad Farm Farm",
        "specialization": "vegetable",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 43.4,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "parkent",
    "region_id": "toshkent",
    "name_uz": "Parkent tumani",
    "name_ru": "Паркентский район",
    "name_en": "Parkent District",
    "lat": 41.29,
    "lng": 69.68,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 47.0,
    "ndvi": 0.44,
    "ndwi": -0.064,
    "surface_temp_c": 12.4,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.3,
    "water_cost_per_m3_uzs": 325,
    "crop_multipliers": {
      "cotton": 0.48,
      "wheat": 1.26,
      "corn": 1.21,
      "alfalfa": 1.26,
      "sorghum": 1.15,
      "rice": 0.48,
      "vineyard": 1.45,
      "orchard": 1.46,
      "melon": 1.22,
      "vegetable": 1.38
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "vegetable",
        "share_pct": 18
      },
      {
        "crop_id": "orchard",
        "share_pct": 13
      },
      {
        "crop_id": "vineyard",
        "share_pct": 9
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 7
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Chirchiq-Ohangaron havzasida ichimlik va sanoat suv ustuvorligi tufayli keng ko'lamli sholi ekish taqiqlangan.",
          "ru": "В Чирчик-Ахангаранском бассейне масштабное рисоводство не практикуется из-за приоритета питьевого водоснабжения.",
          "en": "In the Chirchik-Akhangaran basin, large-scale rice farming is restricted to protect municipal water reserves."
        }
      },
      {
        "crop_id": "cotton",
        "reason": {
          "uz": "Parkent adir va tog' oldi yerlarida bog' va uzumzor ustuvor, paxta deyarli ekilmaydi.",
          "ru": "В предгорном Паркенте приоритет отдан виноградарству и садам; хлопок не возделывается.",
          "en": "Parkent's foothill zone specializes in vineyards and orchards rather than lowland cotton."
        }
      }
    ],
    "mahallas": [
      {
        "id": "parkent_mahalla_1",
        "name_uz": "Parkent — Baraka MFY",
        "name_ru": "Паркентский — МФЙ Барака",
        "name_en": "Parkent — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 45.2,
        "dominant_activity": "vineyard"
      },
      {
        "id": "parkent_mahalla_2",
        "name_uz": "Parkent — Chinor MFY",
        "name_ru": "Паркентский — МФЙ Чинор",
        "name_en": "Parkent — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 47.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "parkent_mahalla_3",
        "name_uz": "Parkent — Yangiyer MFY",
        "name_ru": "Паркентский — МФЙ Янгиер",
        "name_en": "Parkent — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 48.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "parkent_fermer_1",
        "name_uz": "«Parkent Turon Agro Eko» FX",
        "name_ru": "ФХ «Паркентский Турон Агро Эко»",
        "name_en": "Parkent Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 49.1,
        "status": "optimal"
      },
      {
        "id": "parkent_fermer_2",
        "name_uz": "«Parkent Vodiy Barakasi» FX",
        "name_ru": "ФХ «Паркентский Водий Баракаси»",
        "name_en": "Parkent Valley Harvest Farm",
        "specialization": "vegetable",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 47.0,
        "status": "optimal"
      },
      {
        "id": "parkent_fermer_3",
        "name_uz": "«Parkent Nurli Sug'orish» FX",
        "name_ru": "ФХ «Паркентский Нурли Сугориш»",
        "name_en": "Parkent Sunlit Irrigation Farm",
        "specialization": "orchard",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 44.9,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "yangiyol",
    "region_id": "toshkent",
    "name_uz": "Yangiyo'l tumani",
    "name_ru": "Янгиюльский район",
    "name_en": "Yangiyul District",
    "lat": 41.11,
    "lng": 69.05,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 46.0,
    "ndvi": 0.43,
    "ndwi": -0.073,
    "surface_temp_c": 13.0,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.5,
    "water_cost_per_m3_uzs": 330,
    "crop_multipliers": {
      "cotton": 1.18,
      "wheat": 1.24,
      "corn": 1.25,
      "alfalfa": 1.22,
      "sorghum": 1.14,
      "rice": 0.48,
      "vineyard": 1.27,
      "orchard": 1.18,
      "melon": 1.25,
      "vegetable": 1.42
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 28
      },
      {
        "crop_id": "cotton",
        "share_pct": 19
      },
      {
        "crop_id": "vegetable",
        "share_pct": 18
      },
      {
        "crop_id": "orchard",
        "share_pct": 13
      },
      {
        "crop_id": "vineyard",
        "share_pct": 9
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 7
      },
      {
        "crop_id": "corn",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Chirchiq-Ohangaron havzasida ichimlik va sanoat suv ustuvorligi tufayli keng ko'lamli sholi ekish taqiqlangan.",
          "ru": "В Чирчик-Ахангаранском бассейне масштабное рисоводство не практикуется из-за приоритета питьевого водоснабжения.",
          "en": "In the Chirchik-Akhangaran basin, large-scale rice farming is restricted to protect municipal water reserves."
        }
      }
    ],
    "mahallas": [
      {
        "id": "yangiyol_mahalla_1",
        "name_uz": "Yangiyo'l — Guliston MFY",
        "name_ru": "Янгиюльский — МФЙ Гулистон",
        "name_en": "Yangiyul — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 44.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "yangiyol_mahalla_2",
        "name_uz": "Yangiyo'l — Baraka MFY",
        "name_ru": "Янгиюльский — МФЙ Барака",
        "name_en": "Yangiyul — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 46.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "yangiyol_mahalla_3",
        "name_uz": "Yangiyo'l — Chinor MFY",
        "name_ru": "Янгиюльский — МФЙ Чинор",
        "name_en": "Yangiyul — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 47.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "yangiyol_fermer_1",
        "name_uz": "«Yangiyo'l Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Янгиюльский Замин Олтин Далалари»",
        "name_en": "Yangiyul Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 48.1,
        "status": "optimal"
      },
      {
        "id": "yangiyol_fermer_2",
        "name_uz": "«Yangiyo'l Turon Agro Eko» FX",
        "name_ru": "ФХ «Янгиюльский Турон Агро Эко»",
        "name_en": "Yangiyul Turon Agro Eco Farm",
        "specialization": "cotton",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 46.0,
        "status": "optimal"
      },
      {
        "id": "yangiyol_fermer_3",
        "name_uz": "«Yangiyo'l Vodiy Barakasi» FX",
        "name_ru": "ФХ «Янгиюльский Водий Баракаси»",
        "name_en": "Yangiyul Valley Harvest Farm",
        "specialization": "vegetable",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 43.9,
        "status": "optimal"
      }
    ]
  },
  {
    "id": "boyovut",
    "region_id": "sirdaryo",
    "name_uz": "Boyovut tumani",
    "name_ru": "Баяутский район",
    "name_en": "Bayaut District",
    "lat": 40.28,
    "lng": 69.05,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 34.0,
    "ndvi": 0.31,
    "ndwi": -0.218,
    "surface_temp_c": 15.4,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.2,
    "water_cost_per_m3_uzs": 365,
    "crop_multipliers": {
      "cotton": 1.06,
      "wheat": 1.04,
      "corn": 0.96,
      "alfalfa": 1.02,
      "sorghum": 1.1,
      "rice": 1.16,
      "vineyard": 0.81,
      "orchard": 0.48,
      "melon": 1.26,
      "vegetable": 0.88
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 32
      },
      {
        "crop_id": "wheat",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "rice",
        "share_pct": 9
      },
      {
        "crop_id": "vegetable",
        "share_pct": 7
      },
      {
        "crop_id": "sorghum",
        "share_pct": 5
      },
      {
        "crop_id": "corn",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Sirdaryo tekisliklarida yer osti sizot suvlari yaqinligi va sho'rlanish sababli yirik bog'dorchilik kam rivojlangan.",
          "ru": "На равнинах Сырдарьи близкие грунтовые воды и засоление ограничивают промышленное садоводство.",
          "en": "Shallow saline groundwater on the Syrdarya plains limits commercial stone-fruit orchard cultivation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "boyovut_mahalla_1",
        "name_uz": "Boyovut — Yangiyer MFY",
        "name_ru": "Баяутский — МФЙ Янгиер",
        "name_en": "Bayaut — Yangiyer Community",
        "households_farming": 185,
        "soil_moisture_pct": 32.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "boyovut_mahalla_2",
        "name_uz": "Boyovut — Navbahor MFY",
        "name_ru": "Баяутский — МФЙ Навбахор",
        "name_en": "Bayaut — Navbakhor Community",
        "households_farming": 232,
        "soil_moisture_pct": 34.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "boyovut_mahalla_3",
        "name_uz": "Boyovut — Yoshlik MFY",
        "name_ru": "Баяутский — МФЙ Ёшлик",
        "name_en": "Bayaut — Yoshlik Community",
        "households_farming": 279,
        "soil_moisture_pct": 35.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "boyovut_fermer_1",
        "name_uz": "«Boyovut Jayxun Hosil» FX",
        "name_ru": "ФХ «Баяутский Джейхун Хосил»",
        "name_en": "Bayaut Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 36.1,
        "status": "moderate"
      },
      {
        "id": "boyovut_fermer_2",
        "name_uz": "«Boyovut Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Баяутский Замин Олтин Далалари»",
        "name_en": "Bayaut Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 34.0,
        "status": "moderate"
      },
      {
        "id": "boyovut_fermer_3",
        "name_uz": "«Boyovut Turon Agro Eko» FX",
        "name_ru": "ФХ «Баяутский Турон Агро Эко»",
        "name_en": "Bayaut Turon Agro Eco Farm",
        "specialization": "melon",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 31.9,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "guliston_t",
    "region_id": "sirdaryo",
    "name_uz": "Guliston tumani",
    "name_ru": "Гулистанский район",
    "name_en": "Gulistan District",
    "lat": 40.49,
    "lng": 68.78,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 38.5,
    "ndvi": 0.36,
    "ndwi": -0.173,
    "surface_temp_c": 14.8,
    "pasture_status": "moderate",
    "base_et0_mm_day": 4.9,
    "water_cost_per_m3_uzs": 350,
    "crop_multipliers": {
      "cotton": 1.06,
      "wheat": 1.08,
      "corn": 1.04,
      "alfalfa": 1.05,
      "sorghum": 1.08,
      "rice": 1.19,
      "vineyard": 0.83,
      "orchard": 0.48,
      "melon": 1.3,
      "vegetable": 1.25
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 32
      },
      {
        "crop_id": "wheat",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "rice",
        "share_pct": 9
      },
      {
        "crop_id": "vegetable",
        "share_pct": 7
      },
      {
        "crop_id": "sorghum",
        "share_pct": 5
      },
      {
        "crop_id": "corn",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Sirdaryo tekisliklarida yer osti sizot suvlari yaqinligi va sho'rlanish sababli yirik bog'dorchilik kam rivojlangan.",
          "ru": "На равнинах Сырдарьи близкие грунтовые воды и засоление ограничивают промышленное садоводство.",
          "en": "Shallow saline groundwater on the Syrdarya plains limits commercial stone-fruit orchard cultivation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "guliston_t_mahalla_1",
        "name_uz": "Guliston — Yangiyer MFY",
        "name_ru": "Гулистанский — МФЙ Янгиер",
        "name_en": "Gulistan — Yangiyer Community",
        "households_farming": 185,
        "soil_moisture_pct": 36.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "guliston_t_mahalla_2",
        "name_uz": "Guliston — Navbahor MFY",
        "name_ru": "Гулистанский — МФЙ Навбахор",
        "name_en": "Gulistan — Navbakhor Community",
        "households_farming": 232,
        "soil_moisture_pct": 38.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "guliston_t_mahalla_3",
        "name_uz": "Guliston — Yoshlik MFY",
        "name_ru": "Гулистанский — МФЙ Ёшлик",
        "name_en": "Gulistan — Yoshlik Community",
        "households_farming": 279,
        "soil_moisture_pct": 40.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "guliston_t_fermer_1",
        "name_uz": "«Guliston Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Гулистанский Замин Олтин Далалари»",
        "name_en": "Gulistan Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 40.6,
        "status": "moderate"
      },
      {
        "id": "guliston_t_fermer_2",
        "name_uz": "«Guliston Turon Agro Eko» FX",
        "name_ru": "ФХ «Гулистанский Турон Агро Эко»",
        "name_en": "Gulistan Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 38.5,
        "status": "moderate"
      },
      {
        "id": "guliston_t_fermer_3",
        "name_uz": "«Guliston Vodiy Barakasi» FX",
        "name_ru": "ФХ «Гулистанский Водий Баракаси»",
        "name_en": "Gulistan Valley Harvest Farm",
        "specialization": "melon",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 36.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "mirzaobod",
    "region_id": "sirdaryo",
    "name_uz": "Mirzaobod tumani",
    "name_ru": "Мирзаабадский район",
    "name_en": "Mirzaabad District",
    "lat": 40.58,
    "lng": 68.58,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 32.5,
    "ndvi": 0.3,
    "ndwi": -0.227,
    "surface_temp_c": 15.6,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.3,
    "water_cost_per_m3_uzs": 375,
    "crop_multipliers": {
      "cotton": 1.01,
      "wheat": 1.02,
      "corn": 0.92,
      "alfalfa": 0.98,
      "sorghum": 1.12,
      "rice": 1.13,
      "vineyard": 1.06,
      "orchard": 0.48,
      "melon": 1.23,
      "vegetable": 0.86
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 32
      },
      {
        "crop_id": "wheat",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "rice",
        "share_pct": 9
      },
      {
        "crop_id": "vegetable",
        "share_pct": 7
      },
      {
        "crop_id": "sorghum",
        "share_pct": 5
      },
      {
        "crop_id": "corn",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Sirdaryo tekisliklarida yer osti sizot suvlari yaqinligi va sho'rlanish sababli yirik bog'dorchilik kam rivojlangan.",
          "ru": "На равнинах Сырдарьи близкие грунтовые воды и засоление ограничивают промышленное садоводство.",
          "en": "Shallow saline groundwater on the Syrdarya plains limits commercial stone-fruit orchard cultivation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "mirzaobod_mahalla_1",
        "name_uz": "Mirzaobod — Chinor MFY",
        "name_ru": "Мирзаабадский — МФЙ Чинор",
        "name_en": "Mirzaabad — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 30.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "mirzaobod_mahalla_2",
        "name_uz": "Mirzaobod — Yangiyer MFY",
        "name_ru": "Мирзаабадский — МФЙ Янгиер",
        "name_en": "Mirzaabad — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 32.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "mirzaobod_mahalla_3",
        "name_uz": "Mirzaobod — Navbahor MFY",
        "name_ru": "Мирзаабадский — МФЙ Навбахор",
        "name_en": "Mirzaabad — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 34.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "mirzaobod_fermer_1",
        "name_uz": "«Mirzaobod Vodiy Barakasi» FX",
        "name_ru": "ФХ «Мирзаабадский Водий Баракаси»",
        "name_en": "Mirzaabad Valley Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 34.6,
        "status": "moderate"
      },
      {
        "id": "mirzaobod_fermer_2",
        "name_uz": "«Mirzaobod Nurli Sug'orish» FX",
        "name_ru": "ФХ «Мирзаабадский Нурли Сугориш»",
        "name_en": "Mirzaabad Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 32.5,
        "status": "moderate"
      },
      {
        "id": "mirzaobod_fermer_3",
        "name_uz": "«Mirzaobod Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Мирзаабадский Дехконобод Зиёси»",
        "name_en": "Mirzaabad Dehkanabad Farm Farm",
        "specialization": "melon",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 30.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "oqoltin",
    "region_id": "sirdaryo",
    "name_uz": "Oqoltin tumani",
    "name_ru": "Акалтынский район",
    "name_en": "Akaltin District",
    "lat": 40.62,
    "lng": 68.42,
    "soil_type_key": "Clay",
    "soil_type": {
      "uz": "Gilli",
      "ru": "Глинистая",
      "en": "Clay"
    },
    "soil_moisture_pct": 34.5,
    "ndvi": 0.32,
    "ndwi": -0.209,
    "surface_temp_c": 15.3,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.1,
    "water_cost_per_m3_uzs": 365,
    "crop_multipliers": {
      "cotton": 1.05,
      "wheat": 1.04,
      "corn": 0.94,
      "alfalfa": 1.0,
      "sorghum": 1.09,
      "rice": 1.15,
      "vineyard": 0.8,
      "orchard": 0.48,
      "melon": 1.25,
      "vegetable": 0.87
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 32
      },
      {
        "crop_id": "wheat",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "rice",
        "share_pct": 9
      },
      {
        "crop_id": "vegetable",
        "share_pct": 7
      },
      {
        "crop_id": "sorghum",
        "share_pct": 5
      },
      {
        "crop_id": "corn",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Sirdaryo tekisliklarida yer osti sizot suvlari yaqinligi va sho'rlanish sababli yirik bog'dorchilik kam rivojlangan.",
          "ru": "На равнинах Сырдарьи близкие грунтовые воды и засоление ограничивают промышленное садоводство.",
          "en": "Shallow saline groundwater on the Syrdarya plains limits commercial stone-fruit orchard cultivation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "oqoltin_mahalla_1",
        "name_uz": "Oqoltin — Yoshlik MFY",
        "name_ru": "Акалтынский — МФЙ Ёшлик",
        "name_en": "Akaltin — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 32.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "oqoltin_mahalla_2",
        "name_uz": "Oqoltin — Guliston MFY",
        "name_ru": "Акалтынский — МФЙ Гулистон",
        "name_en": "Akaltin — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 34.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "oqoltin_mahalla_3",
        "name_uz": "Oqoltin — Baraka MFY",
        "name_ru": "Акалтынский — МФЙ Барака",
        "name_en": "Akaltin — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 36.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "oqoltin_fermer_1",
        "name_uz": "«Oqoltin Vodiy Barakasi» FX",
        "name_ru": "ФХ «Акалтынский Водий Баракаси»",
        "name_en": "Akaltin Valley Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 36.6,
        "status": "moderate"
      },
      {
        "id": "oqoltin_fermer_2",
        "name_uz": "«Oqoltin Nurli Sug'orish» FX",
        "name_ru": "ФХ «Акалтынский Нурли Сугориш»",
        "name_en": "Akaltin Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 34.5,
        "status": "moderate"
      },
      {
        "id": "oqoltin_fermer_3",
        "name_uz": "«Oqoltin Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Акалтынский Дехконобод Зиёси»",
        "name_en": "Akaltin Dehkanabad Farm Farm",
        "specialization": "melon",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 32.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "sayxunobod",
    "region_id": "sirdaryo",
    "name_uz": "Sayxunobod tumani",
    "name_ru": "Сайхунабадский район",
    "name_en": "Saykhunabad District",
    "lat": 40.7,
    "lng": 68.84,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 39.0,
    "ndvi": 0.37,
    "ndwi": -0.164,
    "surface_temp_c": 14.7,
    "pasture_status": "moderate",
    "base_et0_mm_day": 4.9,
    "water_cost_per_m3_uzs": 345,
    "crop_multipliers": {
      "cotton": 1.05,
      "wheat": 1.1,
      "corn": 1.06,
      "alfalfa": 1.07,
      "sorghum": 1.08,
      "rice": 1.2,
      "vineyard": 0.84,
      "orchard": 0.48,
      "melon": 1.31,
      "vegetable": 1.26
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 32
      },
      {
        "crop_id": "wheat",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "rice",
        "share_pct": 9
      },
      {
        "crop_id": "vegetable",
        "share_pct": 7
      },
      {
        "crop_id": "sorghum",
        "share_pct": 5
      },
      {
        "crop_id": "corn",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Sirdaryo tekisliklarida yer osti sizot suvlari yaqinligi va sho'rlanish sababli yirik bog'dorchilik kam rivojlangan.",
          "ru": "На равнинах Сырдарьи близкие грунтовые воды и засоление ограничивают промышленное садоводство.",
          "en": "Shallow saline groundwater on the Syrdarya plains limits commercial stone-fruit orchard cultivation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "sayxunobod_mahalla_1",
        "name_uz": "Sayxunobod — Guliston MFY",
        "name_ru": "Сайхунабадский — МФЙ Гулистон",
        "name_en": "Saykhunabad — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 37.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "sayxunobod_mahalla_2",
        "name_uz": "Sayxunobod — Baraka MFY",
        "name_ru": "Сайхунабадский — МФЙ Барака",
        "name_en": "Saykhunabad — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 39.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "sayxunobod_mahalla_3",
        "name_uz": "Sayxunobod — Chinor MFY",
        "name_ru": "Сайхунабадский — МФЙ Чинор",
        "name_en": "Saykhunabad — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 40.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "sayxunobod_fermer_1",
        "name_uz": "«Sayxunobod Jayxun Hosil» FX",
        "name_ru": "ФХ «Сайхунабадский Джейхун Хосил»",
        "name_en": "Saykhunabad Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 41.1,
        "status": "moderate"
      },
      {
        "id": "sayxunobod_fermer_2",
        "name_uz": "«Sayxunobod Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Сайхунабадский Замин Олтин Далалари»",
        "name_en": "Saykhunabad Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 39.0,
        "status": "moderate"
      },
      {
        "id": "sayxunobod_fermer_3",
        "name_uz": "«Sayxunobod Turon Agro Eko» FX",
        "name_ru": "ФХ «Сайхунабадский Турон Агро Эко»",
        "name_en": "Saykhunabad Turon Agro Eco Farm",
        "specialization": "melon",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 36.9,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "sardoba",
    "region_id": "sirdaryo",
    "name_uz": "Sardoba tumani",
    "name_ru": "Сардобинский район",
    "name_en": "Sardoba District",
    "lat": 40.42,
    "lng": 68.46,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 31.0,
    "ndvi": 0.28,
    "ndwi": -0.245,
    "surface_temp_c": 15.8,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.4,
    "water_cost_per_m3_uzs": 385,
    "crop_multipliers": {
      "cotton": 0.97,
      "wheat": 1.0,
      "corn": 0.88,
      "alfalfa": 0.99,
      "sorghum": 1.14,
      "rice": 1.12,
      "vineyard": 1.05,
      "orchard": 0.48,
      "melon": 1.22,
      "vegetable": 0.85
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 32
      },
      {
        "crop_id": "wheat",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "rice",
        "share_pct": 9
      },
      {
        "crop_id": "vegetable",
        "share_pct": 7
      },
      {
        "crop_id": "sorghum",
        "share_pct": 5
      },
      {
        "crop_id": "corn",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Sirdaryo tekisliklarida yer osti sizot suvlari yaqinligi va sho'rlanish sababli yirik bog'dorchilik kam rivojlangan.",
          "ru": "На равнинах Сырдарьи близкие грунтовые воды и засоление ограничивают промышленное садоводство.",
          "en": "Shallow saline groundwater on the Syrdarya plains limits commercial stone-fruit orchard cultivation."
        }
      }
    ],
    "mahallas": [
      {
        "id": "sardoba_mahalla_1",
        "name_uz": "Sardoba — Navbahor MFY",
        "name_ru": "Сардобинский — МФЙ Навбахор",
        "name_en": "Sardoba — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 29.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "sardoba_mahalla_2",
        "name_uz": "Sardoba — Yoshlik MFY",
        "name_ru": "Сардобинский — МФЙ Ёшлик",
        "name_en": "Sardoba — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 31.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "sardoba_mahalla_3",
        "name_uz": "Sardoba — Guliston MFY",
        "name_ru": "Сардобинский — МФЙ Гулистон",
        "name_en": "Sardoba — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 32.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "sardoba_fermer_1",
        "name_uz": "«Sardoba Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Сардобинский Дехконобод Зиёси»",
        "name_en": "Sardoba Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 33.1,
        "status": "moderate"
      },
      {
        "id": "sardoba_fermer_2",
        "name_uz": "«Sardoba Jayxun Hosil» FX",
        "name_ru": "ФХ «Сардобинский Джейхун Хосил»",
        "name_en": "Sardoba Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 31.0,
        "status": "moderate"
      },
      {
        "id": "sardoba_fermer_3",
        "name_uz": "«Sardoba Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Сардобинский Замин Олтин Далалари»",
        "name_en": "Sardoba Zamin Golden Fields Farm",
        "specialization": "melon",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 28.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "arnasoy",
    "region_id": "jizzax",
    "name_uz": "Arnasoy tumani",
    "name_ru": "Арнасайский район",
    "name_en": "Arnasay District",
    "lat": 40.78,
    "lng": 67.92,
    "soil_type_key": "Sandy",
    "soil_type": {
      "uz": "Qumli",
      "ru": "Песчаная",
      "en": "Sandy"
    },
    "soil_moisture_pct": 25.5,
    "ndvi": 0.22,
    "ndwi": -0.364,
    "surface_temp_c": 17.2,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.5,
    "water_cost_per_m3_uzs": 395,
    "crop_multipliers": {
      "cotton": 0.9,
      "wheat": 0.92,
      "corn": 0.82,
      "alfalfa": 0.95,
      "sorghum": 1.1,
      "rice": 0.48,
      "vineyard": 0.73,
      "orchard": 0.7,
      "melon": 1.14,
      "vegetable": 0.8
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 36
      },
      {
        "crop_id": "cotton",
        "share_pct": 24
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 6
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Jizzax dasht va lalmikor zonalarida suv tanqisligi va bug'lanish yuqoriligi sababli sholi ekilmaydi.",
          "ru": "В степной и богарной зоне Джизака рис не выращивается из-за дефицита воды и высокого испарения.",
          "en": "Rice is not cultivated in Jizzakh's arid steppes due to water scarcity and high evapotranspiration."
        }
      }
    ],
    "mahallas": [
      {
        "id": "arnasoy_mahalla_1",
        "name_uz": "Arnasoy — Chinor MFY",
        "name_ru": "Арнасайский — МФЙ Чинор",
        "name_en": "Arnasay — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 23.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "arnasoy_mahalla_2",
        "name_uz": "Arnasoy — Yangiyer MFY",
        "name_ru": "Арнасайский — МФЙ Янгиер",
        "name_en": "Arnasay — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 25.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "arnasoy_mahalla_3",
        "name_uz": "Arnasoy — Navbahor MFY",
        "name_ru": "Арнасайский — МФЙ Навбахор",
        "name_en": "Arnasay — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 27.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "arnasoy_fermer_1",
        "name_uz": "«Arnasoy Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Арнасайский Замин Олтин Далалари»",
        "name_en": "Arnasay Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 27.6,
        "status": "drought_risk"
      },
      {
        "id": "arnasoy_fermer_2",
        "name_uz": "«Arnasoy Turon Agro Eko» FX",
        "name_ru": "ФХ «Арнасайский Турон Агро Эко»",
        "name_en": "Arnasay Turon Agro Eco Farm",
        "specialization": "cotton",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 25.5,
        "status": "drought_risk"
      },
      {
        "id": "arnasoy_fermer_3",
        "name_uz": "«Arnasoy Vodiy Barakasi» FX",
        "name_ru": "ФХ «Арнасайский Водий Баракаси»",
        "name_en": "Arnasay Valley Harvest Farm",
        "specialization": "melon",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 23.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "baxmal",
    "region_id": "jizzax",
    "name_uz": "Baxmal tumani",
    "name_ru": "Бахмальский район",
    "name_en": "Bakhmal District",
    "lat": 39.859,
    "lng": 67.632,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 38.5,
    "ndvi": 0.37,
    "ndwi": -0.229,
    "surface_temp_c": 14.4,
    "pasture_status": "moderate",
    "base_et0_mm_day": 4.5,
    "water_cost_per_m3_uzs": 330,
    "crop_multipliers": {
      "cotton": 0.48,
      "wheat": 1.18,
      "corn": 1.08,
      "alfalfa": 1.16,
      "sorghum": 1.06,
      "rice": 0.48,
      "vineyard": 1.1,
      "orchard": 1.31,
      "melon": 1.28,
      "vegetable": 1.24
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 36
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 6
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Jizzax dasht va lalmikor zonalarida suv tanqisligi va bug'lanish yuqoriligi sababli sholi ekilmaydi.",
          "ru": "В степной и богарной зоне Джизака рис не выращивается из-за дефицита воды и высокого испарения.",
          "en": "Rice is not cultivated in Jizzakh's arid steppes due to water scarcity and high evapotranspiration."
        }
      },
      {
        "crop_id": "cotton",
        "reason": {
          "uz": "Baxmal tog' oldi zonasi harorati paxta pishib yetilishi uchun yetarli emas (olma va bug'doy ustuvor).",
          "ru": "Предгорный климат Бахмаля слишком прохладен для хлопчатника (основа — сады и пшеница).",
          "en": "Bakhmal's highland climate is too cool for cotton; apples and wheat dominate."
        }
      }
    ],
    "mahallas": [
      {
        "id": "baxmal_mahalla_1",
        "name_uz": "Baxmal — Baraka MFY",
        "name_ru": "Бахмальский — МФЙ Барака",
        "name_en": "Bakhmal — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 36.7,
        "dominant_activity": "orchard"
      },
      {
        "id": "baxmal_mahalla_2",
        "name_uz": "Baxmal — Chinor MFY",
        "name_ru": "Бахмальский — МФЙ Чинор",
        "name_en": "Bakhmal — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 38.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "baxmal_mahalla_3",
        "name_uz": "Baxmal — Yangiyer MFY",
        "name_ru": "Бахмальский — МФЙ Янгиер",
        "name_en": "Bakhmal — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 40.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "baxmal_fermer_1",
        "name_uz": "«Baxmal Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Бахмальский Замин Олтин Далалари»",
        "name_en": "Bakhmal Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 40.6,
        "status": "moderate"
      },
      {
        "id": "baxmal_fermer_2",
        "name_uz": "«Baxmal Turon Agro Eko» FX",
        "name_ru": "ФХ «Бахмальский Турон Агро Эко»",
        "name_en": "Bakhmal Turon Agro Eco Farm",
        "specialization": "melon",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 38.5,
        "status": "moderate"
      },
      {
        "id": "baxmal_fermer_3",
        "name_uz": "«Baxmal Vodiy Barakasi» FX",
        "name_ru": "ФХ «Бахмальский Водий Баракаси»",
        "name_en": "Bakhmal Valley Harvest Farm",
        "specialization": "sorghum",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 36.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "dostlik",
    "region_id": "jizzax",
    "name_uz": "Do'stlik tumani",
    "name_ru": "Дустликский район",
    "name_en": "Dustlik District",
    "lat": 40.52,
    "lng": 68.03,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 29.5,
    "ndvi": 0.26,
    "ndwi": -0.328,
    "surface_temp_c": 16.6,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.3,
    "water_cost_per_m3_uzs": 370,
    "crop_multipliers": {
      "cotton": 1.0,
      "wheat": 1.02,
      "corn": 0.92,
      "alfalfa": 0.98,
      "sorghum": 1.08,
      "rice": 0.48,
      "vineyard": 0.78,
      "orchard": 0.75,
      "melon": 1.22,
      "vegetable": 0.85
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 36
      },
      {
        "crop_id": "cotton",
        "share_pct": 24
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 6
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Jizzax dasht va lalmikor zonalarida suv tanqisligi va bug'lanish yuqoriligi sababli sholi ekilmaydi.",
          "ru": "В степной и богарной зоне Джизака рис не выращивается из-за дефицита воды и высокого испарения.",
          "en": "Rice is not cultivated in Jizzakh's arid steppes due to water scarcity and high evapotranspiration."
        }
      }
    ],
    "mahallas": [
      {
        "id": "dostlik_mahalla_1",
        "name_uz": "Do'stlik — Navbahor MFY",
        "name_ru": "Дустликский — МФЙ Навбахор",
        "name_en": "Dustlik — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 27.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "dostlik_mahalla_2",
        "name_uz": "Do'stlik — Yoshlik MFY",
        "name_ru": "Дустликский — МФЙ Ёшлик",
        "name_en": "Dustlik — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 29.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "dostlik_mahalla_3",
        "name_uz": "Do'stlik — Guliston MFY",
        "name_ru": "Дустликский — МФЙ Гулистон",
        "name_en": "Dustlik — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 31.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "dostlik_fermer_1",
        "name_uz": "«Do'stlik Nurli Sug'orish» FX",
        "name_ru": "ФХ «Дустликский Нурли Сугориш»",
        "name_en": "Dustlik Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 31.6,
        "status": "moderate"
      },
      {
        "id": "dostlik_fermer_2",
        "name_uz": "«Do'stlik Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Дустликский Дехконобод Зиёси»",
        "name_en": "Dustlik Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 29.5,
        "status": "drought_risk"
      },
      {
        "id": "dostlik_fermer_3",
        "name_uz": "«Do'stlik Jayxun Hosil» FX",
        "name_ru": "ФХ «Дустликский Джейхун Хосил»",
        "name_en": "Dustlik Jayhun Harvest Farm",
        "specialization": "melon",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 27.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "forish",
    "region_id": "jizzax",
    "name_uz": "Forish tumani",
    "name_ru": "Фаришский район",
    "name_en": "Forish District",
    "lat": 40.62,
    "lng": 67.15,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 24.0,
    "ndvi": 0.21,
    "ndwi": -0.373,
    "surface_temp_c": 17.4,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.6,
    "water_cost_per_m3_uzs": 405,
    "crop_multipliers": {
      "cotton": 0.85,
      "wheat": 0.94,
      "corn": 0.78,
      "alfalfa": 0.98,
      "sorghum": 1.12,
      "rice": 0.48,
      "vineyard": 0.98,
      "orchard": 0.7,
      "melon": 1.14,
      "vegetable": 0.79
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 36
      },
      {
        "crop_id": "cotton",
        "share_pct": 24
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 6
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Jizzax dasht va lalmikor zonalarida suv tanqisligi va bug'lanish yuqoriligi sababli sholi ekilmaydi.",
          "ru": "В степной и богарной зоне Джизака рис не выращивается из-за дефицита воды и высокого испарения.",
          "en": "Rice is not cultivated in Jizzakh's arid steppes due to water scarcity and high evapotranspiration."
        }
      }
    ],
    "mahallas": [
      {
        "id": "forish_mahalla_1",
        "name_uz": "Forish — Chinor MFY",
        "name_ru": "Фаришский — МФЙ Чинор",
        "name_en": "Forish — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 22.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "forish_mahalla_2",
        "name_uz": "Forish — Yangiyer MFY",
        "name_ru": "Фаришский — МФЙ Янгиер",
        "name_en": "Forish — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 24.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "forish_mahalla_3",
        "name_uz": "Forish — Navbahor MFY",
        "name_ru": "Фаришский — МФЙ Навбахор",
        "name_en": "Forish — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 25.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "forish_fermer_1",
        "name_uz": "«Forish Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Фаришский Замин Олтин Далалари»",
        "name_en": "Forish Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 26.1,
        "status": "drought_risk"
      },
      {
        "id": "forish_fermer_2",
        "name_uz": "«Forish Turon Agro Eko» FX",
        "name_ru": "ФХ «Фаришский Турон Агро Эко»",
        "name_en": "Forish Turon Agro Eco Farm",
        "specialization": "cotton",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 24.0,
        "status": "drought_risk"
      },
      {
        "id": "forish_fermer_3",
        "name_uz": "«Forish Vodiy Barakasi» FX",
        "name_ru": "ФХ «Фаришский Водий Баракаси»",
        "name_en": "Forish Valley Harvest Farm",
        "specialization": "melon",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 21.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "mirzachol",
    "region_id": "jizzax",
    "name_uz": "Mirzacho'l tumani",
    "name_ru": "Мирзачульский район",
    "name_en": "Mirzachul District",
    "lat": 40.68,
    "lng": 67.98,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 28.5,
    "ndvi": 0.25,
    "ndwi": -0.337,
    "surface_temp_c": 16.7,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.3,
    "water_cost_per_m3_uzs": 378,
    "crop_multipliers": {
      "cotton": 1.01,
      "wheat": 1.0,
      "corn": 0.9,
      "alfalfa": 0.97,
      "sorghum": 1.09,
      "rice": 0.48,
      "vineyard": 0.78,
      "orchard": 0.75,
      "melon": 1.21,
      "vegetable": 0.84
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 36
      },
      {
        "crop_id": "cotton",
        "share_pct": 24
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 6
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Jizzax dasht va lalmikor zonalarida suv tanqisligi va bug'lanish yuqoriligi sababli sholi ekilmaydi.",
          "ru": "В степной и богарной зоне Джизака рис не выращивается из-за дефицита воды и высокого испарения.",
          "en": "Rice is not cultivated in Jizzakh's arid steppes due to water scarcity and high evapotranspiration."
        }
      }
    ],
    "mahallas": [
      {
        "id": "mirzachol_mahalla_1",
        "name_uz": "Mirzacho'l — Chinor MFY",
        "name_ru": "Мирзачульский — МФЙ Чинор",
        "name_en": "Mirzachul — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 26.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "mirzachol_mahalla_2",
        "name_uz": "Mirzacho'l — Yangiyer MFY",
        "name_ru": "Мирзачульский — МФЙ Янгиер",
        "name_en": "Mirzachul — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 28.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "mirzachol_mahalla_3",
        "name_uz": "Mirzacho'l — Navbahor MFY",
        "name_ru": "Мирзачульский — МФЙ Навбахор",
        "name_en": "Mirzachul — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 30.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "mirzachol_fermer_1",
        "name_uz": "«Mirzacho'l Jayxun Hosil» FX",
        "name_ru": "ФХ «Мирзачульский Джейхун Хосил»",
        "name_en": "Mirzachul Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 30.6,
        "status": "moderate"
      },
      {
        "id": "mirzachol_fermer_2",
        "name_uz": "«Mirzacho'l Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Мирзачульский Замин Олтин Далалари»",
        "name_en": "Mirzachul Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 28.5,
        "status": "drought_risk"
      },
      {
        "id": "mirzachol_fermer_3",
        "name_uz": "«Mirzacho'l Turon Agro Eko» FX",
        "name_ru": "ФХ «Мирзачульский Турон Агро Эко»",
        "name_en": "Mirzachul Turon Agro Eco Farm",
        "specialization": "melon",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 26.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "zomin",
    "region_id": "jizzax",
    "name_uz": "Zomin tumani",
    "name_ru": "Зааминский район",
    "name_en": "Zaamin District",
    "lat": 39.96,
    "lng": 68.39,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 36.5,
    "ndvi": 0.34,
    "ndwi": -0.256,
    "surface_temp_c": 15.1,
    "pasture_status": "moderate",
    "base_et0_mm_day": 4.8,
    "water_cost_per_m3_uzs": 340,
    "crop_multipliers": {
      "cotton": 0.88,
      "wheat": 1.15,
      "corn": 1.02,
      "alfalfa": 1.14,
      "sorghum": 1.08,
      "rice": 0.48,
      "vineyard": 1.11,
      "orchard": 1.03,
      "melon": 1.29,
      "vegetable": 0.9
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 36
      },
      {
        "crop_id": "cotton",
        "share_pct": 24
      },
      {
        "crop_id": "melon",
        "share_pct": 13
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 6
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Jizzax dasht va lalmikor zonalarida suv tanqisligi va bug'lanish yuqoriligi sababli sholi ekilmaydi.",
          "ru": "В степной и богарной зоне Джизака рис не выращивается из-за дефицита воды и высокого испарения.",
          "en": "Rice is not cultivated in Jizzakh's arid steppes due to water scarcity and high evapotranspiration."
        }
      }
    ],
    "mahallas": [
      {
        "id": "zomin_mahalla_1",
        "name_uz": "Zomin — Yangiyer MFY",
        "name_ru": "Зааминский — МФЙ Янгиер",
        "name_en": "Zaamin — Yangiyer Community",
        "households_farming": 185,
        "soil_moisture_pct": 34.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "zomin_mahalla_2",
        "name_uz": "Zomin — Navbahor MFY",
        "name_ru": "Зааминский — МФЙ Навбахор",
        "name_en": "Zaamin — Navbakhor Community",
        "households_farming": 232,
        "soil_moisture_pct": 36.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "zomin_mahalla_3",
        "name_uz": "Zomin — Yoshlik MFY",
        "name_ru": "Зааминский — МФЙ Ёшлик",
        "name_en": "Zaamin — Yoshlik Community",
        "households_farming": 279,
        "soil_moisture_pct": 38.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "zomin_fermer_1",
        "name_uz": "«Zomin Nurli Sug'orish» FX",
        "name_ru": "ФХ «Зааминский Нурли Сугориш»",
        "name_en": "Zaamin Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 38.6,
        "status": "moderate"
      },
      {
        "id": "zomin_fermer_2",
        "name_uz": "«Zomin Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Зааминский Дехконобод Зиёси»",
        "name_en": "Zaamin Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 36.5,
        "status": "moderate"
      },
      {
        "id": "zomin_fermer_3",
        "name_uz": "«Zomin Jayxun Hosil» FX",
        "name_ru": "ФХ «Зааминский Джейхун Хосил»",
        "name_en": "Zaamin Jayhun Harvest Farm",
        "specialization": "melon",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 34.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "bulungur",
    "region_id": "samarqand",
    "name_uz": "Bulung'ur tumani",
    "name_ru": "Булунгурский район",
    "name_en": "Bulungur District",
    "lat": 39.76,
    "lng": 67.27,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 41.5,
    "ndvi": 0.39,
    "ndwi": -0.144,
    "surface_temp_c": 13.5,
    "pasture_status": "moderate",
    "base_et0_mm_day": 4.6,
    "water_cost_per_m3_uzs": 325,
    "crop_multipliers": {
      "cotton": 0.95,
      "wheat": 1.2,
      "corn": 1.16,
      "alfalfa": 1.18,
      "sorghum": 1.1,
      "rice": 0.48,
      "vineyard": 1.39,
      "orchard": 1.1,
      "melon": 1.16,
      "vegetable": 1.32
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "vineyard",
        "share_pct": 18
      },
      {
        "crop_id": "cotton",
        "share_pct": 17
      },
      {
        "crop_id": "vegetable",
        "share_pct": 14
      },
      {
        "crop_id": "orchard",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 7
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Zarafshon havzasi cheklangan suv kvotasi sababli Samarqandda sholi yetishtirish tavsiya etilmaydi.",
          "ru": "Из-за жёсткого лимита воды в бассейне Зеравшана выращивание риса в Самарканде не рекомендуется.",
          "en": "Due to tight Zarafshan basin water quotas, water-intensive rice farming is restricted in Samarkand."
        }
      }
    ],
    "mahallas": [
      {
        "id": "bulungur_mahalla_1",
        "name_uz": "Bulung'ur — Navbahor MFY",
        "name_ru": "Булунгурский — МФЙ Навбахор",
        "name_en": "Bulungur — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 39.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "bulungur_mahalla_2",
        "name_uz": "Bulung'ur — Yoshlik MFY",
        "name_ru": "Булунгурский — МФЙ Ёшлик",
        "name_en": "Bulungur — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 41.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "bulungur_mahalla_3",
        "name_uz": "Bulung'ur — Guliston MFY",
        "name_ru": "Булунгурский — МФЙ Гулистон",
        "name_en": "Bulungur — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 43.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "bulungur_fermer_1",
        "name_uz": "«Bulung'ur Nurli Sug'orish» FX",
        "name_ru": "ФХ «Булунгурский Нурли Сугориш»",
        "name_en": "Bulungur Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 43.6,
        "status": "optimal"
      },
      {
        "id": "bulungur_fermer_2",
        "name_uz": "«Bulung'ur Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Булунгурский Дехконобод Зиёси»",
        "name_en": "Bulungur Dehkanabad Farm Farm",
        "specialization": "vineyard",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 41.5,
        "status": "moderate"
      },
      {
        "id": "bulungur_fermer_3",
        "name_uz": "«Bulung'ur Jayxun Hosil» FX",
        "name_ru": "ФХ «Булунгурский Джейхун Хосил»",
        "name_en": "Bulungur Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 39.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "ishtixon",
    "region_id": "samarqand",
    "name_uz": "Ishtixon tumani",
    "name_ru": "Иштыханский район",
    "name_en": "Ishtikhan District",
    "lat": 39.96,
    "lng": 66.48,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 39.0,
    "ndvi": 0.36,
    "ndwi": -0.171,
    "surface_temp_c": 14.2,
    "pasture_status": "moderate",
    "base_et0_mm_day": 4.9,
    "water_cost_per_m3_uzs": 340,
    "crop_multipliers": {
      "cotton": 1.12,
      "wheat": 1.15,
      "corn": 1.12,
      "alfalfa": 1.12,
      "sorghum": 1.08,
      "rice": 0.48,
      "vineyard": 1.17,
      "orchard": 1.1,
      "melon": 1.16,
      "vegetable": 1.32
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "vineyard",
        "share_pct": 18
      },
      {
        "crop_id": "cotton",
        "share_pct": 17
      },
      {
        "crop_id": "vegetable",
        "share_pct": 14
      },
      {
        "crop_id": "orchard",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 7
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Zarafshon havzasi cheklangan suv kvotasi sababli Samarqandda sholi yetishtirish tavsiya etilmaydi.",
          "ru": "Из-за жёсткого лимита воды в бассейне Зеравшана выращивание риса в Самарканде не рекомендуется.",
          "en": "Due to tight Zarafshan basin water quotas, water-intensive rice farming is restricted in Samarkand."
        }
      }
    ],
    "mahallas": [
      {
        "id": "ishtixon_mahalla_1",
        "name_uz": "Ishtixon — Baraka MFY",
        "name_ru": "Иштыханский — МФЙ Барака",
        "name_en": "Ishtikhan — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 37.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "ishtixon_mahalla_2",
        "name_uz": "Ishtixon — Chinor MFY",
        "name_ru": "Иштыханский — МФЙ Чинор",
        "name_en": "Ishtikhan — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 39.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "ishtixon_mahalla_3",
        "name_uz": "Ishtixon — Yangiyer MFY",
        "name_ru": "Иштыханский — МФЙ Янгиер",
        "name_en": "Ishtikhan — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 40.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "ishtixon_fermer_1",
        "name_uz": "«Ishtixon Vodiy Barakasi» FX",
        "name_ru": "ФХ «Иштыханский Водий Баракаси»",
        "name_en": "Ishtikhan Valley Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 41.1,
        "status": "moderate"
      },
      {
        "id": "ishtixon_fermer_2",
        "name_uz": "«Ishtixon Nurli Sug'orish» FX",
        "name_ru": "ФХ «Иштыханский Нурли Сугориш»",
        "name_en": "Ishtikhan Sunlit Irrigation Farm",
        "specialization": "vineyard",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 39.0,
        "status": "moderate"
      },
      {
        "id": "ishtixon_fermer_3",
        "name_uz": "«Ishtixon Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Иштыханский Дехконобод Зиёси»",
        "name_en": "Ishtikhan Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 36.9,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "jomboy",
    "region_id": "samarqand",
    "name_uz": "Jomboy tumani",
    "name_ru": "Джамбайский район",
    "name_en": "Jambay District",
    "lat": 39.7,
    "lng": 67.09,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 42.5,
    "ndvi": 0.4,
    "ndwi": -0.135,
    "surface_temp_c": 13.6,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.6,
    "water_cost_per_m3_uzs": 320,
    "crop_multipliers": {
      "cotton": 1.06,
      "wheat": 1.18,
      "corn": 1.22,
      "alfalfa": 1.2,
      "sorghum": 1.1,
      "rice": 0.48,
      "vineyard": 1.43,
      "orchard": 1.13,
      "melon": 1.2,
      "vegetable": 1.36
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "vineyard",
        "share_pct": 18
      },
      {
        "crop_id": "cotton",
        "share_pct": 17
      },
      {
        "crop_id": "vegetable",
        "share_pct": 14
      },
      {
        "crop_id": "orchard",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 7
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Zarafshon havzasi cheklangan suv kvotasi sababli Samarqandda sholi yetishtirish tavsiya etilmaydi.",
          "ru": "Из-за жёсткого лимита воды в бассейне Зеравшана выращивание риса в Самарканде не рекомендуется.",
          "en": "Due to tight Zarafshan basin water quotas, water-intensive rice farming is restricted in Samarkand."
        }
      }
    ],
    "mahallas": [
      {
        "id": "jomboy_mahalla_1",
        "name_uz": "Jomboy — Guliston MFY",
        "name_ru": "Джамбайский — МФЙ Гулистон",
        "name_en": "Jambay — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 40.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "jomboy_mahalla_2",
        "name_uz": "Jomboy — Baraka MFY",
        "name_ru": "Джамбайский — МФЙ Барака",
        "name_en": "Jambay — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 42.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "jomboy_mahalla_3",
        "name_uz": "Jomboy — Chinor MFY",
        "name_ru": "Джамбайский — МФЙ Чинор",
        "name_en": "Jambay — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 44.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "jomboy_fermer_1",
        "name_uz": "«Jomboy Turon Agro Eko» FX",
        "name_ru": "ФХ «Джамбайский Турон Агро Эко»",
        "name_en": "Jambay Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 44.6,
        "status": "optimal"
      },
      {
        "id": "jomboy_fermer_2",
        "name_uz": "«Jomboy Vodiy Barakasi» FX",
        "name_ru": "ФХ «Джамбайский Водий Баракаси»",
        "name_en": "Jambay Valley Harvest Farm",
        "specialization": "vineyard",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 42.5,
        "status": "optimal"
      },
      {
        "id": "jomboy_fermer_3",
        "name_uz": "«Jomboy Nurli Sug'orish» FX",
        "name_ru": "ФХ «Джамбайский Нурли Сугориш»",
        "name_en": "Jambay Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 40.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "kattakorgon",
    "region_id": "samarqand",
    "name_uz": "Kattaqo'rg'on tumani",
    "name_ru": "Каттакурганский район",
    "name_en": "Kattakurgan District",
    "lat": 39.9,
    "lng": 66.26,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 35.5,
    "ndvi": 0.33,
    "ndwi": -0.198,
    "surface_temp_c": 14.7,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.0,
    "water_cost_per_m3_uzs": 355,
    "crop_multipliers": {
      "cotton": 1.12,
      "wheat": 1.1,
      "corn": 1.04,
      "alfalfa": 1.08,
      "sorghum": 1.14,
      "rice": 0.48,
      "vineyard": 0.85,
      "orchard": 0.82,
      "melon": 1.14,
      "vegetable": 1.29
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "vineyard",
        "share_pct": 18
      },
      {
        "crop_id": "cotton",
        "share_pct": 17
      },
      {
        "crop_id": "vegetable",
        "share_pct": 14
      },
      {
        "crop_id": "orchard",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 7
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Zarafshon havzasi cheklangan suv kvotasi sababli Samarqandda sholi yetishtirish tavsiya etilmaydi.",
          "ru": "Из-за жёсткого лимита воды в бассейне Зеравшана выращивание риса в Самарканде не рекомендуется.",
          "en": "Due to tight Zarafshan basin water quotas, water-intensive rice farming is restricted in Samarkand."
        }
      }
    ],
    "mahallas": [
      {
        "id": "kattakorgon_mahalla_1",
        "name_uz": "Kattaqo'rg'on — Navbahor MFY",
        "name_ru": "Каттакурганский — МФЙ Навбахор",
        "name_en": "Kattakurgan — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 33.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "kattakorgon_mahalla_2",
        "name_uz": "Kattaqo'rg'on — Yoshlik MFY",
        "name_ru": "Каттакурганский — МФЙ Ёшлик",
        "name_en": "Kattakurgan — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 35.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "kattakorgon_mahalla_3",
        "name_uz": "Kattaqo'rg'on — Guliston MFY",
        "name_ru": "Каттакурганский — МФЙ Гулистон",
        "name_en": "Kattakurgan — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 37.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "kattakorgon_fermer_1",
        "name_uz": "«Kattaqo'rg'on Vodiy Barakasi» FX",
        "name_ru": "ФХ «Каттакурганский Водий Баракаси»",
        "name_en": "Kattakurgan Valley Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 37.6,
        "status": "moderate"
      },
      {
        "id": "kattakorgon_fermer_2",
        "name_uz": "«Kattaqo'rg'on Nurli Sug'orish» FX",
        "name_ru": "ФХ «Каттакурганский Нурли Сугориш»",
        "name_en": "Kattakurgan Sunlit Irrigation Farm",
        "specialization": "vineyard",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 35.5,
        "status": "moderate"
      },
      {
        "id": "kattakorgon_fermer_3",
        "name_uz": "«Kattaqo'rg'on Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Каттакурганский Дехконобод Зиёси»",
        "name_en": "Kattakurgan Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 33.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "pastdargom",
    "region_id": "samarqand",
    "name_uz": "Pastdarg'om tumani",
    "name_ru": "Пастдаргомский район",
    "name_en": "Pastdargom District",
    "lat": 39.56,
    "lng": 66.71,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 40.0,
    "ndvi": 0.37,
    "ndwi": -0.162,
    "surface_temp_c": 14.1,
    "pasture_status": "moderate",
    "base_et0_mm_day": 4.8,
    "water_cost_per_m3_uzs": 335,
    "crop_multipliers": {
      "cotton": 1.14,
      "wheat": 1.16,
      "corn": 1.14,
      "alfalfa": 1.14,
      "sorghum": 1.09,
      "rice": 0.48,
      "vineyard": 1.19,
      "orchard": 1.11,
      "melon": 1.18,
      "vegetable": 1.34
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "vineyard",
        "share_pct": 18
      },
      {
        "crop_id": "cotton",
        "share_pct": 17
      },
      {
        "crop_id": "vegetable",
        "share_pct": 14
      },
      {
        "crop_id": "orchard",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 7
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Zarafshon havzasi cheklangan suv kvotasi sababli Samarqandda sholi yetishtirish tavsiya etilmaydi.",
          "ru": "Из-за жёсткого лимита воды в бассейне Зеравшана выращивание риса в Самарканде не рекомендуется.",
          "en": "Due to tight Zarafshan basin water quotas, water-intensive rice farming is restricted in Samarkand."
        }
      }
    ],
    "mahallas": [
      {
        "id": "pastdargom_mahalla_1",
        "name_uz": "Pastdarg'om — Chinor MFY",
        "name_ru": "Пастдаргомский — МФЙ Чинор",
        "name_en": "Pastdargom — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 38.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "pastdargom_mahalla_2",
        "name_uz": "Pastdarg'om — Yangiyer MFY",
        "name_ru": "Пастдаргомский — МФЙ Янгиер",
        "name_en": "Pastdargom — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 40.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "pastdargom_mahalla_3",
        "name_uz": "Pastdarg'om — Navbahor MFY",
        "name_ru": "Пастдаргомский — МФЙ Навбахор",
        "name_en": "Pastdargom — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 41.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "pastdargom_fermer_1",
        "name_uz": "«Pastdarg'om Nurli Sug'orish» FX",
        "name_ru": "ФХ «Пастдаргомский Нурли Сугориш»",
        "name_en": "Pastdargom Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 42.1,
        "status": "optimal"
      },
      {
        "id": "pastdargom_fermer_2",
        "name_uz": "«Pastdarg'om Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Пастдаргомский Дехконобод Зиёси»",
        "name_en": "Pastdargom Dehkanabad Farm Farm",
        "specialization": "vineyard",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 40.0,
        "status": "moderate"
      },
      {
        "id": "pastdargom_fermer_3",
        "name_uz": "«Pastdarg'om Jayxun Hosil» FX",
        "name_ru": "ФХ «Пастдаргомский Джейхун Хосил»",
        "name_en": "Pastdargom Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 37.9,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "urgut",
    "region_id": "samarqand",
    "name_uz": "Urgut tumani",
    "name_ru": "Ургутский район",
    "name_en": "Urgut District",
    "lat": 39.4,
    "lng": 67.24,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 44.0,
    "ndvi": 0.42,
    "ndwi": -0.117,
    "surface_temp_c": 12.9,
    "pasture_status": "optimal",
    "base_et0_mm_day": 4.4,
    "water_cost_per_m3_uzs": 315,
    "crop_multipliers": {
      "cotton": 0.85,
      "wheat": 1.2,
      "corn": 1.15,
      "alfalfa": 1.24,
      "sorghum": 1.1,
      "rice": 0.48,
      "vineyard": 1.37,
      "orchard": 1.09,
      "melon": 1.15,
      "vegetable": 1.31
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 27
      },
      {
        "crop_id": "vineyard",
        "share_pct": 18
      },
      {
        "crop_id": "cotton",
        "share_pct": 17
      },
      {
        "crop_id": "vegetable",
        "share_pct": 14
      },
      {
        "crop_id": "orchard",
        "share_pct": 12
      },
      {
        "crop_id": "corn",
        "share_pct": 7
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Zarafshon havzasi cheklangan suv kvotasi sababli Samarqandda sholi yetishtirish tavsiya etilmaydi.",
          "ru": "Из-за жёсткого лимита воды в бассейне Зеравшана выращивание риса в Самарканде не рекомендуется.",
          "en": "Due to tight Zarafshan basin water quotas, water-intensive rice farming is restricted in Samarkand."
        }
      }
    ],
    "mahallas": [
      {
        "id": "urgut_mahalla_1",
        "name_uz": "Urgut — Baraka MFY",
        "name_ru": "Ургутский — МФЙ Барака",
        "name_en": "Urgut — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 42.2,
        "dominant_activity": "vineyard"
      },
      {
        "id": "urgut_mahalla_2",
        "name_uz": "Urgut — Chinor MFY",
        "name_ru": "Ургутский — МФЙ Чинор",
        "name_en": "Urgut — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 44.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "urgut_mahalla_3",
        "name_uz": "Urgut — Yangiyer MFY",
        "name_ru": "Ургутский — МФЙ Янгиер",
        "name_en": "Urgut — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 45.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "urgut_fermer_1",
        "name_uz": "«Urgut Turon Agro Eko» FX",
        "name_ru": "ФХ «Ургутский Турон Агро Эко»",
        "name_en": "Urgut Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 46.1,
        "status": "optimal"
      },
      {
        "id": "urgut_fermer_2",
        "name_uz": "«Urgut Vodiy Barakasi» FX",
        "name_ru": "ФХ «Ургутский Водий Баракаси»",
        "name_en": "Urgut Valley Harvest Farm",
        "specialization": "vineyard",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 44.0,
        "status": "optimal"
      },
      {
        "id": "urgut_fermer_3",
        "name_uz": "«Urgut Nurli Sug'orish» FX",
        "name_ru": "ФХ «Ургутский Нурли Сугориш»",
        "name_en": "Urgut Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 41.9,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "chiroqchi",
    "region_id": "qashqadaryo",
    "name_uz": "Chiroqchi tumani",
    "name_ru": "Чиракчинский район",
    "name_en": "Chirakchi District",
    "lat": 39.03,
    "lng": 66.58,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 26.0,
    "ndvi": 0.22,
    "ndwi": -0.398,
    "surface_temp_c": 17.5,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.6,
    "water_cost_per_m3_uzs": 385,
    "crop_multipliers": {
      "cotton": 0.88,
      "wheat": 0.96,
      "corn": 0.82,
      "alfalfa": 0.94,
      "sorghum": 1.04,
      "rice": 0.48,
      "vineyard": 0.97,
      "orchard": 0.7,
      "melon": 1.13,
      "vegetable": 0.79
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 34
      },
      {
        "crop_id": "cotton",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 7
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qarshi dashti va qurg'oqchil adirlarda yuqori bug'lanish va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Каршинской степи рис не возделывается из-за дефицита поливной воды и жаркого климата.",
          "en": "Rice is not grown in Kashkadarya's Qarshi steppe due to extreme water scarcity and heat."
        }
      }
    ],
    "mahallas": [
      {
        "id": "chiroqchi_mahalla_1",
        "name_uz": "Chiroqchi — Chinor MFY",
        "name_ru": "Чиракчинский — МФЙ Чинор",
        "name_en": "Chirakchi — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 24.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "chiroqchi_mahalla_2",
        "name_uz": "Chiroqchi — Yangiyer MFY",
        "name_ru": "Чиракчинский — МФЙ Янгиер",
        "name_en": "Chirakchi — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 26.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "chiroqchi_mahalla_3",
        "name_uz": "Chiroqchi — Navbahor MFY",
        "name_ru": "Чиракчинский — МФЙ Навбахор",
        "name_en": "Chirakchi — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 27.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "chiroqchi_fermer_1",
        "name_uz": "«Chiroqchi Turon Agro Eko» FX",
        "name_ru": "ФХ «Чиракчинский Турон Агро Эко»",
        "name_en": "Chirakchi Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 28.1,
        "status": "drought_risk"
      },
      {
        "id": "chiroqchi_fermer_2",
        "name_uz": "«Chiroqchi Vodiy Barakasi» FX",
        "name_ru": "ФХ «Чиракчинский Водий Баракаси»",
        "name_en": "Chirakchi Valley Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 26.0,
        "status": "drought_risk"
      },
      {
        "id": "chiroqchi_fermer_3",
        "name_uz": "«Chiroqchi Nurli Sug'orish» FX",
        "name_ru": "ФХ «Чиракчинский Нурли Сугориш»",
        "name_en": "Chirakchi Sunlit Irrigation Farm",
        "specialization": "melon",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 23.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "guzor",
    "region_id": "qashqadaryo",
    "name_uz": "G'uzor tumani",
    "name_ru": "Гузарский район",
    "name_en": "Guzar District",
    "lat": 38.62,
    "lng": 66.25,
    "soil_type_key": "Sandy",
    "soil_type": {
      "uz": "Qumli",
      "ru": "Песчаная",
      "en": "Sandy"
    },
    "soil_moisture_pct": 22.5,
    "ndvi": 0.19,
    "ndwi": -0.425,
    "surface_temp_c": 18.2,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.9,
    "water_cost_per_m3_uzs": 415,
    "crop_multipliers": {
      "cotton": 0.84,
      "wheat": 0.9,
      "corn": 0.75,
      "alfalfa": 0.85,
      "sorghum": 1.08,
      "rice": 0.48,
      "vineyard": 0.69,
      "orchard": 0.66,
      "melon": 1.08,
      "vegetable": 0.75
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 34
      },
      {
        "crop_id": "cotton",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 7
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qarshi dashti va qurg'oqchil adirlarda yuqori bug'lanish va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Каршинской степи рис не возделывается из-за дефицита поливной воды и жаркого климата.",
          "en": "Rice is not grown in Kashkadarya's Qarshi steppe due to extreme water scarcity and heat."
        }
      }
    ],
    "mahallas": [
      {
        "id": "guzor_mahalla_1",
        "name_uz": "G'uzor — Navbahor MFY",
        "name_ru": "Гузарский — МФЙ Навбахор",
        "name_en": "Guzar — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 20.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "guzor_mahalla_2",
        "name_uz": "G'uzor — Yoshlik MFY",
        "name_ru": "Гузарский — МФЙ Ёшлик",
        "name_en": "Guzar — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 22.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "guzor_mahalla_3",
        "name_uz": "G'uzor — Guliston MFY",
        "name_ru": "Гузарский — МФЙ Гулистон",
        "name_en": "Guzar — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 24.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "guzor_fermer_1",
        "name_uz": "«G'uzor Jayxun Hosil» FX",
        "name_ru": "ФХ «Гузарский Джейхун Хосил»",
        "name_en": "Guzar Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 24.6,
        "status": "drought_risk"
      },
      {
        "id": "guzor_fermer_2",
        "name_uz": "«G'uzor Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Гузарский Замин Олтин Далалари»",
        "name_en": "Guzar Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 22.5,
        "status": "drought_risk"
      },
      {
        "id": "guzor_fermer_3",
        "name_uz": "«G'uzor Turon Agro Eko» FX",
        "name_ru": "ФХ «Гузарский Турон Агро Эко»",
        "name_en": "Guzar Turon Agro Eco Farm",
        "specialization": "melon",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 20.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "kasbi",
    "region_id": "qashqadaryo",
    "name_uz": "Kasbi tumani",
    "name_ru": "Касбийский район",
    "name_en": "Kasbi District",
    "lat": 38.94,
    "lng": 65.42,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 27.0,
    "ndvi": 0.23,
    "ndwi": -0.389,
    "surface_temp_c": 17.6,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.6,
    "water_cost_per_m3_uzs": 380,
    "crop_multipliers": {
      "cotton": 0.96,
      "wheat": 0.95,
      "corn": 0.86,
      "alfalfa": 0.9,
      "sorghum": 1.04,
      "rice": 0.48,
      "vineyard": 0.73,
      "orchard": 0.71,
      "melon": 1.15,
      "vegetable": 0.8
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 34
      },
      {
        "crop_id": "cotton",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 7
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qarshi dashti va qurg'oqchil adirlarda yuqori bug'lanish va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Каршинской степи рис не возделывается из-за дефицита поливной воды и жаркого климата.",
          "en": "Rice is not grown in Kashkadarya's Qarshi steppe due to extreme water scarcity and heat."
        }
      }
    ],
    "mahallas": [
      {
        "id": "kasbi_mahalla_1",
        "name_uz": "Kasbi — Chinor MFY",
        "name_ru": "Касбийский — МФЙ Чинор",
        "name_en": "Kasbi — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 25.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "kasbi_mahalla_2",
        "name_uz": "Kasbi — Yangiyer MFY",
        "name_ru": "Касбийский — МФЙ Янгиер",
        "name_en": "Kasbi — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 27.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "kasbi_mahalla_3",
        "name_uz": "Kasbi — Navbahor MFY",
        "name_ru": "Касбийский — МФЙ Навбахор",
        "name_en": "Kasbi — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 28.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "kasbi_fermer_1",
        "name_uz": "«Kasbi Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Касбийский Замин Олтин Далалари»",
        "name_en": "Kasbi Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 29.1,
        "status": "drought_risk"
      },
      {
        "id": "kasbi_fermer_2",
        "name_uz": "«Kasbi Turon Agro Eko» FX",
        "name_ru": "ФХ «Касбийский Турон Агро Эко»",
        "name_en": "Kasbi Turon Agro Eco Farm",
        "specialization": "cotton",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 27.0,
        "status": "drought_risk"
      },
      {
        "id": "kasbi_fermer_3",
        "name_uz": "«Kasbi Vodiy Barakasi» FX",
        "name_ru": "ФХ «Касбийский Водий Баракаси»",
        "name_en": "Kasbi Valley Harvest Farm",
        "specialization": "melon",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 24.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "kitob",
    "region_id": "qashqadaryo",
    "name_uz": "Kitob tumani",
    "name_ru": "Китабский район",
    "name_en": "Kitab District",
    "lat": 39.12,
    "lng": 66.88,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 35.0,
    "ndvi": 0.32,
    "ndwi": -0.308,
    "surface_temp_c": 15.6,
    "pasture_status": "moderate",
    "base_et0_mm_day": 4.9,
    "water_cost_per_m3_uzs": 335,
    "crop_multipliers": {
      "cotton": 0.82,
      "wheat": 1.1,
      "corn": 1.04,
      "alfalfa": 1.12,
      "sorghum": 1.02,
      "rice": 0.48,
      "vineyard": 1.26,
      "orchard": 1.27,
      "melon": 1.24,
      "vegetable": 0.87
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 34
      },
      {
        "crop_id": "cotton",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 7
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qarshi dashti va qurg'oqchil adirlarda yuqori bug'lanish va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Каршинской степи рис не возделывается из-за дефицита поливной воды и жаркого климата.",
          "en": "Rice is not grown in Kashkadarya's Qarshi steppe due to extreme water scarcity and heat."
        }
      }
    ],
    "mahallas": [
      {
        "id": "kitob_mahalla_1",
        "name_uz": "Kitob — Yoshlik MFY",
        "name_ru": "Китабский — МФЙ Ёшлик",
        "name_en": "Kitab — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 33.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "kitob_mahalla_2",
        "name_uz": "Kitob — Guliston MFY",
        "name_ru": "Китабский — МФЙ Гулистон",
        "name_en": "Kitab — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 35.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "kitob_mahalla_3",
        "name_uz": "Kitob — Baraka MFY",
        "name_ru": "Китабский — МФЙ Барака",
        "name_en": "Kitab — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 36.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "kitob_fermer_1",
        "name_uz": "«Kitob Nurli Sug'orish» FX",
        "name_ru": "ФХ «Китабский Нурли Сугориш»",
        "name_en": "Kitab Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 37.1,
        "status": "moderate"
      },
      {
        "id": "kitob_fermer_2",
        "name_uz": "«Kitob Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Китабский Дехконобод Зиёси»",
        "name_en": "Kitab Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 35.0,
        "status": "moderate"
      },
      {
        "id": "kitob_fermer_3",
        "name_uz": "«Kitob Jayxun Hosil» FX",
        "name_ru": "ФХ «Китабский Джейхун Хосил»",
        "name_en": "Kitab Jayhun Harvest Farm",
        "specialization": "melon",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 32.9,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "muborak",
    "region_id": "qashqadaryo",
    "name_uz": "Muborak tumani",
    "name_ru": "Мубарекский район",
    "name_en": "Mubarak District",
    "lat": 39.128,
    "lng": 65.285,
    "soil_type_key": "Sandy",
    "soil_type": {
      "uz": "Qumli",
      "ru": "Песчаная",
      "en": "Sandy"
    },
    "soil_moisture_pct": 21.0,
    "ndvi": 0.17,
    "ndwi": -0.443,
    "surface_temp_c": 18.5,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.0,
    "water_cost_per_m3_uzs": 430,
    "crop_multipliers": {
      "cotton": 0.8,
      "wheat": 0.84,
      "corn": 0.7,
      "alfalfa": 0.8,
      "sorghum": 1.06,
      "rice": 0.46,
      "vineyard": 0.66,
      "orchard": 0.63,
      "melon": 1.02,
      "vegetable": 0.71
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 34
      },
      {
        "crop_id": "cotton",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 7
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qarshi dashti va qurg'oqchil adirlarda yuqori bug'lanish va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Каршинской степи рис не возделывается из-за дефицита поливной воды и жаркого климата.",
          "en": "Rice is not grown in Kashkadarya's Qarshi steppe due to extreme water scarcity and heat."
        }
      }
    ],
    "mahallas": [
      {
        "id": "muborak_mahalla_1",
        "name_uz": "Muborak — Guliston MFY",
        "name_ru": "Мубарекский — МФЙ Гулистон",
        "name_en": "Mubarak — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 19.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "muborak_mahalla_2",
        "name_uz": "Muborak — Baraka MFY",
        "name_ru": "Мубарекский — МФЙ Барака",
        "name_en": "Mubarak — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 21.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "muborak_mahalla_3",
        "name_uz": "Muborak — Chinor MFY",
        "name_ru": "Мубарекский — МФЙ Чинор",
        "name_en": "Mubarak — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 22.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "muborak_fermer_1",
        "name_uz": "«Muborak Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Мубарекский Дехконобод Зиёси»",
        "name_en": "Mubarak Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 23.1,
        "status": "drought_risk"
      },
      {
        "id": "muborak_fermer_2",
        "name_uz": "«Muborak Jayxun Hosil» FX",
        "name_ru": "ФХ «Мубарекский Джейхун Хосил»",
        "name_en": "Mubarak Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 21.0,
        "status": "drought_risk"
      },
      {
        "id": "muborak_fermer_3",
        "name_uz": "«Muborak Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Мубарекский Замин Олтин Далалари»",
        "name_en": "Mubarak Zamin Golden Fields Farm",
        "specialization": "melon",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 18.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "qarshi_t",
    "region_id": "qashqadaryo",
    "name_uz": "Qarshi tumani",
    "name_ru": "Каршинский район",
    "name_en": "Karshi District",
    "lat": 38.86,
    "lng": 65.79,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 29.5,
    "ndvi": 0.26,
    "ndwi": -0.362,
    "surface_temp_c": 17.3,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.5,
    "water_cost_per_m3_uzs": 375,
    "crop_multipliers": {
      "cotton": 0.98,
      "wheat": 0.96,
      "corn": 0.88,
      "alfalfa": 0.92,
      "sorghum": 1.04,
      "rice": 0.48,
      "vineyard": 1.0,
      "orchard": 0.72,
      "melon": 1.17,
      "vegetable": 0.81
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 34
      },
      {
        "crop_id": "cotton",
        "share_pct": 29
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "sorghum",
        "share_pct": 9
      },
      {
        "crop_id": "vineyard",
        "share_pct": 7
      },
      {
        "crop_id": "orchard",
        "share_pct": 6
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 5
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qarshi dashti va qurg'oqchil adirlarda yuqori bug'lanish va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Каршинской степи рис не возделывается из-за дефицита поливной воды и жаркого климата.",
          "en": "Rice is not grown in Kashkadarya's Qarshi steppe due to extreme water scarcity and heat."
        }
      }
    ],
    "mahallas": [
      {
        "id": "qarshi_t_mahalla_1",
        "name_uz": "Qarshi — Chinor MFY",
        "name_ru": "Каршинский — МФЙ Чинор",
        "name_en": "Karshi — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 27.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "qarshi_t_mahalla_2",
        "name_uz": "Qarshi — Yangiyer MFY",
        "name_ru": "Каршинский — МФЙ Янгиер",
        "name_en": "Karshi — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 29.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "qarshi_t_mahalla_3",
        "name_uz": "Qarshi — Navbahor MFY",
        "name_ru": "Каршинский — МФЙ Навбахор",
        "name_en": "Karshi — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 31.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "qarshi_t_fermer_1",
        "name_uz": "«Qarshi Nurli Sug'orish» FX",
        "name_ru": "ФХ «Каршинский Нурли Сугориш»",
        "name_en": "Karshi Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 31.6,
        "status": "moderate"
      },
      {
        "id": "qarshi_t_fermer_2",
        "name_uz": "«Qarshi Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Каршинский Дехконобод Зиёси»",
        "name_en": "Karshi Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 29.5,
        "status": "drought_risk"
      },
      {
        "id": "qarshi_t_fermer_3",
        "name_uz": "«Qarshi Jayxun Hosil» FX",
        "name_ru": "ФХ «Каршинский Джейхун Хосил»",
        "name_en": "Karshi Jayhun Harvest Farm",
        "specialization": "melon",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 27.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "angor",
    "region_id": "surxondaryo",
    "name_uz": "Angor tumani",
    "name_ru": "Ангорский район",
    "name_en": "Angor District",
    "lat": 37.45,
    "lng": 67.15,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 23.5,
    "ndvi": 0.2,
    "ndwi": -0.458,
    "surface_temp_c": 19.8,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.9,
    "water_cost_per_m3_uzs": 395,
    "crop_multipliers": {
      "cotton": 0.94,
      "wheat": 0.9,
      "corn": 0.82,
      "alfalfa": 0.86,
      "sorghum": 1.02,
      "rice": 1.02,
      "vineyard": 0.95,
      "orchard": 0.68,
      "melon": 1.11,
      "vegetable": 1.07
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 27
      },
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "vegetable",
        "share_pct": 16
      },
      {
        "crop_id": "orchard",
        "share_pct": 11
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      },
      {
        "crop_id": "melon",
        "share_pct": 7
      },
      {
        "crop_id": "rice",
        "share_pct": 6
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "angor_mahalla_1",
        "name_uz": "Angor — Baraka MFY",
        "name_ru": "Ангорский — МФЙ Барака",
        "name_en": "Angor — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 21.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "angor_mahalla_2",
        "name_uz": "Angor — Chinor MFY",
        "name_ru": "Ангорский — МФЙ Чинор",
        "name_en": "Angor — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 23.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "angor_mahalla_3",
        "name_uz": "Angor — Yangiyer MFY",
        "name_ru": "Ангорский — МФЙ Янгиер",
        "name_en": "Angor — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 25.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "angor_fermer_1",
        "name_uz": "«Angor Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Ангорский Замин Олтин Далалари»",
        "name_en": "Angor Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 25.6,
        "status": "drought_risk"
      },
      {
        "id": "angor_fermer_2",
        "name_uz": "«Angor Turon Agro Eko» FX",
        "name_ru": "ФХ «Ангорский Турон Агро Эко»",
        "name_en": "Angor Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 23.5,
        "status": "drought_risk"
      },
      {
        "id": "angor_fermer_3",
        "name_uz": "«Angor Vodiy Barakasi» FX",
        "name_ru": "ФХ «Ангорский Водий Баракаси»",
        "name_en": "Angor Valley Harvest Farm",
        "specialization": "vegetable",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 21.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "boysun",
    "region_id": "surxondaryo",
    "name_uz": "Boysun tumani",
    "name_ru": "Байсунский район",
    "name_en": "Boysun District",
    "lat": 38.2,
    "lng": 67.2,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 31.5,
    "ndvi": 0.28,
    "ndwi": -0.386,
    "surface_temp_c": 17.8,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.3,
    "water_cost_per_m3_uzs": 345,
    "crop_multipliers": {
      "cotton": 0.48,
      "wheat": 1.04,
      "corn": 0.94,
      "alfalfa": 1.06,
      "sorghum": 1.02,
      "rice": 0.48,
      "vineyard": 1.01,
      "orchard": 1.2,
      "melon": 1.0,
      "vegetable": 1.14
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "vegetable",
        "share_pct": 16
      },
      {
        "crop_id": "orchard",
        "share_pct": 11
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      },
      {
        "crop_id": "melon",
        "share_pct": 7
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "cotton",
        "reason": {
          "uz": "Boysun tog' hududida paxta ekilmaydi — lalmi bug'doy va tog' bog'dorchiligi rivojlangan.",
          "ru": "В горном Байсуне хлопок не выращивается — преобладают богарная пшеница и горные сады.",
          "en": "Cotton is not grown in mountainous Boysun; rainfed wheat and orchards dominate."
        }
      },
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Boysun tog'li relyefi sholi tekis cheklari uchun mos emas.",
          "ru": "Горный рельеф Байсуна не подходит для рисовых чеков.",
          "en": "Boysun's mountainous relief cannot support flooded rice paddies."
        }
      }
    ],
    "mahallas": [
      {
        "id": "boysun_mahalla_1",
        "name_uz": "Boysun — Guliston MFY",
        "name_ru": "Байсунский — МФЙ Гулистон",
        "name_en": "Boysun — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 29.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "boysun_mahalla_2",
        "name_uz": "Boysun — Baraka MFY",
        "name_ru": "Байсунский — МФЙ Барака",
        "name_en": "Boysun — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 31.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "boysun_mahalla_3",
        "name_uz": "Boysun — Chinor MFY",
        "name_ru": "Байсунский — МФЙ Чинор",
        "name_en": "Boysun — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 33.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "boysun_fermer_1",
        "name_uz": "«Boysun Nurli Sug'orish» FX",
        "name_ru": "ФХ «Байсунский Нурли Сугориш»",
        "name_en": "Boysun Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 33.6,
        "status": "moderate"
      },
      {
        "id": "boysun_fermer_2",
        "name_uz": "«Boysun Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Байсунский Дехконобод Зиёси»",
        "name_en": "Boysun Dehkanabad Farm Farm",
        "specialization": "vegetable",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 31.5,
        "status": "moderate"
      },
      {
        "id": "boysun_fermer_3",
        "name_uz": "«Boysun Jayxun Hosil» FX",
        "name_ru": "ФХ «Байсунский Джейхун Хосил»",
        "name_en": "Boysun Jayhun Harvest Farm",
        "specialization": "orchard",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 29.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "denov",
    "region_id": "surxondaryo",
    "name_uz": "Denov tumani",
    "name_ru": "Денауский район",
    "name_en": "Denau District",
    "lat": 38.27,
    "lng": 67.9,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 32.0,
    "ndvi": 0.29,
    "ndwi": -0.377,
    "surface_temp_c": 18.4,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.4,
    "water_cost_per_m3_uzs": 340,
    "crop_multipliers": {
      "cotton": 1.02,
      "wheat": 1.02,
      "corn": 1.04,
      "alfalfa": 1.04,
      "sorghum": 1.0,
      "rice": 1.15,
      "vineyard": 1.08,
      "orchard": 1.28,
      "melon": 1.06,
      "vegetable": 1.21
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 27
      },
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "vegetable",
        "share_pct": 16
      },
      {
        "crop_id": "orchard",
        "share_pct": 11
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      },
      {
        "crop_id": "melon",
        "share_pct": 7
      },
      {
        "crop_id": "rice",
        "share_pct": 6
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "denov_mahalla_1",
        "name_uz": "Denov — Yoshlik MFY",
        "name_ru": "Денауский — МФЙ Ёшлик",
        "name_en": "Denau — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 30.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "denov_mahalla_2",
        "name_uz": "Denov — Guliston MFY",
        "name_ru": "Денауский — МФЙ Гулистон",
        "name_en": "Denau — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 32.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "denov_mahalla_3",
        "name_uz": "Denov — Baraka MFY",
        "name_ru": "Денауский — МФЙ Барака",
        "name_en": "Denau — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 33.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "denov_fermer_1",
        "name_uz": "«Denov Jayxun Hosil» FX",
        "name_ru": "ФХ «Денауский Джейхун Хосил»",
        "name_en": "Denau Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 34.1,
        "status": "moderate"
      },
      {
        "id": "denov_fermer_2",
        "name_uz": "«Denov Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Денауский Замин Олтин Далалари»",
        "name_en": "Denau Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 32.0,
        "status": "moderate"
      },
      {
        "id": "denov_fermer_3",
        "name_uz": "«Denov Turon Agro Eko» FX",
        "name_ru": "ФХ «Денауский Турон Агро Эко»",
        "name_en": "Denau Turon Agro Eco Farm",
        "specialization": "vegetable",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 29.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "jarqorgon",
    "region_id": "surxondaryo",
    "name_uz": "Jarqo'rg'on tumani",
    "name_ru": "Джаркурганский район",
    "name_en": "Jarkurgan District",
    "lat": 37.51,
    "lng": 67.42,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 23.0,
    "ndvi": 0.19,
    "ndwi": -0.467,
    "surface_temp_c": 19.9,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.0,
    "water_cost_per_m3_uzs": 405,
    "crop_multipliers": {
      "cotton": 0.92,
      "wheat": 0.88,
      "corn": 0.8,
      "alfalfa": 0.84,
      "sorghum": 1.04,
      "rice": 1.0,
      "vineyard": 0.94,
      "orchard": 0.67,
      "melon": 1.09,
      "vegetable": 1.06
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 27
      },
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "vegetable",
        "share_pct": 16
      },
      {
        "crop_id": "orchard",
        "share_pct": 11
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      },
      {
        "crop_id": "melon",
        "share_pct": 7
      },
      {
        "crop_id": "rice",
        "share_pct": 6
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "jarqorgon_mahalla_1",
        "name_uz": "Jarqo'rg'on — Guliston MFY",
        "name_ru": "Джаркурганский — МФЙ Гулистон",
        "name_en": "Jarkurgan — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 21.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "jarqorgon_mahalla_2",
        "name_uz": "Jarqo'rg'on — Baraka MFY",
        "name_ru": "Джаркурганский — МФЙ Барака",
        "name_en": "Jarkurgan — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 23.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "jarqorgon_mahalla_3",
        "name_uz": "Jarqo'rg'on — Chinor MFY",
        "name_ru": "Джаркурганский — МФЙ Чинор",
        "name_en": "Jarkurgan — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 24.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "jarqorgon_fermer_1",
        "name_uz": "«Jarqo'rg'on Jayxun Hosil» FX",
        "name_ru": "ФХ «Джаркурганский Джейхун Хосил»",
        "name_en": "Jarkurgan Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 25.1,
        "status": "drought_risk"
      },
      {
        "id": "jarqorgon_fermer_2",
        "name_uz": "«Jarqo'rg'on Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Джаркурганский Замин Олтин Далалари»",
        "name_en": "Jarkurgan Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 23.0,
        "status": "drought_risk"
      },
      {
        "id": "jarqorgon_fermer_3",
        "name_uz": "«Jarqo'rg'on Turon Agro Eko» FX",
        "name_ru": "ФХ «Джаркурганский Турон Агро Эко»",
        "name_en": "Jarkurgan Turon Agro Eco Farm",
        "specialization": "vegetable",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 20.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "sherobod",
    "region_id": "surxondaryo",
    "name_uz": "Sherobod tumani",
    "name_ru": "Шерабадский район",
    "name_en": "Sherabad District",
    "lat": 37.68,
    "lng": 67.01,
    "soil_type_key": "Sandy",
    "soil_type": {
      "uz": "Qumli",
      "ru": "Песчаная",
      "en": "Sandy"
    },
    "soil_moisture_pct": 21.0,
    "ndvi": 0.17,
    "ndwi": -0.485,
    "surface_temp_c": 20.2,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.2,
    "water_cost_per_m3_uzs": 420,
    "crop_multipliers": {
      "cotton": 0.88,
      "wheat": 0.85,
      "corn": 0.74,
      "alfalfa": 0.82,
      "sorghum": 1.05,
      "rice": 0.97,
      "vineyard": 0.68,
      "orchard": 0.65,
      "melon": 1.06,
      "vegetable": 1.02
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 27
      },
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "vegetable",
        "share_pct": 16
      },
      {
        "crop_id": "orchard",
        "share_pct": 11
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      },
      {
        "crop_id": "melon",
        "share_pct": 7
      },
      {
        "crop_id": "rice",
        "share_pct": 6
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "sherobod_mahalla_1",
        "name_uz": "Sherobod — Yoshlik MFY",
        "name_ru": "Шерабадский — МФЙ Ёшлик",
        "name_en": "Sherabad — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 19.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "sherobod_mahalla_2",
        "name_uz": "Sherobod — Guliston MFY",
        "name_ru": "Шерабадский — МФЙ Гулистон",
        "name_en": "Sherabad — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 21.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "sherobod_mahalla_3",
        "name_uz": "Sherobod — Baraka MFY",
        "name_ru": "Шерабадский — МФЙ Барака",
        "name_en": "Sherabad — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 22.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "sherobod_fermer_1",
        "name_uz": "«Sherobod Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Шерабадский Дехконобод Зиёси»",
        "name_en": "Sherabad Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 23.1,
        "status": "drought_risk"
      },
      {
        "id": "sherobod_fermer_2",
        "name_uz": "«Sherobod Jayxun Hosil» FX",
        "name_ru": "ФХ «Шерабадский Джейхун Хосил»",
        "name_en": "Sherabad Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 21.0,
        "status": "drought_risk"
      },
      {
        "id": "sherobod_fermer_3",
        "name_uz": "«Sherobod Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Шерабадский Замин Олтин Далалари»",
        "name_en": "Sherabad Zamin Golden Fields Farm",
        "specialization": "vegetable",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 18.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "shorchi",
    "region_id": "surxondaryo",
    "name_uz": "Sho'rchi tumani",
    "name_ru": "Шурчинский район",
    "name_en": "Shurchi District",
    "lat": 37.99,
    "lng": 67.78,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 29.0,
    "ndvi": 0.25,
    "ndwi": -0.413,
    "surface_temp_c": 18.9,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.6,
    "water_cost_per_m3_uzs": 360,
    "crop_multipliers": {
      "cotton": 0.98,
      "wheat": 0.96,
      "corn": 0.94,
      "alfalfa": 0.96,
      "sorghum": 0.98,
      "rice": 1.08,
      "vineyard": 1.01,
      "orchard": 0.94,
      "melon": 1.0,
      "vegetable": 1.14
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 27
      },
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "vegetable",
        "share_pct": 16
      },
      {
        "crop_id": "orchard",
        "share_pct": 11
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      },
      {
        "crop_id": "melon",
        "share_pct": 7
      },
      {
        "crop_id": "rice",
        "share_pct": 6
      }
    ],
    "excluded_crops": [],
    "mahallas": [
      {
        "id": "shorchi_mahalla_1",
        "name_uz": "Sho'rchi — Guliston MFY",
        "name_ru": "Шурчинский — МФЙ Гулистон",
        "name_en": "Shurchi — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 27.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "shorchi_mahalla_2",
        "name_uz": "Sho'rchi — Baraka MFY",
        "name_ru": "Шурчинский — МФЙ Барака",
        "name_en": "Shurchi — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 29.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "shorchi_mahalla_3",
        "name_uz": "Sho'rchi — Chinor MFY",
        "name_ru": "Шурчинский — МФЙ Чинор",
        "name_en": "Shurchi — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 30.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "shorchi_fermer_1",
        "name_uz": "«Sho'rchi Nurli Sug'orish» FX",
        "name_ru": "ФХ «Шурчинский Нурли Сугориш»",
        "name_en": "Shurchi Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 31.1,
        "status": "moderate"
      },
      {
        "id": "shorchi_fermer_2",
        "name_uz": "«Sho'rchi Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Шурчинский Дехконобод Зиёси»",
        "name_en": "Shurchi Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 29.0,
        "status": "drought_risk"
      },
      {
        "id": "shorchi_fermer_3",
        "name_uz": "«Sho'rchi Jayxun Hosil» FX",
        "name_ru": "ФХ «Шурчинский Джейхун Хосил»",
        "name_en": "Shurchi Jayhun Harvest Farm",
        "specialization": "vegetable",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 26.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "gijduvon",
    "region_id": "buxoro",
    "name_uz": "G'ijduvon tumani",
    "name_ru": "Гиждуванский район",
    "name_en": "Gijduvan District",
    "lat": 39.947,
    "lng": 64.511,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 25.5,
    "ndvi": 0.22,
    "ndwi": -0.484,
    "surface_temp_c": 18.2,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.6,
    "water_cost_per_m3_uzs": 410,
    "crop_multipliers": {
      "cotton": 0.88,
      "wheat": 0.86,
      "corn": 0.78,
      "alfalfa": 0.86,
      "sorghum": 0.98,
      "rice": 0.48,
      "vineyard": 0.92,
      "orchard": 0.65,
      "melon": 1.06,
      "vegetable": 0.74
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 34
      },
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "sorghum",
        "share_pct": 10
      },
      {
        "crop_id": "vegetable",
        "share_pct": 8
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Buxoro vohasida sho'rlangan qumloq tuproq va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Бухарском оазисе рис не выращивается из-за засоления почв и острого дефицита воды.",
          "en": "Rice is not cultivated in Bukhara Oasis due to soil salinity and severe water limits."
        }
      }
    ],
    "mahallas": [
      {
        "id": "gijduvon_mahalla_1",
        "name_uz": "G'ijduvon — Navbahor MFY",
        "name_ru": "Гиждуванский — МФЙ Навбахор",
        "name_en": "Gijduvan — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 23.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "gijduvon_mahalla_2",
        "name_uz": "G'ijduvon — Yoshlik MFY",
        "name_ru": "Гиждуванский — МФЙ Ёшлик",
        "name_en": "Gijduvan — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 25.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "gijduvon_mahalla_3",
        "name_uz": "G'ijduvon — Guliston MFY",
        "name_ru": "Гиждуванский — МФЙ Гулистон",
        "name_en": "Gijduvan — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 27.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "gijduvon_fermer_1",
        "name_uz": "«G'ijduvon Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Гиждуванский Дехконобод Зиёси»",
        "name_en": "Gijduvan Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 27.6,
        "status": "drought_risk"
      },
      {
        "id": "gijduvon_fermer_2",
        "name_uz": "«G'ijduvon Jayxun Hosil» FX",
        "name_ru": "ФХ «Гиждуванский Джейхун Хосил»",
        "name_en": "Gijduvan Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 25.5,
        "status": "drought_risk"
      },
      {
        "id": "gijduvon_fermer_3",
        "name_uz": "«G'ijduvon Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Гиждуванский Замин Олтин Далалари»",
        "name_en": "Gijduvan Zamin Golden Fields Farm",
        "specialization": "melon",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 23.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "jondor",
    "region_id": "buxoro",
    "name_uz": "Jondor tumani",
    "name_ru": "Жондорский район",
    "name_en": "Jondor District",
    "lat": 39.72,
    "lng": 64.18,
    "soil_type_key": "Sandy",
    "soil_type": {
      "uz": "Qumli",
      "ru": "Песчаная",
      "en": "Sandy"
    },
    "soil_moisture_pct": 19.5,
    "ndvi": 0.16,
    "ndwi": -0.538,
    "surface_temp_c": 19.1,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.0,
    "water_cost_per_m3_uzs": 435,
    "crop_multipliers": {
      "cotton": 0.82,
      "wheat": 0.8,
      "corn": 0.7,
      "alfalfa": 0.78,
      "sorghum": 0.96,
      "rice": 0.45,
      "vineyard": 0.63,
      "orchard": 0.61,
      "melon": 0.99,
      "vegetable": 0.69
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 34
      },
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "sorghum",
        "share_pct": 10
      },
      {
        "crop_id": "vegetable",
        "share_pct": 8
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Buxoro vohasida sho'rlangan qumloq tuproq va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Бухарском оазисе рис не выращивается из-за засоления почв и острого дефицита воды.",
          "en": "Rice is not cultivated in Bukhara Oasis due to soil salinity and severe water limits."
        }
      }
    ],
    "mahallas": [
      {
        "id": "jondor_mahalla_1",
        "name_uz": "Jondor — Chinor MFY",
        "name_ru": "Жондорский — МФЙ Чинор",
        "name_en": "Jondor — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 17.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "jondor_mahalla_2",
        "name_uz": "Jondor — Yangiyer MFY",
        "name_ru": "Жондорский — МФЙ Янгиер",
        "name_en": "Jondor — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 19.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "jondor_mahalla_3",
        "name_uz": "Jondor — Navbahor MFY",
        "name_ru": "Жондорский — МФЙ Навбахор",
        "name_en": "Jondor — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 21.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "jondor_fermer_1",
        "name_uz": "«Jondor Jayxun Hosil» FX",
        "name_ru": "ФХ «Жондорский Джейхун Хосил»",
        "name_en": "Jondor Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 21.6,
        "status": "drought_risk"
      },
      {
        "id": "jondor_fermer_2",
        "name_uz": "«Jondor Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Жондорский Замин Олтин Далалари»",
        "name_en": "Jondor Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 19.5,
        "status": "drought_risk"
      },
      {
        "id": "jondor_fermer_3",
        "name_uz": "«Jondor Turon Agro Eko» FX",
        "name_ru": "ФХ «Жондорский Турон Агро Эко»",
        "name_en": "Jondor Turon Agro Eco Farm",
        "specialization": "melon",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 17.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "qorakol",
    "region_id": "buxoro",
    "name_uz": "Qorako'l tumani",
    "name_ru": "Каракульский район",
    "name_en": "Karakul District",
    "lat": 39.5,
    "lng": 63.85,
    "soil_type_key": "Sandy",
    "soil_type": {
      "uz": "Qumli",
      "ru": "Песчаная",
      "en": "Sandy"
    },
    "soil_moisture_pct": 18.0,
    "ndvi": 0.14,
    "ndwi": -0.556,
    "surface_temp_c": 19.5,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.2,
    "water_cost_per_m3_uzs": 455,
    "crop_multipliers": {
      "cotton": 0.8,
      "wheat": 0.76,
      "corn": 0.65,
      "alfalfa": 0.75,
      "sorghum": 0.98,
      "rice": 0.43,
      "vineyard": 0.61,
      "orchard": 0.59,
      "melon": 0.96,
      "vegetable": 0.67
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 34
      },
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "sorghum",
        "share_pct": 10
      },
      {
        "crop_id": "vegetable",
        "share_pct": 8
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Buxoro vohasida sho'rlangan qumloq tuproq va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Бухарском оазисе рис не выращивается из-за засоления почв и острого дефицита воды.",
          "en": "Rice is not cultivated in Bukhara Oasis due to soil salinity and severe water limits."
        }
      }
    ],
    "mahallas": [
      {
        "id": "qorakol_mahalla_1",
        "name_uz": "Qorako'l — Guliston MFY",
        "name_ru": "Каракульский — МФЙ Гулистон",
        "name_en": "Karakul — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 16.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "qorakol_mahalla_2",
        "name_uz": "Qorako'l — Baraka MFY",
        "name_ru": "Каракульский — МФЙ Барака",
        "name_en": "Karakul — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 18.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "qorakol_mahalla_3",
        "name_uz": "Qorako'l — Chinor MFY",
        "name_ru": "Каракульский — МФЙ Чинор",
        "name_en": "Karakul — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 19.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "qorakol_fermer_1",
        "name_uz": "«Qorako'l Vodiy Barakasi» FX",
        "name_ru": "ФХ «Каракульский Водий Баракаси»",
        "name_en": "Karakul Valley Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 20.1,
        "status": "drought_risk"
      },
      {
        "id": "qorakol_fermer_2",
        "name_uz": "«Qorako'l Nurli Sug'orish» FX",
        "name_ru": "ФХ «Каракульский Нурли Сугориш»",
        "name_en": "Karakul Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 18.0,
        "status": "drought_risk"
      },
      {
        "id": "qorakol_fermer_3",
        "name_uz": "«Qorako'l Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Каракульский Дехконобод Зиёси»",
        "name_en": "Karakul Dehkanabad Farm Farm",
        "specialization": "melon",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 15.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "romitan",
    "region_id": "buxoro",
    "name_uz": "Romitan tumani",
    "name_ru": "Ромитанский район",
    "name_en": "Romitan District",
    "lat": 39.93,
    "lng": 64.38,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 23.5,
    "ndvi": 0.2,
    "ndwi": -0.502,
    "surface_temp_c": 18.5,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.8,
    "water_cost_per_m3_uzs": 420,
    "crop_multipliers": {
      "cotton": 0.85,
      "wheat": 0.84,
      "corn": 0.74,
      "alfalfa": 0.82,
      "sorghum": 0.95,
      "rice": 0.46,
      "vineyard": 0.88,
      "orchard": 0.63,
      "melon": 1.02,
      "vegetable": 0.71
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 34
      },
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "sorghum",
        "share_pct": 10
      },
      {
        "crop_id": "vegetable",
        "share_pct": 8
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Buxoro vohasida sho'rlangan qumloq tuproq va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Бухарском оазисе рис не выращивается из-за засоления почв и острого дефицита воды.",
          "en": "Rice is not cultivated in Bukhara Oasis due to soil salinity and severe water limits."
        }
      }
    ],
    "mahallas": [
      {
        "id": "romitan_mahalla_1",
        "name_uz": "Romitan — Baraka MFY",
        "name_ru": "Ромитанский — МФЙ Барака",
        "name_en": "Romitan — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 21.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "romitan_mahalla_2",
        "name_uz": "Romitan — Chinor MFY",
        "name_ru": "Ромитанский — МФЙ Чинор",
        "name_en": "Romitan — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 23.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "romitan_mahalla_3",
        "name_uz": "Romitan — Yangiyer MFY",
        "name_ru": "Ромитанский — МФЙ Янгиер",
        "name_en": "Romitan — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 25.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "romitan_fermer_1",
        "name_uz": "«Romitan Nurli Sug'orish» FX",
        "name_ru": "ФХ «Ромитанский Нурли Сугориш»",
        "name_en": "Romitan Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 25.6,
        "status": "drought_risk"
      },
      {
        "id": "romitan_fermer_2",
        "name_uz": "«Romitan Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Ромитанский Дехконобод Зиёси»",
        "name_en": "Romitan Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 23.5,
        "status": "drought_risk"
      },
      {
        "id": "romitan_fermer_3",
        "name_uz": "«Romitan Jayxun Hosil» FX",
        "name_ru": "ФХ «Ромитанский Джейхун Хосил»",
        "name_en": "Romitan Jayhun Harvest Farm",
        "specialization": "melon",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 21.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "shofirkon",
    "region_id": "buxoro",
    "name_uz": "Shofirkon tumani",
    "name_ru": "Шафирканский район",
    "name_en": "Shafirkan District",
    "lat": 40.032,
    "lng": 64.358,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 24.0,
    "ndvi": 0.2,
    "ndwi": -0.502,
    "surface_temp_c": 18.4,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.7,
    "water_cost_per_m3_uzs": 415,
    "crop_multipliers": {
      "cotton": 0.86,
      "wheat": 0.86,
      "corn": 0.75,
      "alfalfa": 0.84,
      "sorghum": 0.96,
      "rice": 0.47,
      "vineyard": 0.9,
      "orchard": 0.64,
      "melon": 1.04,
      "vegetable": 0.73
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 34
      },
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "sorghum",
        "share_pct": 10
      },
      {
        "crop_id": "vegetable",
        "share_pct": 8
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Buxoro vohasida sho'rlangan qumloq tuproq va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Бухарском оазисе рис не выращивается из-за засоления почв и острого дефицита воды.",
          "en": "Rice is not cultivated in Bukhara Oasis due to soil salinity and severe water limits."
        }
      }
    ],
    "mahallas": [
      {
        "id": "shofirkon_mahalla_1",
        "name_uz": "Shofirkon — Chinor MFY",
        "name_ru": "Шафирканский — МФЙ Чинор",
        "name_en": "Shafirkan — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 22.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "shofirkon_mahalla_2",
        "name_uz": "Shofirkon — Yangiyer MFY",
        "name_ru": "Шафирканский — МФЙ Янгиер",
        "name_en": "Shafirkan — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 24.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "shofirkon_mahalla_3",
        "name_uz": "Shofirkon — Navbahor MFY",
        "name_ru": "Шафирканский — МФЙ Навбахор",
        "name_en": "Shafirkan — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 25.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "shofirkon_fermer_1",
        "name_uz": "«Shofirkon Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Шафирканский Дехконобод Зиёси»",
        "name_en": "Shafirkan Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 26.1,
        "status": "drought_risk"
      },
      {
        "id": "shofirkon_fermer_2",
        "name_uz": "«Shofirkon Jayxun Hosil» FX",
        "name_ru": "ФХ «Шафирканский Джейхун Хосил»",
        "name_en": "Shafirkan Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 24.0,
        "status": "drought_risk"
      },
      {
        "id": "shofirkon_fermer_3",
        "name_uz": "«Shofirkon Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Шафирканский Замин Олтин Далалари»",
        "name_en": "Shafirkan Zamin Golden Fields Farm",
        "specialization": "melon",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 21.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "vobkent",
    "region_id": "buxoro",
    "name_uz": "Vobkent tumani",
    "name_ru": "Вабкентский район",
    "name_en": "Vabkent District",
    "lat": 40.02,
    "lng": 64.52,
    "soil_type_key": "Loamy",
    "soil_type": {
      "uz": "Quymoqli",
      "ru": "Суглинистая",
      "en": "Loamy"
    },
    "soil_moisture_pct": 26.0,
    "ndvi": 0.22,
    "ndwi": -0.484,
    "surface_temp_c": 18.1,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.6,
    "water_cost_per_m3_uzs": 405,
    "crop_multipliers": {
      "cotton": 0.88,
      "wheat": 0.9,
      "corn": 0.8,
      "alfalfa": 0.88,
      "sorghum": 0.96,
      "rice": 0.48,
      "vineyard": 0.93,
      "orchard": 0.87,
      "melon": 1.08,
      "vegetable": 0.75
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 34
      },
      {
        "crop_id": "wheat",
        "share_pct": 26
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "sorghum",
        "share_pct": 10
      },
      {
        "crop_id": "vegetable",
        "share_pct": 8
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 6
      },
      {
        "crop_id": "vineyard",
        "share_pct": 4
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Buxoro vohasida sho'rlangan qumloq tuproq va suv tanqisligi sababli sholi ekilmaydi.",
          "ru": "В Бухарском оазисе рис не выращивается из-за засоления почв и острого дефицита воды.",
          "en": "Rice is not cultivated in Bukhara Oasis due to soil salinity and severe water limits."
        }
      }
    ],
    "mahallas": [
      {
        "id": "vobkent_mahalla_1",
        "name_uz": "Vobkent — Yoshlik MFY",
        "name_ru": "Вабкентский — МФЙ Ёшлик",
        "name_en": "Vabkent — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 24.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "vobkent_mahalla_2",
        "name_uz": "Vobkent — Guliston MFY",
        "name_ru": "Вабкентский — МФЙ Гулистон",
        "name_en": "Vabkent — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 26.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "vobkent_mahalla_3",
        "name_uz": "Vobkent — Baraka MFY",
        "name_ru": "Вабкентский — МФЙ Барака",
        "name_en": "Vabkent — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 27.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "vobkent_fermer_1",
        "name_uz": "«Vobkent Jayxun Hosil» FX",
        "name_ru": "ФХ «Вабкентский Джейхун Хосил»",
        "name_en": "Vabkent Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 28.1,
        "status": "drought_risk"
      },
      {
        "id": "vobkent_fermer_2",
        "name_uz": "«Vobkent Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Вабкентский Замин Олтин Далалари»",
        "name_en": "Vabkent Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 26.0,
        "status": "drought_risk"
      },
      {
        "id": "vobkent_fermer_3",
        "name_uz": "«Vobkent Turon Agro Eko» FX",
        "name_ru": "ФХ «Вабкентский Турон Агро Эко»",
        "name_en": "Vabkent Turon Agro Eco Farm",
        "specialization": "melon",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 23.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "karmana",
    "region_id": "navoiy",
    "name_uz": "Karmana tumani",
    "name_ru": "Карманинский район",
    "name_en": "Karmana District",
    "lat": 40.14,
    "lng": 65.36,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 24.5,
    "ndvi": 0.21,
    "ndwi": -0.526,
    "surface_temp_c": 19.0,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.8,
    "water_cost_per_m3_uzs": 410,
    "crop_multipliers": {
      "cotton": 0.8,
      "wheat": 0.86,
      "corn": 0.76,
      "alfalfa": 0.84,
      "sorghum": 0.95,
      "rice": 0.46,
      "vineyard": 0.88,
      "orchard": 0.63,
      "melon": 1.03,
      "vegetable": 0.72
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 31
      },
      {
        "crop_id": "cotton",
        "share_pct": 22
      },
      {
        "crop_id": "sorghum",
        "share_pct": 18
      },
      {
        "crop_id": "melon",
        "share_pct": 11
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 10
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qizilqum cho'li va Nurota adirlarida suv resurslari keskin cheklangani uchun sholi ekilmaydi.",
          "ru": "В пустыне Кызылкум и предгорьях Нураты рис не возделывается из-за острой нехватки воды.",
          "en": "Rice is strictly unsuited to Navoi's Kyzylkum desert and arid foothills due to minimal water."
        }
      }
    ],
    "mahallas": [
      {
        "id": "karmana_mahalla_1",
        "name_uz": "Karmana — Navbahor MFY",
        "name_ru": "Карманинский — МФЙ Навбахор",
        "name_en": "Karmana — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 22.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "karmana_mahalla_2",
        "name_uz": "Karmana — Yoshlik MFY",
        "name_ru": "Карманинский — МФЙ Ёшлик",
        "name_en": "Karmana — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 24.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "karmana_mahalla_3",
        "name_uz": "Karmana — Guliston MFY",
        "name_ru": "Карманинский — МФЙ Гулистон",
        "name_en": "Karmana — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 26.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "karmana_fermer_1",
        "name_uz": "«Karmana Turon Agro Eko» FX",
        "name_ru": "ФХ «Карманинский Турон Агро Эко»",
        "name_en": "Karmana Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 26.6,
        "status": "drought_risk"
      },
      {
        "id": "karmana_fermer_2",
        "name_uz": "«Karmana Vodiy Barakasi» FX",
        "name_ru": "ФХ «Карманинский Водий Баракаси»",
        "name_en": "Karmana Valley Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 24.5,
        "status": "drought_risk"
      },
      {
        "id": "karmana_fermer_3",
        "name_uz": "«Karmana Nurli Sug'orish» FX",
        "name_ru": "ФХ «Карманинский Нурли Сугориш»",
        "name_en": "Karmana Sunlit Irrigation Farm",
        "specialization": "sorghum",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 22.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "konimex",
    "region_id": "navoiy",
    "name_uz": "Konimex tumani",
    "name_ru": "Канимехский район",
    "name_en": "Kanimekh District",
    "lat": 40.28,
    "lng": 65.15,
    "soil_type_key": "Sandy",
    "soil_type": {
      "uz": "Qumli",
      "ru": "Песчаная",
      "en": "Sandy"
    },
    "soil_moisture_pct": 16.5,
    "ndvi": 0.12,
    "ndwi": -0.607,
    "surface_temp_c": 20.5,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.4,
    "water_cost_per_m3_uzs": 460,
    "crop_multipliers": {
      "cotton": 0.7,
      "wheat": 0.74,
      "corn": 0.62,
      "alfalfa": 0.76,
      "sorghum": 0.92,
      "rice": 0.41,
      "vineyard": 0.58,
      "orchard": 0.56,
      "melon": 0.91,
      "vegetable": 0.64
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 31
      },
      {
        "crop_id": "cotton",
        "share_pct": 22
      },
      {
        "crop_id": "sorghum",
        "share_pct": 18
      },
      {
        "crop_id": "melon",
        "share_pct": 11
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 10
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qizilqum cho'li va Nurota adirlarida suv resurslari keskin cheklangani uchun sholi ekilmaydi.",
          "ru": "В пустыне Кызылкум и предгорьях Нураты рис не возделывается из-за острой нехватки воды.",
          "en": "Rice is strictly unsuited to Navoi's Kyzylkum desert and arid foothills due to minimal water."
        }
      }
    ],
    "mahallas": [
      {
        "id": "konimex_mahalla_1",
        "name_uz": "Konimex — Baraka MFY",
        "name_ru": "Канимехский — МФЙ Барака",
        "name_en": "Kanimekh — Baraka Community",
        "households_farming": 183,
        "soil_moisture_pct": 14.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "konimex_mahalla_2",
        "name_uz": "Konimex — Chinor MFY",
        "name_ru": "Канимехский — МФЙ Чинор",
        "name_en": "Kanimekh — Chinor Community",
        "households_farming": 230,
        "soil_moisture_pct": 16.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "konimex_mahalla_3",
        "name_uz": "Konimex — Yangiyer MFY",
        "name_ru": "Канимехский — МФЙ Янгиер",
        "name_en": "Kanimekh — Yangiyer Community",
        "households_farming": 277,
        "soil_moisture_pct": 18.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "konimex_fermer_1",
        "name_uz": "«Konimex Nurli Sug'orish» FX",
        "name_ru": "ФХ «Канимехский Нурли Сугориш»",
        "name_en": "Kanimekh Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 18.6,
        "status": "drought_risk"
      },
      {
        "id": "konimex_fermer_2",
        "name_uz": "«Konimex Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Канимехский Дехконобод Зиёси»",
        "name_en": "Kanimekh Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 16.5,
        "status": "drought_risk"
      },
      {
        "id": "konimex_fermer_3",
        "name_uz": "«Konimex Jayxun Hosil» FX",
        "name_ru": "ФХ «Канимехский Джейхун Хосил»",
        "name_en": "Kanimekh Jayhun Harvest Farm",
        "specialization": "sorghum",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 14.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "navbahor",
    "region_id": "navoiy",
    "name_uz": "Navbahor tumani",
    "name_ru": "Навбахорский район",
    "name_en": "Navbakhor District",
    "lat": 40.28,
    "lng": 65.32,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 23.0,
    "ndvi": 0.2,
    "ndwi": -0.535,
    "surface_temp_c": 19.3,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.9,
    "water_cost_per_m3_uzs": 420,
    "crop_multipliers": {
      "cotton": 0.82,
      "wheat": 0.84,
      "corn": 0.74,
      "alfalfa": 0.82,
      "sorghum": 0.94,
      "rice": 0.46,
      "vineyard": 0.87,
      "orchard": 0.62,
      "melon": 1.02,
      "vegetable": 0.71
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 31
      },
      {
        "crop_id": "cotton",
        "share_pct": 22
      },
      {
        "crop_id": "sorghum",
        "share_pct": 18
      },
      {
        "crop_id": "melon",
        "share_pct": 11
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 10
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qizilqum cho'li va Nurota adirlarida suv resurslari keskin cheklangani uchun sholi ekilmaydi.",
          "ru": "В пустыне Кызылкум и предгорьях Нураты рис не возделывается из-за острой нехватки воды.",
          "en": "Rice is strictly unsuited to Navoi's Kyzylkum desert and arid foothills due to minimal water."
        }
      }
    ],
    "mahallas": [
      {
        "id": "navbahor_mahalla_1",
        "name_uz": "Navbahor — Yoshlik MFY",
        "name_ru": "Навбахорский — МФЙ Ёшлик",
        "name_en": "Navbakhor — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 21.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "navbahor_mahalla_2",
        "name_uz": "Navbahor — Guliston MFY",
        "name_ru": "Навбахорский — МФЙ Гулистон",
        "name_en": "Navbakhor — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 23.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "navbahor_mahalla_3",
        "name_uz": "Navbahor — Baraka MFY",
        "name_ru": "Навбахорский — МФЙ Барака",
        "name_en": "Navbakhor — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 24.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "navbahor_fermer_1",
        "name_uz": "«Navbahor Turon Agro Eko» FX",
        "name_ru": "ФХ «Навбахорский Турон Агро Эко»",
        "name_en": "Navbakhor Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 25.1,
        "status": "drought_risk"
      },
      {
        "id": "navbahor_fermer_2",
        "name_uz": "«Navbahor Vodiy Barakasi» FX",
        "name_ru": "ФХ «Навбахорский Водий Баракаси»",
        "name_en": "Navbakhor Valley Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 23.0,
        "status": "drought_risk"
      },
      {
        "id": "navbahor_fermer_3",
        "name_uz": "«Navbahor Nurli Sug'orish» FX",
        "name_ru": "ФХ «Навбахорский Нурли Сугориш»",
        "name_en": "Navbakhor Sunlit Irrigation Farm",
        "specialization": "sorghum",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 20.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "nurota",
    "region_id": "navoiy",
    "name_uz": "Nurota tumani",
    "name_ru": "Нуратинский район",
    "name_en": "Nurata District",
    "lat": 40.56,
    "lng": 65.68,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 20.5,
    "ndvi": 0.17,
    "ndwi": -0.562,
    "surface_temp_c": 19.5,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.1,
    "water_cost_per_m3_uzs": 440,
    "crop_multipliers": {
      "cotton": 0.68,
      "wheat": 0.82,
      "corn": 0.7,
      "alfalfa": 0.84,
      "sorghum": 0.94,
      "rice": 0.44,
      "vineyard": 0.84,
      "orchard": 0.6,
      "melon": 0.97,
      "vegetable": 0.68
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 31
      },
      {
        "crop_id": "cotton",
        "share_pct": 22
      },
      {
        "crop_id": "sorghum",
        "share_pct": 18
      },
      {
        "crop_id": "melon",
        "share_pct": 11
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 10
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qizilqum cho'li va Nurota adirlarida suv resurslari keskin cheklangani uchun sholi ekilmaydi.",
          "ru": "В пустыне Кызылкум и предгорьях Нураты рис не возделывается из-за острой нехватки воды.",
          "en": "Rice is strictly unsuited to Navoi's Kyzylkum desert and arid foothills due to minimal water."
        }
      }
    ],
    "mahallas": [
      {
        "id": "nurota_mahalla_1",
        "name_uz": "Nurota — Guliston MFY",
        "name_ru": "Нуратинский — МФЙ Гулистон",
        "name_en": "Nurata — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 18.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "nurota_mahalla_2",
        "name_uz": "Nurota — Baraka MFY",
        "name_ru": "Нуратинский — МФЙ Барака",
        "name_en": "Nurata — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 20.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "nurota_mahalla_3",
        "name_uz": "Nurota — Chinor MFY",
        "name_ru": "Нуратинский — МФЙ Чинор",
        "name_en": "Nurata — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 22.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "nurota_fermer_1",
        "name_uz": "«Nurota Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Нуратинский Дехконобод Зиёси»",
        "name_en": "Nurata Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 22.6,
        "status": "drought_risk"
      },
      {
        "id": "nurota_fermer_2",
        "name_uz": "«Nurota Jayxun Hosil» FX",
        "name_ru": "ФХ «Нуратинский Джейхун Хосил»",
        "name_en": "Nurata Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 20.5,
        "status": "drought_risk"
      },
      {
        "id": "nurota_fermer_3",
        "name_uz": "«Nurota Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Нуратинский Замин Олтин Далалари»",
        "name_en": "Nurata Zamin Golden Fields Farm",
        "specialization": "sorghum",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 18.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "qiziltepa",
    "region_id": "navoiy",
    "name_uz": "Qiziltepa tumani",
    "name_ru": "Кызылтепинский район",
    "name_en": "Kiziltepa District",
    "lat": 40.03,
    "lng": 64.85,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 23.5,
    "ndvi": 0.2,
    "ndwi": -0.535,
    "surface_temp_c": 19.2,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 5.9,
    "water_cost_per_m3_uzs": 415,
    "crop_multipliers": {
      "cotton": 0.84,
      "wheat": 0.85,
      "corn": 0.75,
      "alfalfa": 0.82,
      "sorghum": 0.94,
      "rice": 0.46,
      "vineyard": 0.66,
      "orchard": 0.63,
      "melon": 0.87,
      "vegetable": 0.71
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 31
      },
      {
        "crop_id": "cotton",
        "share_pct": 22
      },
      {
        "crop_id": "sorghum",
        "share_pct": 18
      },
      {
        "crop_id": "melon",
        "share_pct": 11
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 10
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qizilqum cho'li va Nurota adirlarida suv resurslari keskin cheklangani uchun sholi ekilmaydi.",
          "ru": "В пустыне Кызылкум и предгорьях Нураты рис не возделывается из-за острой нехватки воды.",
          "en": "Rice is strictly unsuited to Navoi's Kyzylkum desert and arid foothills due to minimal water."
        }
      }
    ],
    "mahallas": [
      {
        "id": "qiziltepa_mahalla_1",
        "name_uz": "Qiziltepa — Navbahor MFY",
        "name_ru": "Кызылтепинский — МФЙ Навбахор",
        "name_en": "Kiziltepa — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 21.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "qiziltepa_mahalla_2",
        "name_uz": "Qiziltepa — Yoshlik MFY",
        "name_ru": "Кызылтепинский — МФЙ Ёшлик",
        "name_en": "Kiziltepa — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 23.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "qiziltepa_mahalla_3",
        "name_uz": "Qiziltepa — Guliston MFY",
        "name_ru": "Кызылтепинский — МФЙ Гулистон",
        "name_en": "Kiziltepa — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 25.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "qiziltepa_fermer_1",
        "name_uz": "«Qiziltepa Turon Agro Eko» FX",
        "name_ru": "ФХ «Кызылтепинский Турон Агро Эко»",
        "name_en": "Kiziltepa Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 25.6,
        "status": "drought_risk"
      },
      {
        "id": "qiziltepa_fermer_2",
        "name_uz": "«Qiziltepa Vodiy Barakasi» FX",
        "name_ru": "ФХ «Кызылтепинский Водий Баракаси»",
        "name_en": "Kiziltepa Valley Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 23.5,
        "status": "drought_risk"
      },
      {
        "id": "qiziltepa_fermer_3",
        "name_uz": "«Qiziltepa Nurli Sug'orish» FX",
        "name_ru": "ФХ «Кызылтепинский Нурли Сугориш»",
        "name_en": "Kiziltepa Sunlit Irrigation Farm",
        "specialization": "sorghum",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 21.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "uchquduq",
    "region_id": "navoiy",
    "name_uz": "Uchquduq tumani",
    "name_ru": "Учкудукский район",
    "name_en": "Uchkuduk District",
    "lat": 42.15,
    "lng": 63.56,
    "soil_type_key": "Sandy",
    "soil_type": {
      "uz": "Qumli",
      "ru": "Песчаная",
      "en": "Sandy"
    },
    "soil_moisture_pct": 14.0,
    "ndvi": 0.1,
    "ndwi": -0.625,
    "surface_temp_c": 21.2,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.7,
    "water_cost_per_m3_uzs": 490,
    "crop_multipliers": {
      "cotton": 0.48,
      "wheat": 0.66,
      "corn": 0.55,
      "alfalfa": 0.68,
      "sorghum": 0.9,
      "rice": 0.37,
      "vineyard": 0.53,
      "orchard": 0.51,
      "melon": 0.83,
      "vegetable": 0.58
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 31
      },
      {
        "crop_id": "sorghum",
        "share_pct": 18
      },
      {
        "crop_id": "melon",
        "share_pct": 11
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 10
      },
      {
        "crop_id": "vineyard",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "rice",
        "reason": {
          "uz": "Qizilqum cho'li va Nurota adirlarida suv resurslari keskin cheklangani uchun sholi ekilmaydi.",
          "ru": "В пустыне Кызылкум и предгорьях Нураты рис не возделывается из-за острой нехватки воды.",
          "en": "Rice is strictly unsuited to Navoi's Kyzylkum desert and arid foothills due to minimal water."
        }
      },
      {
        "crop_id": "cotton",
        "reason": {
          "uz": "Uchquduq Qizilqum cho'lida paxta yetishtirilmaydi; cho'l yaylov chorvachiligi va jo'xori asosiy.",
          "ru": "В пустынной зоне Учкудука хлопчатник не возделывается; основа — пастбища и сорго.",
          "en": "Cotton is not cultivated in Uchquduq's Kyzylkum desert; sorghum and grazing dominate."
        }
      }
    ],
    "mahallas": [
      {
        "id": "uchquduq_mahalla_1",
        "name_uz": "Uchquduq — Chinor MFY",
        "name_ru": "Учкудукский — МФЙ Чинор",
        "name_en": "Uchkuduk — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 12.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "uchquduq_mahalla_2",
        "name_uz": "Uchquduq — Yangiyer MFY",
        "name_ru": "Учкудукский — МФЙ Янгиер",
        "name_en": "Uchkuduk — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 14.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "uchquduq_mahalla_3",
        "name_uz": "Uchquduq — Navbahor MFY",
        "name_ru": "Учкудукский — МФЙ Навбахор",
        "name_en": "Uchkuduk — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 15.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "uchquduq_fermer_1",
        "name_uz": "«Uchquduq Jayxun Hosil» FX",
        "name_ru": "ФХ «Учкудукский Джейхун Хосил»",
        "name_en": "Uchkuduk Jayhun Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 16.1,
        "status": "drought_risk"
      },
      {
        "id": "uchquduq_fermer_2",
        "name_uz": "«Uchquduq Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Учкудукский Замин Олтин Далалари»",
        "name_en": "Uchkuduk Zamin Golden Fields Farm",
        "specialization": "sorghum",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 14.0,
        "status": "drought_risk"
      },
      {
        "id": "uchquduq_fermer_3",
        "name_uz": "«Uchquduq Turon Agro Eko» FX",
        "name_ru": "ФХ «Учкудукский Турон Агро Эко»",
        "name_en": "Uchkuduk Turon Agro Eco Farm",
        "specialization": "melon",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 12.0,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "bogot",
    "region_id": "xorazm",
    "name_uz": "Bog'ot tumani",
    "name_ru": "Багатский район",
    "name_en": "Bagat District",
    "lat": 41.36,
    "lng": 60.84,
    "soil_type_key": "Clay",
    "soil_type": {
      "uz": "Gilli",
      "ru": "Глинистая",
      "en": "Clay"
    },
    "soil_moisture_pct": 37.0,
    "ndvi": 0.34,
    "ndwi": -0.193,
    "surface_temp_c": 15.3,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.5,
    "water_cost_per_m3_uzs": 365,
    "crop_multipliers": {
      "cotton": 0.96,
      "wheat": 0.98,
      "corn": 0.9,
      "alfalfa": 0.94,
      "sorghum": 1.06,
      "rice": 1.08,
      "vineyard": 0.76,
      "orchard": 0.48,
      "melon": 1.18,
      "vegetable": 0.82
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 31
      },
      {
        "crop_id": "wheat",
        "share_pct": 22
      },
      {
        "crop_id": "rice",
        "share_pct": 20
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      },
      {
        "crop_id": "sorghum",
        "share_pct": 7
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Xorazm vohasida sizot suvlari yuzaga yaqin va sho'rlanganligi sababli tog' mevali bog'lari cheklangan.",
          "ru": "В Хорезме близкие засолённые грунтовые воды ограничивают закладку крупных яблоневых садов.",
          "en": "Shallow saline water tables in Khorezm restrict deep-rooted temperate apple & apricot orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "bogot_mahalla_1",
        "name_uz": "Bog'ot — Navbahor MFY",
        "name_ru": "Багатский — МФЙ Навбахор",
        "name_en": "Bagat — Navbakhor Community",
        "households_farming": 180,
        "soil_moisture_pct": 35.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "bogot_mahalla_2",
        "name_uz": "Bog'ot — Yoshlik MFY",
        "name_ru": "Багатский — МФЙ Ёшлик",
        "name_en": "Bagat — Yoshlik Community",
        "households_farming": 227,
        "soil_moisture_pct": 37.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "bogot_mahalla_3",
        "name_uz": "Bog'ot — Guliston MFY",
        "name_ru": "Багатский — МФЙ Гулистон",
        "name_en": "Bagat — Gulistan Community",
        "households_farming": 274,
        "soil_moisture_pct": 38.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "bogot_fermer_1",
        "name_uz": "«Bog'ot Jayxun Hosil» FX",
        "name_ru": "ФХ «Багатский Джейхун Хосил»",
        "name_en": "Bagat Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 39.1,
        "status": "moderate"
      },
      {
        "id": "bogot_fermer_2",
        "name_uz": "«Bog'ot Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Багатский Замин Олтин Далалари»",
        "name_en": "Bagat Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 37.0,
        "status": "moderate"
      },
      {
        "id": "bogot_fermer_3",
        "name_uz": "«Bog'ot Turon Agro Eko» FX",
        "name_ru": "ФХ «Багатский Турон Агро Эко»",
        "name_en": "Bagat Turon Agro Eco Farm",
        "specialization": "rice",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 34.9,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "gurlan",
    "region_id": "xorazm",
    "name_uz": "Gurlan tumani",
    "name_ru": "Гурленский район",
    "name_en": "Gurlan District",
    "lat": 41.52,
    "lng": 60.39,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 38.0,
    "ndvi": 0.35,
    "ndwi": -0.184,
    "surface_temp_c": 15.1,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.5,
    "water_cost_per_m3_uzs": 360,
    "crop_multipliers": {
      "cotton": 0.98,
      "wheat": 1.0,
      "corn": 0.92,
      "alfalfa": 0.95,
      "sorghum": 1.06,
      "rice": 1.1,
      "vineyard": 0.77,
      "orchard": 0.48,
      "melon": 1.2,
      "vegetable": 1.16
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 31
      },
      {
        "crop_id": "wheat",
        "share_pct": 22
      },
      {
        "crop_id": "rice",
        "share_pct": 20
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      },
      {
        "crop_id": "sorghum",
        "share_pct": 7
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Xorazm vohasida sizot suvlari yuzaga yaqin va sho'rlanganligi sababli tog' mevali bog'lari cheklangan.",
          "ru": "В Хорезме близкие засолённые грунтовые воды ограничивают закладку крупных яблоневых садов.",
          "en": "Shallow saline water tables in Khorezm restrict deep-rooted temperate apple & apricot orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "gurlan_mahalla_1",
        "name_uz": "Gurlan — Yoshlik MFY",
        "name_ru": "Гурленский — МФЙ Ёшлик",
        "name_en": "Gurlan — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 36.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "gurlan_mahalla_2",
        "name_uz": "Gurlan — Guliston MFY",
        "name_ru": "Гурленский — МФЙ Гулистон",
        "name_en": "Gurlan — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 38.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "gurlan_mahalla_3",
        "name_uz": "Gurlan — Baraka MFY",
        "name_ru": "Гурленский — МФЙ Барака",
        "name_en": "Gurlan — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 39.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "gurlan_fermer_1",
        "name_uz": "«Gurlan Vodiy Barakasi» FX",
        "name_ru": "ФХ «Гурленский Водий Баракаси»",
        "name_en": "Gurlan Valley Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 40.1,
        "status": "moderate"
      },
      {
        "id": "gurlan_fermer_2",
        "name_uz": "«Gurlan Nurli Sug'orish» FX",
        "name_ru": "ФХ «Гурленский Нурли Сугориш»",
        "name_en": "Gurlan Sunlit Irrigation Farm",
        "specialization": "wheat",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 38.0,
        "status": "moderate"
      },
      {
        "id": "gurlan_fermer_3",
        "name_uz": "«Gurlan Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Гурленский Дехконобод Зиёси»",
        "name_en": "Gurlan Dehkanabad Farm Farm",
        "specialization": "rice",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 35.9,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "hazorasp",
    "region_id": "xorazm",
    "name_uz": "Hazorasp tumani",
    "name_ru": "Хазараспский район",
    "name_en": "Khazarasp District",
    "lat": 41.31,
    "lng": 61.07,
    "soil_type_key": "Clay",
    "soil_type": {
      "uz": "Gilli",
      "ru": "Глинистая",
      "en": "Clay"
    },
    "soil_moisture_pct": 36.5,
    "ndvi": 0.33,
    "ndwi": -0.202,
    "surface_temp_c": 15.4,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.6,
    "water_cost_per_m3_uzs": 370,
    "crop_multipliers": {
      "cotton": 0.96,
      "wheat": 0.95,
      "corn": 0.88,
      "alfalfa": 0.92,
      "sorghum": 1.05,
      "rice": 1.07,
      "vineyard": 0.74,
      "orchard": 0.48,
      "melon": 1.16,
      "vegetable": 0.81
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 31
      },
      {
        "crop_id": "wheat",
        "share_pct": 22
      },
      {
        "crop_id": "rice",
        "share_pct": 20
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      },
      {
        "crop_id": "sorghum",
        "share_pct": 7
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Xorazm vohasida sizot suvlari yuzaga yaqin va sho'rlanganligi sababli tog' mevali bog'lari cheklangan.",
          "ru": "В Хорезме близкие засолённые грунтовые воды ограничивают закладку крупных яблоневых садов.",
          "en": "Shallow saline water tables in Khorezm restrict deep-rooted temperate apple & apricot orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "hazorasp_mahalla_1",
        "name_uz": "Hazorasp — Yangiyer MFY",
        "name_ru": "Хазараспский — МФЙ Янгиер",
        "name_en": "Khazarasp — Yangiyer Community",
        "households_farming": 185,
        "soil_moisture_pct": 34.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "hazorasp_mahalla_2",
        "name_uz": "Hazorasp — Navbahor MFY",
        "name_ru": "Хазараспский — МФЙ Навбахор",
        "name_en": "Khazarasp — Navbakhor Community",
        "households_farming": 232,
        "soil_moisture_pct": 36.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "hazorasp_mahalla_3",
        "name_uz": "Hazorasp — Yoshlik MFY",
        "name_ru": "Хазараспский — МФЙ Ёшлик",
        "name_en": "Khazarasp — Yoshlik Community",
        "households_farming": 279,
        "soil_moisture_pct": 38.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "hazorasp_fermer_1",
        "name_uz": "«Hazorasp Jayxun Hosil» FX",
        "name_ru": "ФХ «Хазараспский Джейхун Хосил»",
        "name_en": "Khazarasp Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 38.6,
        "status": "moderate"
      },
      {
        "id": "hazorasp_fermer_2",
        "name_uz": "«Hazorasp Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Хазараспский Замин Олтин Далалари»",
        "name_en": "Khazarasp Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 36.5,
        "status": "moderate"
      },
      {
        "id": "hazorasp_fermer_3",
        "name_uz": "«Hazorasp Turon Agro Eko» FX",
        "name_ru": "ФХ «Хазараспский Турон Агро Эко»",
        "name_en": "Khazarasp Turon Agro Eco Farm",
        "specialization": "rice",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 34.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "shovot",
    "region_id": "xorazm",
    "name_uz": "Shovot tumani",
    "name_ru": "Шаватский район",
    "name_en": "Shavat District",
    "lat": 41.48,
    "lng": 60.3,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 33.5,
    "ndvi": 0.3,
    "ndwi": -0.229,
    "surface_temp_c": 15.8,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.8,
    "water_cost_per_m3_uzs": 380,
    "crop_multipliers": {
      "cotton": 0.92,
      "wheat": 0.94,
      "corn": 0.85,
      "alfalfa": 0.9,
      "sorghum": 1.06,
      "rice": 1.05,
      "vineyard": 0.73,
      "orchard": 0.48,
      "melon": 1.14,
      "vegetable": 0.79
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 31
      },
      {
        "crop_id": "wheat",
        "share_pct": 22
      },
      {
        "crop_id": "rice",
        "share_pct": 20
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      },
      {
        "crop_id": "sorghum",
        "share_pct": 7
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Xorazm vohasida sizot suvlari yuzaga yaqin va sho'rlanganligi sababli tog' mevali bog'lari cheklangan.",
          "ru": "В Хорезме близкие засолённые грунтовые воды ограничивают закладку крупных яблоневых садов.",
          "en": "Shallow saline water tables in Khorezm restrict deep-rooted temperate apple & apricot orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "shovot_mahalla_1",
        "name_uz": "Shovot — Chinor MFY",
        "name_ru": "Шаватский — МФЙ Чинор",
        "name_en": "Shavat — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 31.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "shovot_mahalla_2",
        "name_uz": "Shovot — Yangiyer MFY",
        "name_ru": "Шаватский — МФЙ Янгиер",
        "name_en": "Shavat — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 33.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "shovot_mahalla_3",
        "name_uz": "Shovot — Navbahor MFY",
        "name_ru": "Шаватский — МФЙ Навбахор",
        "name_en": "Shavat — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 35.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "shovot_fermer_1",
        "name_uz": "«Shovot Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Шаватский Замин Олтин Далалари»",
        "name_en": "Shavat Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 24.0,
        "soil_moisture_pct": 35.6,
        "status": "moderate"
      },
      {
        "id": "shovot_fermer_2",
        "name_uz": "«Shovot Turon Agro Eko» FX",
        "name_ru": "ФХ «Шаватский Турон Агро Эко»",
        "name_en": "Shavat Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 53.0,
        "soil_moisture_pct": 33.5,
        "status": "moderate"
      },
      {
        "id": "shovot_fermer_3",
        "name_uz": "«Shovot Vodiy Barakasi» FX",
        "name_ru": "ФХ «Шаватский Водий Баракаси»",
        "name_en": "Shavat Valley Harvest Farm",
        "specialization": "rice",
        "irrigated_ha": 82.0,
        "soil_moisture_pct": 31.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "urganch_t",
    "region_id": "xorazm",
    "name_uz": "Urganch tumani",
    "name_ru": "Ургенчский район",
    "name_en": "Urgench District",
    "lat": 41.52,
    "lng": 60.63,
    "soil_type_key": "Clay",
    "soil_type": {
      "uz": "Gilli",
      "ru": "Глинистая",
      "en": "Clay"
    },
    "soil_moisture_pct": 37.5,
    "ndvi": 0.34,
    "ndwi": -0.193,
    "surface_temp_c": 15.2,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.5,
    "water_cost_per_m3_uzs": 365,
    "crop_multipliers": {
      "cotton": 0.95,
      "wheat": 0.98,
      "corn": 0.92,
      "alfalfa": 0.94,
      "sorghum": 1.05,
      "rice": 1.08,
      "vineyard": 0.76,
      "orchard": 0.48,
      "melon": 1.18,
      "vegetable": 0.82
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 31
      },
      {
        "crop_id": "wheat",
        "share_pct": 22
      },
      {
        "crop_id": "rice",
        "share_pct": 20
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      },
      {
        "crop_id": "sorghum",
        "share_pct": 7
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Xorazm vohasida sizot suvlari yuzaga yaqin va sho'rlanganligi sababli tog' mevali bog'lari cheklangan.",
          "ru": "В Хорезме близкие засолённые грунтовые воды ограничивают закладку крупных яблоневых садов.",
          "en": "Shallow saline water tables in Khorezm restrict deep-rooted temperate apple & apricot orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "urganch_t_mahalla_1",
        "name_uz": "Urganch — Guliston MFY",
        "name_ru": "Ургенчский — МФЙ Гулистон",
        "name_en": "Urgench — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 35.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "urganch_t_mahalla_2",
        "name_uz": "Urganch — Baraka MFY",
        "name_ru": "Ургенчский — МФЙ Барака",
        "name_en": "Urgench — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 37.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "urganch_t_mahalla_3",
        "name_uz": "Urganch — Chinor MFY",
        "name_ru": "Ургенчский — МФЙ Чинор",
        "name_en": "Urgench — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 39.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "urganch_t_fermer_1",
        "name_uz": "«Urganch Jayxun Hosil» FX",
        "name_ru": "ФХ «Ургенчский Джейхун Хосил»",
        "name_en": "Urgench Jayhun Harvest Farm",
        "specialization": "cotton",
        "irrigated_ha": 89.0,
        "soil_moisture_pct": 39.6,
        "status": "moderate"
      },
      {
        "id": "urganch_t_fermer_2",
        "name_uz": "«Urganch Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Ургенчский Замин Олтин Далалари»",
        "name_en": "Urgench Zamin Golden Fields Farm",
        "specialization": "wheat",
        "irrigated_ha": 33.0,
        "soil_moisture_pct": 37.5,
        "status": "moderate"
      },
      {
        "id": "urganch_t_fermer_3",
        "name_uz": "«Urganch Turon Agro Eko» FX",
        "name_ru": "ФХ «Ургенчский Турон Агро Эко»",
        "name_en": "Urgench Turon Agro Eco Farm",
        "specialization": "rice",
        "irrigated_ha": 62.0,
        "soil_moisture_pct": 35.4,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "xiva_t",
    "region_id": "xorazm",
    "name_uz": "Xiva tumani",
    "name_ru": "Хивинский район",
    "name_en": "Khiva District",
    "lat": 41.38,
    "lng": 60.36,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 33.0,
    "ndvi": 0.29,
    "ndwi": -0.238,
    "surface_temp_c": 15.9,
    "pasture_status": "moderate",
    "base_et0_mm_day": 5.8,
    "water_cost_per_m3_uzs": 385,
    "crop_multipliers": {
      "cotton": 0.9,
      "wheat": 0.92,
      "corn": 0.84,
      "alfalfa": 0.92,
      "sorghum": 1.05,
      "rice": 1.04,
      "vineyard": 0.97,
      "orchard": 0.48,
      "melon": 1.13,
      "vegetable": 0.79
    },
    "top_crops": [
      {
        "crop_id": "cotton",
        "share_pct": 31
      },
      {
        "crop_id": "wheat",
        "share_pct": 22
      },
      {
        "crop_id": "rice",
        "share_pct": 20
      },
      {
        "crop_id": "melon",
        "share_pct": 12
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      },
      {
        "crop_id": "sorghum",
        "share_pct": 7
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Xorazm vohasida sizot suvlari yuzaga yaqin va sho'rlanganligi sababli tog' mevali bog'lari cheklangan.",
          "ru": "В Хорезме близкие засолённые грунтовые воды ограничивают закладку крупных яблоневых садов.",
          "en": "Shallow saline water tables in Khorezm restrict deep-rooted temperate apple & apricot orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "xiva_t_mahalla_1",
        "name_uz": "Xiva — Guliston MFY",
        "name_ru": "Хивинский — МФЙ Гулистон",
        "name_en": "Khiva — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 31.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "xiva_t_mahalla_2",
        "name_uz": "Xiva — Baraka MFY",
        "name_ru": "Хивинский — МФЙ Барака",
        "name_en": "Khiva — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 33.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "xiva_t_mahalla_3",
        "name_uz": "Xiva — Chinor MFY",
        "name_ru": "Хивинский — МФЙ Чинор",
        "name_en": "Khiva — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 34.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "xiva_t_fermer_1",
        "name_uz": "«Xiva Nurli Sug'orish» FX",
        "name_ru": "ФХ «Хивинский Нурли Сугориш»",
        "name_en": "Khiva Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 63.0,
        "soil_moisture_pct": 35.1,
        "status": "moderate"
      },
      {
        "id": "xiva_t_fermer_2",
        "name_uz": "«Xiva Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Хивинский Дехконобод Зиёси»",
        "name_en": "Khiva Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 92.0,
        "soil_moisture_pct": 33.0,
        "status": "moderate"
      },
      {
        "id": "xiva_t_fermer_3",
        "name_uz": "«Xiva Jayxun Hosil» FX",
        "name_ru": "ФХ «Хивинский Джейхун Хосил»",
        "name_en": "Khiva Jayhun Harvest Farm",
        "specialization": "rice",
        "irrigated_ha": 36.0,
        "soil_moisture_pct": 30.9,
        "status": "moderate"
      }
    ]
  },
  {
    "id": "amudaryo_t",
    "region_id": "qoraqalpogiston",
    "name_uz": "Amudaryo tumani",
    "name_ru": "Амударьинский район",
    "name_en": "Amudarya District",
    "lat": 42.12,
    "lng": 60.06,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 24.5,
    "ndvi": 0.19,
    "ndwi": -0.587,
    "surface_temp_c": 19.5,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.0,
    "water_cost_per_m3_uzs": 415,
    "crop_multipliers": {
      "cotton": 0.82,
      "wheat": 0.84,
      "corn": 0.74,
      "alfalfa": 0.82,
      "sorghum": 0.96,
      "rice": 0.94,
      "vineyard": 0.65,
      "orchard": 0.48,
      "melon": 0.87,
      "vegetable": 0.71
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "rice",
        "share_pct": 21
      },
      {
        "crop_id": "cotton",
        "share_pct": 19
      },
      {
        "crop_id": "sorghum",
        "share_pct": 17
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Orolbo'yi sho'rlangan tuproqlari va keskin qishki sovuqlar yirik bog'dorchilik uchun noqulay.",
          "ru": "Засолённые почвы Приаралья и суровые зимы не подходят для промышленного садоводства.",
          "en": "Aral Sea basin soil salinity and harsh winter frosts limit temperate fruit orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "amudaryo_t_mahalla_1",
        "name_uz": "Amudaryo — Yangiyer MFY",
        "name_ru": "Амударьинский — МФЙ Янгиер",
        "name_en": "Amudarya — Yangiyer Community",
        "households_farming": 185,
        "soil_moisture_pct": 22.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "amudaryo_t_mahalla_2",
        "name_uz": "Amudaryo — Navbahor MFY",
        "name_ru": "Амударьинский — МФЙ Навбахор",
        "name_en": "Amudarya — Navbakhor Community",
        "households_farming": 232,
        "soil_moisture_pct": 24.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "amudaryo_t_mahalla_3",
        "name_uz": "Amudaryo — Yoshlik MFY",
        "name_ru": "Амударьинский — МФЙ Ёшлик",
        "name_en": "Amudarya — Yoshlik Community",
        "households_farming": 279,
        "soil_moisture_pct": 26.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "amudaryo_t_fermer_1",
        "name_uz": "«Amudaryo Turon Agro Eko» FX",
        "name_ru": "ФХ «Амударьинский Турон Агро Эко»",
        "name_en": "Amudarya Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 26.6,
        "status": "drought_risk"
      },
      {
        "id": "amudaryo_t_fermer_2",
        "name_uz": "«Amudaryo Vodiy Barakasi» FX",
        "name_ru": "ФХ «Амударьинский Водий Баракаси»",
        "name_en": "Amudarya Valley Harvest Farm",
        "specialization": "rice",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 24.5,
        "status": "drought_risk"
      },
      {
        "id": "amudaryo_t_fermer_3",
        "name_uz": "«Amudaryo Nurli Sug'orish» FX",
        "name_ru": "ФХ «Амударьинский Нурли Сугориш»",
        "name_en": "Amudarya Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 22.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "beruniy",
    "region_id": "qoraqalpogiston",
    "name_uz": "Beruniy tumani",
    "name_ru": "Берунийский район",
    "name_en": "Beruni District",
    "lat": 41.69,
    "lng": 60.75,
    "soil_type_key": "Clay",
    "soil_type": {
      "uz": "Gilli",
      "ru": "Глинистая",
      "en": "Clay"
    },
    "soil_moisture_pct": 23.0,
    "ndvi": 0.17,
    "ndwi": -0.605,
    "surface_temp_c": 19.7,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.1,
    "water_cost_per_m3_uzs": 420,
    "crop_multipliers": {
      "cotton": 0.82,
      "wheat": 0.82,
      "corn": 0.72,
      "alfalfa": 0.8,
      "sorghum": 0.95,
      "rice": 0.92,
      "vineyard": 0.64,
      "orchard": 0.48,
      "melon": 0.85,
      "vegetable": 0.7
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "rice",
        "share_pct": 21
      },
      {
        "crop_id": "cotton",
        "share_pct": 19
      },
      {
        "crop_id": "sorghum",
        "share_pct": 17
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Orolbo'yi sho'rlangan tuproqlari va keskin qishki sovuqlar yirik bog'dorchilik uchun noqulay.",
          "ru": "Засолённые почвы Приаралья и суровые зимы не подходят для промышленного садоводства.",
          "en": "Aral Sea basin soil salinity and harsh winter frosts limit temperate fruit orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "beruniy_mahalla_1",
        "name_uz": "Beruniy — Chinor MFY",
        "name_ru": "Берунийский — МФЙ Чинор",
        "name_en": "Beruni — Chinor Community",
        "households_farming": 184,
        "soil_moisture_pct": 21.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "beruniy_mahalla_2",
        "name_uz": "Beruniy — Yangiyer MFY",
        "name_ru": "Берунийский — МФЙ Янгиер",
        "name_en": "Beruni — Yangiyer Community",
        "households_farming": 231,
        "soil_moisture_pct": 23.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "beruniy_mahalla_3",
        "name_uz": "Beruniy — Navbahor MFY",
        "name_ru": "Берунийский — МФЙ Навбахор",
        "name_en": "Beruni — Navbakhor Community",
        "households_farming": 278,
        "soil_moisture_pct": 24.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "beruniy_fermer_1",
        "name_uz": "«Beruniy Vodiy Barakasi» FX",
        "name_ru": "ФХ «Берунийский Водий Баракаси»",
        "name_en": "Beruni Valley Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 25.1,
        "status": "drought_risk"
      },
      {
        "id": "beruniy_fermer_2",
        "name_uz": "«Beruniy Nurli Sug'orish» FX",
        "name_ru": "ФХ «Берунийский Нурли Сугориш»",
        "name_en": "Beruni Sunlit Irrigation Farm",
        "specialization": "rice",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 23.0,
        "status": "drought_risk"
      },
      {
        "id": "beruniy_fermer_3",
        "name_uz": "«Beruniy Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Берунийский Дехконобод Зиёси»",
        "name_en": "Beruni Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 20.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "chimbay",
    "region_id": "qoraqalpogiston",
    "name_uz": "Chimboy tumani",
    "name_ru": "Чимбайский район",
    "name_en": "Chimbay District",
    "lat": 42.94,
    "lng": 59.78,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 16.5,
    "ndvi": 0.11,
    "ndwi": -0.659,
    "surface_temp_c": 20.8,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.5,
    "water_cost_per_m3_uzs": 465,
    "crop_multipliers": {
      "cotton": 0.68,
      "wheat": 0.72,
      "corn": 0.6,
      "alfalfa": 0.74,
      "sorghum": 0.94,
      "rice": 0.82,
      "vineyard": 0.77,
      "orchard": 0.48,
      "melon": 0.9,
      "vegetable": 0.63
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "rice",
        "share_pct": 21
      },
      {
        "crop_id": "cotton",
        "share_pct": 19
      },
      {
        "crop_id": "sorghum",
        "share_pct": 17
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Orolbo'yi sho'rlangan tuproqlari va keskin qishki sovuqlar yirik bog'dorchilik uchun noqulay.",
          "ru": "Засолённые почвы Приаралья и суровые зимы не подходят для промышленного садоводства.",
          "en": "Aral Sea basin soil salinity and harsh winter frosts limit temperate fruit orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "chimbay_mahalla_1",
        "name_uz": "Chimboy — Guliston MFY",
        "name_ru": "Чимбайский — МФЙ Гулистон",
        "name_en": "Chimbay — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 14.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "chimbay_mahalla_2",
        "name_uz": "Chimboy — Baraka MFY",
        "name_ru": "Чимбайский — МФЙ Барака",
        "name_en": "Chimbay — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 16.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "chimbay_mahalla_3",
        "name_uz": "Chimboy — Chinor MFY",
        "name_ru": "Чимбайский — МФЙ Чинор",
        "name_en": "Chimbay — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 18.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "chimbay_fermer_1",
        "name_uz": "«Chimboy Vodiy Barakasi» FX",
        "name_ru": "ФХ «Чимбайский Водий Баракаси»",
        "name_en": "Chimbay Valley Harvest Farm",
        "specialization": "wheat",
        "irrigated_ha": 50.0,
        "soil_moisture_pct": 18.6,
        "status": "drought_risk"
      },
      {
        "id": "chimbay_fermer_2",
        "name_uz": "«Chimboy Nurli Sug'orish» FX",
        "name_ru": "ФХ «Чимбайский Нурли Сугориш»",
        "name_en": "Chimbay Sunlit Irrigation Farm",
        "specialization": "rice",
        "irrigated_ha": 79.0,
        "soil_moisture_pct": 16.5,
        "status": "drought_risk"
      },
      {
        "id": "chimbay_fermer_3",
        "name_uz": "«Chimboy Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Чимбайский Дехконобод Зиёси»",
        "name_en": "Chimbay Dehkanabad Farm Farm",
        "specialization": "cotton",
        "irrigated_ha": 108.0,
        "soil_moisture_pct": 14.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "moynoq",
    "region_id": "qoraqalpogiston",
    "name_uz": "Mo'ynoq tumani",
    "name_ru": "Муйнакский район",
    "name_en": "Muynak District",
    "lat": 43.77,
    "lng": 59.03,
    "soil_type_key": "Sandy",
    "soil_type": {
      "uz": "Qumli",
      "ru": "Песчаная",
      "en": "Sandy"
    },
    "soil_moisture_pct": 12.5,
    "ndvi": 0.08,
    "ndwi": -0.686,
    "surface_temp_c": 21.7,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.9,
    "water_cost_per_m3_uzs": 520,
    "crop_multipliers": {
      "cotton": 0.48,
      "wheat": 0.6,
      "corn": 0.5,
      "alfalfa": 0.68,
      "sorghum": 0.9,
      "rice": 0.72,
      "vineyard": 0.5,
      "orchard": 0.48,
      "melon": 0.78,
      "vegetable": 0.54
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "rice",
        "share_pct": 21
      },
      {
        "crop_id": "sorghum",
        "share_pct": 17
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Orolbo'yi sho'rlangan tuproqlari va keskin qishki sovuqlar yirik bog'dorchilik uchun noqulay.",
          "ru": "Засолённые почвы Приаралья и суровые зимы не подходят для промышленного садоводства.",
          "en": "Aral Sea basin soil salinity and harsh winter frosts limit temperate fruit orchards."
        }
      },
      {
        "crop_id": "cotton",
        "reason": {
          "uz": "Mo'ynoq shimoliy Orolbo'yi sovuq shamollari va sho'rlanishi sababli paxta uchun yaroqsiz.",
          "ru": "Северное Приаралье Муйнака непригодно для хлопчатника из-за засоления и ранних холодов.",
          "en": "Moynoq's northern Aral zone is unsuited to cotton due to high salinity and early frost."
        }
      }
    ],
    "mahallas": [
      {
        "id": "moynoq_mahalla_1",
        "name_uz": "Mo'ynoq — Yoshlik MFY",
        "name_ru": "Муйнакский — МФЙ Ёшлик",
        "name_en": "Muynak — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 12.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "moynoq_mahalla_2",
        "name_uz": "Mo'ynoq — Guliston MFY",
        "name_ru": "Муйнакский — МФЙ Гулистон",
        "name_en": "Muynak — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 12.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "moynoq_mahalla_3",
        "name_uz": "Mo'ynoq — Baraka MFY",
        "name_ru": "Муйнакский — МФЙ Барака",
        "name_en": "Muynak — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 14.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "moynoq_fermer_1",
        "name_uz": "«Mo'ynoq Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Муйнакский Дехконобод Зиёси»",
        "name_en": "Muynak Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 14.6,
        "status": "drought_risk"
      },
      {
        "id": "moynoq_fermer_2",
        "name_uz": "«Mo'ynoq Jayxun Hosil» FX",
        "name_ru": "ФХ «Муйнакский Джейхун Хосил»",
        "name_en": "Muynak Jayhun Harvest Farm",
        "specialization": "rice",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 12.5,
        "status": "drought_risk"
      },
      {
        "id": "moynoq_fermer_3",
        "name_uz": "«Mo'ynoq Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Муйнакский Замин Олтин Далалари»",
        "name_en": "Muynak Zamin Golden Fields Farm",
        "specialization": "sorghum",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 12.0,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "nukus_t",
    "region_id": "qoraqalpogiston",
    "name_uz": "Nukus tumani",
    "name_ru": "Нукусский район",
    "name_en": "Nukus District",
    "lat": 42.46,
    "lng": 59.61,
    "soil_type_key": "Silty",
    "soil_type": {
      "uz": "Loyqa",
      "ru": "Илистая",
      "en": "Silty"
    },
    "soil_moisture_pct": 21.5,
    "ndvi": 0.16,
    "ndwi": -0.614,
    "surface_temp_c": 20.0,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.2,
    "water_cost_per_m3_uzs": 440,
    "crop_multipliers": {
      "cotton": 0.74,
      "wheat": 0.78,
      "corn": 0.68,
      "alfalfa": 0.78,
      "sorghum": 0.96,
      "rice": 0.88,
      "vineyard": 0.61,
      "orchard": 0.48,
      "melon": 0.82,
      "vegetable": 0.67
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "rice",
        "share_pct": 21
      },
      {
        "crop_id": "cotton",
        "share_pct": 19
      },
      {
        "crop_id": "sorghum",
        "share_pct": 17
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Orolbo'yi sho'rlangan tuproqlari va keskin qishki sovuqlar yirik bog'dorchilik uchun noqulay.",
          "ru": "Засолённые почвы Приаралья и суровые зимы не подходят для промышленного садоводства.",
          "en": "Aral Sea basin soil salinity and harsh winter frosts limit temperate fruit orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "nukus_t_mahalla_1",
        "name_uz": "Nukus — Guliston MFY",
        "name_ru": "Нукусский — МФЙ Гулистон",
        "name_en": "Nukus — Gulistan Community",
        "households_farming": 182,
        "soil_moisture_pct": 19.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "nukus_t_mahalla_2",
        "name_uz": "Nukus — Baraka MFY",
        "name_ru": "Нукусский — МФЙ Барака",
        "name_en": "Nukus — Baraka Community",
        "households_farming": 229,
        "soil_moisture_pct": 21.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "nukus_t_mahalla_3",
        "name_uz": "Nukus — Chinor MFY",
        "name_ru": "Нукусский — МФЙ Чинор",
        "name_en": "Nukus — Chinor Community",
        "households_farming": 276,
        "soil_moisture_pct": 23.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "nukus_t_fermer_1",
        "name_uz": "«Nukus Turon Agro Eko» FX",
        "name_ru": "ФХ «Нукусский Турон Агро Эко»",
        "name_en": "Nukus Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 23.6,
        "status": "drought_risk"
      },
      {
        "id": "nukus_t_fermer_2",
        "name_uz": "«Nukus Vodiy Barakasi» FX",
        "name_ru": "ФХ «Нукусский Водий Баракаси»",
        "name_en": "Nukus Valley Harvest Farm",
        "specialization": "rice",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 21.5,
        "status": "drought_risk"
      },
      {
        "id": "nukus_t_fermer_3",
        "name_uz": "«Nukus Nurli Sug'orish» FX",
        "name_ru": "ФХ «Нукусский Нурли Сугориш»",
        "name_en": "Nukus Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 19.4,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "qongirot",
    "region_id": "qoraqalpogiston",
    "name_uz": "Qo'ng'irot tumani",
    "name_ru": "Кунградский район",
    "name_en": "Kungrad District",
    "lat": 43.07,
    "lng": 58.85,
    "soil_type_key": "Sandy",
    "soil_type": {
      "uz": "Qumli",
      "ru": "Песчаная",
      "en": "Sandy"
    },
    "soil_moisture_pct": 15.0,
    "ndvi": 0.1,
    "ndwi": -0.668,
    "surface_temp_c": 21.2,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.7,
    "water_cost_per_m3_uzs": 485,
    "crop_multipliers": {
      "cotton": 0.62,
      "wheat": 0.68,
      "corn": 0.56,
      "alfalfa": 0.7,
      "sorghum": 0.92,
      "rice": 0.78,
      "vineyard": 0.54,
      "orchard": 0.48,
      "melon": 0.85,
      "vegetable": 0.59
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "rice",
        "share_pct": 21
      },
      {
        "crop_id": "cotton",
        "share_pct": 19
      },
      {
        "crop_id": "sorghum",
        "share_pct": 17
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Orolbo'yi sho'rlangan tuproqlari va keskin qishki sovuqlar yirik bog'dorchilik uchun noqulay.",
          "ru": "Засолённые почвы Приаралья и суровые зимы не подходят для промышленного садоводства.",
          "en": "Aral Sea basin soil salinity and harsh winter frosts limit temperate fruit orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "qongirot_mahalla_1",
        "name_uz": "Qo'ng'irot — Yangiyer MFY",
        "name_ru": "Кунградский — МФЙ Янгиер",
        "name_en": "Kungrad — Yangiyer Community",
        "households_farming": 185,
        "soil_moisture_pct": 13.2,
        "dominant_activity": "mixed"
      },
      {
        "id": "qongirot_mahalla_2",
        "name_uz": "Qo'ng'irot — Navbahor MFY",
        "name_ru": "Кунградский — МФЙ Навбахор",
        "name_en": "Kungrad — Navbakhor Community",
        "households_farming": 232,
        "soil_moisture_pct": 15.0,
        "dominant_activity": "mixed"
      },
      {
        "id": "qongirot_mahalla_3",
        "name_uz": "Qo'ng'irot — Yoshlik MFY",
        "name_ru": "Кунградский — МФЙ Ёшлик",
        "name_en": "Kungrad — Yoshlik Community",
        "households_farming": 279,
        "soil_moisture_pct": 16.8,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "qongirot_fermer_1",
        "name_uz": "«Qo'ng'irot Turon Agro Eko» FX",
        "name_ru": "ФХ «Кунградский Турон Агро Эко»",
        "name_en": "Kungrad Turon Agro Eco Farm",
        "specialization": "wheat",
        "irrigated_ha": 37.0,
        "soil_moisture_pct": 17.1,
        "status": "drought_risk"
      },
      {
        "id": "qongirot_fermer_2",
        "name_uz": "«Qo'ng'irot Vodiy Barakasi» FX",
        "name_ru": "ФХ «Кунградский Водий Баракаси»",
        "name_en": "Kungrad Valley Harvest Farm",
        "specialization": "rice",
        "irrigated_ha": 66.0,
        "soil_moisture_pct": 15.0,
        "status": "drought_risk"
      },
      {
        "id": "qongirot_fermer_3",
        "name_uz": "«Qo'ng'irot Nurli Sug'orish» FX",
        "name_ru": "ФХ «Кунградский Нурли Сугориш»",
        "name_en": "Kungrad Sunlit Irrigation Farm",
        "specialization": "cotton",
        "irrigated_ha": 95.0,
        "soil_moisture_pct": 12.9,
        "status": "drought_risk"
      }
    ]
  },
  {
    "id": "tortkol",
    "region_id": "qoraqalpogiston",
    "name_uz": "To'rtko'l tumani",
    "name_ru": "Турткульский район",
    "name_en": "Turtkul District",
    "lat": 41.767,
    "lng": 60.715,
    "soil_type_key": "Sandy-Loam",
    "soil_type": {
      "uz": "Qumloq",
      "ru": "Супесчаная",
      "en": "Sandy-Loam"
    },
    "soil_moisture_pct": 22.5,
    "ndvi": 0.17,
    "ndwi": -0.605,
    "surface_temp_c": 19.8,
    "pasture_status": "drought_risk",
    "base_et0_mm_day": 6.1,
    "water_cost_per_m3_uzs": 425,
    "crop_multipliers": {
      "cotton": 0.82,
      "wheat": 0.82,
      "corn": 0.72,
      "alfalfa": 0.8,
      "sorghum": 0.94,
      "rice": 0.92,
      "vineyard": 0.86,
      "orchard": 0.48,
      "melon": 1.0,
      "vegetable": 0.7
    },
    "top_crops": [
      {
        "crop_id": "wheat",
        "share_pct": 25
      },
      {
        "crop_id": "rice",
        "share_pct": 21
      },
      {
        "crop_id": "cotton",
        "share_pct": 19
      },
      {
        "crop_id": "sorghum",
        "share_pct": 17
      },
      {
        "crop_id": "melon",
        "share_pct": 10
      },
      {
        "crop_id": "alfalfa",
        "share_pct": 8
      }
    ],
    "excluded_crops": [
      {
        "crop_id": "orchard",
        "reason": {
          "uz": "Orolbo'yi sho'rlangan tuproqlari va keskin qishki sovuqlar yirik bog'dorchilik uchun noqulay.",
          "ru": "Засолённые почвы Приаралья и суровые зимы не подходят для промышленного садоводства.",
          "en": "Aral Sea basin soil salinity and harsh winter frosts limit temperate fruit orchards."
        }
      }
    ],
    "mahallas": [
      {
        "id": "tortkol_mahalla_1",
        "name_uz": "To'rtko'l — Yoshlik MFY",
        "name_ru": "Турткульский — МФЙ Ёшлик",
        "name_en": "Turtkul — Yoshlik Community",
        "households_farming": 181,
        "soil_moisture_pct": 20.7,
        "dominant_activity": "mixed"
      },
      {
        "id": "tortkol_mahalla_2",
        "name_uz": "To'rtko'l — Guliston MFY",
        "name_ru": "Турткульский — МФЙ Гулистон",
        "name_en": "Turtkul — Gulistan Community",
        "households_farming": 228,
        "soil_moisture_pct": 22.5,
        "dominant_activity": "mixed"
      },
      {
        "id": "tortkol_mahalla_3",
        "name_uz": "To'rtko'l — Baraka MFY",
        "name_ru": "Турткульский — МФЙ Барака",
        "name_en": "Turtkul — Baraka Community",
        "households_farming": 275,
        "soil_moisture_pct": 24.3,
        "dominant_activity": "mixed"
      }
    ],
    "fermer_xojaliklari": [
      {
        "id": "tortkol_fermer_1",
        "name_uz": "«To'rtko'l Dehqonobod Ziyosi» FX",
        "name_ru": "ФХ «Турткульский Дехконобод Зиёси»",
        "name_en": "Turtkul Dehkanabad Farm Farm",
        "specialization": "wheat",
        "irrigated_ha": 76.0,
        "soil_moisture_pct": 24.6,
        "status": "drought_risk"
      },
      {
        "id": "tortkol_fermer_2",
        "name_uz": "«To'rtko'l Jayxun Hosil» FX",
        "name_ru": "ФХ «Турткульский Джейхун Хосил»",
        "name_en": "Turtkul Jayhun Harvest Farm",
        "specialization": "rice",
        "irrigated_ha": 105.0,
        "soil_moisture_pct": 22.5,
        "status": "drought_risk"
      },
      {
        "id": "tortkol_fermer_3",
        "name_uz": "«To'rtko'l Zamin Oltin Dalalari» FX",
        "name_ru": "ФХ «Турткульский Замин Олтин Далалари»",
        "name_en": "Turtkul Zamin Golden Fields Farm",
        "specialization": "cotton",
        "irrigated_ha": 49.0,
        "soil_moisture_pct": 20.4,
        "status": "drought_risk"
      }
    ]
  }
];

export function getDistrictsByRegion(regionId: string): District[] {
  return DISTRICTS_META.filter((d) => d.region_id === regionId);
}

export function getDistrictById(districtId: string): District | undefined {
  return DISTRICTS_META.find((d) => d.id === districtId);
}

export function getDistrictName(district: Pick<District, 'name_uz' | 'name_ru' | 'name_en'>, lang: Language): string {
  if (lang === 'uz') return district.name_uz;
  if (lang === 'ru') return district.name_ru;
  return district.name_en;
}

export function computeWaterRiskLevel(
  moisturePct: number,
  et0MmPerDay: number,
  annualPrecipMm: number
): WaterRiskLevel {
  if (moisturePct < 30 || et0MmPerDay >= 5.6 || annualPrecipMm < 150) {
    return 'high';
  }
  if (moisturePct < 42 || et0MmPerDay >= 4.8) {
    return 'moderate';
  }
  return 'low';
}

const CROP_WATER_INTENSITY: Record<CropId, number> = {
  sorghum: 0.55,
  melon: 0.68,
  wheat: 0.72,
  vineyard: 0.78,
  orchard: 0.85,
  vegetable: 0.90,
  corn: 0.92,
  cotton: 1.05,
  alfalfa: 1.25,
  rice: 1.85,
};

export function recommendTopCropForLocation(
  region: Region,
  district: District | null
): { cropId: CropId; score: number } {
  const moisture = district ? district.soil_moisture_pct : region.baseline_moisture_pct;
  const et0 = district ? district.base_et0_mm_day : region.et0_mm_per_day;
  const risk = computeWaterRiskLevel(moisture, et0, region.annual_precip_mm);

  const excludedSet = new Set(
    (district?.excluded_crops ?? region.excluded_crops ?? []).map((e) => e.crop_id)
  );

  const crops: CropId[] = [
    'cotton', 'wheat', 'corn', 'alfalfa', 'sorghum',
    'rice', 'vineyard', 'orchard', 'melon', 'vegetable',
  ];
  let bestCrop: CropId = 'wheat';
  let bestScore = -Infinity;

  for (const cid of crops) {
    if (excludedSet.has(cid)) continue;
    const mult = district ? district.crop_multipliers[cid] ?? 0.8 : region.crop_yield_multiplier;
    const waterPenalty =
      risk === 'high'
        ? CROP_WATER_INTENSITY[cid] * 0.35
        : risk === 'moderate'
        ? CROP_WATER_INTENSITY[cid] * 0.14
        : 0;
    const droughtBonus = risk === 'high' && cid === 'sorghum' ? 0.18 : risk === 'moderate' && cid === 'wheat' ? 0.06 : 0;
    const score = mult - waterPenalty + droughtBonus;
    if (score > bestScore) {
      bestScore = score;
      bestCrop = cid;
    }
  }

  return { cropId: bestCrop, score: Number(bestScore.toFixed(2)) };
}
