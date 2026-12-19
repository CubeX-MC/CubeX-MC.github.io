# CubeX Research Institute Website

The [CubeX Research Institute website](https://cubexmc.org) is built with Astro and documents our Minecraft servers, projects, and community.

## Local development

You'll need Git and Node.js **22.12.0 or newer** (with npm).

```sh
git clone https://github.com/CubeX-MC/CubeX-MC.github.io.git
cd CubeX-MC.github.io
npm ci
npm run dev
```

Open <http://localhost:4321>. If you've already cloned the repository, run `npm ci` and `npm run dev` from the repository root.

To build and preview the production site locally:

```sh
npm run build    # Generate static files in dist/
npm run preview  # Preview the built site locally
```

## Project structure

- `src/pages/`: Page routes. English routes live under `src/pages/en/`.
- `src/views/` and `src/components/`: Shared views and components. The Chinese and English versions of the home page and server archive share the same views.
- `src/data/` and `src/i18n/`: Site data, locale routing, and English translations of server information.
- `public/`: Images and other static assets.
