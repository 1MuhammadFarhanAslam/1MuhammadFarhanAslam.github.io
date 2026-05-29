# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
yarn
```

## Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.

## Free Hosting

Recommended:

1. GitHub Pages if you want your portfolio to live directly from your GitHub repository.
2. Cloudflare Pages if you want a slightly more flexible static hosting setup.

For GitHub Pages:

1. Push this repository to GitHub.
2. Keep the default branch as `main`.
3. In repository settings, open `Pages`.
4. Set `Source` to `GitHub Actions`.
5. Push to `main` and the workflow at `.github/workflows/deploy-pages.yml` will publish the site.

This project automatically adjusts the Docusaurus `url` and `baseUrl` during the GitHub Actions build, so it works for both:

1. `https://<username>.github.io`
2. `https://<username>.github.io/<repository>`

For Cloudflare Pages:

1. Connect the repository.
2. Set the build command to `npm run build`.
3. Set the output directory to `frontend/build`.
