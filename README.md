# Sopno Sui Youth Foundation

This repository contains a **local development preview** of the bilingual foundation website and content editor. The preview uses Node.js 24 and SQLite, with no third-party packages or paid services.

**Do not deploy this preview or enter real personal information.** The editor has no authentication or permission enforcement. The requested production administration system remains unfinished.

## Run locally

For a browser preview without a server, open `SSYF-Website-Preview.html` from the project folder. It contains demo data and the website assets. Its local editor uses browser storage and does not share data with the SQLite application. Rebuild it with `node build-preview.mjs` after changing the interface.

Install Node.js 24 or later if it is not already available. From the project directory run

~~~powershell
npm start
~~~

Open http://127.0.0.1:3000 for the site and http://127.0.0.1:3000/admin for the local editor. The first run creates `data/ssyf.sqlite` and inserts clearly marked demo entries. Later runs preserve edits and deletions. The editor is intended for local sample content only.

If npm is unavailable, run `node server.mjs` directly. Copy `.env.example` to `.env` to configure the port when using `npm start`. Environment variables can also be set in the shell. `SITE_URL` is optional and should be set only after the official origin is chosen.

## Checks

~~~powershell
npm test
npm run check
~~~

Alternatively run `node --test` and `node --check public/app.js`. Tests use a temporary in-memory database.

## Editing the preview

Open the local content editor from the footer. Create an entry, select its type and status, enter a URL slug and both language versions, then save. Existing entries can be edited or deleted. Media references can be attached by URL. The `home` page entry controls the hero text and optional cover image. The `identity` setting controls the organization name and `footer` setting summary and body control footer text. Social entries use their body for the destination URL.

The official `logo.jpg` is used unchanged in the header, footer and editor. Brand color tokens are defined in `public/style.css`.

The donation page displays manual instructions from donation entries. Online payments are unconfigured. Contact submissions are stored in the local database and can be managed in the editor. Use fictional test data only.

## Project status

See [architecture](docs/ARCHITECTURE.md), [database](docs/DATABASE.md), [testing](docs/TESTING.md) and [owner checklist](docs/OWNER_CONTENT_CHECKLIST.md). The [production readiness note](docs/SECURITY.md) describes the outstanding access-control work. Deployment and handover are not complete.
