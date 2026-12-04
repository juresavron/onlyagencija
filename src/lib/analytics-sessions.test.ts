import { describe, expect, it } from "vitest";
import { buildSessions } from "./analytics";

describe("visitor sessions", () => {
  it("keeps interleaved visitors together and splits after inactivity", () => {
    const event = (id: string, visitor_id: string, time: string) => ({
      id,
      visitor_id,
      created_at: `2026-10-11T${time}:00Z`,
      event_type: "page",
    });
    const sessions = buildSessions([
      event("a1", "a", "10:00"),
      event("b1", "b", "10:01"),
      event("a2", "a", "10:02"),
      event("a3", "a", "10:40"),
    ]);
    expect(sessions).toHaveLength(3);
    expect(sessions.find((s) => s.events[0].id === "a1")?.pageCount).toBe(2);
    expect(sessions[0].events.map((e) => e.id)).toEqual(["a3"]);
  });
});
