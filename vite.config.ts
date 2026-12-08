import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { PAGE_ROUTES } from './src/config/routes'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: '/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        PAGE_ROUTES.map((route) => [
          `${route.locale}_${route.key}`,
          resolve(__dirname, route.htmlPath),
        ]),
      ),
    },
  },
})
