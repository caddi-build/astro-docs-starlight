# astro-docs-starlight

A Caddi starter — an Astro Starlight documentation site with sidebars,
built-in search, content collections, and the Pinpoints feedback widget
pre-wired (via Starlight's `head` config).

## Get started

This template is meant to be scaffolded by Caddi:

```bash
caddi init --template=astro-docs-starlight
```

That command:

- Clones this repo into a new GitHub repo on your connected org
- Creates `main`, `staging`, `dev` branches
- Wires up a Vercel project with the right env vars
- Triggers a first deploy
- Drops the Pinpoints widget on the staging URL so you can test it

## Local dev

```bash
pnpm install
pnpm dev
# → http://localhost:4321
```

## What's in the box

- **Starlight** — sidebar nav, search, dark/light, responsive
- **Content collections** — docs in `src/content/docs/**.{md,mdx}`
- **Pinpoints widget** loaded conditionally per environment (see
  `astro.config.mjs > integrations[].head`)
- **`@caddi/forms-sdk`** — `contact` form endpoint pre-registered
- **AGENTS.md** — your AI agent reads this and uses the `caddi` CLI

## Configure

| File                           | Purpose                                               |
| ------------------------------ | ----------------------------------------------------- |
| `caddi.json`                   | Workspace, env mapping, Pinpoints flags               |
| `AGENTS.md`                    | The contract your AI follows when shipping this site  |
| `.env.example`                 | Document what env vars the site needs                 |
| `astro.config.mjs`             | Starlight config: sidebar, social links, head scripts |
| `src/content/docs/**.{md,mdx}` | Your docs content                                     |

## Deploy

```bash
caddi deploy                 # push current branch, deploy to its env
caddi env set KEY value      # set an env var on the active env
caddi promote staging prod   # promote a deploy through environments
caddi domains add acme.com   # attach a custom domain
```

See `caddi --help` for the full list.
