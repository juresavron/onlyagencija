import { expect, it } from "vitest";
import { profileCopyConflicts } from "./profile-copy-check";
it("flags a biography language list that disagrees with the profile facts", () => {
  expect(profileCopyConflicts("Languages: EN, DE, ES, IT, FR", ["DE"])).toEqual(
    ["EN", "ES", "IT", "FR"],
  );
  expect(profileCopyConflicts("EN / DE", ["en", "DE"])).toEqual([]);
  expect(profileCopyConflicts("A profile in Vienna", ["DE"])).toEqual([]);
});
