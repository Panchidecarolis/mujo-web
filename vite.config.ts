import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// mode "preview": build portable (rutas por hash + assets relativos) para
// presentar el prototipo en cualquier hosting estático o visor.
// mode "production": rutas limpias (/colecciones, /productos/...) para deploy real.
export default defineConfig(({ mode }) => ({
  base: mode === 'preview' ? './' : '/',
  define: {
    __ROUTER_MODE__: JSON.stringify(mode === 'preview' ? 'hash' : 'history'),
  },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { outDir: mode === 'preview' ? 'dist-preview' : 'dist', assetsInlineLimit: 0 },
  plugins: [react()],
}))
