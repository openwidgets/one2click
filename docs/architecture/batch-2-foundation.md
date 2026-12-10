# Batch 2 — Foundation

## Decisions

- pnpm workspace monorepo
- Node.js 22 LTS baseline
- TypeScript strict mode
- Next.js customer and admin applications
- NestJS API with versioned REST prefix
- PostgreSQL and Redis local services through Docker Compose
- GitHub Actions validation pipeline
- Modular backend with independently runnable worker processes planned for later batches

## Local prerequisites

- Node.js 22.14 or newer
- pnpm 10.6 or newer
- Docker Engine / Docker Desktop with Compose

## Local setup

1. Copy `.env.example` to `.env`.
2. Install dependencies with `pnpm install`.
3. Start local dependencies with `pnpm dev:infra`.
4. Start the customer app, admin app and API with `pnpm dev`.

Customer app: http://localhost:3000  
Admin app: http://localhost:3001  
API health: http://localhost:4000/api/v1/health

The database schema, migrations, authentication, tenant model and production secrets management are intentionally implemented in subsequent batches.

## Verification boundary

The GitHub scaffold is not considered production-ready merely because the files exist. A clean dependency install, formatting check, typecheck, application builds and local health check must pass before this batch is accepted.
