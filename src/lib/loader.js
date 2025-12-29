let listeners = [];
let requestCount = 0;

export const loader = {
  show() {
    requestCount++;
    if (requestCount === 1) {
      listeners.forEach((cb) => cb(true));
    }
  },
  hide() {
    requestCount = Math.max(0, requestCount - 1);
    if (requestCount === 0) {
      listeners.forEach((cb) => cb(false));
    }
  },
  reset() {
    // Force reset loader state - useful when redirecting or recovering from errors
    requestCount = 0;
    listeners.forEach((cb) => cb(false));
  },
  // Loader component will subscribe like toast does internally
  subscribe(cb) {
    listeners.push(cb);
    return () => {
      listeners = listeners.filter((fn) => fn !== cb);
    };
  },
};
