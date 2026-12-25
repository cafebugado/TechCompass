import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    target: 'esnext',
    // O polyfill só serve a navegadores sem modulepreload; neles o app funciona
    // igual, apenas sem pré-carregar os módulos.
    modulePreload: { polyfill: false },
    // Fontes como arquivo, nunca embutidas como data:, que a CSP bloqueia.
    assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined),
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}', 'api/**/*.test.ts'],
    setupFiles: ['src/test/setup.ts'],
  },
})
