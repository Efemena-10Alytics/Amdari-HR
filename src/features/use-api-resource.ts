"use client";

import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "@/lib/api";

export type AsyncState<T> =
  /** No request can be made yet — typically because nobody is signed in. */
  | { status: "idle"; data: null; error: null }
  | { status: "loading"; data: null; error: null }
  | { status: "ready"; data: T; error: null }
  | { status: "error"; data: null; error: string };

const INITIAL = { status: "loading", data: null, error: null } as const;
const IDLE = { status: "idle", data: null, error: null } as const;

/**
 * Loads one API resource.
 *
 * `load` must be memoised by the caller (useCallback): it is the effect's
 * dependency, so an inline function would refetch on every render. Pass null
 * while the request cannot be made yet — typically before a token exists.
 *
 * State is only ever set from the promise's callbacks, never synchronously in
 * the effect body, which keeps React's cascading-render rule happy. A refetch
 * therefore keeps showing the previous data until the new data lands.
 */
export function useApiResource<T>(
  load: ((signal: AbortSignal) => Promise<T>) | null,
  fallbackMessage = "Something went wrong. Please try again.",
): AsyncState<T> & { reload: () => void } {
  const [state, setState] = useState<AsyncState<T>>(INITIAL);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (!load) return;

    const controller = new AbortController();
    let active = true;

    load(controller.signal)
      .then((data) => {
        if (active) setState({ status: "ready", data, error: null });
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof DOMException && error.name === "AbortError") return;
        setState({ status: "error", data: null, error: errorMessage(error, fallbackMessage) });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [load, nonce, fallbackMessage]);

  const reload = useCallback(() => setNonce((current) => current + 1), []);

  // Without a loader there is nothing in flight, so say so rather than
  // leaving the screen on a spinner that will never resolve.
  if (!load) return { ...IDLE, reload };

  return { ...state, reload };
}
