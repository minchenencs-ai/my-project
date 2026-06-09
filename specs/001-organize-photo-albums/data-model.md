# Data Model

This document defines the SQLite schema used by the application (persisted
via `sql.js`). The schema focuses on efficient date-based grouping and fast
access to thumbnails.

## Tables

-- Albums table
CREATE TABLE albums (
  id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL,
  grouping_date TEXT NOT NULL, -- ISO date (YYYY-MM-DD) used for day grouping
  photo_count INTEGER DEFAULT 0,
  cover_photo_id TEXT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_albums_grouping_date ON albums(grouping_date);

-- Photos table
CREATE TABLE photos (
  id TEXT PRIMARY KEY,
  album_id TEXT REFERENCES albums(id) ON DELETE SET NULL,
  filename TEXT,
  filepath TEXT, -- optional reference (File System Access handle ID or URI)
  timestamp TEXT, -- original capture timestamp (ISO 8601)
  thumbnail_blob_ref TEXT, -- key for blob store in IndexedDB
  metadata_json TEXT, -- camera info, dimensions, etc.
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_photos_timestamp ON photos(timestamp);
CREATE INDEX idx_photos_album ON photos(album_id);

-- Album order (explicit ordering for top-level albums)
CREATE TABLE album_order (
  album_id TEXT PRIMARY KEY REFERENCES albums(id),
  position INTEGER NOT NULL
);

## Blob storage (IndexedDB)

- Thumbnails: stored in IndexedDB under a predictable key (e.g., `thumb_<photo_id>`).
- Originals: either stored in IndexedDB as `orig_<photo_id>` or referenced
  via File System Access handles when available.

## Example queries

- Albums for a month:
  SELECT * FROM albums WHERE grouping_date LIKE '2026-06-%' ORDER BY position;
- Photos in album:
  SELECT * FROM photos WHERE album_id = ? ORDER BY timestamp ASC;
