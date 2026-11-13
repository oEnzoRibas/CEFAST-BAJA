# CEFAST Platform — Architecture Overview

**Status:** Proposed  
**Architecture:** Modular Monolith  
**Repository:** `CEFAST-BAJA` (CEFAST Platform)

## 1. Purpose

CEFAST Platform is a web platform designed to support the institutional presence, team management, and engineering activities of the CEFAST Baja team.

The platform will evolve through three product areas:

- **CEFAST Digital:** Institutional website, vehicle presentation, 3D experiences, team, sponsors, and achievements.
- **CEFAST Management:** Authentication, members, roles, tasks, meetings, calendar, and documents.
- **CEFAST Engineering:** Engineering projects, subsystems, requirements, tests, inventory, maintenance, and competitions.

The architecture must support this evolution without requiring premature infrastructure complexity.

## 2. Architectural Principles

- Modular Monolith instead of Microservices.
- Frontend and backend independently deployable.
- Domain-oriented backend organization.
- REST API using JSON over HTTPS.
- PostgreSQL as the primary relational database.
- OpenAPI as the API contract.
- Flyway for database schema migrations.
- Mandatory Docker environments for development and VPS deployment; Docker Compose for local application services and infrastructure.
- Private repository and protected production environments.
- External object storage for 3D assets and documents.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React + TypeScript + Vite |
| 3D Rendering | Three.js + React Three Fiber |
| Animation | GSAP + ScrollTrigger |
| Backend | Java + Spring Boot |
| API | REST + JSON |
| API Contract | OpenAPI |
| Database | PostgreSQL |
| Database Migration | Flyway |
| Container Runtime | Docker |
| Development Orchestration | Docker Compose |
| Reverse Proxy | Nginx |
| Frontend Hosting | Cloudflare Pages |
| Backend Hosting | Hostinger VPS |
| Object Storage | Cloudflare R2 |
| CI/CD | GitHub Actions |

## 4. High-Level Architecture

```text
Users
  |
  v
Cloudflare DNS / CDN / WAF
  |
  +--------------------------+
  |                          |
  v                          v
Cloudflare Pages          Hostinger VPS
  |                          |
React SPA                 Nginx container
  |                          |
  |                       Spring Boot API container
  |                          |
  |                    Modular Monolith
  |                          |
  |                      PostgreSQL container
  |
  +------ Cloudflare R2
          Public 3D Assets
```

The frontend communicates with the backend through HTTPS REST endpoints.

The frontend must never connect directly to PostgreSQL.

## 5. Frontend Architecture

The frontend is a React Single Page Application built with TypeScript and Vite.

Responsibilities:

- Institutional pages and navigation.
- Vehicle presentation and interactive 3D viewer.
- Authentication and protected routes.
- Team management interfaces.
- Engineering and management dashboards.

Suggested structure:

```text
apps/web/src/
├── app/
├── components/
├── features/
│   ├── institutional/
│   ├── vehicle/
│   ├── 3d-viewer/
│   ├── authentication/
│   ├── members/
│   ├── dashboard/
│   └── engineering/
├── hooks/
├── services/
├── lib/
└── styles/
```

Features must own their domain-specific components and logic. Shared components belong in `components/`.

The frontend must consume backend functionality through API services and generated OpenAPI types.

## 6. Backend Architecture

The backend is a single Spring Boot application organized as a Modular Monolith.

Initial domain modules:

| Module | Responsibility |
|---|---|
| identity | Users, authentication, roles, permissions |
| team | Members, departments, positions |
| engineering | Projects, subsystems, requirements, tests |
| management | Tasks, meetings, milestones |
| inventory | Items, suppliers, transactions |
| competitions | Events, registrations, results |
| assets | 3D models, versions, components |

Suggested structure:

```text
apps/api/src/main/java/br/com/baja_cefast/api/
├── ApiApplication.java
├── identity/
├── team/
├── engineering/
├── management/
├── inventory/
├── competitions/
└── assets/
```

Each module should encapsulate its own:

- Domain model.
- Application services.
- Persistence and repositories.
- REST controllers.
- DTOs and validation.

Modules must not access another module's internal repositories or implementation details directly. Cross-module communication should happen through explicit application interfaces or domain-level contracts.

The structure above uses the existing application package and main class. The modules remain proposed domain boundaries, not implemented services or independently deployed containers.

The visual diagram shows both Auth and Identidade. Authentication currently belongs to `identity` in this Overview. A separate authentication module is a pending decision and must not be inferred from the diagram. Similarly, Equipes maps to `team`, and Gestão maps to `management`.

## 7. Database Architecture

PostgreSQL is the single primary relational database.

Domain modules share the database but own their tables and persistence responsibilities.

Database changes must be versioned through Flyway migrations.

The database must store metadata and references to external files, not large 3D binaries.

## 8. 3D Asset Architecture

3D assets are stored in Cloudflare R2.

Publication pipeline:

```text
Original CAD
    |
    v
Offline Preparation
    |
    v
Optimization
    |
    v
GLB / glTF
    |
    v
Cloudflare R2
    |
    v
Three.js Viewer
```

Public models are served through a public bucket and CDN.

Private engineering documents and original CAD files must remain in private storage and require backend authorization.

The browser must never receive original confidential CAD files.

## 9. Infrastructure and Environments

Docker is a mandatory architectural requirement, as recorded in [ADR-0002](../adr/ADR-0002-docker-containerization-strategy.md). These are target requirements, not a claim that deployment configuration already exists.

### Development

Docker Compose must orchestrate:

| Service | Responsibility |
|---|---|
| `web` | React + TypeScript + Vite development server |
| `api` | Java + Spring Boot modular monolith |
| `postgres` | PostgreSQL with persistent Docker volume |

The complete environment must support `docker compose up --build`. Frontend and backend must also remain independently executable for IDE debugging. These workflows must use compatible configuration and the same API contract.

Application services require Dockerfiles. Development must support source changes and frontend hot reload inside containers. Runtime versions, mount details and debugging ports remain implementation choices to document before configuration is introduced.

### Staging

- Separate frontend and backend configuration, PostgreSQL database, credentials and network access.
- Containerized API and infrastructure, consistent with production; frontend hosting details remain to be confirmed.
- Integration and acceptance testing before production approval.

Staging may initially share the single Hostinger VPS with production, but logical isolation is mandatory. The separate staging box in the visual diagram does not require another VPS. Resource contention remains an operational risk.

### Production

- React static assets deployed through Cloudflare Pages; no permanently running frontend container is required.
- Hostinger VPS running Spring Boot API, PostgreSQL and Nginx in Docker containers.
- Nginx receives external API traffic and forwards it to the API on an internal Docker network.
- PostgreSQL uses persistent volumes and internal network access; it must not be exposed directly to the public internet.
- Cloudflare R2 stores public optimized models and separate private documents/CAD files.
- Encrypted backups reside outside the VPS.

The browser consumes the API over HTTPS and public assets from R2/CDN. Only backend-authorized access may reach protected documents; original confidential CAD files must never be delivered to the browser. The backend owns database access. Docker service names are internal addresses, not browser-facing API URLs.

### Container requirements

- Use Docker Compose for local orchestration; separate development and production configuration where necessary.
- Keep PostgreSQL data in persistent Docker volumes. Volumes do not replace backups.
- Configure infrastructure health checks and application readiness checks; container startup alone is not readiness.
- Manage configuration through environment files without committing secrets. Track only sanitized examples; never embed credentials in images or frontend build variables.
- Isolate internal communication using Docker networks and expose only required entry points.
- Pin service versions instead of `latest`, and keep images reasonably small.
- Do not introduce Kubernetes or additional infrastructure without a concrete requirement and an ADR.

### Intended repository organization

```text
cefast-platform/
├── apps/
│   ├── web/
│   │   └── Dockerfile
│   └── api/
│       └── Dockerfile
├── infrastructure/
│   ├── docker/
│   │   ├── compose.yaml
│   │   ├── compose.dev.yaml
│   │   └── compose.prod.yaml
│   └── nginx/
├── docs/
└── README.md
```

This is the target layout, not the current repository state. The repository currently has `infra/docker/`, `infra/nginex/` and `README.MD`. Alignment with the target names is future work; no directories are renamed by this documentation decision.

The startup working directory and configuration-loading convention must be documented when Compose files are implemented. In particular, files under `infrastructure/docker/` must not be presented as automatically discovered from the repository root. Selection of development overrides must preserve the intended one-command workflow.

## 10. CI/CD

GitHub Actions will provide:

1. Frontend linting and tests.
2. Backend tests.
3. Application builds.
4. Deployment to staging.
5. Production deployment after approval.
6. Post-deployment health verification and failure handling.

Build and release the API as a versioned container image and the frontend as static assets. Image registry, release promotion and deployment mechanism remain pending decisions.

The diagram's Rollback node expresses a recovery capability to design and validate. Health checks alone do not implement rollback. The release rollback procedure, its triggers and compatibility with Flyway migrations must be decided before production deployment; reverting an image must not imply that database changes can be safely reversed.

All new work branches must originate from `staging`. Documentation changes must be committed on their task branch and reviewed through a PR targeting `staging`, never committed directly to `staging` or `main`. Preserve existing work and do not force-push. Plans, architectural decisions and resulting documentation changes must be recorded in ADRs.

Secrets must be stored in GitHub Actions Secrets or the deployment environment, never committed to the repository.

## 11. Security Principles

- HTTPS for all external communication.
- Backend authorization for protected resources.
- No database credentials in frontend code.
- No secrets committed to Git.
- Restricted database network access.
- SSH key-based server administration.
- Encrypted backups stored outside the VPS.
- Public and private object storage separated.

## 12. Architectural Constraints

The initial implementation will not introduce:

- Microservices.
- Kubernetes.
- Multiple production VPS instances.
- Separate databases per module.
- Redis without a demonstrated requirement.
- Background workers without an actual asynchronous workload.
- Server-side CAD processing.

These decisions may be revisited through Architecture Decision Records (ADRs).

## 13. Development Roadmap

[ADR-0003 — Master Development Roadmap](../adr/ADR-0003-master-development-roadmap.md) is the source of truth for delivery sequence and milestone acceptance criteria.

Phase 1 delivers the institutional website independently: basic frontend (1.1), UX refinement (1.2), optimized 3D experience (1.3), and production publication (1.4). Initial content is static and code-maintained; no temporary backend or CMS is required.

Phase 2 adds backend/identity (2.1), member management (2.2), task management (2.3), content management (2.4), and separately approved future expansions (2.5). Google OAuth2 is planned for 2.1; its security/session implementation remains to be designed.

The full Docker architecture in section 9 remains the target. Milestone 1.1 implements only `web`, through a root `compose.yaml` so `docker compose up --build` works from the repository root. API/database services are deferred to 2.1. No unrelated infrastructure directories are renamed.

## 14. Observability, Backup and Recovery

The visual diagram establishes desired metrics, logs and alerting capabilities. Their specific tools, collection, retention and alert routing remain pending. No monitoring stack or additional observability service is approved by this diagram alone. Operational signals must avoid exposing secrets and confidential engineering data.

Backups must cover PostgreSQL and private files, be encrypted, and be stored outside the VPS. Recovery must include restoration testing and consistency between database metadata and stored objects. Backup tooling, schedule, retention, encryption-key management, recovery-point objective and recovery-time objective remain pending decisions. A persistent volume or a successful health check is not evidence of recoverability.

## 15. Decision Status and Diagram Alignment

Visual reference: [Architecture diagram](arquitetura_visual.drawio).

[ADR-0001](../adr/ADR-0001.md) remains accepted and unchanged. [ADR-0002](../adr/ADR-0002-docker-containerization-strategy.md) records mandatory containerization and this documentation update. The Overview retains its Proposed status for the broader design; pending details are not implicitly accepted.

| Component or concern | Classification | Interpretation |
|---|---|---|
| Modular monolith, Java/Spring Boot, independent React frontend, shared PostgreSQL with module ownership | Approved architectural decision | ADR-0001 |
| Docker development and VPS containers; static frontend on Pages | Approved architectural decision | ADR-0002 |
| Nginx, Cloudflare Pages/R2, GitHub Actions, OpenAPI, Flyway | Documented architecture baseline | Preserve the existing Overview choices |
| Redis | Optional component | Not part of the required services; adoption requires a concrete requirement and an ADR |
| Metrics, logs, alerts | Desired capabilities; technology pending | No specific observability products selected |
| Rollback and restore | Required operational planning; mechanism pending | Not implemented by this documentation update |
| Separate Auth and Identidade modules | Pending architectural decision | `identity` retains the documented authentication responsibility |
| Future service extraction | Future possibility | Only reconsider under ADR-0001 criteria; no microservices now |

The visual diagram is a deployment overview, not an exhaustive dependency graph. Its PostgreSQL-to-Redis arrow does not establish a replication or cache contract. Redis is explicitly optional. Application-domain blocks belong inside one Spring Boot deployment. Cloudflare Pages hosts the frontend outside the VPS; private storage access requires backend authorization.

Other pending decisions include authentication/session design, cross-module transaction policies, ownership of general documents and maintenance workflows, the OpenAPI generation workflow, TLS/origin configuration, and operational recovery objectives. These must be documented when their requirements are concrete rather than resolved implicitly by introducing technologies.
