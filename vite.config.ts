import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true,  // Forces Vite to check files manually, bypassing Windows watcher
      interval: 1000     // Check every second
    }
  }
})