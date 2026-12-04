import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import ar from './src/i18n/locales/ar.json' with { type: 'json' }

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'default-arabic-metadata',
      transformIndexHtml(html) {
        return html
          .replaceAll('__PAGE_TITLE__', ar.meta.title)
          .replaceAll('__DESCRIPTION__', ar.meta.description)
          .replaceAll('__HERO_ALT__', ar.hero.alt)
      },
    },
  ],
})
