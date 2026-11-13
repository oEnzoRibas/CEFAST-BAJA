# ADR-0004 — Institutional routes and concept vehicle viewer

- **Status:** Proposed for review
- **Date:** 2026-11-13

## Context

The portal needs separate pages and shareable news URLs. The original frontend used one page with eight section anchors. A provisional vehicle preview is now in scope for 1.2. The real vehicle conversion remains part of 1.3.

## Decision

Use a small explicit route table and native links. Vite serves the SPA fallback in development. Production hosting must serve the SPA entry for direct page URLs. Unrecognized URLs render a missing-page view. The old home fragments still point to relevant sections or links. Institutional records stay in local typed data and can later be supplied through a CMS. There is no router or CMS dependency.

Use the already installed Three.js package for a procedural Baja illustration. Load it only when requested on the Vehicle page. The renderer accepts a model group from a separate model factory, so an approved GLB can later replace the geometry. The viewer renders on interaction or resize, supports orbit, zoom and camera presets, and has no automatic movement. The gallery remains usable if WebGL fails.

The preview uses copies of supplied SVG logos and selected vehicle renders. The original STEP remains outside the frontend and delivery bundle. Publication rights and final identity are pending review. No public deployment is part of this decision.

## Consequences

Native navigation reloads the page and gives normal browser history, direct URLs and familiar keyboard behavior. Static hosting needs fallback routing. The base frontend remains independent of the 3D payload. On-demand software rendering was verified in Chromium. GPU and touch behavior on physical devices need further validation. The larger Three.js bundle is loaded only when requested. Phase 1.3 will define real model disclosure, optimization and delivery.
