// ============================================================
// App.tsx — ZaminCraft Root Application Layout
// ============================================================
import React, { useEffect } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { UzbekistanMap } from './components/map/UzbekistanMap';
import { LayerToggle } from './components/map/LayerToggle';
import { SatellitePanel } from './components/monitor/SatellitePanel';
import { AdvisoryCard } from './components/monitor/AdvisoryCard';
import { SimSetup } from './components/simulator/SimSetup';
import { SeasonControls } from './components/simulator/SeasonControls';
import { FarmCanvas } from './components/simulator/FarmCanvas';
import { WeeklyReport } from './components/simulator/WeeklyReport';
import { HarvestReport } from './components/simulator/HarvestReport';
import { fetchCrops, fetchRegions } from './api/client';
import { useGameStore } from './stores/useGameStore';
import { useTranslation } from './i18n';
import type { CropStage } from './types';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const ZaminCraftShell: React.FC = () => {
  const {
    language,
    mode,
    selectedRegion,
    setSelectedRegion,
    activeLayer,
    setActiveLayer,
    setRegions,
    setCrops,
    simSession,
    harvestResult,
  } = useGameStore();
  const { t } = useTranslation(language);

  const {
    data: fetchedRegions,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['regions'],
    queryFn: fetchRegions,
    staleTime: 10 * 60 * 1000,
  });

  const { data: fetchedCrops } = useQuery({
    queryKey: ['crops'],
    queryFn: fetchCrops,
    staleTime: 30 * 60 * 1000,
  });

  useEffect(() => {
    if (fetchedRegions && fetchedRegions.length > 0) {
      setRegions(fetchedRegions);
      if (!selectedRegion) {
        const fergana =
          fetchedRegions.find((r) => r.region_id === 'fargona') ?? fetchedRegions[0];
        setSelectedRegion(fergana);
      }
    }
  }, [fetchedRegions, selectedRegion, setRegions, setSelectedRegion]);

  useEffect(() => {
    if (fetchedCrops) {
      setCrops(fetchedCrops);
    }
  }, [fetchedCrops, setCrops]);

  const latestWeek = simSession?.weekly_states[simSession.weekly_states.length - 1];
  const currentMoisture =
    latestWeek?.soil_moisture_pct ?? simSession?.initial_moisture_pct ?? 45;
  const currentStage: CropStage = latestWeek?.crop_stage ?? "Urug'";
  const currentHealth = latestWeek?.health_score ?? 80;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Header />

      {isError && (
        <div className="mx-4 mt-3 flex items-center justify-between gap-3 rounded-xl bg-red-500/15 border border-red-500/40 px-4 py-2.5 text-xs text-red-200">
          <div className="flex items-center gap-2">
            <AlertCircle size={15} className="text-red-400" />
            <span>
              {t('general.error')}: {error instanceof Error ? error.message : 'API unreachable'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => refetch()}
            className="inline-flex items-center gap-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 px-2.5 py-1 font-medium"
          >
            <RefreshCw size={12} />
            <span>{t('general.retry')}</span>
          </button>
        </div>
      )}

      <div className="flex-1 flex min-h-0">
        <Sidebar />

        <main className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-4 p-4 overflow-y-auto">
          {/* LEFT: Interactive Uzbekistan Map + Layer Toggle */}
          <section className="xl:col-span-5 flex flex-col gap-3 min-h-[380px] xl:min-h-[600px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-200">{t('map.title')}</h2>
              <LayerToggle
                activeLayer={activeLayer}
                onLayerChange={setActiveLayer}
                language={language}
              />
            </div>

            <div className="flex-1 rounded-2xl overflow-hidden border border-slate-700/50 bg-slate-900/60 shadow-2xl min-h-[340px]">
              <UzbekistanMap />
            </div>
          </section>

          {/* RIGHT: Real-Time Monitor OR 2028 Farming Simulator */}
          <section className="xl:col-span-7 flex flex-col gap-4 min-w-0">
            {mode === 'monitor' ? (
              <>
                <SatellitePanel />
                <AdvisoryCard />
              </>
            ) : harvestResult ? (
              <HarvestReport harvest={harvestResult} />
            ) : !simSession ? (
              <SimSetup />
            ) : (
              <>
                <SeasonControls />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  <div className="lg:col-span-5">
                    <FarmCanvas
                      moisturePct={currentMoisture}
                      cropId={simSession.crop_id}
                      cropStage={currentStage}
                      irrigationAppliedMm={latestWeek?.irrigation_applied_mm ?? 0}
                      fertilizerApplied={latestWeek?.fertilizer_applied ?? false}
                      healthScore={currentHealth}
                    />
                  </div>
                  <div className="lg:col-span-7">
                    {simSession.weekly_states.length > 0 ? (
                      <WeeklyReport weeklyStates={simSession.weekly_states} />
                    ) : (
                      <div className="glass-card p-6 text-center text-sm text-slate-400">
                        {t('sim.next_week')} / {t('sim.auto_sim')}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ZaminCraftShell />
    </QueryClientProvider>
  );
};

export default App;
