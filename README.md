# VodoMajstor

Sajt vodoinstalatera za Beograd. Autor: [NinexData](https://www.ninexdata.com).

## Pokretanje

```
npm install
npm run dev
```

Sajt je na http://localhost:4321/VodoMajstor/

## Izmene

- Kontakt, cene, zone i česta pitanja: `src/data/site.ts` (jedino mesto za izmenu cena).
- Stranice: `src/pages/` (početna, kalkulator, cenovnik, hitno, privatnost, 404).
- Logo: `public/logo.svg`, `public/logo-white.svg`, znak `public/logo-mark.svg`.

## Objava

GitHub Pages preko Actions (`.github/workflows/deploy.yml`). U podešavanjima repozitorijuma: Settings, Pages, Source: GitHub Actions.

Za sopstveni domen u `astro.config.mjs` promeniti `site` na adresu domena i `base` na `'/'`, isto i u `public/robots.txt`.
