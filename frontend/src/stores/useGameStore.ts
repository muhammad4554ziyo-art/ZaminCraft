// ============================================================
// stores/useGameStore.ts — Zustand global state store
// Supports Region -> District drill-down + 4-step workflow state
// ============================================================
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type {
  AppMode,
  CropDetail,
  District,
  HarvestResult,
  Language,
  Region,
  SatelliteLayer,
  SimSession,
} from '../types';

export type PlaybackSpeed = 1 | 2 | 4;

interface GameStore {
  language: Language;
  setLanguage: (lang: Language) => void;

  mode: AppMode;
  setMode: (mode: AppMode) => void;

  selectedRegion: Region | null;
  setSelectedRegion: (region: Region | null) => void;

  selectedDistrict: District | null;
  setSelectedDistrict: (district: District | null) => void;

  activeLayer: SatelliteLayer;
  setActiveLayer: (layer: SatelliteLayer) => void;

  showRivers: boolean;
  setShowRivers: (show: boolean) => void;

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

  plannedIrrigateMm: number;
  setPlannedIrrigateMm: (mm: number) => void;

  plannedFertilize: boolean;
  setPlannedFertilize: (f: boolean) => void;

  isAutoPlaying: boolean;
  setIsAutoPlaying: (playing: boolean) => void;

  playbackSpeed: PlaybackSpeed;
  setPlaybackSpeed: (speed: PlaybackSpeed) => void;

  replayWeekIndex: number | null;
  setReplayWeekIndex: (idx: number | null) => void;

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
        setSelectedRegion: (region) =>
          set((state) => ({
            selectedRegion: region,
            selectedDistrict:
              state.selectedRegion?.region_id === region?.region_id
                ? state.selectedDistrict
                : null,
          })),

        selectedDistrict: null,
        setSelectedDistrict: (district) => set({ selectedDistrict: district }),

        activeLayer: 'moisture',
        setActiveLayer: (layer) => set({ activeLayer: layer }),

        showRivers: true,
        setShowRivers: (show) => set({ showRivers: show }),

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

        plannedIrrigateMm: 30,
        setPlannedIrrigateMm: (mm) => set({ plannedIrrigateMm: mm }),

        plannedFertilize: false,
        setPlannedFertilize: (f) => set({ plannedFertilize: f }),

        isAutoPlaying: false,
        setIsAutoPlaying: (playing) => set({ isAutoPlaying: playing }),

        playbackSpeed: 1,
        setPlaybackSpeed: (speed) => set({ playbackSpeed: speed }),

        replayWeekIndex: null,
        setReplayWeekIndex: (idx) => set({ replayWeekIndex: idx }),

        sidebarOpen: true,
        setSidebarOpen: (open) => set({ sidebarOpen: open }),

        resetSimulation: () =>
          set({
            simSession: null,
            harvestResult: null,
            isSimulating: false,
            isAutoPlaying: false,
            replayWeekIndex: null,
            plannedFertilize: false,
          }),
      }),
      {
        name: 'zamincraft-storage',
        partialize: (state) => ({
          language: state.language,
          activeLayer: state.activeLayer,
          showRivers: state.showRivers,
          sidebarOpen: state.sidebarOpen,
        }),
      }
    ),
    { name: 'ZaminCraft Store' }
  )
);
