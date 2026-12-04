// SSR-safety guards shared across the client tracking / data layer.

/** True when running in a browser (window is defined). */
export function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/** True when localStorage is usable (browser + readable/writable). */
export function hasLocalStorage(): boolean {
  if (!isBrowser() || typeof localStorage === "undefined") return false;
  // localStorage can exist yet throw on access (Safari private mode,
  // storage-blocked contexts), so probe with a real write+remove.
  try {
    const k = "__oh_ls_probe__";
    localStorage.setItem(k, "1");
    localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}
