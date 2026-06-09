import { initDb } from './db.js';
import { renderAlbumList } from './components/AlbumList.js';

export async function initApp() {
  await initDb();
  const container = document.getElementById('album-list');
  renderAlbumList(container);
}
