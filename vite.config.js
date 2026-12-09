import { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: "./",
  define: {
    'process.env': process.env
  },
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        board: resolve(__dirname, 'board.html'),
        class: resolve(__dirname, 'class.html'),
        dashboard: resolve(__dirname, 'dashboard.html'),
        generator: resolve(__dirname, 'generator.html'),
        login: resolve(__dirname, 'login.html'),
        market: resolve(__dirname, 'market.html'),
        viteIndex: resolve(__dirname, 'vite-index.html'),
      },
    },
    commonjsOptions: {
      transformMixedEsModules: true,
    }
  } 
})
