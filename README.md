# Adrian Benedicto, portfolio

A single-page React portfolio with a paper-and-sticky-note look: a washi-tape ticker, hand-drawn annotations, six featured projects, photo galleries for projects without a public site, and a contribution heatmap pulled live from GitHub.

Stack: React 19, Vite, TypeScript, plain CSS, self-hosted fonts. The only server code is one Vercel function, `api/github.ts`.

## Run locally

Requires Node 20.19+ (Node 22 recommended).

```bash
npm install
cp .env.example .env.local
# add a GitHub token to .env.local, then:
npm run dev
```

- `npm run dev` serves the site and mirrors `/api/github` through a small Vite middleware, so the live card works without the Vercel CLI.
- Without `GITHUB_TOKEN`, the page still renders; the GitHub card shows its fallback note.
- `npm run build` type-checks and builds to `dist/`.
- `npm run preview` serves the static build (no API; GitHub card falls back).
- `npm run lint` runs oxlint.

### Token

Create a fine-grained personal access token with read-only access to public data (a classic token with `read:user` also works) and put it in `.env.local`:

```dotenv
GITHUB_TOKEN=github_pat_...
GITHUB_LOGIN=Elliot-fsc2
```

`GITHUB_TOKEN` is read only on the server. It is never exposed through Vite (`VITE_` prefix is not used) and `.env*` files are gitignored. The API requests and returns only the public contribution calendar; repository names, counts, descriptions and private repos are never requested.

## Deploy to Vercel

1. Push this folder to a GitHub repo (for example `Elliot-fsc2/portfolio`).
2. In Vercel, **Add New → Project** and import the repo. Vite is detected automatically: build `npm run build`, output `dist`.
3. Add `GITHUB_TOKEN` under **Settings → Environment Variables** for Production, Preview and Development. `GITHUB_LOGIN` is optional and defaults to `Elliot-fsc2`.
4. Deploy. `api/github.ts` becomes `/api/github`; it caches responses for one hour with stale-while-revalidate.
5. After the first deploy, replace the relative `/og.png` URLs in `index.html` with the full deployed URL (`https://your-domain/og.png`).

## Projects and galleries

Project cards never link to repositories.

- **Live websites:** Soul Sips Lounge, DRDI and BSP link straight to their production sites in a new tab.
- **Photo galleries:** Aquawood, NCST-LMS and NCST Blood Donation open an accessible photo gallery dialog instead. The photos live in `public/gallery/` and were captured from the local apps:
  - Aquawood: `aquawoods.test`
  - NCST-LMS: `lms.test` (login, admin, teacher and student views)
  - NCST Blood Donation: `nbd.test` (public form, admin donor views, staff queue board)

No repository names, counts, listings or repository links appear anywhere on the site. The GitHub card shows only the contribution calendar and links to the GitHub profile. If a repo is confidential, set it to private on GitHub itself; the portfolio cannot hide repos from the GitHub profile.

## Editing content

- **Profile, company, email, Facebook, GitHub handle, hero copy, ticker words:** `src/App.tsx` (`PROFILE`, `TAPE_ITEMS`, `Hero`).
- **Featured projects:** `src/data/projects.ts`. Each entry takes `title`, `blurb`, `stack`, `year`, `color`, `tilt`, plus either a `url` (renders a link) or a `gallery` array of `{ src, alt, caption }` (renders a gallery button). `key` is only the React key.
- **Gallery dialog:** `src/GalleryDialog.tsx` (native `<dialog>`, arrow keys, thumbnails, Esc and backdrop close, focus return).
- **GitHub query / filtering:** `api/github.ts`.
- **Design tokens and all layout:** `src/styles.css`.
- **Metadata / social preview:** `index.html`, `public/og.png`.

The "calm mode" switch in the header stops the ticker, straightens sticky notes and hides doodles. It is saved in `localStorage` under `adrian-portfolio-calm`; `prefers-reduced-motion` is respected separately.

## Not included yet

Experience timeline, testimonials and a personal photo scrapbook are left out until there is real content for them.
