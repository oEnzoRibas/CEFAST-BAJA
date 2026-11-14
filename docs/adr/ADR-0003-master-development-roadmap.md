# CEFAST Platform — Master Development Roadmap

- **Record:** ADR-0003
- **Status:** Accepted
- **Date:** 2026-11-13
- **Implementation status:** 1.1 merged. The 1.2 refinement and asset audit are merged. The expanded portal is implemented for review, with publication and editorial confirmations pending. 1.3 and later remain planned.

## Context

The platform must deliver a useful public institutional website before internal management capabilities. The current repository contains React/Vite and Spring Boot scaffolding, accepted [ADR-0001](ADR-0001.md) and [ADR-0002](ADR-0002-docker-containerization-strategy.md), and no container configuration. No verified institutional photos, sponsor lists, results, dates, contacts or vehicle specifications were found in the repository.

## Decision

This ADR is the source of truth for delivery sequence: Phase 1 is the independently publishable institutional website; Phase 2 extends the same product with team operations. CEFAST Digital, Management and Engineering remain product domains, not three mandatory deployment phases. This sequence supersedes the early implementation ordering in Overview section 13 and ADR-0002's future implementation plan, without replacing their architecture decisions.

1. Phase 1 must be useful without a management backend. Initial content is static and maintained in the codebase; no temporary backend or CMS.
2. Phase 2 extends the existing frontend rather than requiring a rewrite. Frontend and backend remain independently deployable.
3. The backend remains a Java/Spring Boot modular monolith with explicit domain boundaries, PostgreSQL, Flyway and OpenAPI contracts.
4. Docker remains mandatory under ADR-0002. In 1.1 only `web` runs; `api` and `postgres` are introduced in 2.1. This is staged delivery of the approved environment, not an exemption from containerization.
5. Cloudflare Pages hosts the static public frontend. Cloudflare R2 stores appropriate assets and optimized 3D models when needed. Confidential original CAD files never become public.
6. Avoid premature infrastructure and dependencies. Significant architectural changes require dedicated ADRs.
7. All task branches start from `staging`; preserve user work, never force-push or commit task work directly to `main`/`staging`.

## Milestone contracts

All milestones require a reviewed PR, relevant checks actually executed, documented limitations and updated status here before they are considered done. No deadlines are assigned. Future milestones are not completed by this ADR.

### Phase 1 — Institutional Website

#### 1.1 — Basic Institutional Frontend

- **Objective:** A coherent, responsive public foundation presenting CEFAST Baja.
- **Scope:** React/TypeScript/Vite; homepage, navigation, about, history, vehicle, subsystem presentation, sponsors, achievements/competitions and contact; reusable components and provisional visual identity.
- **Out of scope:** Authentication, administration, APIs, PostgreSQL, member/task management, CMS, CAD viewer and advanced animation.
- **Dependencies:** Existing frontend scaffold and ADR-0001/0002; approved factual content is needed before public release, not to build the foundation.
- **Deliverables:** Feature-based static frontend, isolated replaceable content, plain CSS, minimal frontend Docker/Compose setup and execution documentation.
- **Acceptance:** All eight sections reachable; keyboard navigation and usable mobile menu; responsive layouts; missing factual content clearly identified; no invented sponsors/results/specifications; direct and container execution without backend services; TypeScript, lint and production build pass.
- **Definition of done:** Acceptance evidence recorded, Docker build/startup checked, changes reviewed in a PR. Placeholder content and provisional branding remain explicit release limitations.

#### 1.2 — UX and Visual Refinement

- **Objective:** Improve visual hierarchy and storytelling on the 1.1 foundation.
- **Scope:** Responsive refinement, institutional routes, supplied branding, vehicle gallery, organization, sponsors, recruitment, news, support and an optional procedural 3D preview; GSAP/ScrollTrigger only where justified.
- **Out of scope:** CAD viewer, backend and CMS; no replacement of the feature architecture.
- **Dependencies:** 1.1, approved visual references/content.
- **Deliverables:** Refined layouts and purposeful interactions with reduced-motion alternatives.
- **Acceptance:** Navigation remains accessible; mobile layouts and reduced motion verified; no animation blocks content or causes material regressions.
- **Definition of done:** Visual review, relevant accessibility/performance checks and reviewed PR; no claim of completion until evidence exists.

#### 1.3 — CAD and 3D Experience

- **Objective:** Explore the vehicle and subsystems through optimized public assets.
- **Scope:** Offline CAD preparation, GLB/glTF pipeline, Three.js/React Three Fiber, R2 delivery, loading/error states and performance optimization.
- **Out of scope:** Public original confidential CAD, server-side CAD processing and internal engineering management.
- **Dependencies:** 1.2, cleared source assets, R2 configuration and documented asset budgets.
- **Deliverables:** Optimized public models and interactive vehicle/subsystem exploration with a non-3D fallback.
- **Acceptance:** No confidential originals shipped; loading/failure paths work; mobile performance assessed against documented budgets.
- **Definition of done:** Asset publication and access reviewed, interaction/performance checks passed and PR reviewed.

#### 1.4 — Production Publication

- **Objective:** Publish the standalone institutional website.
- **Scope:** Cloudflare Pages, domain/HTTPS, SEO, performance, cross-browser and mobile validation; analytics only after approval.
- **Out of scope:** Management backend, VPS database deployment and unapproved tracking.
- **Dependencies:** 1.1–1.3, verified institutional content, branding and hosting access.
- **Deliverables:** Public deployment, metadata and release/runbook documentation.
- **Acceptance:** Domain/HTTPS work; navigation and content checked across agreed browsers/mobile devices; performance and SEO reviewed; no unresolved factual placeholders published as facts.
- **Definition of done:** Approved production release with recorded checks and recovery procedure. No deployment is performed in 1.1.

### Phase 2 — Management Platform

#### 2.1 — Backend and Identity Foundation

- **Objective:** Establish secure internal platform access.
- **Scope:** Java/Spring Boot modular monolith, PostgreSQL, Flyway, Google OAuth2 login, internal identity, roles/permissions and OpenAPI; add API/database containers to the approved Docker environment.
- **Out of scope:** Member CRUD, tasks, publishing CMS and microservices.
- **Dependencies:** Phase 1, dedicated security/session and authorization decisions, credentials and deployment configuration.
- **Deliverables:** Identity/API foundation, migrations, documented contracts and container workflow.
- **Acceptance:** Login/logout and denied-access cases verified; backend enforces permissions; migrations and API contracts tested; secrets excluded; database isolated and persistent.
- **Definition of done:** Security and integration checks, operational validation and reviewed PR. Google OAuth2 is approved future scope, not configured now.

#### 2.2 — Member Management

- **Objective:** Maintain the team's organizational membership.
- **Scope:** Registration/editing, departments/subsystems, positions, responsibilities, membership history and access control.
- **Out of scope:** Tasks, CMS and unrelated engineering workflows.
- **Dependencies:** 2.1 and documented `team`/`identity` ownership.
- **Deliverables:** Member UI and domain API with migration/contract updates.
- **Acceptance:** Authorized changes persist; unauthorized access is rejected; history and validation behave as documented.
- **Definition of done:** Domain/integration tests, UI checks, migrations reviewed and PR approved.

#### 2.3 — Task Management

- **Objective:** Coordinate team work.
- **Scope:** Tasks, assignments/responsible members, deadlines, priorities, status, comments and progress.
- **Out of scope:** CMS, calendar and speculative asynchronous workers.
- **Dependencies:** 2.1–2.2 and management/team interaction contracts.
- **Deliverables:** Task workflow UI/API and persisted history as specified.
- **Acceptance:** Assignment and status transitions validated; access restrictions enforced; comments/progress persist; boundary contracts respected.
- **Definition of done:** Workflow and authorization tests, UI validation and reviewed PR.

#### 2.4 — Institutional Content Management

- **Objective:** Publish institutional content through controlled internal workflows.
- **Scope:** Posts/news, administrative publishing, drafts/publication, permissions and public website integration.
- **Out of scope:** Rewriting the institutional site or a general-purpose external CMS.
- **Dependencies:** 2.1, stable public frontend and a dedicated content-domain ownership ADR.
- **Deliverables:** Publishing interface/API and incremental public content integration.
- **Acceptance:** Drafts are not public; only authorized publishing succeeds; public content remains accessible and safely rendered.
- **Definition of done:** Publication/permission checks, public-site regression checks and reviewed PR.

#### 2.5 — Future Expansion

- **Objective:** Evaluate additional engineering and operations needs.
- **Scope:** Potential meetings/calendar, documents/files, projects, requirements/tests, inventory/suppliers, competitions/results, maintenance and indicators.
- **Out of scope:** An implementation commitment to every listed capability.
- **Dependencies:** Validated team needs and relevant preceding foundations.
- **Deliverables:** Prioritized proposals and dedicated ADRs/acceptance plans for selected capabilities.
- **Acceptance:** Each proposed capability has a concrete owner, need, boundaries and approved scope before implementation.
- **Definition of done:** Planning is complete when selected proposals are reviewed; individual implementations require their own definitions of done.

## 1.1 implementation plan and choices

1. Create this ADR before implementation; keep ADR-0001/0002 unchanged.
2. Replace the Vite demo with a Portuguese single-page institutional experience, anchor navigation, mobile menu, reusable section headings and feature-owned presentation components.
3. Isolate provisional copy and unavailable history/sponsors/results/contact data in `apps/web/src/features/institutional/content.ts`. No fabricated facts or nonfunctional contact form.
4. Use existing plain CSS and system fonts; a restrained charcoal, warm-white and orange direction is provisional, not an official logo/color claim. An abstract technical drawing must be labeled illustrative, not the real vehicle.
5. Add `apps/web/Dockerfile` and `apps/web/.dockerignore`. Root `compose.yaml` exposes only `web` on loopback and makes `docker compose up --build` work from the repository root. This minimal discovery convention is intentionally adopted instead of moving unrelated `infra/` folders; revisit nested production configuration when required.
6. Retain existing 3D/animation dependencies without importing them; do not add frameworks or runtime dependencies.
7. Run TypeScript/build/lint and Docker checks, inspect responsive behavior, document actual results, then commit and open a PR to `staging` without merging.

## Consequences and pending decisions

Static content enables fast independent delivery but requires code review for changes until 2.4. An anchor-based page avoids an unnecessary router dependency; future routes can be added without coupling features to backend internals. A frontend-only Compose setup does not exercise Phase 2 infrastructure. Content approval, official identity/photos/contact details, future security/session design, performance budgets, observability and production recovery details remain pending.

## Validation and implementation record

Implemented on `feat/phase-1.1-institutional-frontend`, created from remote `staging` commit `88f1af08a5f82d6509a7a497f8017f886aab4ef0` after fetching and confirming a clean working tree.

Delivered all eight static institutional sections, shared section heading, feature-owned content and illustrative SVG, responsive CSS, accessible skip link/mobile navigation, frontend Dockerfile/Compose and execution READMEs. Overview section 13 now points to this roadmap. No backend code, database, authentication, CMS or future-phase features were changed or introduced.

The first clean Docker install exposed an existing peer conflict: `typescript-eslint` 8.36.0 requires TypeScript below 5.9, while the project uses 6.0.3. Updated only the existing lint-tool dependency to exact 8.72.2 (supports TypeScript below 6.1) and regenerated the lockfile. No runtime dependencies were added; no `--force` or `--legacy-peer-deps` bypass was used.

Validation on 2026-11-13:

- Direct Vite startup on loopback port 5174 and Docker startup on port 5173 both returned HTTP 200; task-owned servers/containers were stopped after verification.
- Host `npm run lint` and `npm run build` passed; build includes `tsc -b`.
- `docker compose config --quiet` passed; `docker compose up --build -d --wait` completed with `web` healthy after a clean `npm ci` inside the image.
- Build and lint also passed inside the Linux container after the final responsive adjustment.
- Browser inspection covered desktop and 390/320 px viewport overrides. A narrow-screen heading overflow was found and fixed; document scroll width equals viewport content width at 320 px.
- Mobile menu opens, selects a section and closes; focus moves to the destination. Enter opens the menu and Escape closes it. All in-page link destinations exist. Browser console inspection returned no warnings/errors.
- No frontend test runner or test suite exists in the repository; no automated test-suite result is claimed. Full cross-browser/mobile-device and production performance validation remain in 1.4.

Milestone 1.1 is implemented and technically validated, awaiting PR review/merge. Official brand assets, photos, historical facts, sponsor names, results and contact details remain unavailable and explicitly provisional. No public release is claimed. See the subsequent 1.2 record for refinement status.

## 1.2 refinement plan and decisions

Status: implemented; review/merge pending. Branch `feat/phase-1.2-ux-refinement` was created from `origin/staging` at `88f1af0`; the existing 1.1 commit `ead1fe5` was then incorporated by fast-forward as an explicit prerequisite. PR #4 is still open; no PR was merged and staging was not changed. Until 1.1 merges, the 1.2 PR includes its prerequisite changes.

Preserve the existing eight sections, anchor routes, provisional identity, static content, plain CSS and Docker setup. No new official material was found. Refine typography/spacing tokens, section transitions and institutional empty states without inventing facts or brands. Extract the existing header to add active-section indication and stronger mobile keyboard/outside-click behavior. Add a lightweight subsystem explorer using the existing conceptual SVG and isolated descriptive data; this is a 2D educational diagram, not a vehicle specification or CAD viewer.

Use CSS for brief hover/focus and selection transitions. Native scroll observation is sufficient for active navigation; GSAP/ScrollTrigger are not required for this bounded refinement and will remain unimported. All content stays visible without animation, and `prefers-reduced-motion` disables movement and smooth scrolling. No new packages or services are planned.

Validation plan: host/container lint and TypeScript/build, Docker rebuild/startup, anchor and menu checks, subsystem selection, desktop/laptop/tablet/mobile layouts, reduced-motion and no-animation operation, console and bundle inspection. Update this record with observed results before committing. Milestone 1.3 remains pending: approved CAD preparation, GLB/glTF, R2, Three.js/React Three Fiber and interactive 3D are excluded here.

### 1.2 implementation and validation record — 2026-11-13

Implemented `SiteHeader` with active-section indication, preserved anchor destinations, focus transfer and mobile menu dismissal by Escape, focus exit and outside click. Added `SubsystemExplorer` with six native toggle buttons, a live description region and conceptual 2D position markers. `VehicleSketch` now uses unique IDs for repeated SVG instances. Existing institutional sections retain their content and receive consistent spacing, balanced headings, clearer empty states and vehicle cross-links.

Added short CSS hover/selection transitions and optional native smooth scrolling. A footer checkbox can disable movement for the current page session; a system reduced-motion preference always takes precedence. Media-query CSS disables motion even before React effects run. There are no delayed reveals or hidden sections and no animation-library dependency to fail. No new dependencies, remote fonts, photos or external services were introduced. The SVG is resolution-independent and requires no image download; no large raster asset was added requiring lazy loading.

Observed checks:

- Host lint and production build (including TypeScript) passed after the final code changes.
- Docker rebuild/startup reached healthy state; container lint and production build passed; HTTP returned 200.
- Browser checks covered 1440, 1024, 768, 390 and 320 px viewport configurations. A 320 px principles-strip overflow was corrected; measured content width and scroll width both equal 305 px (excluding scrollbar). Desktop/notebook/tablet measurements also showed no horizontal overflow.
- All eight navigation anchors worked and matched the active-section indicator. No missing anchor targets or duplicate IDs were found. Mobile menu selection, keyboard Enter/Escape, outside click and destination focus worked. Subsystem selection worked with pointer and keyboard.
- With the page's reduced-motion checkbox selected, computed marker transition duration was `0s` and scroll behavior `auto`; navigation and subsystem selection remained usable. System media-query handling was reviewed in code, but OS-level reduced-motion emulation was not available through the browser tool and is not claimed as tested.
- Browser console inspection returned no warnings/errors. No section was hidden by animation styling. Full screen-reader, cross-browser and physical-device testing remain pending.
- JavaScript bundle: 236.15 kB / 73.92 kB gzip; CSS: 14.22 kB / 3.61 kB gzip. Phase 1.1 baseline JS was 232.40 kB / 72.71 kB gzip. GSAP, ScrollTrigger and 3D libraries remain unimported. These build sizes are not a full performance audit.
- No automated frontend test suite exists; no test-suite pass is claimed. Git whitespace/diff review confirms this increment touches frontend presentation and this ADR only; backend, Docker configuration, dependencies and unrelated ADRs remain unchanged relative to 1.1.

Official identity, photos, history, sponsor/results records and contact channels still require team approval. Milestone 1.3 still requires approved assets, offline CAD optimization, GLB/glTF, R2 delivery and the actual 3D experience. None is implemented by 1.2. The local Docker preview remains available at `http://localhost:5173/` as requested; no public deployment or PR merge was performed.
## Native GitHub stack workflow — 2026-11-13

Per project-owner instruction, pull requests must use GitHub's native stack metadata. New task branches still originate from `staging`; dependent prerequisite commits are incorporated explicitly without overwriting work. The bottom PR targets `staging`, and each dependent PR targets the preceding PR branch. This supersedes earlier instructions requiring every dependent PR to target `staging` directly. Register the chain using `gh stack link --base staging` and verify native stack membership; textual dependency notes alone are insufficient. Preserve commits and branches, never force-push, and do not merge without authorization.

Applied to the current work: native stack [#6](https://github.com/oEnzoRibas/CEFAST-BAJA/stack/6) contains PR #4 (Phase 1.1, base `staging`) followed by PR #5 (Phase 1.2, base `feat/phase-1.1-institutional-frontend`). No PR was merged. The earlier record describing a cumulative Phase 1.2 PR against staging is historical and is superseded by this stack registration.

## Institutional materials audit

The team supplied 21 source files under `Assets/`, `docs/Design/` and `docs/Organogram/`. The audit cataloged the files, previewed the images and logo variants, reconciled organizational sources where they agree, recorded conflicts, and defined the recommended delivery and storage paths. This updates the earlier material-availability notes. Logo variants, vehicle renders, one STEP assembly and organizational references are now available. Verified event or team photos, final brand selection, publication rights, vehicle revision and disputed role relationships still require confirmation.

The [asset inventory](../Design/asset-inventory.md), [organizational structure](../Organogram/organizational-structure.md) and [integration plan](../architecture/official-materials-integration.md) guide the next implementation. The original CAD stays in private engineering storage. Phase 1.3 requires an approved public derivative, not the original STEP. This audit is documentation only and does not advance the implementation status of any milestone.

The project owner subsequently authorized a local commit of the 21 inventoried originals. The commit records the vehicle references, brand variants, organization sources and original STEP at their supplied paths. Git preserves STEP bytes without line-ending normalization. The authorization covers local tracking. The originals remain outside the remote audit PR and frontend distribution.

## 1.2 institutional portal expansion

The previous stack (#4, #5 and #7) is merged in staging at df79fa9, including the original source assets. The expanded portal implements Home, About, Vehicle, Sponsors, Recruitment, News (including article routes) and Support. Shared navigation uses standard links, with legacy home fragments preserved. See [ADR-0004](ADR-0004-institutional-routes-and-concept-viewer.md) for the routing and 3D decisions.

The supplied simplified and white-outline SVGs and five selected renders are integrated as frontend copies. The UI palette uses logo blue, red, wine, black and white with contrast-adjusted shades. The organization view includes confirmed group membership and marks leadership relationships as pending. Sponsorship tiers, results, history, recruitment materials, articles, official contact and support channels depend on verified data. Recruitment defaults to closed. No official specifications, donations, sponsors, named leaders or competition results were inferred.

Desktop, tablet and mobile browser smoke checks in Chromium covered eight routes at 1440, 820, 390 and 320 px, image decoding, keyboard and mobile navigation, gallery switching, empty and missing news routes, camera presets, zoom, mouse orbit, reduced motion and simulated WebGL failure. Docker startup and lint/TypeScript/production build passed. No existing frontend test suite was configured. Real device and cross-browser testing remain pending. The optional viewer bundle is approximately 139 kB gzip and is requested only when opened. Production build warns about the uncompressed viewer chunk.

Before closing this milestone for publication, confirm the final logo choice, image rights, organizational relationships, contact, editorial records, partners and support channels. Phase 1.3 retains approved CAD selection, offline conversion, GLB/glTF optimization and R2 delivery. The existing STEP was not converted or bundled.
## 1.3 first vertical slice

The [immersive Home decision](ADR-0005-immersive-scroll-and-cad-scene.md) records the three-chapter Home, the Lenis and ScrollTrigger lifecycle, the approved model contract and the CAD publication path. This slice implements scroll-directed framing and a conditional Three.js camera. The real vehicle scene remains unavailable pending approval of a derivative. The institutional pages and original source files are preserved. Remaining 1.3 work includes the approved derivative, component exploration, later story chapters and the interactive organization tree.

## CAD release and organization exploration

The [CAD derivative and team explorer decision](ADR-0006-cad-derivative-and-team-explorer.md) records the approved visual derivative, scroll framing and organization explorer. The Home now points to a 4.42 MB Meshopt GLB of the actual assembly. The source STEP stays outside frontend distribution. The new organization explorer supports profiles, with portraits pending identified and approved source material. Part-level exploration and R2 delivery remain pending.

### Revisão de apresentação e desempenho — ADR-0007

A fase imersiva prioriza estúdio CAD estável, catálogo versionado e destaque de subsistemas identificados. Vista explodida fica posterior. A implementação desta revisão permanece local até validação visual e autorização explícita para PR. Ver [ADR-0007](ADR-0007-cad-studio-and-vehicle-catalog.md).

### Home cinematográfica — ADR-0008

O novo briefing autoriza PRs revisáveis na stack para a entrega inicial de hero/Home. Estúdio, narrativa, terreno e participação compõem esta etapa. Organograma gráfico e as demais páginas seguem em etapas futuras, sem alegar que o redesign integral está concluído. Ver [ADR-0008](ADR-0008-cinematic-home.md).

### Desempenho antes da expansão visual — ADR-0009

Após relato de travamentos, priorizar entrada leve, nível de detalhe e orçamento de renderização. Organograma gráfico e demais páginas permanecem no plano e devem respeitar os limites medidos. Ver [ADR-0009](ADR-0009-render-budget.md).

### Qualidade automática — ADR-0010

Prettier, ESLint no pre-commit e verificações no CI acompanham o frontend. Formatação e configuração seguem em camada própria da stack, após a otimização de renderização. Ver [ADR-0010](ADR-0010-automatic-code-quality.md).

### Reconstrução da experiência — ADR-0011

A reconstrução das sete rotas substitui a experiência visual das ADRs 0004 a 0008 e preserva as decisões de proveniência, orçamento de WebGL e qualidade automática. O estado dos PRs anteriores e os limites de conteúdo estão na [ADR-0011](ADR-0011-rebuild-experience.md).

### Refinamento da narrativa e da inspeção — ADR-0012

A reconstrução recebe entrada cinematográfica, inspeção contextual, alternância de nível de detalhe e correções responsivas. Veja a [ADR-0012](ADR-0012-cinematic-stage-refinement.md). A abertura de PR depende de autorização explícita do responsável.

### Direção artística SerenX — ADR-0013

Fotografia de contexto licenciada, imagens responsivas, estudo da roda, inspeção CAD com vista explodida parcial e constelação organizacional integram o refinamento. Veja a [ADR-0013](ADR-0013-serenx-art-direction.md).

### Rotação direta do protótipo — ADR-0014

O visualizador compartilhado usa rotação direta e carregamento ao se aproximar da viewport. A composição da abertura adota o render oficial em tela cheia. Veja a [ADR-0014](ADR-0014-rotation-only.md).

### Narrativa de terreno — ADR-0015

A Home liga o render de abertura, o contexto fotográfico do terreno, o estudo da roda e a montagem em rotação direta. Veja a [ADR-0015](ADR-0015-terrain-story.md).

### Roda off-road interativa — ADR-0016

O capítulo atualiza a foto de terreno e usa a rolagem para girar uma roda genérica, apresentar os subsistemas em sequência e revelar a roda inteira. [ADR-0016](ADR-0016-wheel-scroll-chapter.md)

### Versão institucional aprovada para revisão — ADR-0034

A versão aprovada reúne as revisões de tipografia, mídia, 3D, organograma, parceiros e interação livre da roda. A publicação usa uma stack nativa de PRs com base em staging. O estado atual e a sequência de revisão estão na [ADR-0034](ADR-0034-approved-institutional-version.md).
