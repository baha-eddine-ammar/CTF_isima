import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  server: {
    port: 5173,
    open: '/launch.html'
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'launch.html'),
        index: resolve(__dirname, 'index.html'),
        mission1: resolve(__dirname, 'public/challenges/mission1/index.html'),
        mission2: resolve(__dirname, 'public/challenges/mission2/index.html'),
        mission6: resolve(__dirname, 'public/challenges/mission6/index.html'),
        mission7: resolve(__dirname, 'public/challenges/mission7/index.html')
      }
    }
  },
  publicDir: 'public'
}) 