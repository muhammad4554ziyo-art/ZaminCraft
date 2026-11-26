// ============================================================
// data/uzbekistanRegionsGeo.ts
// Self-contained embedded polygon geometry for all 13 Uzbekistan
// administrative units (12 oblasts + Republic of Karakalpakstan)
// PLUS factually accurate major rivers, canals, and basins.
// Zero external GeoJSON network dependencies.
// ============================================================
import type { Language, Region, SatelliteLayer } from '../types';

export interface RegionGeoSpec {
  region_id: string;
  names: Record<Language, string>;
  /** Closed counter-clockwise polygon ring in [lon, lat] degrees */
  polygon: ReadonlyArray<readonly [number, number]>;
  /** Label/marker anchor in [lon, lat] degrees */
  centroid: readonly [number, number];
}

export interface RiverSpec {
  id: string;
  type: 'river' | 'canal' | 'basin';
  names: Record<Language, string>;
  /** Regional IDs (12 regions + Karakalpakstan) fed or traversed */
  regions: ReadonlyArray<string>;
  flowSummary: Record<Language, string>;
  /** Visual width multiplier for 3D TubeGeometry & 2D SVG stroke */
  width: number;
  color: string;
  pulseSpeed: number;
  /** Polyline coordinates in [lon, lat] ordered upstream -> downstream */
  points: ReadonlyArray<readonly [number, number]>;
}

export const UZBEKISTAN_REGIONS_GEO: ReadonlyArray<RegionGeoSpec> = [
  {
    region_id: 'qoraqalpogiston',
    names: {
      uz: "Qoraqalpog'iston",
      ru: 'Каракалпакстан',
      en: 'Karakalpakstan',
    },
    centroid: [59.1, 43.0],
    polygon: [
      [56.0, 41.35],
      [56.85, 41.25],
      [57.8, 41.2],
      [58.7, 41.28],
      [59.8, 41.45],
      [60.2, 41.68],
      [60.85, 41.65],
      [61.55, 41.35],
      [62.2, 41.05],
      [62.55, 41.55],
      [62.65, 42.15],
      [62.1, 42.75],
      [61.35, 43.35],
      [60.6, 43.8],
      [59.85, 44.15],
      [59.3, 44.55],
      [58.85, 44.95],
      [58.4, 45.45],
      [57.5, 45.25],
      [56.55, 44.9],
      [56.0, 44.2],
      [55.95, 42.85],
      [56.0, 41.35],
    ],
  },
  {
    region_id: 'xorazm',
    names: {
      uz: 'Xorazm',
      ru: 'Хорезм',
      en: 'Khorezm',
    },
    centroid: [61.0, 41.2],
    polygon: [
      [60.05, 41.1],
      [60.65, 40.82],
      [61.35, 40.75],
      [62.05, 40.92],
      [62.2, 41.05],
      [61.55, 41.35],
      [60.85, 41.65],
      [60.2, 41.68],
      [59.95, 41.42],
      [60.05, 41.1],
    ],
  },
  {
    region_id: 'buxoro',
    names: {
      uz: 'Buxoro',
      ru: 'Бухара',
      en: 'Bukhara',
    },
    centroid: [63.55, 39.65],
    polygon: [
      [61.75, 39.65],
      [62.25, 39.1],
      [63.1, 38.75],
      [64.05, 38.7],
      [64.75, 38.95],
      [65.3, 39.25],
      [65.4, 39.55],
      [64.95, 39.85],
      [64.25, 40.15],
      [63.45, 40.42],
      [62.65, 40.65],
      [62.05, 40.92],
      [61.65, 40.3],
      [61.75, 39.65],
    ],
  },
  {
    region_id: 'navoiy',
    names: {
      uz: 'Navoiy',
      ru: 'Навои',
      en: 'Navoi',
    },
    centroid: [64.55, 41.15],
    polygon: [
      [62.2, 41.05],
      [62.05, 40.92],
      [62.65, 40.65],
      [63.45, 40.42],
      [64.25, 40.15],
      [64.95, 39.85],
      [65.4, 39.55],
      [65.85, 39.65],
      [66.2, 39.95],
      [66.65, 40.35],
      [66.85, 40.95],
      [66.55, 41.55],
      [65.7, 42.15],
      [64.75, 42.55],
      [63.65, 42.55],
      [62.65, 42.15],
      [62.55, 41.55],
      [62.2, 41.05],
    ],
  },
  {
    region_id: 'qashqadaryo',
    names: {
      uz: 'Qashqadaryo',
      ru: 'Кашкадарья',
      en: 'Kashkadarya',
    },
    centroid: [66.05, 38.72],
    polygon: [
      [64.05, 38.7],
      [64.65, 38.25],
      [65.45, 38.05],
      [66.25, 38.12],
      [66.85, 38.35],
      [67.35, 38.65],
      [67.6, 39.05],
      [67.15, 39.25],
      [66.45, 39.28],
      [65.75, 39.22],
      [65.3, 39.25],
      [64.75, 38.95],
      [64.05, 38.7],
    ],
  },
  {
    region_id: 'surxondaryo',
    names: {
      uz: 'Surxondaryo',
      ru: 'Сурхандарья',
      en: 'Surkhandarya',
    },
    centroid: [67.45, 38.05],
    polygon: [
      [66.5, 37.35],
      [67.15, 37.18],
      [67.85, 37.22],
      [68.35, 37.65],
      [68.3, 38.35],
      [67.95, 38.85],
      [67.6, 39.05],
      [67.35, 38.65],
      [66.85, 38.35],
      [66.55, 37.85],
      [66.5, 37.35],
    ],
  },
  {
    region_id: 'samarqand',
    names: {
      uz: 'Samarqand',
      ru: 'Самарканд',
      en: 'Samarkand',
    },
    centroid: [66.6, 39.68],
    polygon: [
      [65.3, 39.25],
      [65.75, 39.22],
      [66.45, 39.28],
      [67.15, 39.25],
      [67.6, 39.42],
      [67.55, 39.85],
      [67.1, 40.15],
      [66.65, 40.35],
      [66.2, 39.95],
      [65.85, 39.65],
      [65.4, 39.55],
      [65.3, 39.25],
    ],
  },
  {
    region_id: 'jizzax',
    names: {
      uz: 'Jizzax',
      ru: 'Джизак',
      en: 'Jizzakh',
    },
    centroid: [67.7, 40.48],
    polygon: [
      [66.65, 40.35],
      [67.1, 40.15],
      [67.55, 39.85],
      [68.05, 39.65],
      [68.55, 39.8],
      [68.7, 40.15],
      [68.35, 40.45],
      [68.32, 40.82],
      [68.1, 41.15],
      [67.45, 41.18],
      [66.85, 40.95],
      [66.65, 40.35],
    ],
  },
  {
    region_id: 'sirdaryo',
    names: {
      uz: 'Sirdaryo',
      ru: 'Сырдарья',
      en: 'Syrdarya',
    },
    centroid: [68.78, 40.58],
    polygon: [
      [68.35, 40.45],
      [68.7, 40.15],
      [69.05, 40.18],
      [69.22, 40.55],
      [69.05, 40.92],
      [68.65, 41.02],
      [68.32, 40.82],
      [68.35, 40.45],
    ],
  },
  {
    region_id: 'toshkent',
    names: {
      uz: 'Toshkent',
      ru: 'Ташкент',
      en: 'Tashkent',
    },
    centroid: [69.92, 41.32],
    polygon: [
      [68.65, 41.02],
      [69.05, 40.92],
      [69.22, 40.55],
      [69.55, 40.38],
      [70.15, 40.55],
      [70.48, 40.78],
      [70.68, 41.1],
      [70.95, 41.48],
      [71.15, 41.95],
      [70.65, 42.25],
      [69.95, 42.05],
      [69.35, 41.68],
      [68.85, 41.35],
      [68.65, 41.02],
    ],
  },
  {
    region_id: 'namangan',
    names: {
      uz: 'Namangan',
      ru: 'Наманган',
      en: 'Namangan',
    },
    centroid: [71.42, 41.1],
    polygon: [
      [70.48, 40.78],
      [70.92, 40.68],
      [71.45, 40.68],
      [71.92, 40.76],
      [72.22, 40.96],
      [72.2, 41.32],
      [71.85, 41.55],
      [71.3, 41.52],
      [70.85, 41.32],
      [70.68, 41.1],
      [70.48, 40.78],
    ],
  },
  {
    region_id: 'fargona',
    names: {
      uz: "Farg'ona",
      ru: 'Фергана',
      en: 'Fergana',
    },
    centroid: [71.28, 40.38],
    polygon: [
      [70.35, 40.25],
      [70.85, 40.02],
      [71.45, 39.96],
      [71.95, 40.12],
      [72.18, 40.42],
      [71.92, 40.76],
      [71.45, 40.68],
      [70.92, 40.68],
      [70.48, 40.78],
      [70.28, 40.52],
      [70.35, 40.25],
    ],
  },
  {
    region_id: 'andijon',
    names: {
      uz: 'Andijon',
      ru: 'Андижан',
      en: 'Andijan',
    },
    centroid: [72.55, 40.78],
    polygon: [
      [71.92, 40.76],
      [72.18, 40.42],
      [72.62, 40.45],
      [73.08, 40.65],
      [73.12, 40.92],
      [72.72, 41.12],
      [72.22, 40.96],
      [71.92, 40.76],
    ],
  },
];

// ============================================================
// Factually accurate major Uzbekistan Hydrography (12 regions + Karakalpakstan)
// Coordinates ordered upstream -> downstream along accurate regional paths.
// ============================================================
export const UZBEKISTAN_RIVERS: ReadonlyArray<RiverSpec> = [
  {
    id: 'amudaryo',
    type: 'river',
    names: {
      uz: 'Amudaryo daryosi',
      ru: 'Река Амударья',
      en: 'Amu Darya River',
    },
    regions: ['surxondaryo', 'qashqadaryo', 'buxoro', 'xorazm', 'qoraqalpogiston'],
    flowSummary: {
      uz: "Surxondaryo → Qashqadaryo → Buxoro → Xorazm → Qoraqalpog'iston (Orol)",
      ru: 'Сурхандарья → Кашкадарья → Бухара → Хорезм → Каракалпакстан (Арал)',
      en: 'Surkhandarya → Kashkadarya → Bukhara → Khorezm → Karakalpakstan (Aral)',
    },
    width: 0.055,
    color: '#38bdf8',
    pulseSpeed: 1.5,
    points: [
      [67.82, 37.24],
      [67.22, 37.21],
      [66.55, 37.39],
      [65.65, 37.95],
      [64.75, 38.34],
      [64.05, 38.72],
      [63.2, 38.94],
      [62.42, 39.32],
      [61.92, 39.88],
      [61.55, 40.54],
      [61.05, 41.02],
      [60.48, 41.44],
      [59.98, 41.88],
      [59.56, 42.54],
      [59.18, 43.22],
      [58.95, 43.92],
      [58.65, 44.62],
    ],
  },
  {
    id: 'sirdaryo',
    type: 'river',
    names: {
      uz: 'Sirdaryo daryosi',
      ru: 'Река Сырдарья',
      en: 'Syr Darya River',
    },
    regions: ['andijon', 'namangan', 'fargona', 'toshkent', 'sirdaryo', 'jizzax'],
    flowSummary: {
      uz: "Andijon / Namangan / Farg'ona → Toshkent → Sirdaryo → Jizzax",
      ru: 'Андижан / Наманган / Фергана → Ташкент → Сырдарья → Джизак',
      en: 'Andijan / Namangan / Fergana → Tashkent → Syrdarya → Jizzakh',
    },
    width: 0.048,
    color: '#0ea5e9',
    pulseSpeed: 1.35,
    points: [
      [72.62, 40.88],
      [72.12, 40.84],
      [71.56, 40.76],
      [70.98, 40.71],
      [70.48, 40.74],
      [69.75, 40.43],
      [69.18, 40.62],
      [68.84, 40.76],
      [68.48, 40.89],
      [68.18, 41.05],
      [67.62, 41.18],
    ],
  },
  {
    id: 'zarafshon',
    type: 'river',
    names: {
      uz: 'Zarafshon daryosi',
      ru: 'Река Зеравшан',
      en: 'Zarafshan River',
    },
    regions: ['samarqand', 'navoiy', 'buxoro'],
    flowSummary: {
      uz: 'Samarqand → Navoiy → Buxoro vohasi',
      ru: 'Самарканд → Навои → Бухарский оазис',
      en: 'Samarkand → Navoi → Bukhara Oasis',
    },
    width: 0.036,
    color: '#22d3ee',
    pulseSpeed: 1.2,
    points: [
      [67.48, 39.58],
      [66.92, 39.66],
      [66.28, 39.64],
      [65.76, 39.88],
      [65.24, 40.01],
      [64.68, 39.88],
      [64.12, 39.68],
      [63.52, 39.52],
    ],
  },
  {
    id: 'qashqadaryo_river',
    type: 'river',
    names: {
      uz: 'Qashqadaryo daryosi',
      ru: 'Река Кашкадарья',
      en: 'Kashkadarya River',
    },
    regions: ['qashqadaryo'],
    flowSummary: {
      uz: 'Qashqadaryo viloyati (Shahrisabz → Qarshi)',
      ru: 'Кашкадарьинская область (Шахрисабз → Карши)',
      en: 'Kashkadarya Region (Shakhrisabz → Karshi)',
    },
    width: 0.028,
    color: '#38bdf8',
    pulseSpeed: 1.1,
    points: [
      [67.26, 39.04],
      [66.82, 38.94],
      [66.22, 38.86],
      [65.62, 38.78],
      [65.04, 38.64],
    ],
  },
  {
    id: 'surxondaryo_river',
    type: 'river',
    names: {
      uz: 'Surxondaryo daryosi',
      ru: 'Река Сурхандарья',
      en: 'Surkhandarya River',
    },
    regions: ['surxondaryo'],
    flowSummary: {
      uz: 'Surxondaryo viloyati → Amudaryo (Termiz)',
      ru: 'Сурхандарьинская область → Амударья (Термез)',
      en: 'Surkhandarya Region → Amu Darya (Termez)',
    },
    width: 0.028,
    color: '#38bdf8',
    pulseSpeed: 1.15,
    points: [
      [67.98, 38.58],
      [67.74, 38.26],
      [67.52, 37.82],
      [67.32, 37.36],
      [67.22, 37.21],
    ],
  },
  {
    id: 'chirchiq',
    type: 'river',
    names: {
      uz: 'Chirchiq daryosi',
      ru: 'Река Чирчик',
      en: 'Chirchik River',
    },
    regions: ['toshkent'],
    flowSummary: {
      uz: 'Toshkent viloyati (Chorvoq → Toshkent → Sirdaryo)',
      ru: 'Ташкентская область (Чарвак → Ташкент → Сырдарья)',
      en: 'Tashkent Region (Charvak → Tashkent → Syr Darya)',
    },
    width: 0.032,
    color: '#22d3ee',
    pulseSpeed: 1.4,
    points: [
      [70.66, 41.82],
      [70.14, 41.55],
      [69.56, 41.32],
      [69.12, 41.05],
      [68.84, 40.76],
    ],
  },
  {
    id: 'ohangaron',
    type: 'river',
    names: {
      uz: 'Ohangaron daryosi',
      ru: 'Река Ахангаран',
      en: 'Akhangaran River',
    },
    regions: ['toshkent'],
    flowSummary: {
      uz: 'Toshkent viloyati (Angren → Ohangaron → Sirdaryo)',
      ru: 'Ташкентская область (Ангрен → Ахангаран → Сырдарья)',
      en: 'Tashkent Region (Angren → Akhangaran → Syr Darya)',
    },
    width: 0.026,
    color: '#38bdf8',
    pulseSpeed: 1.25,
    points: [
      [70.48, 41.02],
      [69.94, 40.94],
      [69.44, 40.8],
      [69.04, 40.66],
    ],
  },
  {
    id: 'katta_fargona_kanali',
    type: 'canal',
    names: {
      uz: "Katta Farg'ona kanali",
      ru: 'Большой Ферганский канал',
      en: 'Great Fergana Canal',
    },
    regions: ['andijon', 'namangan', 'fargona'],
    flowSummary: {
      uz: "Andijon → Namangan → Farg'ona sug'orish arteriyasi",
      ru: 'Ирригационная артерия Андижан → Наманган → Фергана',
      en: 'Irrigation Canal: Andijan → Namangan → Fergana',
    },
    width: 0.03,
    color: '#67e8f9',
    pulseSpeed: 1.65,
    points: [
      [72.76, 40.73],
      [72.22, 40.71],
      [71.68, 40.68],
      [71.26, 40.54],
      [70.78, 40.46],
      [70.38, 40.38],
    ],
  },
];

// Projection constants centered on Uzbekistan
const CENTER_LON = 64.3;
const CENTER_LAT = 41.2;
const LON_SCALE = Math.cos((CENTER_LAT * Math.PI) / 180);
const MAP_3D_SCALE = 0.88;

/** Convert [lon, lat] to local 2D plane coordinates (before -90° X rotation into XZ). */
export function projectToMapPlane(lon: number, lat: number): [number, number] {
  const x = (lon - CENTER_LON) * LON_SCALE * MAP_3D_SCALE;
  const y = (lat - CENTER_LAT) * MAP_3D_SCALE;
  return [x, y];
}

/** Convert [lon, lat] directly into world 3D [x, z] on the horizontal map plane. */
export function projectToMapXZ(lon: number, lat: number): [number, number] {
  const [px, py] = projectToMapPlane(lon, lat);
  // Since extruded polygon meshes have rotation={[-Math.PI / 2, 0, 0]} and group z=+0.1:
  // Local (px, py, pz) transforms under RotX(-90deg) to (px, pz, -py) + (0, 0, 0.1).
  return [px, -py + 0.1];
}

/** Point-in-polygon test in [lon, lat] coordinates (ray casting). */
function isPointInPolygon(
  lon: number,
  lat: number,
  poly: ReadonlyArray<readonly [number, number]>
): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/** Sample terrain height at any [lon, lat] so 3D river splines drape cleanly over regional prisms. */
export function sampleMapHeightAtLonLat(
  lon: number,
  lat: number,
  regionsMap: Map<string, Region>,
  layer: SatelliteLayer,
  selectedRegionId?: string
): number {
  for (const spec of UZBEKISTAN_REGIONS_GEO) {
    if (isPointInPolygon(lon, lat, spec.polygon)) {
      const region = regionsMap.get(spec.region_id);
      if (region) {
        const h = getRegionExtrusionHeight(region, layer);
        const lift = selectedRegionId === spec.region_id ? 0.34 : 0;
        return h + lift;
      }
    }
  }
  // Fallback: nearest region centroid distance blend so border-hugging stretches never sink
  let nearestDist = Infinity;
  let nearestH = 0.45;
  for (const spec of UZBEKISTAN_REGIONS_GEO) {
    const dx = lon - spec.centroid[0];
    const dy = lat - spec.centroid[1];
    const d2 = dx * dx + dy * dy;
    if (d2 < nearestDist) {
      nearestDist = d2;
      const region = regionsMap.get(spec.region_id);
      if (region) {
        nearestH =
          getRegionExtrusionHeight(region, layer) +
          (selectedRegionId === spec.region_id ? 0.34 : 0);
      }
    }
  }
  return nearestH;
}

/** Subdivide a river polyline and return smooth [x, y, z] coordinates hugging extruded terrain. */
export function buildConformingRiverPoints(
  river: RiverSpec,
  regionsMap: Map<string, Region>,
  layer: SatelliteLayer,
  selectedRegionId?: string
): Array<[number, number, number]> {
  const pts = river.points;
  const dense: Array<[number, number]> = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [lon1, lat1] = pts[i];
    const [lon2, lat2] = pts[i + 1];
    const steps = 4;
    for (let s = 0; s < steps; s++) {
      const f = s / steps;
      dense.push([lon1 + (lon2 - lon1) * f, lat1 + (lat2 - lat1) * f]);
    }
  }
  dense.push([pts[pts.length - 1][0], pts[pts.length - 1][1]]);

  const rawHeights = dense.map(([lon, lat]) =>
    sampleMapHeightAtLonLat(lon, lat, regionsMap, layer, selectedRegionId)
  );
  // Smooth heights across neighboring samples so rivers glide smoothly across height steps
  return dense.map(([lon, lat], idx) => {
    const prev = rawHeights[Math.max(0, idx - 1)];
    const curr = rawHeights[idx];
    const next = rawHeights[Math.min(rawHeights.length - 1, idx + 1)];
    const smoothedY = prev * 0.25 + curr * 0.5 + next * 0.25 + 0.048;
    const [x, z] = projectToMapXZ(lon, lat);
    return [x, smoothedY, z];
  });
}

/** Convert [lon, lat] to 2D SVG viewport coordinates. */
export function projectToSvgBox(
  lon: number,
  lat: number,
  width = 800,
  height = 520,
  padding = 36
): [number, number] {
  const minLon = 55.7;
  const maxLon = 73.3;
  const minLat = 37.0;
  const maxLat = 45.6;

  const usableW = width - padding * 2;
  const usableH = height - padding * 2;

  const nx = (lon - minLon) / (maxLon - minLon);
  const ny = 1 - (lat - minLat) / (maxLat - minLat);

  return [padding + nx * usableW, padding + ny * usableH];
}

export type MoistureCategory = 'optimal' | 'moderate' | 'drought';

export function getMoistureCategory(moisturePct: number): MoistureCategory {
  if (moisturePct >= 42) return 'optimal';
  if (moisturePct >= 32) return 'moderate';
  return 'drought';
}

export function getRegionLayerColor(region: Region, layer: SatelliteLayer): string {
  switch (layer) {
    case 'moisture': {
      const m = region.baseline_moisture_pct;
      if (m >= 49) return '#0ea5e9'; // High optimal cyan-blue
      if (m >= 42) return '#10b981'; // Optimal emerald
      if (m >= 32) return '#f59e0b'; // Moderate amber
      return '#ef4444'; // Drought risk crimson
    }
    case 'ndvi': {
      if (region.ndvi >= 0.36) return '#10b981';
      if (region.ndvi >= 0.24) return '#f59e0b';
      return '#ef4444';
    }
    case 'ndwi': {
      if (region.ndwi >= -0.15) return '#0ea5e9';
      if (region.ndwi >= -0.35) return '#f59e0b';
      return '#ef4444';
    }
    case 'lst': {
      if (region.lst_celsius <= 14.0) return '#0ea5e9';
      if (region.lst_celsius <= 17.5) return '#f59e0b';
      return '#ef4444';
    }
  }
}

export function getRegionExtrusionHeight(region: Region, layer: SatelliteLayer): number {
  let normalized = 0.5;
  switch (layer) {
    case 'moisture':
      normalized = Math.min(1, Math.max(0, (region.baseline_moisture_pct - 14) / 44));
      break;
    case 'ndvi':
      normalized = Math.min(1, Math.max(0, (region.ndvi - 0.1) / 0.4));
      break;
    case 'ndwi':
      normalized = Math.min(1, Math.max(0, (region.ndwi + 0.65) / 0.65));
      break;
    case 'lst':
      normalized = Math.min(1, Math.max(0, (region.lst_celsius - 10) / 12));
      break;
  }
  return 0.28 + normalized * 0.58;
}
