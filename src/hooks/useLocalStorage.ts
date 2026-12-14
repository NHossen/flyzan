"use client";

import { useCallback, useSyncExternalStore } from "react";

/** String preference persisted in localStorage. SSR-safe: server and first client render use `initial`. */
export function useLocalStorage<T extends string>(key: string, initial: T): [T, (value: T) => void] {
  const eventName = `flyzan:ls:${key}`;

  const subscribe = useCallback(
    (cb: () => void) => {
      window.addEventListener("storage", cb);
      window.addEventListener(eventName, cb);
      return () => {
        window.removeEventListener("storage", cb);
        window.removeEventListener(eventName, cb);
      };
    },
    [eventName],
  );

  const getSnapshot = useCallback((): T => {
    try {
      return (window.localStorage.getItem(key) as T | null) ?? initial;
    } catch {
      return initial;
    }
  }, [key, initial]);

  const value = useSyncExternalStore(subscribe, getSnapshot, () => initial);

  const set = useCallback(
    (next: T) => {
      try {
        window.localStorage.setItem(key, next);
      } catch {
        /* storage unavailable: preference lasts for this render only */
      }
      window.dispatchEvent(new Event(eventName));
    },
    [key, eventName],
  );

  return [value, set];
}
