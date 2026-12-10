import { STORAGE_KEY } from './core.js';
import { DEMO_PLAYLISTS } from './pages-playlists.js';

// What a first-time visitor of the Pages demo finds queued: the "Cautiously Optimistic" playlist,
// opening on its first song. Only the demo seeds this; the desktop app starts empty.
const SEED_PLAYLIST_ID = 'PLMrWTiYNwCNkQsJcxg4tsR0rytX0sp_5r';

export function demoSeedState() {
  const playlist = DEMO_PLAYLISTS.find(item => item.id === SEED_PLAYLIST_ID);
  return {
    version: 2,
    playlist: playlist.tracks,
    selectedId: playlist.tracks[0].id,
    activePlaylist: { id: playlist.id, source: playlist.source, title: playlist.title, thumbnail: playlist.thumbnail },
  };
}

// Seeds only when nothing was ever saved here, so a visitor who clears or changes the queue keeps their choice.
export function seedFirstVisit(storage) {
  try {
    if (storage.getItem(STORAGE_KEY) === null) storage.setItem(STORAGE_KEY, JSON.stringify(demoSeedState()));
  } catch { /* Storage can be blocked; the player then starts with an empty queue. */ }
}
