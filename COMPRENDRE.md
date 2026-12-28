# Lancer le site
Installer Node.js (version LTS), puis dans ce dossier : `npm install` puis `npm run dev`.

# Qui fait quoi
- `src/content/` : le contenu (.md). C'est ici que tu modifies chaque année.
- `src/pages/index.astro` : la structure (HTML) de l'accueil.
- `src/layouts/Base.astro` : en-tête et pied de page.
- `src/style.css` : l'apparence (CSS).
- `public/images/` : les images. Une photo `public/images/awa.jpg` s'écrit `photo: "/images/awa.jpg"`.

# HTML et CSS en bref
- HTML : des balises qui disent ce que c'est (`h1` titre, `p` paragraphe, `img` image, `a` lien, `section` bloc).
- CSS : `.carte { padding:18px; }` signifie « tout élément de classe carte a 18 px de marge intérieure ».
- `display:grid` range en colonnes. `@media (max-width:560px)` s'applique seulement aux petits écrans.

Exercice : change `--bleu` dans `style.css` et regarde le résultat.

# Ajouter ou modifier du contenu
- À propos, mot du président et photo : `src/content/textes/apropos.md`.
- Projet : un nouveau .md dans `src/content/projets/` (les 3 dates les plus récentes vont sur l’accueil).
- Bureau : `src/content/membres/`. Anciens : `src/content/alumni/`. `ordre` fixe la position.
- Pages légales : `src/content/legal/`.
