# GitHub automation

The CI workflow runs syntax checks, functional tests and the portable preview build on pushes to `main` and pull requests targeting `main`. It does not deploy a live website.

GitHub Actions availability and usage charges depend on the repository visibility, account plan and billing settings. Review those settings before enabling hosted automation. No paid hosting or subscriptions have been configured.

Live deployment requires an owner-selected hosting target and the production application work described in the architecture plan. The local SQLite editor is not ready for public deployment.

The generated `SSYF-Website-Preview.html` is a portable demo. Run `node build-preview.mjs` to regenerate it after changing the interface.

The same build writes `docs/index.html` for GitHub Pages. In the repository's Settings → Pages, select Deploy from a branch, then `main` and `/docs`. Pages serves the static demo with sample content. The Node.js server, SQLite database, and local editor persistence require a separate local environment.
