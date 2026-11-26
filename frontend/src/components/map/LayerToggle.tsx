// ============================================================
// components/map/LayerToggle.tsx
// ============================================================
import React from 'react';
import { Droplets, Leaf, Waves, Thermometer } from 'lucide-react';
import type { SatelliteLayer, Language } from '../../types';
import { useTranslation } from '../../i18n';

interface LayerToggleProps {
  activeLayer: SatelliteLayer;
  onLayerChange: (layer: SatelliteLayer) => void;
  language: Language;
}

interface LayerButton {
  id: SatelliteLayer;
  icon: React.ReactNode;
  key: string;
  color: string;
  activeColor: string;
}

const layers: LayerButton[] = [
  {
    id: 'moisture',
    icon: <Droplets size={15} />,
    key: 'layer.moisture',
    color: 'text-sky-400',
    activeColor: 'ring-sky-400 bg-sky-400/10 text-sky-300',
  },
  {
    id: 'ndvi',
    icon: <Leaf size={15} />,
    key: 'layer.ndvi',
    color: 'text-emerald-400',
    activeColor: 'ring-emerald-400 bg-emerald-400/10 text-emerald-300',
  },
  {
    id: 'ndwi',
    icon: <Waves size={15} />,
    key: 'layer.ndwi',
    color: 'text-blue-400',
    activeColor: 'ring-blue-400 bg-blue-400/10 text-blue-300',
  },
  {
    id: 'lst',
    icon: <Thermometer size={15} />,
    key: 'layer.lst',
    color: 'text-orange-400',
    activeColor: 'ring-orange-400 bg-orange-400/10 text-orange-300',
  },
];

export const LayerToggle: React.FC<LayerToggleProps> = ({
  activeLayer,
  onLayerChange,
  language,
}) => {
  const { t } = useTranslation(language);

  return (
    <div className="flex items-center gap-1 bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-xl p-1.5">
      {layers.map((layer) => (
        <button
          key={layer.id}
          onClick={() => onLayerChange(layer.id)}
          className={`
            flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium
            transition-all duration-200 whitespace-nowrap
            ${activeLayer === layer.id
              ? `ring-1 ${layer.activeColor} shadow-sm`
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
            }
          `}
          title={t(layer.key)}
        >
          {layer.icon}
          <span className="hidden sm:inline">{t(layer.key)}</span>
        </button>
      ))}
    </div>
  );
};
