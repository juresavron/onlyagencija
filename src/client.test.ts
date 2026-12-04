import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { hydrate } = vi.hoisted(() => ({ hydrate: vi.fn() }));
vi.mock("./hydrate", () => ({ hydrate }));

describe("progressive client startup", () => {
  let frames: FrameRequestCallback[];
  let listeners: Map<string, (event?: unknown) => void>;
  let paint: (name: string) => void;

  beforeEach(() => {
    vi.resetModules();
    hydrate.mockReset();
    frames = [];
    listeners = new Map();
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      frames.push(callback);
      return frames.length;
    });
    vi.stubGlobal("document", {
      addEventListener: (
        event: string,
        callback: (event?: unknown) => void,
      ) => {
        listeners.set(event, callback);
      },
      removeEventListener: (event: string) => listeners.delete(event),
    });
    vi.stubGlobal("location", { pathname: "/" });
    vi.stubGlobal("performance", { getEntriesByName: () => [] });
    vi.stubGlobal(
      "PerformanceObserver",
      class {
        static supportedEntryTypes = ["paint"];
        constructor(
          callback: (list: { getEntries: () => { name: string }[] }) => void,
        ) {
          paint = (name) => callback({ getEntries: () => [{ name }] });
        }
        observe() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => vi.unstubAllGlobals());

  it("loads React after visible server content paints", async () => {
    await import("./client");
    paint("first-paint");
    await vi.dynamicImportSettled();
    expect(hydrate).not.toHaveBeenCalled();
    paint("first-contentful-paint");
    await vi.dynamicImportSettled();
    expect(hydrate).toHaveBeenCalledOnce();
  });

  it("starts immediately on interaction and initializes only once", async () => {
    await import("./client");
    listeners.get("pointerdown")!();
    await vi.dynamicImportSettled();
    expect(hydrate).toHaveBeenCalledOnce();
    expect(listeners.size).toBe(0);
    paint("first-contentful-paint");
    await vi.dynamicImportSettled();
    expect(hydrate).toHaveBeenCalledOnce();
  });

  it("starts admin rendering without waiting for server content", async () => {
    vi.stubGlobal("location", { pathname: "/admin/login" });
    await import("./client");
    await vi.dynamicImportSettled();
    expect(hydrate).toHaveBeenCalledOnce();
  });

  it("supports browsers without paint observation", async () => {
    vi.stubGlobal("PerformanceObserver", undefined);
    await import("./client");
    frames.shift()!(0);
    frames.shift()!(16);
    await vi.dynamicImportSettled();
    expect(hydrate).toHaveBeenCalledOnce();
  });

  it("replays an early menu click once hydration is ready", async () => {
    await import("./client");
    const button = {
      form: null,
      disabled: false,
      isConnected: true,
      click: vi.fn(),
    };
    const event = {
      target: { closest: () => button },
      preventDefault: vi.fn(),
      stopImmediatePropagation: vi.fn(),
    };
    listeners.get("click")!(event);
    expect(event.preventDefault).toHaveBeenCalledOnce();
    expect(button.click).not.toHaveBeenCalled();
    await vi.dynamicImportSettled();
    expect(button.click).toHaveBeenCalledOnce();
  });

  it("leaves native form submission available before hydration", async () => {
    await import("./client");
    const event = {
      target: { closest: () => ({ form: {}, disabled: false }) },
      preventDefault: vi.fn(),
    };
    listeners.get("click")!(event);
    expect(event.preventDefault).not.toHaveBeenCalled();
    expect(hydrate).not.toHaveBeenCalled();
  });
});
