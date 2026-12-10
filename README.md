# one2Click

Your Business. Automated in One Click.

one2Click is an India-first, curated automation SaaS for small and medium businesses. Customers activate ready-made, supported automation products; they do not build workflows or write code.

## Product principles

- Customers buy business outcomes, not workflow-building tools.
- Automations are published, versioned templates maintained by one2Click.
- The execution engine is proprietary to one2Click.
- Customer configuration is validated data, never executable code.
- Tenant isolation, auditability, idempotency and safe recovery are foundational requirements.
- Integrations use official, supported provider APIs.

## Repository status

Batch 2 — repository and development environment.

This repository is being established as a TypeScript monorepo. The initial implementation uses a modular backend with separately runnable worker processes. It does not use n8n, Make, Zapier or another third-party workflow engine as its execution foundation.

## Planned applications and packages

- `apps/web` — customer application
- `apps/admin` — internal administration application
- `apps/api` — NestJS application API
- `services/*` — execution, scheduler and webhook processes
- `packages/*` — shared types, database, runtime and SDK packages
- `integrations/*` — provider adapters
- `templates/*` — approved, versioned automation products

## Local development

The setup instructions will be added as the development environment is committed. Do not place production credentials or real customer data in local configuration.

## Documentation

- [Master specification](./MASTER_SPEC.md)
- Architecture decisions: `docs/decisions/`
- Architecture documentation: `docs/architecture/`

## Security

Report security issues privately to the repository maintainers. Do not publish credentials, tokens, customer data or exploitable vulnerability details in public issues.
