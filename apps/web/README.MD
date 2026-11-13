# CEFAST institutional frontend

React + TypeScript + Vite, with plain CSS and feature-based static content.

See the [root README](../../README.MD) for Docker/direct execution, validation commands and content replacement instructions. See [ADR-0003](../../docs/adr/ADR-0003-master-development-roadmap.md) for milestone scope and validation status.

No backend is required in Phase 1. Existing Three.js/React Three Fiber/GSAP dependencies are reserved for future milestones and are not imported by this frontend.

## Immersive Home checks

From this directory, run npm ci, npx playwright install chromium, npm test, npm run lint and npm run build. The test runner opens a temporary loopback Vite server and closes it after the suite. Its glTF fixture is synthetic and injected only into the test browser.
