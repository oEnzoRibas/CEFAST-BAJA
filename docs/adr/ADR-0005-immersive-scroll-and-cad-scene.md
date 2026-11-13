# ADR-0005 — Scroll-directed engineering story and CAD scene

- **Status:** Proposed for review
- **Date:** 2026-11-13

## Context

The first immersive delivery covers three Home chapters. PR #8 is merged, and the current staging commit already contains the ADR changes from the head of PR #9. The institutional routes and the existing Cars gallery are the baseline. The repository contains original STEP and renders, but no approved GLB/glTF derivative.

## Decision

The Home uses one sticky visual stage and semantic chapter sections in normal document flow. GSAP ScrollTrigger scrubs one timeline. Its progress drives image framing and, when an approved model exists, interpolates the camera position and look-at target through three authored poses. Lenis uses GSAP's ticker with its own RAF disabled. Its scroll events update ScrollTrigger. Native scrolling resumes when the effect is torn down or reduced motion is enabled. Teardown reverts the GSAP context and removes the ticker callback, listeners and Lenis instance. Other portal routes retain their existing behavior.

The typed model manifest records availability, model format, CAD revision and checksum, approval reference, meters, Y-up coordinates, camera poses, and optional component IDs, glTF node names, subsystem mappings and reversible explosion offsets. Approval references are editorial evidence reviewed by the team, not verified by the loader. The default manifest is unavailable. The Home shows the supplied render, clearly labeled, while approval is pending. No model request or WebGL context is created for that state.

The Three.js stage loads on demand for an approved manifest. GLTFLoader supports GLB/glTF and the included Meshopt decoder. The scene preserves the model transforms. Rendering is driven by scroll and resize, suspended outside the viewport and capped at 1.5 device pixel ratio and a 1600-pixel longest edge. The image remains available during load, WebGL failure and context loss. Teardown releases resources and aborts the initial fetch.

## CAD publication pipeline

Work offline on a copy after the team approves the revision and disclosure scope. Record the STEP filename, SHA-256, CAD revision, conversion tool and version, original units, axis transform, removed or simplified parts, and publication approval. Confirm the AP242/AP214 discrepancy in the source header with the chosen importer. Preserve dimensions, relative part transforms and stable component IDs. Export meters and Y-up coordinates, record transforms and use PBR materials. Compare exported bounds and reference part positions to CAD before optimization. Measure transfer size and triangle count, then evaluate Meshopt, compressed textures and LOD against the budget. Record all optimizations and validate the reviewed derivative before distributing it through the approved R2 path. Keep the original STEP outside the frontend.

## Follow-up

The first slice implements the Home timeline and model loader. Component picking, isolation, exploded view, texture decoders, LOD, expanded chapters and the interactive organization tree are subsequent slices. The Cars procedural illustration remains explicitly identified as illustrative under ADR-0004. Render publication rights and the real model approval are still pending.

## Validation and initial budgets

Lint, TypeScript, production build and three Node/Chromium tests passed. The browser tests drive real wheel input, verify the 320 px layout and keyboard navigation, exercise reduced motion and use an in-memory synthetic triangle to validate glTF camera motion and fallback after download and WebGL context errors. This fixture is not shipped. Compose configuration validated. Runtime Compose validation was unavailable because the Docker Desktop Linux engine pipe was absent.

Vite reports 127.71 kB gzip for entry JavaScript, 3.58 kB gzip for entry CSS and 120.04 kB for the hero JPEG. The on-demand CAD stage and shared Three.js chunks are 22.42 kB and 142.14 kB gzip respectively. Initial review budgets are 140 kB gzip for entry JavaScript, 5 kB gzip for entry CSS and 130 kB for the hero JPEG. The production CAD transfer and geometry budgets must be measured against an approved model on target devices. These sizes do not measure load time or frame rate.
