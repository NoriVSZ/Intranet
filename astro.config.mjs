// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  devToolbar: {
    enabled: true // astro-dev-toolbar, sirve para auditar la pagina, sea accesibilidad o rendimineto, solo corre al hacer npm dev run, no en prodccion
  },
  adapter: node({
    mode: 'standalone'
  }),
  output: 'server',
  vite: {
    server: {
      proxy: {
        '/assets': {
          target: 'http:localhost:8055',
          changeOrigin: true
        }
      }
    }
  }
});