import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

// true on the client after hydration, false during SSR and the hydration pass.
// Ref :: https://github.com/pacocoursey/next-themes#avoid-hydration-mismatch
export default function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
