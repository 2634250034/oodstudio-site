import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Inline (empty) PostCSS config: the project uses plain CSS only, and this keeps
  // Vite from walking up the filesystem looking for a config file.
  css: {
    postcss: {
      plugins: [],
    },
  },
  // Dependencies are declared explicitly instead of being auto-discovered from index.html,
  // so the dev server does not scan files outside the project root.
  optimizeDeps: {
    noDiscovery: true,
    include: ['react', 'react-dom/client', 'react/jsx-dev-runtime'],
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
})
