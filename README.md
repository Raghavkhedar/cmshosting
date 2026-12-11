# Seven Stories Web

A content website for Seven Stories with an editable destination page, built with [Payload CMS](https://payloadcms.com) and [Next.js](https://nextjs.org). Based on the official [Payload Website Template](https://github.com/payloadcms/payload/tree/3.x/templates/website).

## Stack

- Payload 3 (admin panel and API) and Next.js 16 (App Router), in one app
- SQLite database
- React 19, TypeScript, Tailwind CSS 4

## Getting started

Requires Node.js 22, 24 or 26 (exact ranges in `package.json`).

```bash
cp .env.example .env   # then replace the secret placeholders
npm install
npm run dev
```

Open <http://localhost:3000/admin> and create the first admin user.

The database and uploaded media (`public/media/`) are not in git, so a fresh clone starts with no content.

> **Warning:** the "seed database" button in the admin panel deletes existing content and creates a demo user with the password `password`. Never use it on real data or a public deployment.

## Destination page blocks

Add these to a page's layout in the admin panel:

| Block | Section |
| --- | --- |
| `DestinationHero` | Hero |
| `DestinationIntro` | Introduction |
| `DestinationNav` | "On this page" bar |
| `DestinationRegions` | Regions |
| `DestinationPlan` | Ways to plan |
| `DestinationFaqs` | FAQs |
| `DestinationTalk` | Closing banner |

Each lives in `src/blocks/<Name>/`, with `config.ts` defining its fields.

## Project layout

```
src/
  app/            Next.js routes: website and Payload admin
  blocks/         Page layout blocks
  collections/    Pages, Posts, Media, Categories, Users
  Header/ Footer/ Global navigation
  payload.config.ts
```

## Scripts

| Command | Does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Production build and serve |
| `npm run lint` | Lint |
| `npm run generate:types` | Regenerate Payload types after changing fields |
| `npm run generate:importmap` | Regenerate the admin import map after adding admin components |
| `npm test` | Integration and end-to-end tests |

## Deployment

Not set up yet. `Dockerfile` and `docker-compose.yml` are unchanged from the template (the compose file still expects MongoDB) and need updating first.
