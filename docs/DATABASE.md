# Database design

## Current local schema

| Table | Purpose | Relationship |
| --- | --- | --- |
| `entries` | Shared content identity, kind, slug, status, dates, category and order | Parent of translations and media |
| `translations` | English and Bangla title, summary and body | One row per entry and language |
| `media` | Image or video URL, bilingual alt text and order | Optional reference to an entry |
| `messages` | Local contact submissions and workflow state | Independent |
| `app_meta` | Migration and seed markers | Independent |

Entry kinds include page, project, activity, team, news, gallery, donation, social and setting. A kind and slug uniquely identify an entry. Translation rows are removed with their parent; media references are detached. Content is stored in the database, including demo entries. Binary media is not stored in database rows.

Scheduled content is included in public queries after its UTC publication time. No background worker is required for visibility in this preview. Content is fetched on page load.

## Proposed production entities

PostgreSQL would retain the content and translation relationships. Additional planned entities include administrator profiles, permissions and user-permission assignments, activity logs, storage objects and donation transactions. Gallery categories or albums can become separate related tables when the owner needs multi-album collections. These production entities are not implemented in the local schema.
