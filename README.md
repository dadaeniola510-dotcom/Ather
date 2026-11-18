# Aether ✨ Premium Smart-Home Website

A fast, responsive marketing website for **Aether**, a premium smart-home integrator concept, designed and built by **Eniola** (freelance web designer & software engineer).

## Highlights

- 🏠 Animated 3D architectural hero (React Three Fiber) with a scroll-aware camera
- 🛋️ Room explorer and a scene simulator with a "Movie Night" consultation CTA
- 📱 Fully responsive. Phones and devices without WebGL get a lightweight animated CSS scene instead
- 🧩 Project showcase, package cards, FAQ accordion and a consultation form UI
- ♿ Respects reduced-motion settings

## Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Three.js / React Three Fiber · Framer Motion · Netlify

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

Requires Node.js 18.17+.

## Deploy

The repo includes a `netlify.toml`. Import it into Netlify (or run `npx netlify deploy --prod --build`) and it deploys automatically.

## Project structure

- `app/page.tsx`: the full single-page experience
- `app/globals.css`: design tokens and responsive styles
- `components/HomeScene.tsx`: the procedural 3D scene
- `app/layout.tsx`: metadata and root layout

> Aether is a concept brand. Business details, testimonials and the contact form are sample content.

## Author

**Eniola**: Freelance Web Designer & Software Engineer, Denmark
GitHub: [@dadaeniola510-dotcom](https://github.com/dadaeniola510-dotcom)
