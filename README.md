CTEC – Développement & Production d’Équipements

Site web industriel premium pour une entreprise de fabrication de machines agricoles au Burkina Faso.

Niveau : Design professionnel / institutionnel / industriel haut de gamme.

Objectif

Ce dépôt contient l'interface front-end (React + Vite) du site CTEC — catalogue, galerie, fiches machines, contact, et espace admin minimal. Le thème principal est sombre industriel avec bascule vers un thème clair via variables CSS.

Démarrage rapide

Installer les dépendances puis lancer le serveur de développement :

```bash
npm install
npm run dev
```

Ouvrir http://localhost:5173/ dans votre navigateur.

Notes importantes

- Le thème global est contrôlé uniquement par une classe `dark` appliquée sur `<body>` et par des variables CSS définies dans `src/App.css`.
- Les images des machines peuvent être placées dans `public/assets/machines/` et doivent être nommées selon l'`id` des machines (`{id}.jpg`). Le composant essaie d'abord un fichier local, puis un fallback distant.
- La vue "Grille" du catalogue peut basculer en mode "explorateur" (tuiles compactes) — voir `src/pages/Machines.jsx`.

Prochaines étapes proposées

1. Ajouter les photos réelles des machines dans `public/assets/machines/`.
2. Créer un dépôt GitHub et pousser la branche contenant les dernières modifications (`feature/explorer-grid-tiles`).
3. (Optionnel) Ajouter CI / déploiement (Vercel / Netlify / GitHub Pages).

Aide

Si tu veux que je pousse ce code sur GitHub, fournis-moi l'URL du dépôt (ou crée le dépôt et donne-moi l'URL) — je peux ensuite initialiser git, committer et pousser la branche.

---
CTEC — interface front-end
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Project Notes — Machine images

- To use real photos of machines, place image files in `public/assets/machines/` named with the machine `id` from `src/data/machines.js`, for example:

	- `public/assets/machines/tp100.jpg`
	- `public/assets/machines/plow200.jpg`

- The UI will first try the local file (`/assets/machines/{id}.jpg`). If it does not exist, it falls back to online test images (Unsplash queries) defined in `src/data/machines.js`.

- If you want, I can:
	1) scan `public/assets/machines/` and generate an updated `src/data/machines.js` from filenames, or
	2) download a small set of realistic sample images into `public/assets/machines/` for offline testing.

### Auto-generate `machines.js` from local images

- A helper script is provided at `scripts/generate-machines.js` that will scan `public/assets/machines/` for image files and produce `src/data/machines.generated.js`.
- Usage (from project root):

```bash
node scripts/generate-machines.js
```

- If the script finds images, it will create simple machine entries (id from filename, humanized name, gallery with the single image). You can then rename or merge `machines.generated.js` into `src/data/machines.js`.


Replace placeholder images with the client's photos when available to respect licensing and ensure accurate representation.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
