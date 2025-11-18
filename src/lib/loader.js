let listeners = [];

export const loader = {
  show() {
    listeners.forEach((cb) => cb(true));
  },
  hide() {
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
