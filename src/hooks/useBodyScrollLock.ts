import { useEffect } from "react";

/**
 * Lock body scroll while `active` is true (open menus, modals, dialogs).
 * Restores the previous overflow value on cleanup / when deactivated.
 */
export function useBodyScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [active]);
}
