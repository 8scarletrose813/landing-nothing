import { defineConfig } from 'vite';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/landing-nothing/' : '/',
  plugins: [
    vituum({
      pages: {
        dir: './src/pages',
      },
    }),
    pug({
      doctype: 'html',
      root: './src',
    }),
  ],
}));
