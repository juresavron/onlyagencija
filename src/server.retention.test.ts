import { beforeEach, describe, expect, it, vi } from "vitest";

const { retention, pruneAnalytics } = vi.hoisted(() => ({
  retention: vi.fn(),
  pruneAnalytics: vi.fn(),
}));
vi.mock("./agency/analytics/collector.server", () => ({
  pruneAgencyAnalytics: pruneAnalytics,
}));
vi.mock("@tanstack/react-start/server-entry", () => ({
  default: { fetch: vi.fn() },
}));
vi.mock("./agency/application-privacy.server", () => ({
  APPLICATION_RETENTION_CRON: "15 * * * *",
  runApplicationRetention: retention,
}));

import worker from "./server";

const controller = {
  cron: "15 * * * *",
  scheduledTime: Date.parse("2026-12-06T03:15:00Z"),
};

beforeEach(() => {
  retention.mockReset();
  retention.mockResolvedValue({ selected: 0, deleted: 0, failed: 0 });
  pruneAnalytics.mockReset();
  pruneAnalytics.mockResolvedValue(undefined);
});

describe("native agency retention scheduling", () => {
  it("runs only the configured agency cron and passes its fixed scheduled time", async () => {
    const bindings = { ONLYAGENCIJA_DEPLOYMENT: "agency" };
    await worker.scheduled(controller, bindings);
    expect(retention).toHaveBeenCalledExactlyOnceWith(bindings, {
      now: new Date(controller.scheduledTime),
    });
    expect(pruneAnalytics).toHaveBeenCalledOnce();
  });

  it("does not run cleanup for inherited deployments or another cron", async () => {
    for (const bindings of [{}, { ONLYAGENCIJA_DEPLOYMENT: "fans-network" }])
      await worker.scheduled(controller, bindings);
    await worker.scheduled(
      { ...controller, cron: "0 0 * * *" },
      { ONLYAGENCIJA_DEPLOYMENT: "agency" },
    );
    expect(retention).not.toHaveBeenCalled();
    expect(pruneAnalytics).not.toHaveBeenCalled();
  });

  it("awaits cleanup and exposes a failed invocation for the next scheduled retry", async () => {
    retention.mockRejectedValue(new Error("Cleanup needs another attempt."));
    await expect(
      worker.scheduled(controller, { ONLYAGENCIJA_DEPLOYMENT: "agency" }),
    ).rejects.toThrow("Cleanup needs another attempt.");
    expect(pruneAnalytics).toHaveBeenCalledOnce();
  });
  it("attempts private application retention when analytics cleanup fails", async () => {
    pruneAnalytics.mockRejectedValue(
      new Error("Analytics cleanup unavailable."),
    );
    await expect(
      worker.scheduled(controller, { ONLYAGENCIJA_DEPLOYMENT: "agency" }),
    ).rejects.toThrow("Analytics cleanup unavailable.");
    expect(retention).toHaveBeenCalledOnce();
  });
});
