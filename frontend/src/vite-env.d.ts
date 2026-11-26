/// <reference types="vite/client" />

declare module '*.geojson' {
  import type { GeoJsonObject } from 'geojson';
  const value: GeoJsonObject;
  export default value;
}

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
