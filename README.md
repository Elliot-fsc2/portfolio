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

## Deployment

Live at **https://iamadrian.site** (Vercel project `adrian-portfolio`, team `benedictoadrian-4854s-projects`).

- **Deploy:** from this folder, `npx vercel deploy --prod`. Vercel builds `npm run build` and deploys `dist` plus `api/github.ts` as `/api/github` (cached for one hour with stale-while-revalidate).
- **Environment:** `GITHUB_TOKEN` is stored as a Vercel Secret for Production, Preview and Development. `GITHUB_LOGIN` is optional and defaults to `Elliot-fsc2`.
- **Domains:** `iamadrian.site` is primary; `www.iamadrian.site` 308-redirects to it. DNS is on Namecheap BasicDNS and needs these records at the registrar:
  - `A` on host `@` → `216.198.79.1`
  - `A` on host `@` → `64.29.17.1`
  - `CNAME` on host `www` → `125fb5cc9ca450a1.vercel-dns-017.com`
- **Metadata:** canonical, `og:url`, `og:image` and `twitter:image` in `index.html` point at `https://iamadrian.site`.
- **GitHub auto-deploys:** the project is connected to `https://github.com/Elliot-fsc2/portfolio`. Pushes to `main` deploy to production automatically; other branches and pull requests get preview deployments.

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
