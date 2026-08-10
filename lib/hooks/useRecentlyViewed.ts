export function addRecentlyViewed(id: string) {
  if (typeof window === 'undefined') return;

  const storageKey = 'budgetbazar.recentlyViewed';
  const raw = window.localStorage.getItem(storageKey);
  let ids: string[] = [];

  if (raw) {
    try {
      ids = JSON.parse(raw) as string[];
    } catch {
      ids = [];
    }
  }

  ids = [id, ...ids.filter((item) => item !== id)].slice(0, 10);
  window.localStorage.setItem(storageKey, JSON.stringify(ids));
}

export function getRecentlyViewed() {
  if (typeof window === 'undefined') return [] as string[];

  const raw = window.localStorage.getItem('budgetbazar.recentlyViewed');
  if (!raw) return [];

  try {
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}
