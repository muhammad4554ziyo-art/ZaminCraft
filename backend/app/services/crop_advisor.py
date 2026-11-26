"""
ZaminCraft – Crop Advisor
Runs FAO-56 simulation for all 5 crops and returns a ranked list of alternatives.
"""

from __future__ import annotations

from typing import Dict, List, Optional

from app.services.simulation_engine import (
    CROP_KC,
    CROP_NAMES,
    CropAlternative,
    create_session,
    step_week,
    FIELD_CAPACITY_MM,
    ROOT_ZONE_DEPTH_M,
    SIMULATION_WEEKS,
    CROP_KY,
    CROP_PRICE_UZS_PER_KG,
    CROP_YIELD_MAX,
    _nutrient_factor,
)
from app.services.district_data import resolve_location_profile


_RECOMMEND_TEMPLATES: Dict[str, Dict[str, Dict[str, str]]] = {
    "wheat": {
        "high": {
            "uz": "Bug'doy bu mintaqa va iqlim uchun eng samarali tanlov: suv unumdorligi yuqori va foyda katta.",
            "ru": "Пшеница — наиболее эффективный выбор для данного региона и климата: высокая водоотдача и большая прибыль.",
            "en": "Wheat is the most efficient choice for this region and climate, delivering high water productivity and profit.",
        },
        "medium": {
            "uz": "Bug'doy yaxshi natija beradi, biroq suv va tuproq sharoitini kuzatib boring.",
            "ru": "Пшеница даёт хорошие результаты, однако следите за влажностью почвы и нормами полива.",
            "en": "Wheat performs well here, but monitor soil moisture and irrigation norms closely.",
        },
        "low": {
            "uz": "Bug'doy bu sharoitda kam foyda keltiradi — qurg'oqchilikka chidamli ekinlarni ko'rib chiqing.",
            "ru": "Пшеница в этих условиях малоприбыльна — рассмотрите засухоустойчивые культуры.",
            "en": "Wheat yields lower returns in these conditions — consider drought-tolerant crops.",
        },
    },
    "corn": {
        "high": {
            "uz": "Makkajo'xori yuqori hosil va daromad beradi; sug'orish tizimi barqaror bo'lsa, ideal tanlov.",
            "ru": "Кукуруза обеспечивает высокий урожай и доход; при стабильном орошении — идеальный выбор.",
            "en": "Corn delivers high yield and income; with reliable irrigation it is an ideal choice.",
        },
        "medium": {
            "uz": "Makkajo'xori o'rtacha natija beradi; ko'proq suv talab etilishini hisobga oling.",
            "ru": "Кукуруза показывает средний результат; учитывайте повышенную потребность в воде.",
            "en": "Corn shows moderate performance here; factor in its higher water requirement.",
        },
        "low": {
            "uz": "Makkajo'xori bu hududda suv tanqisligi sababli hosilni yo'qotish xavfi yuqori.",
            "ru": "Кукуруза в данном районе несёт высокий риск потери урожая из-за дефицита воды.",
            "en": "Corn faces high yield-loss risk in this area due to water scarcity.",
        },
    },
    "cotton": {
        "high": {
            "uz": "Paxta yuqori bozor narxi tufayli katta daromad keltiradi; suv sarfini qat'iy nazorat qiling.",
            "ru": "Хлопок приносит высокий доход благодаря рыночной цене; строго контролируйте расход воды.",
            "en": "Cotton generates strong revenue due to market price; monitor water use strictly.",
        },
        "medium": {
            "uz": "Paxta barqaror daromad beradi; gullash davrida sug'orishga alohida e'tibor bering.",
            "ru": "Хлопок даёт стабильный доход; уделите внимание поливу в фазе цветения.",
            "en": "Cotton provides steady income; prioritize irrigation during flowering.",
        },
        "low": {
            "uz": "Paxta ushbu iqlimda suv ko'p talab qiladi — kam suvli ekinlar foydaliroq.",
            "ru": "Хлопок в этом климате слишком водоёмок — водосберегающие культуры выгоднее.",
            "en": "Cotton demands too much water in this climate — low-water crops perform better.",
        },
    },
    "alfalfa": {
        "high": {
            "uz": "Beda yuqori yashil massa va chorva ozuqasi uchun yaxshi daromad beradi.",
            "ru": "Люцерна обеспечивает высокую зелёную массу и доход для кормовой базы.",
            "en": "Alfalfa produces high forage yield and strong returns for livestock feed.",
        },
        "medium": {
            "uz": "Beda chorvachilik uchun foydali, ammo suv kvotasi yetarli bo'lishi kerak.",
            "ru": "Люцерна полезна для животноводства, но требует достаточной водной квоты.",
            "en": "Alfalfa is valuable for livestock, provided sufficient water quota is available.",
        },
        "low": {
            "uz": "Beda suv tanqisligi sharoitida qiyinchilikka uchraydi; kam suvli ekinni tanlang.",
            "ru": "Люцерна испытывает стресс при дефиците воды; выберите менее влаголюбивую культуру.",
            "en": "Alfalfa struggles under water scarcity; choose a more drought-resilient crop.",
        },
    },
    "sorghum": {
        "high": {
            "uz": "Jo'xori (Sorgo) eng tejamkor va chidamli tanlov: kam suv bilan yuqori va barqaror hosil beradi.",
            "ru": "Сорго — самый экономичный и устойчивый выбор: высокий стабильный урожай при малом расходе воды.",
            "en": "Sorghum is the most water-efficient choice, delivering strong yields with minimal water.",
        },
        "medium": {
            "uz": "Jo'xori (Sorgo) qurg'oqchilikka chidamli bo'lib, suvni tejashda ustunlik beradi.",
            "ru": "Сорго устойчиво к засухе и даёт преимущество в экономии водных ресурсов.",
            "en": "Sorghum is drought-tolerant and offers strong water conservation advantages.",
        },
        "low": {
            "uz": "Jo'xori (Sorgo) xavfsiz zaxira varianti bo'lib, keskin suv tanqisligida ham chidaydi.",
            "ru": "Сорго остаётся надёжным вариантом даже при остром дефиците воды.",
            "en": "Sorghum remains a resilient fallback option even under severe water scarcity.",
        },
    },
    "rice": {
        "high": {
            "uz": "Sholi suv resurslari yetarli daryo havzasida yuqori daromad keltiradi.",
            "ru": "Рис приносит высокий доход в речных поймах с достаточной водообеспеченностью.",
            "en": "Rice delivers high revenue in well-watered river deltas and floodplains.",
        },
        "medium": {
            "uz": "Sholi katta suv sarfi talab etadi — suv kvotasini diqqat bilan nazorat qiling.",
            "ru": "Рис требует большого расхода воды — строго контролируйте водную квоту.",
            "en": "Rice demands high irrigation volume — monitor water quota carefully.",
        },
        "low": {
            "uz": "Sholi ushbu hududda suv tanqisligi sababli iqtisodiy jihatdan samarasiz.",
            "ru": "Рис в данных условиях нерентабелен из-за дефицита влаги.",
            "en": "Rice is unsuitable and unprofitable here due to severe water constraints.",
        },
    },
    "vineyard": {
        "high": {
            "uz": "Uzumzorlar ushbu tuproq va iqlimda yuqori rentabellik hamda suv tejamkorligini ta'minlaydi.",
            "ru": "Виноградники обеспечивают высокую рентабельность и экономию воды в данном климате.",
            "en": "Vineyards provide top profitability and water efficiency in this micro-climate.",
        },
        "medium": {
            "uz": "Uzumzorlar tomchilatib sug'orish orqali barqaror hosil beradi.",
            "ru": "Виноградники при капельном орошении дают стабильный урожай.",
            "en": "Vineyards deliver steady returns when paired with drip irrigation.",
        },
        "low": {
            "uz": "Uzumzor uchun tuproq sho'rlanishi va sovuq shamollarni inobatga oling.",
            "ru": "Для виноградников учитывайте засоление почв и зимние морозы.",
            "en": "Factor soil salinity and winter frosts carefully for vineyard cultivation.",
        },
    },
    "orchard": {
        "high": {
            "uz": "Bog'dorchilik (Olma va O'rik) hududda eksportbop va serdaromad yo'nalishdir.",
            "ru": "Садоводство (яблоня и абрикос) — высокодоходное экспортное направление региона.",
            "en": "Orchards (Apple & Apricot) offer premium income and export suitability here.",
        },
        "medium": {
            "uz": "Bog'lar qator oralig'ini mulchalash bilan yuqori hosil beradi.",
            "ru": "Сады дают высокий урожай при мульчировании междурядий.",
            "en": "Orchards perform well with inter-row mulching and spring moisture care.",
        },
        "low": {
            "uz": "Sho'rlangan yoki sizot suvlari yaqin yerlarda mevali bog' barpo etish tavsiya etilmaydi.",
            "ru": "На засолённых землях с близкими грунтовыми водами сады малопродуктивны.",
            "en": "Orchards are poorly suited to saline plains with shallow water tables.",
        },
    },
    "melon": {
        "high": {
            "uz": "Poliz ekinlari (Qovun va Tarvuz) issiq quyoshli hududda kam suv bilan katta foyda beradi.",
            "ru": "Бахчевые (дыня и арбуз) приносят высокую прибыль при умеренном расходе воды.",
            "en": "Melons & Watermelons thrive in sunny fields with moderate water use.",
        },
        "medium": {
            "uz": "Qovun-tarvuz qumloq tuproqda tez yetiladi va yaxshi daromad keltiradi.",
            "ru": "Бахчевые быстро созревают на супесях и обеспечивают хороший доход.",
            "en": "Melons mature quickly on sandy-loam soils with attractive net returns.",
        },
        "low": {
            "uz": "Poliz ekinlarida gullash davri namligini saqlashga e'tibor qiling.",
            "ru": "При выращивании бахчевых контролируйте влажность во время цветения.",
            "en": "Maintain adequate root moisture during flowering for melon plots.",
        },
    },
    "vegetable": {
        "high": {
            "uz": "Sabzavotchilik (Kartoshka va Pomidor) intensiv sug'orishda gektaridan eng yuqori daromad beradi.",
            "ru": "Овощеводство (картофель и томат) обеспечивает максимальный доход с гектара при поливе.",
            "en": "Vegetables (Potato & Tomato) yield high revenue per hectare under steady irrigation.",
        },
        "medium": {
            "uz": "Sabzavot ekinlari unumdor quymoqli tuproqlarda yuqori samaradorlik ko'rsatadi.",
            "ru": "Овощные культуры высокоэффективны на плодородных суглинистых почвах.",
            "en": "Vegetables achieve strong efficiency on fertile loamy soils.",
        },
        "low": {
            "uz": "Suv tanqis va cho'l zonalarida sabzavotchilik qo'shimcha xarajatlarni oshiradi.",
            "ru": "В засушливых и пустынных зонах овощеводство требует повышенных затрат на полив.",
            "en": "In water-scarce desert areas, intensive vegetables face higher irrigation cost risk.",
        },
    },
}


def _select_text_tier(net_profit_uzs: int, water_efficiency: float) -> str:
    if net_profit_uzs > 3_000_000 and water_efficiency >= 1.35:
        return "high"
    if net_profit_uzs > 500_000 or water_efficiency >= 0.85:
        return "medium"
    return "low"


def _simulate_single_for_advisor(
    region_id: str,
    crop_id: str,
    plot_size_ha: float,
    climate_scenario: str,
    district_id: Optional[str] = None,
) -> CropAlternative:
    """Fast, self-contained simulation without recursive advisor calls."""
    profile = resolve_location_profile(region_id, district_id=district_id)
    fc_mm = FIELD_CAPACITY_MM[profile.soil_type_key] * ROOT_ZONE_DEPTH_M
    session = create_session(
        region_id,
        crop_id,
        plot_size_ha,
        climate_scenario,
        district_id=district_id,
    )

    for week_num in range(1, SIMULATION_WEEKS + 1):
        irrigate_mm = 0.0
        if week_num <= session._season_weeks:
            sm_pct = (session._sm_mm / fc_mm) * 100.0 if fc_mm > 0 else 0.0
            if sm_pct < 60.0:
                remaining_quota_m3 = max(0.0, session.water_quota_m3 - session._water_used_m3)
                max_irr_mm = (remaining_quota_m3 / (session.plot_size_ha * 10_000.0)) * 1000.0
                irrigate_mm = min(max(0.0, fc_mm - session._sm_mm), max_irr_mm)
        fertilize = week_num in (4, 8, 14) and session._budget_remaining_uzs >= session.fertilizer_cost_per_app
        step_week(session, irrigate_mm, fertilize)

    et_max = session.total_et_max_mm
    et_actual = session.total_et_actual_mm
    relative_et_deficit = 1.0 - (et_actual / et_max) if et_max > 0 else 0.0

    ky = CROP_KY[crop_id]
    nutrient_mult = _nutrient_factor(session._fertilizer_count)
    ya_ym = max(0.0, 1.0 - ky * relative_et_deficit) * nutrient_mult * profile.multiplier_for_crop(crop_id)

    yield_spha = round(ya_ym * CROP_YIELD_MAX[crop_id], 2)
    yield_kg = yield_spha * session.plot_size_ha * 100.0
    water_used = session._water_used_m3
    water_eff = round(yield_kg / water_used, 3) if water_used > 0 else 0.0

    gross_income = int(yield_kg * CROP_PRICE_UZS_PER_KG[crop_id])
    total_costs = max(0, session.budget_uzs - session._budget_remaining_uzs)
    net_profit = gross_income - total_costs

    tier = _select_text_tier(net_profit, water_eff)
    texts = _RECOMMEND_TEMPLATES[crop_id][tier]

    return CropAlternative(
        crop_id=crop_id,
        crop_name=CROP_NAMES[crop_id],
        yield_sentner_per_ha=yield_spha,
        water_used_m3=round(water_used, 1),
        water_efficiency_kg_m3=water_eff,
        net_profit_uzs=net_profit,
        recommendation_text={
            "uz": texts["uz"],
            "ru": texts["ru"],
            "en": texts["en"],
        },
    )


def compare_all_crops(
    region_id: str,
    climate_scenario: str,
    plot_size_ha: float,
    exclude_crop: Optional[str] = None,
    district_id: Optional[str] = None,
) -> List[CropAlternative]:
    """
    Simulate all crops under identical 2028 regional/district scenario and return sorted list
    ranked by water efficiency descending (then net profit).
    """
    results: List[CropAlternative] = []
    for crop_id in CROP_KC:
        if crop_id == exclude_crop:
            continue
        results.append(
            _simulate_single_for_advisor(
                region_id=region_id,
                crop_id=crop_id,
                plot_size_ha=plot_size_ha,
                climate_scenario=climate_scenario,
                district_id=district_id,
            )
        )

    results.sort(key=lambda a: (a.water_efficiency_kg_m3, a.net_profit_uzs), reverse=True)
    return results
