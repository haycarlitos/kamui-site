# kamui.page

The landing page for Kamui, the embedded wallet for Starknet games. Documentation lives in the
[kamui repository](https://github.com/starknet-innovation/kamui) and is published at
https://starknet-innovation.github.io/kamui/.

## Develop

```sh
bun install
bun run dev      # http://localhost:5173
bun run build    # dist/
bun run preview  # serves dist/
```

Vite, React, Tailwind and framer-motion. Accent colours, type and radii come from the keychain's
`theme/tokens.css`; the surfaces are near black (see `src/index.css`). The Starknet logos under `src/assets/` are the brand kit
files as shipped; do not recolour or recompose them.

## Content

- `src/games.ts`: the games in the hero. Four are live on Starknet, four show what could come
  next. Videos are YouTube trailers for now; they will be replaced with our own renders.
- `src/components/Warning.tsx`: the status notice, the same sentences as the docs home.
- `public/media/`: the six keychain teasers behind the feature list.
- `public/privacy/`, `public/terms/`: the legal pages, served as they are.

## Deploy

`.github/workflows/pages.yml` builds on every pull request and publishes `dist/` to GitHub Pages
from `main`. Pages must be set to deploy from GitHub Actions (Settings > Pages > Source).
