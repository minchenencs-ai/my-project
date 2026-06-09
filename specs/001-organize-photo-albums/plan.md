# Implementation Plan: Organize Photo Albums

**Branch**: `main` | **Date**: 2026-06-08 | **Spec**: specs/001-organize-photo-albums/spec.md

**Input**: Feature specification from `specs/001-organize-photo-albums/spec.md`

**Note**: Vite-based web app with minimal libraries; vanilla HTML/CSS/JS preferred.

## Summary

Automatic date-based photo albums with reorderable album UI and tile-style
photo previews. The MVP is a client-side web application built with Vite,
vanilla JavaScript, and local SQLite (via sql.js) persisted to IndexedDB.
Design focuses on minimal dependencies, offline-capability, and efficient
thumbnailing for large imports (up to 10k photos).

## Technical Context

**Language/Version**: JavaScript (ES2022), targeting modern browsers (Chrome,
Safari, Firefox latest stable). Development tooling via Node.js 18+ and Vite.

**Primary Dependencies**: Vite (dev server/build), sql.js (SQLite WASM), a
minimal IndexedDB wrapper (small helper, optional), Playwright for E2E tests,
and Jest for unit tests (optional — small test harness).

**Storage**: Local-only metadata stored in SQLite via `sql.js` (WASM) with the
database file persisted into IndexedDB. Thumbnails and image blobs stored in
IndexedDB (separate blob store) to avoid bloating the SQLite file. Originals
can be stored in IndexedDB or referenced via the File System Access API when
available.

**Testing**: Unit tests with Jest; E2E UI tests with Playwright to verify
drag-and-drop, import flow, and performance scenarios. Performance tests for
importing large batches will use headless runs and synthetic fixtures.

**Target Platform**: Web browser (desktop-first responsive UI). Progressive
enhancements for mobile supported but not primary MVP target.

**Project Type**: Single-page web application (frontend-only) with local
storage.

**Performance Goals**:
- First tile screen renders within 1s for typical consumer hardware (measured
  in CI on representative VM/runner).
- Import 10k photos without UI freeze — background processing with batching.

**Constraints**:
- Offline-capable: all core features work without network access.
- No cloud upload in MVP; all images and metadata remain local to the user.

**Scale/Scope**: Designed to handle personal libraries up to 10k photos in the
MVP. Larger scales require future optimization (external storage or chunked
blob storage).

## Constitution Check

Gates from ` .specify/memory/constitution.md `:
- **Code Quality**: Enforce linting and formatting in CI; PRs must include
  reasoning for complexity increases.
- **Testing Standards**: Tests written for new behaviors; CI runs unit and E2E
  suites.
- **User Experience Consistency**: Follow UI patterns for accessibility and
  predictable behavior; DRAG/DROP must not allow nesting.
- **Performance Requirements**: Define and validate performance SLOs for
  import and tile rendering.

All gates are satisfied by the plan (linting, tests, UX rules, and SLOs are
defined). Implementation must include CI updates to enforce linting and tests.

## Project Structure

Selected structure (minimal Vite frontend project):

```
webapp/
├── index.html
├── src/
│   ├── main.js
│   ├── app/
│   │   ├── components/
│   │   └── styles/
│   └── assets/
├── public/
└── tests/
    ├── unit/
    └── e2e/
```

Implementation will place code under `webapp/` at repository root. The
`specs/001-organize-photo-albums` folder will hold `plan.md`, `research.md`,
`data-model.md`, `quickstart.md`, and `contracts/` as required.

## Phase 0: Research (Outputs: research.md)

Decisions already made:
- Use Vite + vanilla JS to keep bundle minimal and development fast.
- Use `sql.js` (SQLite WASM) for metadata and persist DB to IndexedDB.
- Store thumbnails in IndexedDB blob store; store full-size images in
  IndexedDB or optional File System Access API.

Alternatives considered:
- Server-backed SQLite or cloud storage — rejected for MVP due to privacy and
  complexity.
- Use pure IndexedDB schema (no SQLite) — rejected because SQL simplifies
  queries for grouping and indexing; however, IndexedDB-only remains a viable
  alternative if WASM SQLite proves heavy on some devices.

Research artifact: `research.md` documents tradeoffs and benchmarks.

## Phase 1: Design & Contracts (Outputs: data-model.md, quickstart.md, contracts/)

- `data-model.md`: Define `albums`, `photos`, and `album_order` tables with
  schema and indexes.
- `quickstart.md`: Development quickstart using `npm`, `vite`, and how to run
  the app locally.
- `contracts/`: UI contract describing drag-and-drop reordering messages and
  data exchange formats for import and album metadata.

## Next Steps

1. Create `research.md`, `data-model.md`, `quickstart.md` (done by this
   invocation).
2. Update agent context file so downstream agents reference this plan.
3. Commit plan and artifacts (optional pre/post hooks available).
4. Run `/speckit.tasks` to generate concrete tasks from the plan.

