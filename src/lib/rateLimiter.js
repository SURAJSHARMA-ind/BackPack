// Token bucket: allows bursts up to `capacity`, then `refillPerSecond` calls per second.
export function createRateLimiter({ capacity, refillPerSecond, now = () => Date.now() }) {
  let tokens = capacity;
  let lastRefill = now();

  function refill() {
    const current = now();
    tokens += ((current - lastRefill) / 1000) * refillPerSecond;
    lastRefill = current;
  }

  return {
    tryRemove(count = 1) {
      refill();
      if (tokens >= count) {
        tokens -= count;
        return true;
      }
      return false;
    },

    available() {
      refill();
      return Math.floor(tokens);
    },
  };
}
