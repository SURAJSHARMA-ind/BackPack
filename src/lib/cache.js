// Small in-memory cache where every entry expires after a time to live.
export function createCache({ ttlMs = 60000, now = () => Date.now() } = {}) {
  const entries = new Map();

  return {
    get(key) {
      const entry = entries.get(key);
      if (!entry) return undefined;
      if (entry.expiresAt < now()) {
        entries.delete(key);
        return undefined;
      }
      return entry.value;
    },

    set(key, value, ttl = ttlMs) {
      entries.set(key, { value, expiresAt: now() + ttl });
    },

    has(key) {
      return entries.has(key);
    },

    delete(key) {
      return entries.delete(key);
    },

    clear() {
      entries.clear();
    },

    get size() {
      return entries.size;
    },
  };
}
