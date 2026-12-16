# Aravind C — Cinematic Portfolio

A MERN portfolio directed like a film: WebGL title sequence, GSAP scroll choreography, smooth scrolling and page transitions.

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 19 · Vite · Tailwind CSS v4 · React Router |
| Motion | GSAP 3 (ScrollTrigger, SplitText) · @gsap/react · Lenis smooth scroll |
| WebGL | Three.js · @react-three/fiber (custom GLSL shader in the hero) |
| Backend | Node.js · Express · Mongoose · zod · helmet · express-rate-limit |
| Database | MongoDB |

## Run locally

```bash
npm run install:all          # root + server + client deps
cp server/.env.example server/.env   # then edit values
npm run seed --prefix server # load content into MongoDB
npm run dev                  # API on :5000, site on :5173
```

The site still works with the API offline — it falls back to the bundled content.

## Editing content

All text lives in `client/src/data/content.js`. Edit it, then run `npm run seed --prefix server` to push it to MongoDB.
To use a real screenshot for a project, set its `image` field (e.g. `/projects/makoto.jpg` placed in `client/public/projects/`).

## API

| Method | Route | Notes |
|---|---|---|
| GET | `/api/health` | status + DB state |
| GET | `/api/projects`, `/api/projects/:slug` | |
| GET | `/api/experience`, `/api/skills` | |
| POST | `/api/contact` | validated, rate-limited (5 / 15 min), honeypot |
| GET | `/api/admin/messages` | `Authorization: Bearer <ADMIN_TOKEN>` |
| POST / PUT / DELETE | `/api/admin/projects[/:slug]` | `Authorization: Bearer <ADMIN_TOKEN>` |

## Structure

```
client/src
  context/     SmoothScroll (Lenis) · Content (API + fallback) · Transition (page wipe) · Intro
  components/  Preloader · Cursor · Nav · Poster · Magnetic · TransitionLink
  sections/    Hero · About · Skills · Projects · Experience · Contact
  three/       HeroCanvas (GLSL smoke shader, lazy-loaded)
  pages/       Home · ProjectPage · NotFound
server/src
  models/ · routes/ · middleware/ · config/ · seed.js
```

## Hosting

**GitHub Pages (static, live):** every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds the client with
`VITE_STATIC=true` and `VITE_BASE=/<repo-name>/`. In static mode the site uses the bundled content and the contact form opens the
visitor's email app. One-time setup: repo **Settings → Pages → Source: GitHub Actions**.

**Full stack (optional):** `vercel.json` + `api/index.js` run the Express API as a Vercel serverless function alongside the site.
Set `MONGO_URI` and `ADMIN_TOKEN` in the Vercel project's environment variables.
