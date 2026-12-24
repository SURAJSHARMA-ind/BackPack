// Minimal publish/subscribe bus for decoupled UI events.
export function createEventBus() {
  const listeners = new Map();

  function on(event, handler) {
    if (!listeners.has(event)) listeners.set(event, []);
    listeners.get(event).push(handler);
    return () => off(event, handler);
  }

  function off(event, handler) {
    const handlers = listeners.get(event);
    if (!handlers) return;
    const index = handlers.indexOf(handler);
    if (index !== -1) handlers.splice(index, 1);
  }

  function emit(event, payload) {
    const handlers = listeners.get(event) ?? [];
    for (const handler of handlers) {
      handler(payload);
    }
  }

  return { on, off, emit };
}
