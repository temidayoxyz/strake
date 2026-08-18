import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/strake/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        instruments: resolve(__dirname, 'instruments.html'),
        workshop: resolve(__dirname, 'workshop.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
