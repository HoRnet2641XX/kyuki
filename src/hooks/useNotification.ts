"use client";

import { useCallback, useEffect, useRef } from "react";
import { notify, requestNotificationPermission } from "@/lib/notification";

/**
 * React wrapper around the notification facade.
 *
 *   - Asks for permission exactly once per mount (on a user gesture is best,
 *     but OSes accept app startup too). We keep retries idempotent.
 *   - Exposes a `send(title, body)` that is a no-op when the window is
 *     currently focused — if the user can already see the UI, firing a
 *     native notification is just noise.
 */
export function useNotification() {
  // Track granted state locally so `send` doesn't await the permission
  // check on every call.
  const grantedRef = useRef<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    requestNotificationPermission().then((ok) => {
      if (!cancelled) grantedRef.current = ok;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const send = useCallback((title: string, body: string) => {
    if (!grantedRef.current) return;
    // When the window is focused the in-app cut-in already has the user's
    // attention — suppress the duplicate OS notification.
    if (typeof document !== "undefined" && document.hasFocus()) return;
    notify(title, body);
  }, []);

  return { send };
}
