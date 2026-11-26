# ZaminCraft — Uzbekistan Geospatial Farming & 2028 Simulation Platform

**ZaminCraft** is a multi-page geospatial Earth Observation monitoring and **2028 crop farming simulator** covering all **12 regions of Uzbekistan + the Republic of Karakalpakstan** (`13` regional administrative units) and **`81` curated districts**, with localized **Uzbek (`uz` default), Russian (`ru`), and English (`en`)** interfaces.

## Key Capabilities

- **Multi-Page Territorial Drill-Down (`Uzbekistan -> Region -> District -> Mahalla & Fermer Xo‘jaliklari`)**
  - `/` — National Overview: Interactive 3D/2D Uzbekistan hydrographic choropleth map (`Amudaryo`, `Sirdaryo`, `Zarafshon`, `Chirchiq`, `Katta Farg‘ona Kanali`, regional layers) + quick KPIs
  - `/regions` & `/regions/:regionId` — Regional profiles, soil/climate metrics, top cultivated crops (`%`), and regional crop exclusions
  - `/regions/:regionId/districts/:districtId` — District telemetry (`7.5 km` AOI), **3 mahallas** and **3 fermer xo‘jaliklari** per district, water cost (`UZS/m³`), and **Mening Xo‘jaligim** suitability card
  - `/simulator`, `/simulator/:regionId`, `/simulator/:regionId/:districtId` — Interactive 24-week 2028 FAO-56 soil-moisture simulation with 3D procedural crop scene, drought scenarios (`normal`, `moderate_drought`, `severe_scarcity`), and automated `suitability_warning` guardrails
  - `/statistics` — Agro-Statistics & 10-Crop Atlas across all regions
  - `/satellites` — Three-tier EO Pipeline Explorer (`Sentinel-1 SAR`, `Sentinel-2 NDVI/NDWI`, `Landsat 8/9 LST`)
- **10 Supported Crops**: `wheat`, `corn`, `cotton`, `alfalfa`, `sorghum`, `rice`, `vineyard`, `orchard`, `melon`, `vegetable`

## Quick Start

### 1. Backend (FastAPI)
```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env  # optional; runs out of the box with offline fallback telemetry
uvicorn app.main:app --reload --port 8000
# API Docs: http://localhost:8000/docs
```

### 2. Frontend (React + Vite + TypeScript)
```bash
cd frontend
npm install
npm run dev -- --port 5173
# Open http://localhost:5173 (proxies /api -> http://localhost:8000)
```

### 3. Docker Compose
```bash
docker compose up --build
```

## Verification Checks

```bash
# Backend unit & API tests
cd backend && python3 -m pytest -v

# Frontend strict TypeScript & Vite production bundle
cd frontend && npm run type-check && npm run build
```

## Deployment Environment Variables

### Frontend (`frontend/.env.example` — e.g., Vercel)
| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_BASE_URL` | Yes in production (when backend is on a separate origin) | Full backend API prefix, e.g. `https://your-api.example.com/api/v1`. Leave blank in local Vite dev (uses `/api/v1` proxy). |

### Backend (`backend/.env.example`)
| Variable | Required | Description |
|----------|----------|-------------|
| `CORS_ORIGINS` | Yes in production | JSON array of allowed frontend origins, e.g. `["https://your-app.vercel.app","http://localhost:5173"]` |
| `GEE_SERVICE_ACCOUNT` | Optional | Google Earth Engine service account email (never commit private key files) |
| `GEE_KEY_FILE_PATH` | Optional | Local/container path to GEE JSON key file |
| `STAC_API_TOKEN` | Optional | Microsoft Planetary Computer STAC bearer token |
| `DEBUG` | Optional | Set `false` in production (default `false`) |

## Satellite Pipeline

`backend/app/services/satellite_service.py` implements a 3-tier pipeline with a 30-minute (`1800s`) thread-safe TTL cache:
1. **Google Earth Engine (`earthengine-api`)** — optional service account via environment variables
2. **Microsoft Planetary Computer STAC API** — Sentinel-2 L2A queries
3. **Offline Geo-Datasets (`backend/app/data/regional_data.json` & `districts_data.json`)** — instant zero-latency fallback

## API Reference (`/api/v1`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Service health check |
| `GET` | `/api/v1/regions?lang=uz\|ru\|en` | All 13 regions with top crops, exclusions, and climate baselines |
| `GET` | `/api/v1/regions/{region_id}?lang=uz\|ru\|en` | Single region detail |
| `GET` | `/api/v1/regions/{region_id}/districts?lang=uz\|ru\|en` | Curated agricultural districts inside a region |
| `GET` | `/api/v1/regions/{region_id}/districts/{district_id}?lang=uz\|ru\|en` | District telemetry, mahallas, fermer xo‘jaliklari, and crop rules |
| `GET` | `/api/v1/satellite/{region_id}?layer=moisture\|ndvi\|ndwi\|lst&district_id=...` | Satellite telemetry (`15 km` region or `7.5 km` district AOI) |
| `GET` | `/api/v1/pastures/{region_id}?district_id=...` | Grazing readiness & multilingual water-saving tips |
| `GET` | `/api/v1/crops` | Full 10-crop agronomic parameter catalogue |
| `POST` | `/api/v1/simulate-2028` | Run full 24-week 2028 region/district simulation + `suitability_warning` |
| `POST` | `/api/v1/simulate/setup` | Initialize step-by-step simulation session |
| `POST` | `/api/v1/simulate/week` | Advance simulation by 1 week |
| `POST` | `/api/v1/simulate/auto` | Auto-simulate remaining weeks |
| `GET` | `/api/v1/simulate/harvest/{session_id}` | Final harvest metrics, XP, grade, and crop alternatives |
