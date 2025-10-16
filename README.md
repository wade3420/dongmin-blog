# dongmin-blog

This repository contains the early bootstrap for the **Dongmin Blog** automation project. The goal is to provide a pnpm based monorepo that hosts a Next.js front-end application and an Express API that will eventually power an automated publishing workflow.

## Structure

```
apps/
  api/   # Express + Prisma backend skeleton
  web/   # Next.js App Router frontend bootstrap
packages/
  config/  # Shared TypeScript and linting presets
```

## Getting started

1. Install dependencies using pnpm (recommended version defined in `package.json`).
2. Copy `.env.example` to `.env` in `apps/api` and configure the API defaults.
3. Run the development servers:

```bash
pnpm install
pnpm dev:api
pnpm dev:web
```

The current implementation exposes placeholder responses and UI copies. They serve as a scaffold for future automation steps such as content authoring, admin dashboards, and deployment pipelines.
