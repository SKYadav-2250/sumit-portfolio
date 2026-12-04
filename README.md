# Sumit Kumar Yadav — Portfolio

A product-focused portfolio for a full-stack engineer working across Flutter,
Node.js, and industrial systems.

## Stack

- React 19 + Vite
- React Router
- Tailwind CSS
- Geist / Geist Mono

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Structure

```
src/
  components/
    home/          Home page sections
    layout/        Header and footer
    ui/            Buttons, containers, meta sheet, project visuals
  data/
    projects.js    Case study content
    site.js        Profile, experience, education, toolkit
  hooks/           Document metadata
  pages/           Home, case study, 404
```

## Editing content

All copy lives in `src/data`:

- `site.js` — name, email, social links, availability, experience, education,
  toolkit.
- `projects.js` — the work index and case study pages. Each project has a
  `sections` object for overview, problem, constraints, build, decisions,
  outcome, and reflection.

## Adding real product screenshots

Project covers currently use designed schematic plates. To replace a plate with
a real screenshot:

1. Put the image in `public/work/<slug>/`, for example
   `public/work/pcs/cover.jpg`.
2. Set `cover` in `src/data/projects.js`, for example
   `cover: "/work/pcs/cover.jpg"`.
3. Optionally add more images to the project's `gallery` array:

```js
gallery: [
  {
    src: "/work/pcs/dashboard.jpg",
    alt: "Live telemetry dashboard",
    caption: "Operator view with alarms and trends.",
  },
],
```

Use 2x captures (at least 1600px wide) and avoid customer names, IP addresses,
or other sensitive data in industrial screenshots.

## Deployment

The site is a single-page app. `vercel.json` and `public/_redirects` include the
rewrite rules needed for Vercel and Netlify. Deploy the output of `npm run
build` (`dist/`).

## Notes

- Motion respects `prefers-reduced-motion`.
- The site uses real semantic landmarks, a skip link, visible focus states, and
  keyboard-friendly navigation.
- Update `index.html` metadata and the title in `useDocumentMeta` calls if the
  positioning changes.
- After the site has a domain, change the `og:image` and `twitter:image` values
  in `index.html` from `/og.png` to the full absolute URL (for example
  `https://example.com/og.png`). Social previews require absolute image URLs.
