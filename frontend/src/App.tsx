// ============================================================
// App.tsx — ZaminCraft True Multi-Page Application Root
// React Router v6 routes + Persistent Top Navbar + Breadcrumbs
// + Full-Viewport Natural Pasture & Agro-Field Backdrop
// ============================================================
import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { TopNavbar } from './components/layout/TopNavbar';
import { Breadcrumbs } from './components/layout/Breadcrumbs';
import { HomePage } from './pages/HomePage';
import { RegionsIndexPage } from './pages/RegionsIndexPage';
import { RegionDetailPage } from './pages/RegionDetailPage';
import { DistrictDetailPage } from './pages/DistrictDetailPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { SatellitesPage } from './pages/SatellitesPage';
import { fetchCrops, fetchRegions } from './api/client';
import { useGameStore } from './stores/useGameStore';
import { useTranslation } from './i18n';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const AppShell: React.FC = () => {
  const {
    language,
    selectedRegion,
    setSelectedRegion,
    setRegions,
    setCrops,
  } = useGameStore();
  const { t } = useTranslation(language);
  const [backdropImgOk, setBackdropImgOk] = useState(true);

  const {
    data: fetchedRegions,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['regions', language],
    queryFn: () => fetchRegions(language),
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

  return (
    <div className="relative min-h-screen flex flex-col bg-slate-950 text-slate-100 overflow-x-hidden">
      {/* Persistent Full-Viewport Natural Pasture & Agricultural Field Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 pasture-fallback-gradient overflow-hidden"
      >
        {backdropImgOk && (
          <img
            src="/assets/pasture-backdrop.jpg"
            alt=""
            onError={() => setBackdropImgOk(false)}
            className="h-full w-full object-cover object-center opacity-55 scale-[1.03] transition-opacity duration-700"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/78 via-emerald-950/42 to-slate-950/92" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(16, 185, 129, 0.14) 0%, rgba(2, 6, 23, 0.84) 85%)',
          }}
        />
      </div>

      {/* Persistent App Shell */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <TopNavbar />
        <Breadcrumbs />

        {isError && (
          <div className="max-w-[1600px] w-full mx-auto px-4 mt-3">
            <div className="flex items-center justify-between gap-3 rounded-xl bg-red-500/15 border border-red-500/40 px-4 py-2.5 text-xs text-red-200 backdrop-blur-xl">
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
          </div>
        )}

        <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-5">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/regions" element={<RegionsIndexPage />} />
            <Route path="/regions/:regionId" element={<RegionDetailPage />} />
            <Route path="/regions/:regionId/districts/:districtId" element={<DistrictDetailPage />} />
            <Route path="/simulator" element={<SimulatorPage />} />
            <Route path="/simulator/:regionId" element={<SimulatorPage />} />
            <Route path="/simulator/:regionId/:districtId" element={<SimulatorPage />} />
            <Route path="/statistics" element={<StatisticsPage />} />
            <Route path="/satellites" element={<SatellitesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
