import { getDb } from '../db.js';

export function listAlbums() {
  const db = getDb();
  const res = db.exec("SELECT id, display_name, photo_count, sort_order FROM albums ORDER BY sort_order ASC");
  if (!res || res.length === 0) return [];
  const values = res[0].values;
  return values.map(row => ({ id: row[0], display_name: row[1], photo_count: row[2], sort_order: row[3] }));
}

export function createAlbum(id, display_name, grouping_date) {
  const db = getDb();
  db.run('INSERT INTO albums (id, display_name, grouping_date, photo_count) VALUES (?, ?, ?, 0)', [id, display_name, grouping_date]);
}
