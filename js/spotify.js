import { CONFIG } from './config.js';

const STORAGE_KEY = 'living_room_spotify_playlists';

function loadPlaylists() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) && saved.length ? saved : CONFIG.defaultPlaylists;
  } catch {
    return CONFIG.defaultPlaylists;
  }
}

function savePlaylists(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function openSpotifyTarget(uri) {
  window.open(uri, '_blank', 'noopener');
}

function renderList(playlists) {
  const container = document.getElementById('spotify-list');
  container.innerHTML = '';

  playlists.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'sp-item';
    card.innerHTML = `<span class="sp-title">${item.name}</span><span class="sp-play">▶</span>`;
    card.addEventListener('click', () => openSpotifyTarget(item.uri));
    container.appendChild(card);
  });
}

export function initSpotify() {
  let playlists = loadPlaylists();
  renderList(playlists);

  const toggleBtn = document.getElementById('spotify-add-toggle');
  const form = document.getElementById('spotify-add-form');

  toggleBtn.addEventListener('click', () => form.classList.toggle('hidden'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sp-name').value.trim();
    const uri = document.getElementById('sp-uri').value.trim();
    if (!name || !uri) return;

    playlists = [{ name, uri }, ...playlists];
    savePlaylists(playlists);
    renderList(playlists);
    form.reset();
    form.classList.add('hidden');
  });
}
