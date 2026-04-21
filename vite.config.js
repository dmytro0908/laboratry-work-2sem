import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/bikes': {
        target: 'http://localhost:8080/Lab_2_DP-1.0-SNAPSHOT/',
        changeOrigin: true
      }
    }
  }
})