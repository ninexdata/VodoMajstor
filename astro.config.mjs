import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages: https://ninexdata.github.io/VodoMajstor/
// Za sopstveni domen: site na domen, base na '/'.
export default defineConfig({
  site: 'https://ninexdata.github.io',
  base: '/VodoMajstor',
  trailingSlash: 'ignore',
  vite: { plugins: [tailwindcss()] },
});
