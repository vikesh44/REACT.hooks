import { useSyncExternalStore } from "react";

const counterStore = (() => {
  let count = 0;
  const listeners = new Set();
  setInterval(() => {
    count += 1;
    listeners.forEach((l) => l());
  }, 1000);
  return {
    subscribe(cb) {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getState() {
      return count;
    },
  };
})();

export default function UseSyncExternalStoreDemo() {
  const count = useSyncExternalStore(counterStore.subscribe, counterStore.getState, counterStore.getState);
  return (
    <div>
      <h3>useSyncExternalStore</h3>
      <p>External store count: {count}</p>
    </div>
  );
}
