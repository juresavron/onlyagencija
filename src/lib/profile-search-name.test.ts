import { describe, expect, it } from "vitest";
import { profileSearchName } from "./profile-search-name";

describe("profile search names", () => {
  const names = [{ name: "Lena" }, { name: "Lena" }];

  it("distinguishes the two public Lena profiles by their handles", () => {
    expect(
      profileSearchName({ name: "Lena", handle: "inkedsuccubus" }, names),
    ).toBe("Lena (@inkedsuccubus)");
    expect(
      profileSearchName({ name: "Lena", handle: "lenabenakis" }, names),
    ).toBe("Lena (@lenabenakis)");
  });

  it("keeps a unique name unchanged", () => {
    expect(
      profileSearchName({ name: "Lena", handle: "lenabenakis" }, [
        { name: "Lena" },
      ]),
    ).toBe("Lena");
  });

  it("matches equivalent names and accepts an existing leading at sign", () => {
    expect(
      profileSearchName({ name: "Lena", handle: "@lenabenakis" }, [
        { name: "Lena" },
        { name: " LENA " },
      ]),
    ).toBe("Lena (@lenabenakis)");
  });

  it("does not invent a handle or repeat one already in the display name", () => {
    expect(profileSearchName({ name: "Lena" }, names)).toBe("Lena");
    expect(
      profileSearchName({ name: "Lena", handle: "not a handle" }, names),
    ).toBe("Lena");
    const displayed = [
      { name: "Lena (@lenabenakis)" },
      { name: "Lena (@lenabenakis)" },
    ];
    expect(
      profileSearchName(
        { name: displayed[0].name, handle: "lenabenakis" },
        displayed,
      ),
    ).toBe("Lena (@lenabenakis)");
  });
});
