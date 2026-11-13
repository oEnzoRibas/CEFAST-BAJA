# ADR-0002: Adopt Mandatory Docker Containerization

- **Status:** Accepted
- **Date:** 2026-11-12

## Context

CEFAST Platform needs reproducible development and deployment environments while preserving the modular monolith accepted in [ADR-0001](ADR-0001.md). The original Overview described local application processes with only PostgreSQL in Compose, while the visual diagram already showed VPS/Docker deployment. The project owner requires Docker for the complete development environment and for production API infrastructure.

This decision extends deployment requirements without replacing ADR-0001 or approving extra technologies merely because they appear in the diagram.

## Decision

Docker is mandatory, not an optional deployment convenience.

### Development

- Docker Compose orchestrates `web` (React, TypeScript, Vite), `api` (Java, Spring Boot) and `postgres`.
- The complete environment must support `docker compose up --build` using a documented working directory and configuration-loading convention.
- Frontend and backend require Dockerfiles and must support containerized development, including source-change workflows.
- Both applications remain independently executable for IDE debugging; API contracts and configuration semantics must remain consistent.
- PostgreSQL data persists in Docker volumes.

### Production

- One Hostinger VPS runs API, PostgreSQL and Nginx containers.
- The React frontend is built as static assets and deployed to Cloudflare Pages. It does not require a permanently running production container.
- Nginx forwards API requests to Spring Boot over internal Docker networking. PostgreSQL is not publicly exposed.
- Public optimized 3D assets and private engineering files remain separated in Cloudflare R2. Backend authorization protects private resources, and confidential original CAD files are never delivered to the browser.
- Staging requires isolated configuration, database, credentials and network access even if it initially shares the VPS.

### Container and operational constraints

Use separate development and production configuration where necessary, pin service versions rather than using `latest`, keep images reasonably small, configure infrastructure health checks and application readiness checks, and avoid Kubernetes.

Environment files provide configuration; secrets must not be committed or baked into images. Only sanitized examples may be versioned. Deployment secrets belong in the deployment environment or GitHub Actions Secrets. Frontend build variables must not contain confidential values.

Persistent volumes are required but do not replace encrypted off-VPS backups. Recovery planning covers PostgreSQL and private files, metadata/object consistency and restore testing. Health checks do not establish a working rollback procedure.

## Consequences

### Positive

- Reproducible application and infrastructure environments.
- Explicit separation between static frontend hosting and VPS runtime services.
- Operational consistency without microservices or Kubernetes.
- IDE execution remains available alongside the standard container workflow.

### Negative and operational risks

- Docker development adds resource usage and requires attention to file watching, mounts and debugging.
- A single VPS remains a shared failure and resource boundary; colocated staging can affect production.
- Container replacement must preserve database volumes. Volume loss, secret leakage and accidental database exposure require operational safeguards.
- Image rollback may be incompatible with applied database migrations; recovery must be planned and tested.
- Maintaining host and container workflows requires configuration discipline.

## Plan and Documentation Changes

This task updates documentation only:

1. Preserve ADR-0001 and existing architectural constraints.
2. Update the Overview with mandatory Docker workflows, deployment boundaries, target repository organization, and operational capabilities.
3. Align the suggested Java package/main class with the existing `br.com.baja_cefast.api.ApiApplication` without renaming code.
4. Clarify diagram labels for Pages, Hostinger, the single monolith, authentication ownership, optional Redis and pending rollback.
5. Validate references, Markdown, diagram XML, unchanged ADR-0001 and documentation-only Git changes; commit on `docs/architecture-docker-strategy` based on `staging` and open a PR targeting `staging`.

Future implementation phases, requiring a subsequent implementation instruction:

1. Resolve startup/configuration conventions and align infrastructure directory naming.
2. Implement Dockerfiles and Compose development services, persistence, health checks and secret handling.
3. Establish API/OpenAPI, Flyway and independent frontend/backend foundations.
4. Deliver institutional pages and the offline-prepared public 3D asset workflow.
5. Implement staging/release workflows, observability, backup/restore and migration-aware rollback before production release.
6. Introduce management and engineering modules incrementally.

No application code, dependencies, Dockerfiles, Compose files, schemas or deployed infrastructure are implemented by this ADR.

## Explicitly Deferred Decisions

- Redis remains optional, outside the required services, until a concrete workload justifies adoption through an ADR. The diagram arrow does not define a PostgreSQL/Redis integration.
- Metrics, logs and alerts are desired capabilities; specific tooling, retention and routing are not selected.
- Rollback mechanism, image registry, release promotion, TLS/origin configuration and production orchestration details remain pending.
- Backup tooling, schedule, retention, key management and recovery objectives remain pending.
- A separate Auth module is not approved: authentication remains in `identity` under the current module contract.
- Authentication/session mechanisms, cross-module transaction rules, general-document and maintenance ownership, and OpenAPI generation workflow remain pending.
- The target `infrastructure/docker/` and `infrastructure/nginx/` layout must be reconciled with existing `infra/docker/` and `infra/nginex/` during future implementation. No directories are renamed now.
- Staging frontend hosting and the Compose working directory/override-loading convention must be documented before implementation; nested files must not be assumed discoverable from the repository root.

## Relationship to ADR-0001 and Future Reconsideration

ADR-0001 remains accepted and unchanged: one Spring Boot deployable, explicit module boundaries, independently deployable React frontend and shared PostgreSQL with domain table ownership. Containers do not turn domain modules into services.

Future architectural changes require ADRs with concrete justification. All new task branches originate from `staging`; preserve existing work, do not force-push, and never commit task changes directly to `staging` or `main`. Record the plan and resulting architectural changes in ADRs.
