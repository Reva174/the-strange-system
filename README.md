# The Strange System

An experimental field station for impossible phenomena. **Everything is functioning. Nothing is normal.**

## Run locally

Requires Node.js 20.19+ (or 22.12+).

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, then inspect it locally with `npm run preview`.

## What lives inside

- **Memory Lab** blends two fictional memories into a filed anomaly.
- **Reality Scanner** classifies a freshly discovered breach.
- **Signal Room** tunes an unstable station and can generate opt-in ambient tones.
- **Oddity Lab** contains five small instruments for making improbable things.
- **Archive** stores saved discoveries in this browser's local storage.
- **About** contains the institution's suspiciously incomplete documentation.

The experience uses React, TypeScript, Vite, Tailwind CSS, Framer Motion, Zustand and Lucide. No backend or external API is used; generated content is local and fictional. Audio is opt-in. Saved discoveries stay in the current browser.

## Deployment

Live site: <https://the-strange-system.vercel.app>

Source: <https://github.com/Reva174/the-strange-system>

The project is configured for Vercel. `vercel.json` sends direct requests for nested paths to the Vite entry point so client-side routes continue to work after refresh. The build command is `npm run build` and the output directory is `dist`.
