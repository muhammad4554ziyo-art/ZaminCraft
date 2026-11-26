// ============================================================
// stores/useGameStore.ts — Zustand global state store
// ============================================================
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type {
  AppMode,
  CropDetail,
  HarvestResult,
  Language,
  Region,
  SatelliteLayer,
  SimSession,
} from '../types';

interface GameStore {
  language: Language;
  setLanguage: (lang: Language) => void;

  mode: AppMode;
  setMode: (mode: AppMode) => void;

  selectedRegion: Region | null;
  setSelectedRegion: (region: Region | null) => void;

  activeLayer: SatelliteLayer;
  setActiveLayer: (layer: SatelliteLayer) => void;

  regions: Region[];
  setRegions: (regions: Region[]) => void;

  crops: CropDetail[];
  setCrops: (crops: CropDetail[]) => void;

  simSession: SimSession | null;
  setSimSession: (session: SimSession | null) => void;

  harvestResult: HarvestResult | null;
  setHarvestResult: (result: HarvestResult | null) => void;

  isSimulating: boolean;
  setIsSimulating: (v: boolean) => void;

  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;

  resetSimulation: () => void;
}

export const useGameStore = create<GameStore>()(
  devtools(
    persist(
      (set) => ({
        language: 'uz',
        setLanguage: (lang) => set({ language: lang }),

        mode: 'monitor',
        setMode: (mode) => set({ mode }),

        selectedRegion: null,
        setSelectedRegion: (region) => set({ selectedRegion: region }),

        activeLayer: 'moisture',
        setActiveLayer: (layer) => set({ activeLayer: layer }),

        regions: [],
        setRegions: (regions) => set({ regions }),

        crops: [],
        setCrops: (crops) => set({ crops }),

        simSession: null,
        setSimSession: (session) => set({ simSession: session }),

        harvestResult: null,
        setHarvestResult: (result) => set({ harvestResult: result }),

        isSimulating: false,
        setIsSimulating: (v) => set({ isSimulating: v }),

        sidebarOpen: true,
        setSidebarOpen: (open) => set({ sidebarOpen: open }),

        resetSimulation: () =>
          set({
            simSession: null,
            harvestResult: null,
            isSimulating: false,
          }),
      }),
      {
        name: 'zamincraft-storage',
        partialize: (state) => ({
          language: state.language,
          activeLayer: state.activeLayer,
          sidebarOpen: state.sidebarOpen,
        }),
      }
    ),
    { name: 'ZaminCraft Store' }
  )
);
