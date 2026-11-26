// ============================================================
// api/client.ts — ZaminCraft v1/v2 typed geospatial & simulator client
// ============================================================
import type {
  AutoSimResponse,
  ClimateScenario,
  CropDetail,
  CropId,
  District,
  HarvestResult,
  Language,
  PastureAdvisory,
  Region,
  SatelliteData,
  SatelliteLayer,
  SimSession,
  Simulate2028Response,
  WeekActionResponse,
} from '../types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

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

// ── Region & District endpoints ───────────────────────────────

export async function fetchRegions(lang: Language = 'uz'): Promise<Region[]> {
  const data = await apiFetch<{ count: number; regions: Region[] }>(
    `/regions?lang=${encodeURIComponent(lang)}`
  );
  return data.regions;
}

export async function fetchRegion(id: string): Promise<Region> {
  return apiFetch<Region>(`/regions/${encodeURIComponent(id)}`);
}

export async function fetchRegionDetail(
  id: string,
  lang: 'uz' | 'ru' | 'en' = 'uz',
): Promise<Region> {
  return apiFetch<Region>(
    `/regions/${encodeURIComponent(id)}?lang=${encodeURIComponent(lang)}`,
  );
}

export async function fetchRegionDistricts(
  regionId: string,
  lang: Language = 'uz'
): Promise<District[]> {
  const data = await apiFetch<{ region_id: string; count: number; districts: District[] }>(
    `/regions/${encodeURIComponent(regionId)}/districts?lang=${encodeURIComponent(lang)}`
  );
  return data.districts;
}

export async function fetchDistrictDetail(
  regionId: string,
  districtId: string,
  lang: Language = 'uz'
): Promise<District> {
  return apiFetch<District>(
    `/regions/${encodeURIComponent(regionId)}/districts/${encodeURIComponent(districtId)}?lang=${encodeURIComponent(lang)}`
  );
}

// ── Satellite & pasture endpoints ─────────────────────────────

export async function fetchSatelliteData(
  regionId: string,
  layer: SatelliteLayer,
  districtId?: string | null
): Promise<SatelliteData> {
  const q = new URLSearchParams({ layer });
  if (districtId) q.set('district_id', districtId);
  return apiFetch<SatelliteData>(`/satellite/${encodeURIComponent(regionId)}?${q.toString()}`);
}

export async function fetchPastureAdvisory(
  regionId: string,
  districtId?: string | null
): Promise<PastureAdvisory> {
  const q = districtId ? `?district_id=${encodeURIComponent(districtId)}` : '';
  return apiFetch<PastureAdvisory>(`/pastures/${encodeURIComponent(regionId)}${q}`);
}

// ── Crop catalogue ────────────────────────────────────────────

export async function fetchCrops(): Promise<CropDetail[]> {
  const data = await apiFetch<{ count: number; crops: CropDetail[] }>('/crops');
  return data.crops;
}

// ── Simulation endpoints ──────────────────────────────────────

export interface SetupSimParams {
  region_id: string;
  district_id?: string | null;
  crop_id: CropId;
  plot_size_ha: number;
  climate_scenario: ClimateScenario;
}

export async function setupSimulation(params: SetupSimParams): Promise<SimSession> {
  const payload: Record<string, unknown> = {
    region_id: params.region_id,
    crop_id: params.crop_id,
    plot_size_ha: params.plot_size_ha,
    climate_scenario: params.climate_scenario,
  };
  if (params.district_id) {
    payload.district_id = params.district_id;
  }
  const raw = await apiFetch<Omit<SimSession, 'water_used_m3' | 'budget_remaining_uzs'>>(
    '/simulate/setup',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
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
        district_id?: string | null;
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

export async function simulate2028(params: SetupSimParams): Promise<Simulate2028Response> {
  return apiFetch<Simulate2028Response>('/simulate-2028', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function fetchHarvest(sessionId: string): Promise<HarvestResult> {
  return apiFetch<HarvestResult>(`/simulate/harvest/${encodeURIComponent(sessionId)}`);
}
