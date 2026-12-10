<<<<<<< Updated upstream
=======
# CEFAST Baja

**CEFAST Baja** is the team's institutional web platform and the foundation for a broader digital environment for team operations and engineering activities.

The project is being developed incrementally: the public-facing institutional experience is the current focus, while management and engineering capabilities are planned as later product areas.

> **Project status:** The institutional frontend is the active application. The Spring Boot API is currently a scaffold and is not part of the default Docker Compose environment. This repository does not represent a completed production deployment.

## What the platform is intended to provide

- An institutional website presenting CEFAST Baja, its vehicle, activities and community.
- An editorial experience with responsive imagery and motion-driven storytelling.
- Vehicle and subsystem exploration, including an interactive 3D experience.
- An overview of the team's organizational structure.
- Community-facing information for sponsorship, support and recruitment.
- A foundation for future internal workflows such as identity, member management, tasks and engineering records.

The current frontend includes the following routes:

| Route | Purpose |
| --- | --- |
| `/` | Institutional home |
| `/sobre` | About the team |
| `/carros` | Vehicle presentation |
| `/apoie` | Support the team |
| `/patrocinadores` | Sponsorship information |
| `/processo-seletivo` | Recruitment information |

Some content is illustrative or awaiting institutional confirmation. Do not treat example sponsorship tiers, organizational details or editorial material as official records unless separately approved by the team.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite |
| 3D and graphics | Three.js, React Three Fiber, Drei |
| Motion and scrolling | GSAP, Lenis |
| Styling | CSS |
| Frontend quality | ESLint, Prettier |
| Browser testing | Playwright, Node.js test runner |
| Backend foundation | Java 21, Spring Boot |
| Planned data layer | PostgreSQL, Flyway |

The frontend is a Vite application under `apps/web`. The backend project under `apps/api` is an early Spring Boot scaffold; API integration, database services and authentication are not currently provided by the root Compose setup.

## Getting started

### Requirements

For direct frontend development:

- Node.js **24.12.0**
- npm (the version bundled with the selected Node.js installation)

For containerized development:

- Docker Engine or Docker Desktop
- Docker Compose

### Run with Docker Compose

From the repository root:

```bash
docker compose up --build
```

Open [http://localhost:5180](http://localhost:5180).

The current Compose configuration starts only the frontend and binds the port to the local machine. Source changes in the mounted frontend directories are picked up by Vite. Stop the environment with:

```bash
docker compose down
```

This is a development environment, not a production deployment configuration.

### Run the frontend directly

```bash
cd apps/web
npm ci
npm run dev
```

Vite serves the application at [http://localhost:5180](http://localhost:5180). The port is configured as strict, so the server will fail rather than silently switch ports if it is already occupied.

## Quality checks and tests

Run these commands from `apps/web`:

| Command | Description |
| --- | --- |
| `npm run check` | Prettier check, ESLint and production build |
| `npm test` | Browser tests using Node's test runner and Playwright |
| `npm run lint` | ESLint with warnings treated as errors |
| `npm run format:check` | Verify formatting |
| `npm run build` | Type-check and create the production frontend build |
| `npm run preview` | Preview the generated build locally |

Install the Playwright Chromium browser before running the browser suite for the first time:

```bash
npx playwright install chromium
```

The GitHub Actions workflow at `.github/workflows/web-quality.yml` runs the frontend checks and browser tests for relevant pull requests and pushes to `staging` and `main`.

## Repository structure

```text
CEFAST-BAJA/
├── apps/
│   ├── web/                 # React + TypeScript institutional frontend
│   │   ├── public/          # Public static files
│   │   ├── src/
│   │   │   ├── content/     # Institutional and engineering content
│   │   │   ├── design/      # Shared visual system and editorial components
│   │   │   ├── motion/      # Scroll and narrative motion
│   │   │   ├── organization/# Team organization data and visualization
│   │   │   ├── pages/       # Page-level experiences
│   │   │   ├── scene/       # Three.js vehicle and wheel experiences
│   │   │   ├── shell/       # Application shell and navigation
│   │   │   └── vehicle-assets/ # Published 3D derivatives and manifests
│   │   └── tests/           # Playwright browser tests
│   └── api/                 # Spring Boot backend scaffold
├── docs/
│   ├── adr/                 # Architecture Decision Records
│   ├── architecture/        # Architecture documentation and diagrams
│   ├── validation/          # Test evidence, screenshots and measurements
│   ├── Design/              # Design references and asset inventory
│   └── Organogram/          # Organizational source material
├── Assets/                  # Supplied vehicle source material
├── infra/                   # Infrastructure-related project files
└── compose.yaml             # Local frontend development environment
```

The directory tree is a guide to the current codebase; individual modules and planned platform areas may evolve as implementation progresses.

## Architecture and project decisions

The project uses a phased delivery approach. The institutional website is developed independently from the future internal platform so that it can be reviewed and published without waiting for the management backend.

The broader target architecture is a modular monolith: independently deployable frontend and backend applications, with domain boundaries in the backend. PostgreSQL, Flyway migrations, authentication, internal management workflows and private asset storage belong to later implementation milestones.

Architecture decisions and milestone acceptance criteria are documented in:

- [Architecture overview](docs/architecture/overview.md)
- [Master development roadmap — ADR-0003](docs/adr/ADR-0003-master-development-roadmap.md)
- [Docker containerization strategy — ADR-0002](docs/adr/ADR-0002-docker-containerization-strategy.md)
- [Approved institutional version — ADR-0034](docs/adr/ADR-0034-approved-institutional-version.md)

The ADRs are the source of truth for architectural choices, scope and implementation status. A proposal or roadmap item should not be interpreted as an implemented feature.

## Working on the project

The repository's integration branch is `staging`; `main` is the primary branch.

1. Start each task branch from the latest `staging`.
2. Keep changes focused and preserve unrelated work.
3. Open a pull request for review instead of committing task work directly to `staging` or `main`.
4. Target `staging` for the bottom PR in a stack. For dependent work, follow the native GitHub PR stack and target the preceding PR branch.
5. Run the relevant checks and include actual validation results in the PR description.
6. Do not force-push or merge a PR without the required review and authorization.

Use the relevant ADR and validation notes before changing an established interaction, asset pipeline or architectural boundary.

## Assets, attribution and publication

The repository contains vehicle references, design material and optimized assets used by the frontend. Source material and browser-ready derivatives serve different purposes. Review provenance, usage rights, disclosure scope and approval before publishing or redistributing any asset. Do not add credentials, private documents or confidential engineering material to the repository.

Editorial images and third-party assets must retain their required attribution and license information. The relevant source and validation notes are recorded in the project documentation.

## Current limitations

- The default Compose environment starts only the frontend.
- The Spring Boot application is a scaffold; the frontend is not yet integrated with a production API.
- Database-backed workflows, authentication and a content management system are not available in the current frontend delivery.
- Some institutional content and organizational details still require confirmation by the team.
- No production URL or deployment procedure is defined by this README.
- No repository license is currently declared. Do not assume that the source code or supplied assets may be redistributed under an open-source license.

## Maintainer

Developed by **Enzo Ribas**.

- Website: [oenzoribas.com](https://oenzoribas.com/pt)
- GitHub: [@oEnzoRibas](https://github.com/oEnzoRibas)
>>>>>>> Stashed changes
