import { describe, expect, it } from "vitest";
import { crc32 } from "node:zlib";
import {
  ApplicationPhotoValidationError,
  assertPhotoDimensions,
  MAX_MULTIPART_BYTES,
  MAX_PHOTO_BYTES,
  MAX_PHOTOS,
  validateApplicationPhotos,
} from "./application-photo-validation.server";
import {
  photoFixture,
  photoFixtures,
  photoVariantFixtures,
} from "./application-photo-fixtures";

describe("private application photo validation", () => {
  it.each(["jpeg", "png", "webp"] as const)(
    "accepts a real %s image and derives its safe content type and extension",
    async (format) => {
      const [photo] = await validateApplicationPhotos([photoFixture(format)]);
      expect(photo).toMatchObject({
        contentType: `image/${format}`,
        extension: format === "jpeg" ? "jpg" : format,
      });
      expect(photo.bytes).toEqual(photoFixtures[format]);
    },
  );

  it("supports an optional empty set and exactly three supported images", async () => {
    expect(await validateApplicationPhotos([])).toEqual([]);
    expect(
      await validateApplicationPhotos([
        photoFixture("jpeg"),
        photoFixture("png"),
        photoFixture("webp"),
      ]),
    ).toHaveLength(MAX_PHOTOS);
    expect(MAX_MULTIPART_BYTES).toBe(16 * 1024 * 1024);
  });

  it.each([
    ["progressiveJpeg", "image/jpeg"],
    ["losslessWebp", "image/webp"],
    ["alphaWebp", "image/webp"],
    ["indexedPng", "image/png"],
  ] as const)("accepts valid %s image variants", async (variant, type) => {
    const file = new File(
      [Uint8Array.from(photoVariantFixtures[variant])],
      variant,
      { type },
    );
    const [photo] = await validateApplicationPhotos([file]);
    expect(photo.contentType).toBe(type);
  });

  it("rejects more than three files before reading their bytes", async () => {
    const files = Array.from({ length: 4 }, () => photoFixture("png"));
    await expect(validateApplicationPhotos(files)).rejects.toMatchObject({
      status: 400,
      message: "Choose up to 3 photos.",
    });
  });

  it("rejects empty images and individual files larger than 5 MiB", async () => {
    await expect(
      validateApplicationPhotos([
        new File([], "empty.png", { type: "image/png" }),
      ]),
    ).rejects.toBeInstanceOf(ApplicationPhotoValidationError);
    const large = new File([new Uint8Array(MAX_PHOTO_BYTES + 1)], "large.png", {
      type: "image/png",
    });
    await expect(validateApplicationPhotos([large])).rejects.toMatchObject({
      status: 413,
    });
  });

  it.each([
    [
      "HTML disguised as PNG",
      "<html><script>alert(1)</script></html>",
      "image/png",
    ],
    [
      "SVG",
      '<svg xmlns="http://www.w3.org/2000/svg"><script>run()</script></svg>',
      "image/svg+xml",
    ],
    ["GIF", "GIF89a-not-a-supported-photo", "image/gif"],
  ])("rejects %s regardless of filename", async (_label, payload, type) => {
    await expect(
      validateApplicationPhotos([new File([payload], "photo.png", { type })]),
    ).rejects.toBeInstanceOf(ApplicationPhotoValidationError);
  });

  it("rejects a declared MIME type that does not match the detected image", async () => {
    const disguised = new File(
      [Uint8Array.from(photoFixtures.jpeg)],
      "photo.png",
      { type: "image/png" },
    );
    await expect(validateApplicationPhotos([disguised])).rejects.toMatchObject({
      status: 400,
      message: expect.stringContaining("does not match"),
    });
  });

  it("uses valid contents when a client supplies no MIME type", async () => {
    const image = new File([Uint8Array.from(photoFixtures.png)], "image.bin");
    const [photo] = await validateApplicationPhotos([image]);
    expect(photo.contentType).toBe("image/png");
    expect(photo.extension).toBe("png");
  });

  it.each(["jpeg", "png", "webp"] as const)(
    "rejects truncated %s images",
    async (format) => {
      const bytes = photoFixtures[format].slice(0, -4);
      await expect(
        validateApplicationPhotos([
          new File([Uint8Array.from(bytes)], `truncated.${format}`, {
            type: `image/${format}`,
          }),
        ]),
      ).rejects.toBeInstanceOf(ApplicationPhotoValidationError);
    },
  );

  it.each(["jpeg", "png", "webp"] as const)(
    "rejects a %s signature followed by arbitrary garbage",
    async (format) => {
      const length = format === "jpeg" ? 2 : format === "png" ? 8 : 12;
      const prefix = photoFixtures[format].slice(0, length);
      await expect(
        validateApplicationPhotos([
          new File(
            [Uint8Array.from(prefix), "arbitrary HTML and garbage"],
            `broken.${format}`,
            { type: `image/${format}` },
          ),
        ]),
      ).rejects.toBeInstanceOf(ApplicationPhotoValidationError);
    },
  );

  it("checks PNG chunk checksums rather than trusting its signature and length", async () => {
    const corrupted = Uint8Array.from(photoFixtures.png);
    corrupted[45] ^= 0x01;
    await expect(
      validateApplicationPhotos([
        new File([corrupted], "damaged.png", { type: "image/png" }),
      ]),
    ).rejects.toBeInstanceOf(ApplicationPhotoValidationError);
  });

  it.each([
    [12_001, 1],
    [1, 12_001],
    [10_000, 5_001],
  ])(
    "rejects parsed PNG dimensions %s×%s even with a valid header CRC",
    async (width, height) => {
      const bytes = Uint8Array.from(photoFixtures.png);
      const view = new DataView(bytes.buffer);
      view.setUint32(16, width, false);
      view.setUint32(20, height, false);
      view.setUint32(29, crc32(bytes.subarray(12, 29)), false);
      await expect(
        validateApplicationPhotos([
          new File([bytes], "oversized.png", { type: "image/png" }),
        ]),
      ).rejects.toMatchObject({
        status: 400,
        message:
          "Photos must be at most 12,000 pixels per side and 50 megapixels.",
      });
    },
  );

  it("keeps dimension caps inclusive and permits a normal 48 MP phone frame", () => {
    expect(() => assertPhotoDimensions(8_000, 6_000)).not.toThrow();
    expect(() => assertPhotoDimensions(12_000, 4_000)).not.toThrow();
    expect(() => assertPhotoDimensions(10_000, 5_000)).not.toThrow();
    expect(() => assertPhotoDimensions(10_000, 5_001)).toThrow(
      ApplicationPhotoValidationError,
    );
  });

  it("checks JPEG segment bounds and required scan/frame structure", async () => {
    const badLength = Uint8Array.from(photoFixtures.jpeg);
    badLength[4] = 0xff;
    badLength[5] = 0xff;
    await expect(
      validateApplicationPhotos([
        new File([badLength], "damaged.jpg", { type: "image/jpeg" }),
      ]),
    ).rejects.toBeInstanceOf(ApplicationPhotoValidationError);
    await expect(
      validateApplicationPhotos([
        new File([new Uint8Array([0xff, 0xd8, 0xff, 0xd9])], "no-frame.jpg", {
          type: "image/jpeg",
        }),
      ]),
    ).rejects.toBeInstanceOf(ApplicationPhotoValidationError);
  });

  it("checks WebP RIFF length and actual frame header", async () => {
    const badRiff = Uint8Array.from(photoFixtures.webp);
    badRiff[4] += 1;
    const badFrame = Uint8Array.from(photoFixtures.webp);
    badFrame[23] = 0;
    for (const bytes of [badRiff, badFrame])
      await expect(
        validateApplicationPhotos([
          new File([bytes], "damaged.webp", { type: "image/webp" }),
        ]),
      ).rejects.toBeInstanceOf(ApplicationPhotoValidationError);
  });

  it("keeps only a safe original basename, independent of stored file paths", async () => {
    const [photo] = await validateApplicationPhotos([
      photoFixture("png", "../../private\\folder/creator\u0000\n.png"),
    ]);
    expect(photo.originalName).toBe("creator.png");
    expect(photo.originalName).not.toMatch(/[\\/]/);
    expect(photo.originalName).not.toMatch(/\p{Cc}/u);
    const [fallback] = await validateApplicationPhotos([
      photoFixture("png", ".."),
    ]);
    expect(fallback.originalName).toBe("photo.png");
    const [longName] = await validateApplicationPhotos([
      photoFixture("png", `${"a".repeat(300)}.png`),
    ]);
    expect(longName.originalName.length).toBe(200);
  });
});
