let SQL = null;
let db = null;

export async function initDb() {
  if (db) return db;
  // Lazy-load sql.js
  const initSqlJs = (await import('sql.js')).default;
  SQL = await initSqlJs({ locateFile: file => `/node_modules/sql.js/dist/${file}` });
  // Create a new in-memory DB for now; persistence to IndexedDB to be added.
  db = new SQL.Database();
  // Run schema migration (from specs/data-model.md)
  const schema = `
    CREATE TABLE IF NOT EXISTS albums (
      id TEXT PRIMARY KEY,
      display_name TEXT NOT NULL,
      grouping_date TEXT NOT NULL,
      photo_count INTEGER DEFAULT 0,
      cover_photo_id TEXT,
      sort_order INTEGER DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS photos (
      id TEXT PRIMARY KEY,
      album_id TEXT,
      filename TEXT,
      filepath TEXT,
      timestamp TEXT,
      thumbnail_blob_ref TEXT,
      metadata_json TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS album_order (
      album_id TEXT PRIMARY KEY,
      position INTEGER NOT NULL
    );
  `;
  db.run(schema);
  return db;
}

export function getDb() {
  if (!db) throw new Error('DB not initialized');
  return db;
}
