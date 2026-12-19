# Nawaf Almatrafi — portfolio

Bilingual (English and Arabic) single-page portfolio. Next.js 16, React 19, Tailwind CSS 4, Motion, next-intl and next-themes.

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en
npm run build && npm start
```

## Editing content

| What | Where |
| --- | --- |
| Name, intro, links, email, résumé link | `src/content/site.ts` → `profile` |
| Section headings | `src/content/site.ts` → `sections` |
| Skills, certifications, projects, experience, education | `src/content/site.ts` |
| Buttons and menu words | `messages/en.json`, `messages/ar.json` |
| Project screenshots | `src/assets/projects/` |
| Colours and fonts | `src/app/globals.css`, `src/app/[locale]/layout.tsx` |

Every text field has an `en` and an `ar` value. A plain string is used for both (product names, for example).

- To show the résumé button, put the PDF in `public/` and set `profile.resumeUrl`.
- `learning` in `site.ts` holds courses and learning paths; the section appears once it has entries.
- Reorder `projects` to change the order on the page. The first one is shown large.

## Structure

```
src/app/[locale]/       layout (fonts, metadata, theme) and the page
src/components/sections one file per section
src/components/devices  laptop, phone, terminal and pipeline mock-ups
src/proxy.ts            locale detection and redirect
```

Light mode is the default. Motion respects the visitor's reduced-motion setting.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the public address (used for canonical links, `hreflang` and the sitemap). Vercel works with no other configuration.
