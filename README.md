# Rejuve Aesthetic Clinic

Static clinic site. Page templates, treatment content and clinic information live in `build.mjs`. Styles and imagery live in `public/`.

Run `node build.mjs` from the project root with Node.js 22 or later. The generated site is in `dist/`. Use a static server with extensionless routing for local preview. Cloudflare Pages serves `/services` from `services.html` and each treatment route from its corresponding HTML file.

## Cloudflare Pages deployment

Import the GitHub repository in Cloudflare Workers & Pages using the Pages Git integration. Use the following settings.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | `node build.mjs` |
| Build output directory | `dist` |

Pages assigns a `pages.dev` URL. Add the client’s chosen domain to the same Pages project when it is registered.

The consultation page links to the clinic phone and email. Online form delivery would require a separately configured service.
