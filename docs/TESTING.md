# Testing

Run `node --test` or `npm test` for the functional suite. It covers content creation, translation, publication, deletion, one-time demo seeding, scheduled visibility, local HTTP CRUD, media references, contact message state changes and sitemap output.

Run `node --check server.mjs`, `node --check db.mjs`, `node --check seed.mjs` and `node --check public/app.js` for syntax checks.

Browser-based responsive and accessibility acceptance, production authentication and permission testing, database policy validation and deployment checks remain outstanding.
