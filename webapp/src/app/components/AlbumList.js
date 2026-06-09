import { listAlbums, createAlbum } from '../models/albums.js';

export function renderAlbumList(container) {
  container.innerHTML = '';
  const albums = listAlbums();
  if (albums.length === 0) {
    const msg = document.createElement('div');
    msg.textContent = 'No albums yet. Use the importer to add photos.';
    container.appendChild(msg);
    return;
}


  const grid = document.createElement('div');
  grid.style.display = 'grid';
  grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
  grid.style.gap = '12px';
  albums.forEach(a => {
    const card = document.createElement('div');
    card.style.border = '1px solid #ccc';
    card.style.padding = '8px';
    const title = document.createElement('h3');
    title.textContent = `${a.display_name} (${a.photo_count})`;
    card.appendChild(title);
    grid.appendChild(card);
  });
  container.appendChild(grid);
}
