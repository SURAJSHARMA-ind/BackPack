const defaultSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Run an async task, retrying with exponential backoff. Rethrows the last error.
export async function retry(task, { attempts = 3, baseDelayMs = 200, sleep = defaultSleep } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await task(attempt);
    } catch (error) {
      lastError = error;
      await sleep(baseDelayMs * 2 ** attempt);
    }
  }
  throw lastError;
}
