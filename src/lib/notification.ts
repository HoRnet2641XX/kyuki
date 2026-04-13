"use client";

/**
 * Notification facade.
 *
 * In Tauri the OS notification plugin delivers real native notifications
 * (Notification Center on macOS, Action Center on Windows). In a plain
 * browser we fall back to the Web Notifications API. When neither is
 * available — or the user declines — every call quietly no-ops.
 *
 * The module is intentionally side-effect free until `requestPermission`
 * is called, so importing it never prompts the user unexpectedly.
 */

type TauriAvailable =
  | { kind: "tauri"; send: (title: string, body: string) => Promise<void> }
  | { kind: "web" }
  | { kind: "none" };

// Resolved lazily on first use so SSR never touches window.
let runtime: TauriAvailable | null = null;

function isTauriEnv(): boolean {
  // Tauri injects this global on window before the webview loads the bundle.
  return (
    typeof window !== "undefined" &&
    typeof (window as unknown as { __TAURI_INTERNALS__?: unknown })
      .__TAURI_INTERNALS__ !== "undefined"
  );
}

async function resolveRuntime(): Promise<TauriAvailable> {
  if (runtime) return runtime;

  if (typeof window === "undefined") {
    runtime = { kind: "none" };
    return runtime;
  }

  if (isTauriEnv()) {
    // Dynamic import so the Tauri plugin isn't bundled for pure-web builds.
    const mod = await import("@tauri-apps/plugin-notification");
    runtime = {
      kind: "tauri",
      send: async (title, body) => {
        mod.sendNotification({ title, body });
      },
    };
    return runtime;
  }

  if ("Notification" in window) {
    runtime = { kind: "web" };
    return runtime;
  }

  runtime = { kind: "none" };
  return runtime;
}

/**
 * Ask for permission if we haven't yet. Safe to call repeatedly — the OS /
 * browser deduplicates. Returns true when we may send notifications.
 */
export async function requestNotificationPermission(): Promise<boolean> {
  const r = await resolveRuntime();
  if (r.kind === "none") return false;

  if (r.kind === "tauri") {
    const { isPermissionGranted, requestPermission } = await import(
      "@tauri-apps/plugin-notification"
    );
    if (await isPermissionGranted()) return true;
    const result = await requestPermission();
    return result === "granted";
  }

  // Web
  if (Notification.permission === "granted") return true;
  if (Notification.permission === "denied") return false;
  const result = await Notification.requestPermission();
  return result === "granted";
}

/**
 * Fire a notification. Silently no-ops if permission hasn't been granted —
 * callers don't have to handle a rejected promise or check state first.
 */
export async function notify(title: string, body: string): Promise<void> {
  const r = await resolveRuntime();
  if (r.kind === "none") return;

  if (r.kind === "tauri") {
    const { isPermissionGranted } = await import(
      "@tauri-apps/plugin-notification"
    );
    if (!(await isPermissionGranted())) return;
    await r.send(title, body);
    return;
  }

  if (Notification.permission !== "granted") return;
  // Fire-and-forget — the OS owns the lifetime, we just hand it off.
  new Notification(title, { body });
}
