import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// No manual chunking: the React.lazy import of JourneyCanvas already isolates
// Three.js / R3F into its own chunk, fetched only when the canvas mounts.
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1100,
  },
});
