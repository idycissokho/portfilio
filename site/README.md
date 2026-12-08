# Portfolio — Idy Cissokho (Astro)

Site statique : Astro, GSAP + ScrollTrigger, Lenis. Direction artistique « Itinéraire ».

## Commandes

```bash
cd site
npm install
npm run dev        # développement : http://localhost:4321
npm run build      # build de production dans dist/
npm run preview    # sert dist/ en local
npm run images     # régénère les images depuis ../photos-portfolio (originaux, hors git)
```

## Où modifier quoi

- Textes, projets, expériences, galerie : `src/data/content.ts`
- Nouvelles photos : déposer l'original dans `../photos-portfolio/`, l'ajouter à la liste
  `IMAGES` de `scripts/optimize-images.mjs`, puis `npm run images`
- CV : remplacer `public/cv-idy-cissokho.pdf`
- URL du site (balises Open Graph, sitemap) : `astro.config.mjs` ou variable `SITE_URL`

## Déploiement Vercel

Importer le dépôt, puis régler **Root Directory = `site`**. Astro est détecté automatiquement.

## Mise en production (Hostinger)

```bash
npm run deploy
```

Compile le site et pousse le résultat sur la branche `production`, que Hostinger déploie
dans `public_html` (hPanel → Avancé → Git, déploiement automatique activé).
