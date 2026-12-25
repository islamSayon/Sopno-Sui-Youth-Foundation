# Architecture and development plan

## Workspace findings

The initial workspace contained the master brief and `logo.jpg`. The supplied logo is retained. Sampled colors include blue `#0e9de1` and red `#ea4a4a`.

## Current implementation

One local Node HTTP application serves the browser interface, JSON content endpoints and SQLite data. The public site reads published content. The local editor writes entries, translations, media references and message states. The browser manages language and theme preferences. The app listens on the loopback address.

The available Node 24 runtime included SQLite, while npm and Node were absent from the shell's PATH. This enabled a dependency-free local preview. Next.js and Supabase remain the preferred production direction in the brief and have not been installed or configured.

## Structure

- `server.mjs` serves pages, metadata and local data endpoints.
- `db.mjs` contains content persistence and publication queries.
- `migrations/` contains the database schema changes.
- `seed.mjs` creates editable demo content once.
- `public/` contains the responsive interface, styles and original illustrative artwork.
- `tests/` contains automated functional tests.
- `docs/` records the project decisions and remaining work.

## Production direction

The proposed production architecture is a Next.js App Router application with TypeScript, reusable components and a PostgreSQL database through Supabase. The brief's intended administration model includes Supabase Auth, a Main Admin and Sub Admins with module and action permissions. Production authentication, permission enforcement and database policies need separate qualified implementation and review before deployment. The current editor does not provide them.

Supabase Storage is the proposed media service. No account has been created. A production migration should preserve the content and translation model while adding the administration, audit and transaction entities described in the database plan.

## Phases

1. **Inspection and plan** — completed for the local workspace.
2. **Design system and public pages** — local preview implemented, including responsive layout, bilingual controls and theme preferences.
3. **Database and editor** — local SQLite migrations, content CRUD, publication states and media URL references implemented.
4. **Contact and donation information** — local message storage and manual donation content supported. No gateway is connected.
5. **Production administration** — pending authentication, permission-controlled administration, audit history and production media handling.
6. **External integrations** — pending owner decisions on hosting, storage, email, payment provider and optional Meta integration.
7. **Acceptance and handover** — local functional tests pass. Production acceptance, accessibility review and deployment remain pending.

## External accounts and costs

The owner should decide on the domain and hosting provider before deployment. Supabase requires a project account and may have usage limits or charges. Storage, backups and email delivery can also incur costs. Payment gateways require merchant onboarding, approval and potentially transaction fees. A live Facebook feed requires an eligible Meta application and permissions. Manual social links can be maintained without a feed. No purchases, subscriptions or registrations have been made.
