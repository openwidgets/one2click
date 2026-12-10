# one2Click Master Specification

## 1. Product

one2Click is an India-first, curated B2B automation SaaS for SMEs, with an eventual global market. Customers select ready-made automation products, connect supported business applications, complete guided setup and activate. Customers do not build workflows, edit nodes, write code or provide executable scripts.

**Product promise:** Your Business. Automated in One Click.

The platform owns and operates its proprietary automation execution engine. n8n, Make, Zapier and similar workflow engines are not the execution foundation.

## 2. Product principles

- Sell business outcomes, not workflow-building tools.
- Start with a small catalogue of repeatable, validated automation products.
- Validate willingness to pay and provider access before committing a template to launch.
- Keep customer configuration declarative, typed and validated; never execute customer-supplied code.
- Prefer official provider APIs and documented integration methods.
- Use deterministic business rules for consequential actions; use AI only for constrained interpretation or extraction.
- Require human review for ambiguous or high-impact operations.

## 3. Initial automation candidates

1. **WhatsApp enquiry and appointment assistant:** for clinics and appointment-based businesses. Receives enquiries, checks real calendar availability, offers slots, books selected slots, sends confirmations and reminders, and escalates exceptions.
2. **WhatsApp order processing:** for distributors and wholesalers. Captures orders, validates product/customer information, checks stock and routes unusual or ambiguous cases for approval.
3. **Invoice data extraction and processing:** for SMEs and finance teams. Extracts invoice fields, validates data, flags uncertainty and sends approved information to supported accounting systems.

These are candidates, not validated market facts. Replace any candidate that fails customer discovery, paid-pilot, API-access, compliance or reliability checks.

## 4. Architecture

Start with a modular monolith and independently runnable worker processes. Keep the control plane logically separate from the execution plane.

### Control plane
- Authentication, sessions, organisations and memberships
- Roles and authorisation
- Template catalogue, versions and publication
- Automation configuration and activation
- Integration connections and credential lifecycle
- Plans, subscriptions, entitlements and usage
- Customer notifications, support and administration

### Execution plane
- Webhook/event ingress and validation
- Tenant and automation resolution
- Idempotent execution creation
- Queueing and worker dispatch
- Version-pinned template runtime
- Deterministic rules and integration adapters
- State persistence, scheduling, retries and dead-letter handling
- Audit records, usage metering and observability

### Initial technology baseline
- TypeScript throughout
- Next.js and React for customer and admin web apps
- NestJS for versioned REST APIs
- PostgreSQL for durable business and execution data
- Prisma for database access and migrations
- Redis and BullMQ for background jobs
- Proprietary TypeScript template runtime
- Docker for local and deployment consistency
- GitHub Actions for CI
- Managed secrets/KMS for encryption keys
- Sentry or equivalent for error monitoring

Use a modular monolith initially. Do not prematurely split every domain into a microservice.

## 5. Execution engine

Core components:
- Trigger manager
- Event validator and router
- Job and queue managers
- Template runtime
- Rules engine
- Integration manager and provider adapters
- Scheduler
- State manager
- Retry manager
- Dead-letter handling
- Notification manager
- Usage meter
- Monitoring and audit facilities

Reliability requirements:
- Assume at-least-once event/job delivery.
- Give every execution a unique execution ID and correlation ID.
- Use action-level idempotency keys to prevent duplicate side effects.
- Persist state for crash and restart recovery.
- Use bounded exponential backoff with jitter for retryable failures.
- Classify permanent and retryable errors.
- Apply timeouts, rate limits and concurrency controls.
- Revalidate tenant membership, automation state and entitlements inside workers.
- Make replay explicit and audited; do not blindly repeat external side effects.
- Record provider responses and action outcomes without logging secrets or unnecessary personal data.

## 6. Template model and lifecycle

Each template contains a stable ID, name, description, target segment, supported regions/languages, triggers, typed steps, integration requirements/scopes, configuration schema, validation, pricing/usage rules, failure/recovery behaviour, retention requirements, help content and immutable version.

Lifecycle: Draft → Internal Test → Security/Integration Review → Approved → Published → Deprecated → Retired.

Each activation pins an immutable template version. New releases must not silently change existing customer behaviour. Provide explicit migration and rollback procedures.

Customer setup uses guided forms, not a workflow editor.

## 7. Integrations

Initial provider candidates:
- WhatsApp Business Platform
- Google Calendar and Microsoft Calendar
- Gmail and Outlook
- Transactional email and SMS providers
- Google Sheets
- Zoho Books and Tally (supported access methods only)
- Zoho CRM
- Shopify and WooCommerce where APIs and permissions permit
- Razorpay or other approved payment providers

Every adapter should implement authentication/refresh, connection validation, supported events and actions, input/output schemas, rate limits, error mapping, health checks and disconnect/revocation.

Provider API access, permissions, partner status and commercial terms must be verified before product promises are made. Do not use unsupported scraping or unofficial WhatsApp methods.

## 8. Data model

Initial entities:
- users, sessions
- organisations, organisation_members
- plans, subscriptions, entitlements
- templates, template_versions
- automations, automation_configs
- integration_providers, connected_accounts, credentials
- webhook_events, executions, execution_steps, scheduled_jobs
- usage_records, invoices
- notifications, support_tickets, audit_logs

Every tenant-owned row carries an organisation ID. Enforce server-side membership checks and use PostgreSQL Row-Level Security as defence in depth. Apply tenant isolation to caches, object storage, queue payloads and logs.

Encrypt credentials using managed keys or KMS-backed envelope encryption. Never place secrets in logs.

## 9. API boundaries

Versioned REST under `/api/v1`:
- `/auth`
- `/organisations`
- `/members`
- `/templates`
- `/automations`
- `/integrations`
- `/connections`
- `/executions`
- `/usage`
- `/subscriptions`
- `/billing`
- `/notifications`
- `/support`
- `/admin`
- `/webhooks/v1`

Use consistent error envelopes, schema validation, pagination, idempotency, rate limits, correlation IDs and OpenAPI documentation. Internal execution controls are not exposed directly to browsers.

## 10. Security, privacy and AI controls

- TLS, encryption at rest, secure sessions and administrative MFA
- Least-privilege provider scopes and role-based access
- Webhook signature verification, request validation and rate limiting
- Credential rotation/revocation, audit logs and tested backups/restores
- Dependency/container scanning and incident response procedures
- External messages and documents are untrusted input
- AI outputs are schema-constrained and validated
- No unrestricted AI authority to book, charge, pay, approve or modify records
- Human approval for uncertain or consequential actions
- Data minimisation, retention and deletion controls

For India, assess applicable DPDP requirements, WhatsApp policies, TRAI/DLT requirements for relevant SMS use, GST invoicing and sector-specific obligations. Obtain qualified legal review where needed; do not claim compliance without evidence.

## 11. Billing

Pricing hypotheses to validate:
- Trial: limited free usage
- Starter: ₹499/month
- Growth: ₹1,499/month
- Business: ₹3,999/month
- Enterprise: custom

Potential billable dimensions include active automations, executions, messages, AI usage, connected accounts, storage and support level. Define usage units clearly; one inbound event may produce multiple execution steps. Support GST-aware invoicing and subscription lifecycle, renewals, failed payments, cancellation, refunds and proration.

These prices are hypotheses, not approved public prices.

## 12. Customer and admin applications

Customer navigation:
1. Overview
2. Explore Automations
3. My Automations
4. Integrations
5. Execution History
6. Usage and Billing
7. Business Settings
8. Help and Support

Dashboard should show active automations, successes, failures/attention needed, usage, connection health and recent activity. Time-saved figures must be explainable and labelled as estimates.

Admin capabilities include organisations/customers, template/version management, integration providers, execution monitoring and retries, subscriptions, usage, support, analytics, system health and access/audit logs. Do not expose stack traces to customers.

## 13. Repository structure

- `apps/web`: customer application
- `apps/admin`: internal admin application
- `apps/api`: NestJS API
- `services/*`: execution, scheduler and webhook processes
- `packages/*`: database, shared types, runtime, SDKs, security and observability
- `integrations/*`: provider adapters
- `templates/*`: approved automation products
- `infrastructure/*`: local development, containers, deployment and monitoring
- `docs/*`: product, architecture, API, security, operations and decisions

## 14. Delivery batches

1. Product and technical foundation
2. Repository and development environment
3. Authentication and organisations
4. Proprietary automation engine foundation
5. Integration framework
6. First provider integrations
7. Template management system
8. First customer automation
9. Customer application
10. Second and third automations
11. Billing and administration
12. Production readiness and controlled launch

A planning estimate of 12–16 weeks assumes a focused experienced team; it is not a delivery guarantee. Each batch must be implemented, tested and verified before the next begins.
