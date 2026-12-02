# STRUCTURA — Documents structurés

Portail pédagogique en français : sept fiches fondamentales, douze technologies, exemples guidés, ateliers, glossaire, évaluations et passerelles documentaires.

## Démarrage local
- Node.js 22 ou version compatible avec Vite.
- `npm install`, `npm run dev`.
- `npm run lint` vérifie TypeScript ; `npm run build` compile la production.
- Tests de navigation : `.github/scripts/smoke-test.cjs`.

Les éditeurs et la progression utilisent le stockage local du navigateur lorsque disponible ; les aperçus Web sont isolés. Le moteur XSLT JavaScript est limité à l'atelier XSLT 1.0 et ne charge pas de ressources externes. Markdown utilise Marked et DOMPurify ; les mathématiques utilisent KaTeX. Aucune clé API n'est nécessaire pour ces fonctions.

## Adresses partageables
- `/cours/html`
- `/laboratoire/xslt`
- `/exemples/xml`
- `/quiz/css`
- `/passerelles`

Le serveur doit rediriger ces chemins vers index.html (configuration Vercel existante). Vérifier la preview et les tests avant fusion vers main.

## Sources
W3Schools : pédagogie, MDN : documentation, WHATWG/W3C/IETF et autres organismes : spécifications. Les passerelles sont des sélections éditoriales, non une garantie de disponibilité.
