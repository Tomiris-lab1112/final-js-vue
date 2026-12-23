import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig(({ mode }) => {
  const before = mode === 'before'
  const src = (path) => fileURLToPath(new URL(path, import.meta.url))

  return {
    plugins: [
      vue(),
      visualizer({ filename: before ? 'stats-before.html' : 'stats.html' }),
    ],
    resolve: {
      alias: {
        '#routes': src(before ? './src/router/routes.before.js' : './src/router/routes.js'),
        '#antd': src(before ? './src/setup/antd.before.js' : './src/setup/antd.js'),
        '#chart': src(before ? './src/setup/chart.before.js' : './src/setup/chart.js'),
        '@': src('./src'),
      },
    },
    build: { outDir: before ? 'dist-before' : 'dist', chunkSizeWarningLimit: 2000 },
    server: { proxy: { '/api': 'http://localhost:3001' } },
  }
})
