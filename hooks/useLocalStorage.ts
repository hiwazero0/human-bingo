"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseLocalStorageResult<T> {
  value: T;
  /** Applies the update to the latest value, saves it, and returns the result. */
  update: (updater: (current: T) => T) => T;
  /** False until saved data has been read (always false during prerender). */
  isLoaded: boolean;
  /** True when the last save failed, e.g. storage is full or blocked. */
  saveFailed: boolean;
}

/**
 * State that survives a refresh and stays in step across tabs.
 * `initialValue` and `isValid` must be stable references.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  isValid: (value: unknown) => value is T,
): UseLocalStorageResult<T> {
  const [value, setValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  // Async callers (photo processing) must build on the latest value, not on
  // the one captured when they started.
  const latest = useRef<T>(initialValue);

  useEffect(() => {
    const apply = (raw: string | null) => {
      let next = initialValue;
      if (raw !== null) {
        try {
          const parsed: unknown = JSON.parse(raw);
          if (isValid(parsed)) next = parsed;
        } catch {
          // Corrupt data: start from the initial value.
        }
      }
      latest.current = next;
      setValue(next);
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) apply(event.newValue);
    };

    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(key);
    } catch {
      setSaveFailed(true); // Storage is blocked by browser settings.
    }
    apply(saved);
    setIsLoaded(true);

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key, initialValue, isValid]);

  const update = useCallback(
    (updater: (current: T) => T): T => {
      const next = updater(latest.current);
      latest.current = next;
      setValue(next);
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
        setSaveFailed(false);
      } catch {
        setSaveFailed(true);
      }
      return next;
    },
    [key],
  );

  return { value, update, isLoaded, saveFailed };
}
