import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

darkMode:"class"
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})