import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Dua plugin: React untuk JSX, Tailwind untuk kelas utilitas.
// Tidak ada konfigurasi Tailwind terpisah — semuanya lewat CSS di src/index.css.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  },
});
