import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      // Enable React Compiler for better performance (experimental)
      babel: {
        plugins: [
          // Add React Compiler when available
          // ['babel-plugin-react-compiler', {}]
        ]
      }
    })
  ],
  server: {
    port: 3000,
    open: true,
    host: true // Allow external connections
  },
  build: {
    target: 'esnext', // Use latest JS features
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          utils: ['src/data/questionsData.js']
        }
      }
    }
  },
  optimizeDeps: {
    include: ['react', 'react-dom']
  }
})