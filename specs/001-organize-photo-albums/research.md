# Research: Implementation Decisions for Photo Albums

Decision summary
- Platform: Web app (browser) — chosen for ease of distribution and quick
  iteration.
- Build: Vite — minimal, fast dev server and build pipeline.
- UI: Vanilla HTML/CSS/JS — keep dependency surface small and implement
  drag-and-drop with native browser APIs (Drag and Drop / Pointer Events).
- Storage: SQLite (sql.js WASM) for metadata persisted to IndexedDB; image
  thumbnails and blobs stored in IndexedDB.

Rationale and tradeoffs
- SQLite (sql.js) vs IndexedDB-only:
  - SQLite offers expressive queries (GROUP BY date, complex joins, indexes)
    which simplify album grouping and reporting. The `sql.js` WASM build is
    reasonably small and well-supported.
  - IndexedDB-only would avoid WASM but requires more code for indexing and
    complex queries. Chosen: `sql.js` for developer productivity.

- Thumbnails & blobs in IndexedDB:
  - Storing binary blobs in IndexedDB keeps SQLite small and performant.
  - For large imports, store thumbnails only and lazily fetch/restore full
    images if needed.

- File System Access API fallback:
  - When available (Chromium-based browsers), the File System Access API
    allows referencing local files without copying them into IndexedDB.
  - For cross-browser compatibility, provide an IndexedDB fallback.

Benchmarks / Performance notes
- Prototype import pipeline should batch operations (e.g., 200 images per
  batch) and yield to the main thread to keep UI responsive.
- Thumbnail generation must run in a WebWorker for large imports.

Alternatives considered
- Server-backed storage (S3/Postgres): rejected for MVP due to privacy and
  additional infra cost.
- Electron desktop app: considered for richer file access, but increases
  packaging complexity. May be a later platform target if local FS access is
  a priority.

Conclusion
- The selected approach balances developer productivity, offline capability,
  and minimal dependencies. Implementation tasks will validate performance on
  representative data sets and adjust thumbnailing and batching strategies as
  needed.
