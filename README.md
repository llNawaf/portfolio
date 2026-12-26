# Nawaf Almatrafi

Personal portfolio: IT student focused on Cloud Security and DevSecOps.

**Live site:** https://nawafalmatrafi.vercel.app

Single page in English and Arabic (right-to-left), with light and dark themes. It covers certifications, projects and skills.

## Stack

Next.js 16 (App Router, static output) · React 19 · TypeScript · Tailwind CSS 4 · next-intl · next-themes · Motion. Hosted on Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /en)
npm run lint       # type check
npm run build && npm start
npm run cv         # print scripts/cv/cv.html to the CV PDF, and its picture for the viewer
```

## Editing content

All text lives in `src/content/site.ts`. Each field has an `en` and an `ar` value, and a plain string is used for both (product names, for example).

| What | Where |
| --- | --- |
| Name, headline, hero cards, links | `profile` in `src/content/site.ts` |
| About, skills, certifications, projects | `src/content/site.ts` |
| CV, on the site and as PDF | `scripts/cv/cv.html`, then `npm run cv` |
| Buttons and menu labels | `messages/en.json`, `messages/ar.json` |
| Project screenshots | `src/assets/projects/` |
| Certificate images | `src/assets/certificates/` |
| Technology logos | `src/components/logos.ts` |
| Colours and fonts | `src/app/globals.css`, `src/app/[locale]/layout.tsx` |

- Projects appear in the order of the `projects` array, and the first one is shown large.
- Before adding a certificate image, remove candidate IDs, verification codes and QR codes.
- The CV has one source, `scripts/cv/cv.html`. `npm run cv` (macOS with Chrome) writes `public/files/Nawaf-Almatrafi-CV.pdf` and draws the viewer's page from that PDF, so both languages show and download the same document. For a PDF made elsewhere, replace the file and run `npm run cv -- --keep-pdf`.

## Structure

```
src/app/[locale]/        layout (fonts, metadata, theme), page, social preview images
src/components/sections  one file per section
src/components/devices   laptop, phone, terminal and pipeline mock-ups
src/proxy.ts             locale detection and redirect
```

## Deployment

Vercel builds `main` on every push. The site address used for canonical links and the sitemap comes from Vercel's production domain, or from `NEXT_PUBLIC_SITE_URL` if set.

## Credits

Technology logos come from [Simple Icons](https://simpleicons.org) (CC0 1.0) and [Devicon](https://devicon.dev) (MIT, for the AWS and Oracle marks). The marks are trademarks of their owners and are used only to name the technologies. The fonts are Plus Jakarta Sans, Playfair Display and Readex Pro (SIL Open Font License), served through `next/font`.
