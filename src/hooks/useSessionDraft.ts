import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

/** Tab-local recovery. Storage failures must never stop a form from working. */
export function useSessionDraft<T>(
  key: string,
  initial: T,
): [T, Dispatch<SetStateAction<T>>, () => void] {
  const initialRef = useRef(initial);
  initialRef.current = initial;
  const [state, setState] = useState<{ key: string; value: T; ready: boolean }>(
    { key, value: initial, ready: false },
  );
  const cleared = useRef(new Set<string>());
  useEffect(() => {
    let value = initialRef.current;
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) {
        const draft = JSON.parse(raw);
        if (draft.expires > Date.now() && draft.value != null)
          value = draft.value;
        else sessionStorage.removeItem(key);
      }
    } catch {
      /* unavailable storage: keep the in-memory form */
    }
    setState({ key, value, ready: true });
  }, [key]);
  useEffect(() => {
    if (!state.ready || state.key !== key || cleared.current.has(key)) return;
    try {
      sessionStorage.setItem(
        key,
        JSON.stringify({ value: state.value, expires: Date.now() + 86400000 }),
      );
    } catch {
      /* quota/private mode */
    }
  }, [key, state]);
  const update: Dispatch<SetStateAction<T>> = useCallback(
    (next) => {
      cleared.current.delete(key);
      setState((previous) => {
        const value =
          previous.key === key ? previous.value : initialRef.current;
        return {
          key,
          ready: true,
          value:
            typeof next === "function" ? (next as (p: T) => T)(value) : next,
        };
      });
    },
    [key],
  );
  const clear = useCallback(() => {
    cleared.current.add(key);
    try {
      sessionStorage.removeItem(key);
    } catch {
      /* optional */
    }
  }, [key]);
  return [state.key === key ? state.value : initial, update, clear];
}
