import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import cesium from 'vite-plugin-cesium'

export default defineConfig({
  plugins: [vue(), cesium()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      cesium: path.resolve(__dirname, 'node_modules/cesium/Source'),
    },
  },
  define: {
    // 告诉 Cesium 去哪里找资源文件
    CESIUM_BASE_URL: JSON.stringify('/cesium'),
  },
  server: {
    port: 5173,
    open: true,
  },
})
