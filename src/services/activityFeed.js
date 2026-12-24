// Helpers for the combined activity list shown across networks.

// Merge several lists, drop repeated transactions and sort newest first.
export function mergeActivity(...lists) {
  const seen = new Set();
  const merged = [];
  for (const item of lists.flat()) {
    if (seen.has(item.hash)) continue;
    seen.add(item.hash);
    merged.push(item);
  }
  return merged.sort((a, b) => b.time - a.time);
}

export function filterByNetwork(items, networkId) {
  return networkId ? items.filter((item) => item.networkId === networkId) : items;
}

// Group items under a local-date label, e.g. "Dec 23, 2026". Keeps the input order.
export function groupByDay(items, locale = "en-US") {
  const groups = new Map();
  for (const item of items) {
    const label = new Date(item.time * 1000).toLocaleDateString(locale, {
      dateStyle: "medium",
    });
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(item);
  }
  return [...groups.entries()].map(([label, entries]) => ({ label, entries }));
}

export function countByDirection(items) {
  const counts = { sent: 0, received: 0 };
  for (const item of items) {
    if (item.direction in counts) counts[item.direction] += 1;
  }
  return counts;
}
