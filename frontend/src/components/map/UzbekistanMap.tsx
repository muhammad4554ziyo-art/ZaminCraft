// ============================================================
// components/map/UzbekistanMap.tsx
// ============================================================
import React, { useCallback, useEffect, useRef } from 'react';
import { MapContainer, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Feature, GeoJsonObject } from 'geojson';
import geojsonData from '../../data/uzbekistan.geojson';
import { useGameStore } from '../../stores/useGameStore';
import { useTranslation, getRegionName, translateGrazingStatus } from '../../i18n';
import type { Region, SatelliteLayer } from '../../types';

function lerpColor(c1: string, c2: string, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const hex = (h: string) => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ];
  const [r1, g1, b1] = hex(c1);
  const [r2, g2, b2] = hex(c2);
  const r = Math.round(r1 + (r2 - r1) * clamped);
  const g = Math.round(g1 + (g2 - g1) * clamped);
  const b = Math.round(b1 + (b2 - b1) * clamped);
  return `rgb(${r},${g},${b})`;
}

function moistureColor(pct: number): string {
  if (pct <= 50) return lerpColor('#b45309', '#10b981', pct / 50);
  return lerpColor('#10b981', '#0369a1', (pct - 50) / 30);
}

function ndviColor(val: number): string {
  if (val <= 0.5) return lerpColor('#78350f', '#4ade80', val / 0.5);
  return lerpColor('#4ade80', '#064e3b', (val - 0.5) / 0.5);
}

function ndwiColor(val: number): string {
  const norm = (val + 1) / 2;
  if (norm <= 0.5) return lerpColor('#b45309', '#64748b', norm / 0.5);
  return lerpColor('#64748b', '#0ea5e9', (norm - 0.5) / 0.5);
}

function lstColor(celsius: number): string {
  if (celsius <= 25) return lerpColor('#3b82f6', '#f59e0b', (celsius - 10) / 15);
  return lerpColor('#f59e0b', '#ef4444', (celsius - 25) / 15);
}

function getLayerColor(region: Region, layer: SatelliteLayer): string {
  switch (layer) {
    case 'moisture':
      return moistureColor(region.baseline_moisture_pct);
    case 'ndvi':
      return ndviColor(region.ndvi);
    case 'ndwi':
      return ndwiColor(region.ndwi);
    case 'lst':
      return lstColor(region.lst_celsius);
  }
}

/** Build tooltip DOM element safely without HTML string injection (XSS-safe). */
function buildTooltipElement(
  region: Region,
  title: string,
  moistureLabel: string,
  pastureLabel: string,
  pastureStatusText: string,
  clickHint: string
): HTMLElement {
  const root = document.createElement('div');
  root.style.fontFamily = 'Inter, sans-serif';
  root.style.minWidth = '185px';

  const header = document.createElement('div');
  header.style.cssText =
    'font-weight:700;font-size:13px;color:#f1f5f9;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid #334155;';
  header.textContent = title;
  root.appendChild(header);

  const list = document.createElement('div');
  list.style.cssText = 'display:flex;flex-direction:column;gap:4px;font-size:11px;';

  const addRow = (label: string, val: string, color: string) => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:space-between;gap:12px;';
    const k = document.createElement('span');
    k.style.color = '#94a3b8';
    k.textContent = label;
    const v = document.createElement('span');
    v.style.cssText = `font-weight:600;color:${color};`;
    v.textContent = val;
    row.append(k, v);
    list.appendChild(row);
  };

  const mColor =
    region.baseline_moisture_pct < 30
      ? '#ef4444'
      : region.baseline_moisture_pct < 60
      ? '#f59e0b'
      : '#10b981';

  const gColor =
    region.grazing_status === 'Tayyor'
      ? '#10b981'
      : region.grazing_status === "O'rtacha"
      ? '#f59e0b'
      : '#ef4444';

  addRow(moistureLabel, `${region.baseline_moisture_pct.toFixed(1)}%`, mColor);
  addRow('NDVI', region.ndvi.toFixed(2), '#4ade80');
  addRow('LST', `${region.lst_celsius.toFixed(1)}°C`, '#fb923c');
  addRow(pastureLabel, pastureStatusText, gColor);

  root.appendChild(list);

  const footer = document.createElement('div');
  footer.style.cssText = 'margin-top:6px;font-size:10px;color:#64748b;text-align:center;';
  footer.textContent = clickHint;
  root.appendChild(footer);

  return root;
}

const UzbekistanBoundsFitter: React.FC = () => {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(
      [
        [37.0, 55.5],
        [44.6, 73.2],
      ],
      { padding: [14, 14] }
    );
  }, [map]);
  return null;
};

export const UzbekistanMap: React.FC = () => {
  const { language, regions, selectedRegion, setSelectedRegion, activeLayer } =
    useGameStore();
  const { t } = useTranslation(language);
  const geojsonLayerRef = useRef<L.GeoJSON | null>(null);

  const getRegionById = useCallback(
    (id: string): Region | undefined => regions.find((r) => r.region_id === id),
    [regions]
  );

  const featureStyle = useCallback(
    (feature?: Feature): L.PathOptions => {
      if (!feature?.properties?.region_id) {
        return { fillColor: '#1e293b', color: '#334155', weight: 1, fillOpacity: 0.5 };
      }
      const region = getRegionById(feature.properties.region_id as string);
      const isSelected = selectedRegion?.region_id === feature.properties.region_id;

      if (!region) {
        return { fillColor: '#1e293b', color: '#334155', weight: 1, fillOpacity: 0.6 };
      }

      return {
        fillColor: getLayerColor(region, activeLayer),
        color: isSelected ? '#10b981' : '#334155',
        weight: isSelected ? 2.5 : 1.2,
        fillOpacity: isSelected ? 0.88 : 0.72,
        opacity: 1,
      };
    },
    [selectedRegion, activeLayer, getRegionById]
  );

  const onEachFeature = useCallback(
    (feature: Feature, layer: L.Layer) => {
      const path = layer as L.Path;
      const regionId = String(feature.properties?.region_id ?? '');
      const region = getRegionById(regionId);

      if (region) {
        const el = buildTooltipElement(
          region,
          getRegionName(region, language),
          t('layer.moisture'),
          t('advisory.grazing_status'),
          translateGrazingStatus(region.grazing_status, t),
          t('map.click_hint')
        );
        path.bindTooltip(el, {
          className: 'leaflet-tooltip-dark',
          sticky: true,
          direction: 'top',
          offset: [0, -8],
        });
      }

      path.on({
        mouseover(e: L.LeafletMouseEvent) {
          const p = e.target as L.Path;
          p.setStyle({ fillOpacity: 0.92, weight: 2.5, color: '#e2e8f0' });
          p.bringToFront();
        },
        mouseout(e: L.LeafletMouseEvent) {
          geojsonLayerRef.current?.resetStyle(e.target as L.Path);
        },
        click() {
          if (region) {
            setSelectedRegion(region);
          }
        },
      });
    },
    [language, t, setSelectedRegion, getRegionById]
  );

  useEffect(() => {
    if (geojsonLayerRef.current) {
      geojsonLayerRef.current.setStyle(featureStyle as (f?: Feature) => L.PathOptions);
    }
  }, [activeLayer, selectedRegion, regions, featureStyle]);

  if (regions.length === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-900 rounded-xl">
        <div className="text-center space-y-2">
          <div className="animate-spin h-8 w-8 border-2 border-emerald-500 border-t-transparent rounded-full mx-auto" />
          <p className="text-slate-400 text-sm">{t('map.loading')}</p>
        </div>
      </div>
    );
  }

  const legendGradient: Record<SatelliteLayer, string> = {
    moisture: 'from-amber-700 via-emerald-500 to-sky-700',
    ndvi: 'from-amber-900 via-green-400 to-emerald-900',
    ndwi: 'from-amber-700 via-slate-500 to-sky-500',
    lst: 'from-blue-500 via-amber-500 to-red-500',
  };

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[41.2, 64.5]}
        zoom={6}
        style={{ height: '100%', width: '100%', background: '#0f172a' }}
        zoomControl={true}
        attributionControl={false}
        scrollWheelZoom={true}
      >
        <UzbekistanBoundsFitter />
        <GeoJSON
          key={`${language}-${activeLayer}-${selectedRegion?.region_id ?? 'none'}-${regions.length}`}
          data={geojsonData as GeoJsonObject}
          style={featureStyle}
          onEachFeature={onEachFeature}
          ref={(layer) => {
            geojsonLayerRef.current = layer;
          }}
        />
      </MapContainer>

      {/* Color legend overlay */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-[400] rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-700/60 px-3 py-2">
        <div className="flex items-center justify-between gap-4 text-[10px] text-slate-400 mb-1">
          <span>{t('map.legend_low')}</span>
          <span className="font-medium text-slate-200">{t(`layer.${activeLayer}`)}</span>
          <span>{t('map.legend_high')}</span>
        </div>
        <div className={`h-2 w-44 rounded-full bg-gradient-to-r ${legendGradient[activeLayer]}`} />
      </div>

      <style>{`
        .leaflet-tooltip-dark {
          background: rgba(15, 23, 42, 0.95) !important;
          border: 1px solid rgba(51, 65, 85, 0.85) !important;
          border-radius: 10px !important;
          color: #f1f5f9 !important;
          padding: 10px 12px !important;
          font-family: Inter, sans-serif !important;
          box-shadow: 0 8px 32px rgba(0,0,0,0.5) !important;
        }
        .leaflet-tooltip-dark::before {
          border-top-color: rgba(51, 65, 85, 0.85) !important;
        }
      `}</style>
    </div>
  );
};
