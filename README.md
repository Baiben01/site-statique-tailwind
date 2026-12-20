# Klivio, version Tailwind

Intégration de la maquette Klivio avec **Tailwind CSS v3**, avec la même structure HTML que la version HTML/CSS.

## Version en ligne

- Version Tailwind :https://baiben01.github.io/site-statique-tailwind/

## Technologies

- HTML5 sémantique
- Tailwind CSS v3
- Police Nunito Sans (Google Fonts)
- Icônes Font Awesome, version gratuite (CDN)

## Pourquoi Tailwind v3 et pas v4 ?

J'ai d'abord installé la v4 (`npm install tailwindcss` installe la dernière version), puis je suis repassé en v3 pour ces raisons :

- **Le sujet demande un `tailwind.config.js` personnalisable.** Avec la v4, ce fichier n'est plus créé : la configuration se fait directement dans le CSS (`@theme`). En v3, `npx tailwindcss init` le génère et je peux y définir mes couleurs, ma police et mes breakpoints.
- **Un fonctionnement simple à expliquer.** En v3, il y a trois fichiers : `tailwind.config.js` (la config), `input.css` (mon CSS source) et `output.css` (le CSS généré, lié dans le HTML). La compilation se lance avec une seule commande.
- **Une version stable et très documentée.** Les tutoriels et la documentation que j'ai suivis correspondent à la v3.

## Fichiers

```
tailwind/
├── index.html
├── input.css
├── output.css
├── tailwind.config.js
└── images/
```

## Configuration (`tailwind.config.js`)

- **Couleurs** : `navy` (#10302A), `green` (#44DD8A), `neutral` (#F1F7F3), `soft` (#D3E6DA).
- **Police** : Nunito Sans, puis Arial en secours.
- **Breakpoints** personnalisés, du plus grand au plus petit (`max-width`) :

| Nom | Largeur max |
| --- | --- |
| `desktop` | 1300px |
| `laptop` | 1100px |
| `small` | 1000px |
| `tablet` | 900px |

Exemple : `tablet:hidden` cache l'élément à partir de 900px et en dessous.

## CSS supplémentaire (`input.css`)

Le sujet autorise du CSS en plus des classes utilitaires. Je n'en ai mis que là où les mêmes classes se répétaient beaucoup, dans `@layer components` :

- `.btn` : tous les boutons.
- `.list-icon` : les icônes des listes.
- `.zone-sombre` : sur les zones à fond sombre (header, section « formations récentes », footer), le contour au clavier devient gris clair pour rester visible.

Et dans `@layer base`, une règle `:focus-visible` pour le contour au clavier (navy par défaut).

Le reste est écrit directement avec des classes Tailwind dans le HTML.

## Installation et compilation

Node.js est nécessaire.

```bash
cd tailwind
npm install -D tailwindcss@3
npx tailwindcss -i ./input.css -o ./output.css --watch
```

`--watch` recompile à chaque enregistrement. `output.css` est envoyer dans le dépôt, car GitHub Pages ne compile pas Tailwind.

## Choix techniques

- **Menu burger sans JavaScript** : une case à cocher cachée avec la classe `peer`, et des classes `peer-checked:` sur le menu et le fond sombre.
- **Icônes Font Awesome** (`<i class="fa-solid …">`), alignées avec leur texte grâce à `leading-[inherit]`.
- **Pas de CSS inline** et pas de SVG dans la page.

## Accessibilité et validation

- `lang="fr"`, `<title>` et `meta description`.
- Navigation au clavier : lien d'évitement et contours de focus visibles.
- Texte réservé aux lecteurs d'écran avec `sr-only` (menu et labels du formulaire).
- Les images décoratives des cartes ont un `alt` vide.
- HTML validé avec le validateur W3C, sans erreur.

## Auteur

Benjamin, W@C_1.

