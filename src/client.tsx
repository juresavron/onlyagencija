// Own the shared CSS in the entry graph so loading hydration does not insert a
// second stylesheet over the server's inlined CSS after the first paint.
import "./styles.css";

// The server has already rendered the public page and native links/search.
// Load React after that content paints, keeping its initialization and font
// requests separate from the much larger application graph.
let started = false;
let ready = false;
let paintObserver: PerformanceObserver | undefined;
let pendingButton: HTMLButtonElement | undefined;

function preserveEarlyButton(event: MouseEvent) {
  if (ready) return;
  const button = (event.target as Element | null)?.closest?.("button");
  // Native form submission already works without React and must stay native.
  if (!button || button.form || button.disabled) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  pendingButton = button;
  startHydration();
}

function showHydrationFailure(error: unknown) {
  console.error("Hydration failed", error);
  pendingButton = undefined;
  document.removeEventListener("click", preserveEarlyButton, true);
  if (document.getElementById("app-hydration-error")) return;

  // Use native DOM and navigation: recovery must work when React cannot load.
  const notice = document.createElement("div");
  notice.id = "app-hydration-error";
  notice.setAttribute("role", "alert");
  notice.className =
    "fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-xl rounded-xl border border-border bg-background p-4 text-foreground shadow-[var(--shadow-3)]";
  const heading = document.createElement("p");
  heading.className = "text-sm font-semibold";
  heading.textContent = "Interactive features could not load.";
  const guidance = document.createElement("p");
  guidance.className = "caption mt-1";
  guidance.textContent = "Reload this page to try again.";
  const reload = document.createElement("a");
  reload.href = window.location.href;
  reload.className = "btn btn-primary btn-sm mt-3";
  reload.textContent = "Reload page";
  notice.append(heading, guidance, reload);
  (document.querySelector(".onlyworld-agency") ?? document.body).append(notice);
}

function startHydration() {
  if (started) return;
  started = true;
  paintObserver?.disconnect();
  document.removeEventListener("pointerdown", startHydration, true);
  document.removeEventListener("keydown", startHydration, true);
  void import("./hydrate")
    .then(({ hydrate }) => hydrate())
    .then(() => {
      ready = true;
      document.removeEventListener("click", preserveEarlyButton, true);
      if (pendingButton?.isConnected) pendingButton.click();
      pendingButton = undefined;
    })
    .catch(showHydrationFailure);
}

// Early interaction takes priority over the scheduled enhancement.
document.addEventListener("pointerdown", startHydration, {
  capture: true,
  once: true,
});
document.addEventListener("keydown", startHydration, {
  capture: true,
  once: true,
});
document.addEventListener("click", preserveEarlyButton, true);

if (
  // Admin routes have SSR disabled, so React must render their first screen.
  location.pathname.startsWith("/admin") ||
  /^\/agency-admin(?:\/|$)/.test(location.pathname) ||
  performance.getEntriesByName("first-contentful-paint").length > 0
) {
  startHydration();
} else if (
  typeof PerformanceObserver !== "undefined" &&
  PerformanceObserver.supportedEntryTypes.includes("paint")
) {
  paintObserver = new PerformanceObserver((list) => {
    if (
      list.getEntries().some((entry) => entry.name === "first-contentful-paint")
    ) {
      startHydration();
    }
  });
  paintObserver.observe({ type: "paint", buffered: true });
} else {
  requestAnimationFrame(() => requestAnimationFrame(startHydration));
}

export {};
