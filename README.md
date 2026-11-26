# 🌍 ZaminCraft — Craft Your Land from Orbit

**ZaminCraft** — O'zbekistonning barcha 12 viloyati va Qoraqalpog'iston Respublikasi uchun interaktiv geospatial yaylov namligi monitoringi va **2028-yil virtual fermerlik simulyatori**.

- **Languages:** Uzbek (`uz` - default), Russian (`ru`), English (`en`)
- **Two Modes:**
  1. **Real-Time Satellite Monitor (`Real Vaqt Monitoringi`)**: Regional Sentinel-1 SAR moisture, Sentinel-2 NDVI, NDWI water stress, and Landsat LST overlays with pasture grazing advisories.
  2. **2028 Future Crop Simulator (`2028-Yil Simulyatori`)**: FAO-56 soil-water-crop balance engine across 24 weeks, 2.5D interactive farm grid, and Smart Crop Alternative Engine.

## 🚀 Quick Start

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend (React + Vite + TypeScript)
```bash
cd frontend
npm install
npm run dev
# Open http://localhost:5173
```

### Docker Compose
```bash
docker compose up --build
```

## 🛰️ Open-Source Satellite Pipeline
The backend uses a 3-tier fallback pipeline in `backend/app/services/satellite_connector.py`:
1. **Google Earth Engine (`earthengine-api`)** — optional service account via `.env`
2. **Microsoft Planetary Computer STAC API** — Sentinel-2 L2A queries
3. **Offline Regional Geo-Dataset (`backend/app/data/regional_data.json`)** — instant zero-latency telemetry for all 13 regional administrative units

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/regions` | List all 13 regions with baseline telemetry & 2028 climate projections |
| `GET` | `/api/regions/{region_id}` | Single region geospatial & agronomic detail |
| `GET` | `/api/satellite/{region_id}?layer=moisture\|ndvi\|ndwi\|lst` | Satellite layer telemetry + 12-week trend |
| `GET` | `/api/pastures/{region_id}` | Grazing readiness & water-saving tips (`uz`/`ru`/`en`) |
| `GET` | `/api/crops` | Crop catalogue (`wheat`, `corn`, `cotton`, `alfalfa`, `sorghum`) |
| `POST` | `/api/simulate/setup` | Initialize a 24-week 2028 simulation session |
| `POST` | `/api/simulate/week` | Advance 1 week with irrigation & fertilizer decisions |
| `POST` | `/api/simulate/auto` | Auto-simulate remaining or full 24 weeks |
| `GET` | `/api/simulate/harvest/{session_id}` | Harvest metrics, XP, grade & Smart Crop Advisor table |
