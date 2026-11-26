// ============================================================
// data/regionsAgroMeta.ts
// Regional Crop Specialization (%) & Agronomic Exclusions
// Auto-synced with backend/app/data/regional_data.json
// ============================================================
import type { CropExclusion, RegionalCropShare } from '../types';

export interface RegionAgroProfile {
  top_crops: RegionalCropShare[];
  excluded_crops: CropExclusion[];
}

export const REGIONS_AGRO_META: Record<string, RegionAgroProfile> = {
  "andijon": {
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
    "excluded_crops": []
  },
  "buxoro": {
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
    ]
  },
  "fargona": {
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
    "excluded_crops": []
  },
  "jizzax": {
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
    ]
  },
  "qashqadaryo": {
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
    ]
  },
  "xorazm": {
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
    ]
  },
  "namangan": {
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
    ]
  },
  "navoiy": {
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
    ]
  },
  "samarqand": {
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
    ]
  },
  "sirdaryo": {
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
    ]
  },
  "surxondaryo": {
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
    "excluded_crops": []
  },
  "toshkent": {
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
    ]
  },
  "qoraqalpogiston": {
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
    ]
  }
};
