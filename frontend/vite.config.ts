import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function geojsonPlugin(): Plugin {
  return {
    name: 'vite-plugin-geojson',
    transform(code, id) {
      if (id.endsWith('.geojson')) {
        const parsed = JSON.parse(code);
        return {
          code: `export default ${JSON.stringify(parsed)};`,
          map: null,
        };
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [react(), geojsonPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
});
