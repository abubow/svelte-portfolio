# Svelte portfolio

This portfolio uses SvelteKit, Tailwind CSS and daisyUI. The profile and quantum projects live in the repository. The web project archive and blog use the same public Hygraph content locally and in production.

## Local development

Use Node.js 22.17 or newer on the 22.x line, or Node.js 24 or newer. The project pins pnpm in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. Internet access is needed for the CMS and images. The contact form uses the public EmailJS configuration in `src/routes/contact/+page.svelte`. Submitting it can send a real email, including during local development.

## Verification

```sh
pnpm check
pnpm lint
pnpm test
pnpm audit
pnpm outdated
pnpm build
pnpm preview
```

Use `pnpm format` to apply the project's formatting. The production build uses the automatic SvelteKit adapter. The local preview can serve the build without a deployment provider.

## Content

- `src/lib/graphQl.js` and `src/lib/graphQlQueries.js` contain the public CMS endpoint and queries.
- `src/lib/server/markdown.js` converts Markdown to sanitized HTML before the content reaches the browser.
- `src/lib/server/projects.js` combines the three quantum projects with the existing Hygraph projects. The compiler figures come from the [routing benchmark](https://gitlab.com/smainc/quantum-compiler/-/blob/main/docs/benchmark-report.md).
- `src/lib/contact.js` supplies the shared contact email.
- `/rss.xml` and `/sitemap.xml` use the published site URL from Hygraph.
