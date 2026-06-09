---
description: "Tasks for Organize Photo Albums feature"
---

# Tasks: Organize Photo Albums

**Input**: Design documents from `/specs/001-organize-photo-albums/`

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 Create Vite project skeleton in webapp/ (webapp/package.json, webapp/index.html, webapp/src/main.js)
- [ ] T002 Create `webapp/src/app/bootstrap.js` to initialize the app and load the SQLite DB (sql.js) from IndexedDB
- [ ] T003 [P] Add developer tooling: `webapp/.eslintrc.json`, `webapp/.prettierrc`, and `webapp/.editorconfig` to enforce code quality

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T004 Implement SQLite persistence layer in `webapp/src/app/db.js` (init, migrate schema from specs/data-model.md, persist DB to IndexedDB)
- [ ] T005 [P] Implement thumbnail blob store in `webapp/src/app/blobStore.js` (IndexedDB helpers for thumbnails and originals)
- [ ] T006 [P] Implement background thumbnail generator in `webapp/src/app/thumbnailWorker.js` (WebWorker)
- [ ] T007 [P] Implement import pipeline in `webapp/src/app/importer.js` (batch import, timestamp normalization, album creation)
- [ ] T008 Configure CI to run linting and tests (`.github/workflows/ci.yml`)
- [ ] T009 Create basic UI shell and routing in `webapp/src/app/App.js` and `webapp/src/main.js` (placeholder Album list view and navigation)

**Checkpoint**: Foundational pieces (DB, blob store, importer, basic UI) must pass lint and unit tests before user story work begins.

---

## Phase 3: User Story 1 - Create & View Albums (Priority: P1) 🎯 MVP

**Goal**: Import photos and display albums grouped by date on the main page.

**Independent Test**: Import fixture photos and verify albums appear with correct photo counts.

### Tests (MUST FAIL FIRST)
- [ ] T010 [P] [US1] Contract/unit test: import fixture and assert albums created by date and counts in `tests/contract/test_albums_grouping.spec.js`

### Implementation
- [ ] T011 [P] [US1] Create `webapp/src/app/models/albums.js` implementing album CRUD using `db.js`
- [ ] T012 [P] [US1] Create `webapp/src/app/components/AlbumList.js` to render top-level albums (list/grid) and read order from `album_order` table
- [ ] T013 [US1] Implement album detail view `webapp/src/app/components/AlbumView.js` that renders photos in a tile grid using thumbnails
- [ ] T014 [US1] Wire album selection and navigation in `webapp/src/app/App.js` and `webapp/src/app/router.js` (if present)
- [ ] T015 [US1] Add unit/integration tests for AlbumList and AlbumView in `tests/unit/test_album_components.spec.js`
- [ ] T016 [US1] Update quickstart and docs: `specs/001-organize-photo-albums/quickstart.md` with run instructions for the feature

**Checkpoint**: US1 should be independently testable and demoable (import fixture → albums visible → open album → tiles visible).

---

## Phase 4: User Story 2 - Re-organize Albums (Priority: P1)

**Goal**: Allow users to reorder albums by dragging and dropping on the main page; ensure albums are never nested.

**Independent Test**: Drag-and-drop reorder persists and is reflected after reload.

### Tests (MUST FAIL FIRST)
- [ ] T017 [P] [US2] E2E test: simulate drag-and-drop and assert new order persisted in `tests/e2e/test_album_reorder.spec.js`

### Implementation
- [ ] T018 [P] [US2] Implement drag-and-drop handlers in `webapp/src/app/components/AlbumList.js` using Pointer Events/Drag API; ensure drop only reorders at top-level
- [ ] T019 [US2] Implement album ordering persistence in `webapp/src/app/models/albumOrder.js` (update `album_order` table)
- [ ] T020 [US2] Add UI affordances and accessibility: keyboard reordering and aria attributes in `webapp/src/app/components/AlbumList.js`
- [ ] T021 [US2] Add unit tests for album reorder logic in `tests/unit/test_album_order.spec.js`
- [ ] T022 [US2] Add integration test verifying no nesting occurs and order persists in `tests/integration/test_album_reorder_persistence.spec.js`

**Checkpoint**: Reordering works with mouse and keyboard and persists reliably.

---

## Phase 5: User Story 3 - Photo Tile Preview (Priority: P2)

**Goal**: Display photos inside an album as tiles with lazy-loading, click-to-preview, and basic actions.

**Independent Test**: Open album and verify initial tiles render quickly and further tiles lazy-load as user scrolls.

### Tests (MUST FAIL FIRST)
- [ ] T023 [P] [US3] Integration test: open album with many photos and assert initial tile render time and lazy-loading behavior in `tests/integration/test_tile_preview.spec.js`

### Implementation
- [ ] T024 [P] [US3] Implement `webapp/src/app/components/TileGrid.js` with virtualization or windowing to optimize rendering
- [ ] T025 [US3] Implement lightbox/preview component `webapp/src/app/components/Lightbox.js` supporting metadata display
- [ ] T026 [US3] Implement selection and bulk action UI in `webapp/src/app/components/SelectionToolbar.js`
- [ ] T027 [US3] Add unit tests for tile rendering and lightbox in `tests/unit/test_tile_and_lightbox.spec.js`
- [ ] T028 [US3] Add performance benchmark script `scripts/benchmarks/import_benchmark.js` to simulate large imports and measure time

**Checkpoint**: Photo tiles render quickly and previewing works; performance benchmark meets SLOs or records metrics for tuning.

---

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T029 [P] Documentation updates: `docs/` updates and inline code docs for modules under `webapp/src/app/`
- [ ] T030 Code cleanup and refactoring across `webapp/src/app/` per linting suggestions
- [ ] T031 [P] Performance optimizations (thumbnail caching, worker tuning) in `webapp/src/app/thumbnailWorker.js` and `webapp/src/app/blobStore.js`
- [ ] T032 Security hardening: ensure no secrets checked in, Content Security Policy in `webapp/index.html`
- [ ] T033 Run quickstart validation: follow `specs/001-organize-photo-albums/quickstart.md` and ensure the dev flow works on a fresh clone

---

## Dependencies & Execution Order

- **Setup (Phase 1)**: No dependencies - start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS user stories
- **User Stories (Phase 3+)**: Depend on Foundational completion
- **Polish**: Depends on user story completion

## Parallel Opportunities

- Tasks labeled `[P]` can be worked on in parallel by different developers (tooling, blob store, thumbnail worker, independent unit tests, etc.).

## Implementation Strategy

1. Complete Phase 1 and Phase 2 (foundation) with CI gates passing
2. Implement User Story 1 (MVP) end-to-end and validate with contract tests
3. Implement User Story 2 and 3 in priority order, running E2E tests after each
4. Polish and optimize performance
