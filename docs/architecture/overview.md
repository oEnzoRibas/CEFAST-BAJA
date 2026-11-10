# CEFAST Platform — Architecture Overview

**Status:** Proposed  
**Architecture:** Modular Monolith  
**Repository:** `cefast-platform`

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
- Docker Compose for local infrastructure.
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
| Local Infrastructure | Docker Compose |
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
React SPA                 Nginx
  |                          |
  |                       Spring Boot API
  |                          |
  |                    Modular Monolith
  |                          |
  |                      PostgreSQL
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
apps/api/src/main/java/br/edu/cefast/
├── CefastApplication.java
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

### Development

- Local React application.
- Local Spring Boot application.
- PostgreSQL through Docker Compose.
- Local environment variables.

### Staging

- Separate frontend and backend configuration.
- Separate PostgreSQL database.
- Used for integration and acceptance testing.

### Production

- React static build hosted on Cloudflare Pages.
- Spring Boot deployed to Hostinger VPS.
- Nginx reverse proxy.
- PostgreSQL with persistent storage.
- Cloudflare R2 for assets.
- External encrypted backups.

Staging may initially share VPS infrastructure with production, but must use isolated application configuration, database, credentials, and network access.

## 10. CI/CD

GitHub Actions will provide:

1. Frontend linting and tests.
2. Backend tests.
3. Application builds.
4. Deployment to staging.
5. Production deployment after approval.
6. Health checks and deployment failure handling.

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

## 13. Initial Implementation Scope

The first implementation phase focuses on:

1. Repository and development environment.
2. Frontend and backend foundations.
3. API communication.
4. Database and migration infrastructure.
5. Institutional website.
6. Vehicle presentation and 3D viewer foundation.

Management and engineering modules will be introduced incrementally.