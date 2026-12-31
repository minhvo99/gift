import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages phục vụ ở /gift/, còn lúc dev vẫn là /
  base: command === 'build' || isPreview ? '/gift/' : '/',
  plugins: [react()],
}))
