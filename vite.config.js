import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [vue()],
  server: {
    // Los informes y capturas del checker de taste-skill no deben recargar ni compilar la app
    watch: { ignored: ['**/.taste-skill/**'] },
  },
})
