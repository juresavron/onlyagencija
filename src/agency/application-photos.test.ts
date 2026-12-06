import { describe, expect, it } from "vitest";
import {
  MAX_APPLICATION_PHOTO_BYTES,
  applicationPhotoSize,
  validateApplicationPhotos,
} from "./application-photos";

const jpeg = { name: "portfolio.jpg", type: "image/jpeg", size: 1024 };

describe("incremental portfolio photo selection", () => {
  it("allows clearing the picker and exactly three supported photos", () => {
    expect(validateApplicationPhotos([])).toBeUndefined();
    expect(
      validateApplicationPhotos([
        jpeg,
        { name: "portrait.png", type: "image/png", size: 2048 },
        {
          name: "work.webp",
          type: "image/webp",
          size: MAX_APPLICATION_PHOTO_BYTES,
        },
      ]),
    ).toBeUndefined();
  });

  it("rejects a fourth photo without mutating the existing selection", () => {
    const photos = [jpeg, jpeg, jpeg, jpeg];
    expect(validateApplicationPhotos(photos)).toContain("up to 3 photos");
    expect(photos).toHaveLength(4);
  });

  it.each(["image/svg+xml", "image/gif", "image/heic", "text/plain", ""])(
    "rejects unsupported type %s even with a .jpg name",
    (type) => {
      expect(validateApplicationPhotos([{ ...jpeg, type }])).toContain(
        "not a supported photo type",
      );
    },
  );

  it("rejects an empty file and a file one byte over the size limit", () => {
    expect(validateApplicationPhotos([{ ...jpeg, size: 0 }])).toContain(
      "is empty",
    );
    expect(
      validateApplicationPhotos([
        { ...jpeg, size: MAX_APPLICATION_PHOTO_BYTES + 1 },
      ]),
    ).toContain("larger than 5 MiB");
  });

  it("shows file sizes without creating a zero-KiB label for small photos", () => {
    expect(applicationPhotoSize(10)).toBe("1 KiB");
    expect(applicationPhotoSize(2048)).toBe("2 KiB");
    expect(applicationPhotoSize(MAX_APPLICATION_PHOTO_BYTES)).toBe("5.0 MiB");
  });
});
