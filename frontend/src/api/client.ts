// ============================================================
// api/client.ts — ZaminCraft typed API client (fetch-based)
// ============================================================
import type {
  AutoSimResponse,
  ClimateScenario,
  CropDetail,
  CropId,
  HarvestResult,
  PastureAdvisory,
  Region,
  SatelliteData,
  SatelliteLayer,
  SimSession,
  WeekActionResponse,
} from '../types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    ...options,
  });

  if (!res.ok) {
    let errorMsg = `API Error ${res.status}: ${res.statusText}`;
    try {
      const body = await res.json();
      if (typeof body?.detail === 'string') {
        errorMsg = body.detail;
      } else if (Array.isArray(body?.detail)) {
        errorMsg = body.detail.map((d: { msg?: string }) => d.msg).filter(Boolean).join('; ');
      }
    } catch {
      // ignore non-JSON body
    }
    throw new Error(errorMsg);
  }

  return res.json() as Promise<T>;
}

// ── Region endpoints ──────────────────────────────────────────

export async function fetchRegions(): Promise<Region[]> {
  const data = await apiFetch<{ count: number; regions: Region[] }>('/regions');
  return data.regions;
}

export async function fetchRegion(id: string): Promise<Region> {
  return apiFetch<Region>(`/regions/${encodeURIComponent(id)}`);
}

// ── Satellite & pasture endpoints ─────────────────────────────

export async function fetchSatelliteData(
  regionId: string,
  layer: SatelliteLayer
): Promise<SatelliteData> {
  return apiFetch<SatelliteData>(
    `/satellite/${encodeURIComponent(regionId)}?layer=${encodeURIComponent(layer)}`
  );
}

export async function fetchPastureAdvisory(regionId: string): Promise<PastureAdvisory> {
  return apiFetch<PastureAdvisory>(`/pastures/${encodeURIComponent(regionId)}`);
}

// ── Crop catalogue ────────────────────────────────────────────

export async function fetchCrops(): Promise<CropDetail[]> {
  const data = await apiFetch<{ count: number; crops: CropDetail[] }>('/crops');
  return data.crops;
}

// ── Simulation endpoints ──────────────────────────────────────

export interface SetupSimParams {
  region_id: string;
  crop_id: CropId;
  plot_size_ha: number;
  climate_scenario: ClimateScenario;
}

export async function setupSimulation(params: SetupSimParams): Promise<SimSession> {
  const raw = await apiFetch<
    Omit<SimSession, 'water_used_m3' | 'budget_remaining_uzs'>
  >('/simulate/setup', {
    method: 'POST',
    body: JSON.stringify(params),
  });
  return {
    ...raw,
    water_used_m3: 0,
    budget_remaining_uzs: raw.budget_uzs,
  };
}

export async function advanceWeek(
  sessionId: string,
  irrigateMm: number,
  fertilize: boolean
): Promise<WeekActionResponse> {
  return apiFetch<WeekActionResponse>('/simulate/week', {
    method: 'POST',
    body: JSON.stringify({
      session_id: sessionId,
      irrigate_mm: irrigateMm,
      fertilize,
    }),
  });
}

export async function autoSimulate(
  params:
    | { session_id: string; irrigate_threshold_pct?: number }
    | {
        region_id: string;
        crop_id: CropId;
        plot_size_ha: number;
        climate_scenario: ClimateScenario;
        irrigate_threshold_pct?: number;
      }
): Promise<AutoSimResponse> {
  return apiFetch<AutoSimResponse>('/simulate/auto', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function fetchHarvest(sessionId: string): Promise<HarvestResult> {
  return apiFetch<HarvestResult>(`/simulate/harvest/${encodeURIComponent(sessionId)}`);
}
