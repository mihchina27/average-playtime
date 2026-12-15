export interface Playtime {
  /** Mean playtime in minutes, 0 if unknown. */
  average: number;
  /** Median playtime in minutes, 0 if unknown. */
  median: number;
}

const CACHE_PREFIX = "average-playtime:";
/** SteamSpy updates once a day and asks not to be queried more often than that. */
const CACHE_MS = 24 * 60 * 60 * 1000;

const pending = new Map<number, Promise<Playtime | undefined>>();

/** Non-Steam shortcuts get ids from 2^31 up, which SteamSpy knows nothing about. */
export function isSteamApp(appId: number | undefined): appId is number {
  return appId !== undefined && appId > 0 && appId < 2 ** 31;
}

export function getCachedPlaytime(appId: number): Playtime | undefined {
  try {
    const entry = JSON.parse(localStorage.getItem(CACHE_PREFIX + appId) ?? "null");
    if (entry && Date.now() - entry.savedAt < CACHE_MS) return entry.playtime;
  } catch {
    // An unreadable entry is the same as none: it gets fetched and overwritten
  }
  return undefined;
}

async function fetchPlaytime(appId: number): Promise<Playtime | undefined> {
  const { ok, average, median } = await backend.GetPlaytime(appId);
  // Failures aren't cached, so the next visit to the page tries again
  if (!ok) return undefined;

  const playtime = { average, median };
  try {
    localStorage.setItem(CACHE_PREFIX + appId, JSON.stringify({ savedAt: Date.now(), playtime }));
  } catch (e) {
    console.warn("Could not cache playtime", e);
  }
  return playtime;
}

export function loadPlaytime(appId: number): Promise<Playtime | undefined> {
  let request = pending.get(appId);
  if (!request) {
    request = fetchPlaytime(appId).finally(() => pending.delete(appId));
    pending.set(appId, request);
  }
  return request;
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
  const hours = minutes / 60;
  const rounded = hours < 100 ? Math.round(hours * 10) / 10 : Math.round(hours);
  return `${rounded.toLocaleString()} ${rounded === 1 ? "hour" : "hours"}`;
}
