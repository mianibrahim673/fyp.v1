import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // The server only accepts requests from this address, so do not move to another port.
  server: { port: 5173, strictPort: true },
});
