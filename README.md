# La Forêt Noire — Hub de liens (Vue 3 + Lucide)

## Lancer en local
```bash
npm install
npm run dev
```

## Modifier les liens
Tout est dans `src/links.js` (un lien vide masque le bouton — pensez à ajouter l'URL Facebook).

## Déployer sur Vercel
Option A — en ligne de commande :
```bash
npm i -g vercel
vercel --prod
```
Option B — via GitHub : poussez ce dossier sur un dépôt, puis "Add New Project" sur vercel.com et importez-le (Vercel détecte Vite automatiquement).

## QR code
- Une fois en ligne, ouvrez `https://VOTRE-SITE.vercel.app/#/qr` : le QR (avec l'arbre au centre) pointe automatiquement vers le site. Bouton « Télécharger PNG ».
- Ou en local : `npm run qr -- https://VOTRE-SITE.vercel.app`
