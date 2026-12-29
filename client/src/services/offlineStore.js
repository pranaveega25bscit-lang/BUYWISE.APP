const CACHE_KEY = 'buywise_offline_cache';

export function saveCache(key, data) {
  try {
    const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
    cache[key] = { data, savedAt: Date.now() };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {}
}

export function loadCache(key) {
  try {
    const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
    return cache[key] ? cache[key].data : null;
  } catch {
    return null;
  }
}

export function saveOfflineProgress(payload) {
  try {
    const queue = JSON.parse(localStorage.getItem('buywise_offline_queue') || '[]');
    queue.push({ ...payload, at: Date.now() });
    localStorage.setItem('buywise_offline_queue', JSON.stringify(queue));
  } catch {}
}

export function getOfflineQueue() {
  try { return JSON.parse(localStorage.getItem('buywise_offline_queue') || '[]'); }
  catch { return []; }
}

export function clearOfflineQueue() {
  localStorage.removeItem('buywise_offline_queue');
}
