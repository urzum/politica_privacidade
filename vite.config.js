import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        politica: resolve(__dirname, 'politica.html'),
        termos: resolve(__dirname, 'termos.html'),
        exclusao_dados: resolve(__dirname, 'exclusao_dados.html'),
      },
    },
  },
})
