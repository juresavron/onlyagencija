export const MAX_PHOTOS = 3;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const MAX_MULTIPART_BYTES = 16 * 1024 * 1024;
export const MAX_PHOTO_SIDE = 12_000;
export const MAX_PHOTO_PIXELS = 50_000_000;

export type ValidatedApplicationPhoto = {
  bytes: Uint8Array;
  originalName: string;
  contentType: "image/jpeg" | "image/png" | "image/webp";
  extension: "jpg" | "png" | "webp";
};

export class ApplicationPhotoValidationError extends Error {
  constructor(
    message: string,
    public readonly status: 400 | 413 = 400,
  ) {
    super(message);
    this.name = "ApplicationPhotoValidationError";
  }
}

/** Applied to dimensions read from the image headers, never caller metadata. */
export function assertPhotoDimensions(width: number, height: number) {
  if (
    width > MAX_PHOTO_SIDE ||
    height > MAX_PHOTO_SIDE ||
    width * height > MAX_PHOTO_PIXELS
  ) {
    throw new ApplicationPhotoValidationError(
      "Photos must be at most 12,000 pixels per side and 50 megapixels.",
    );
  }
}

const damagedPhoto = () =>
  new ApplicationPhotoValidationError(
    "A photo is damaged or is not a supported JPEG, PNG, or WebP image. Choose a different file.",
  );

const be16 = (bytes: Uint8Array, offset: number) =>
  bytes[offset] * 256 + bytes[offset + 1];
const be32 = (bytes: Uint8Array, offset: number) =>
  (bytes[offset] * 0x1000000 +
    bytes[offset + 1] * 0x10000 +
    bytes[offset + 2] * 256 +
    bytes[offset + 3]) >>>
  0;
const le16 = (bytes: Uint8Array, offset: number) =>
  bytes[offset] + bytes[offset + 1] * 256;
const le24 = (bytes: Uint8Array, offset: number) =>
  bytes[offset] + bytes[offset + 1] * 256 + bytes[offset + 2] * 0x10000;
const le32 = (bytes: Uint8Array, offset: number) =>
  (le24(bytes, offset) + bytes[offset + 3] * 0x1000000) >>> 0;
const fourcc = (bytes: Uint8Array, offset: number) =>
  String.fromCharCode(...bytes.subarray(offset, offset + 4));

const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
  let crc = value;
  for (let bit = 0; bit < 8; bit++)
    crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
  return crc >>> 0;
});

function crc32(bytes: Uint8Array, start: number, end: number) {
  let crc = 0xffffffff;
  for (let index = start; index < end; index++)
    crc = crcTable[(crc ^ bytes[index]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/** Validate bounded PNG chunk framing, required image chunks, and every CRC. */
function validPng(bytes: Uint8Array): boolean {
  const depths: Record<number, readonly number[]> = {
    0: [1, 2, 4, 8, 16],
    2: [8, 16],
    3: [1, 2, 4, 8],
    4: [8, 16],
    6: [8, 16],
  };
  let offset = 8;
  let header = false;
  let palette = false;
  let image = false;
  let imageEnded = false;
  let imageBytes = 0;
  let color = -1;
  let depth = 0;
  const zlibHeader: number[] = [];
  while (offset + 12 <= bytes.length) {
    const length = be32(bytes, offset);
    const end = offset + 12 + length;
    if (end > bytes.length) return false;
    const type = fourcc(bytes, offset + 4);
    if (!/^[A-Za-z]{4}$/.test(type)) return false;
    if (crc32(bytes, offset + 4, offset + 8 + length) !== be32(bytes, end - 4))
      return false;
    const data = offset + 8;
    if (!header && type !== "IHDR") return false;
    if (type === "IHDR") {
      if (header || length !== 13) return false;
      const width = be32(bytes, data);
      const height = be32(bytes, data + 4);
      color = bytes[data + 9];
      depth = bytes[data + 8];
      if (
        !width ||
        !height ||
        width > 0x7fffffff ||
        height > 0x7fffffff ||
        !depths[color]?.includes(depth) ||
        bytes[data + 10] !== 0 ||
        bytes[data + 11] !== 0 ||
        bytes[data + 12] > 1
      )
        return false;
      assertPhotoDimensions(width, height);
      header = true;
    } else if (type === "PLTE") {
      if (
        palette ||
        image ||
        color === 0 ||
        color === 4 ||
        !length ||
        length > 768 ||
        length % 3 ||
        (color === 3 && length / 3 > 2 ** depth)
      )
        return false;
      palette = true;
    } else if (type === "IDAT") {
      if (imageEnded || (color === 3 && !palette)) return false;
      image = true;
      imageBytes += length;
      for (
        let index = data;
        zlibHeader.length < 2 && index < data + length;
        index++
      )
        zlibHeader.push(bytes[index]);
    } else if (type === "IEND") {
      return (
        length === 0 &&
        end === bytes.length &&
        image &&
        imageBytes >= 6 &&
        zlibHeader.length === 2 &&
        (zlibHeader[0] & 15) === 8 &&
        zlibHeader[0] >>> 4 <= 7 &&
        (zlibHeader[1] & 32) === 0 &&
        (zlibHeader[0] * 256 + zlibHeader[1]) % 31 === 0
      );
    } else {
      // Unknown critical chunks cannot be decoded safely as a standard PNG.
      if (type[0] === type[0].toUpperCase()) return false;
      if (image) imageEnded = true;
    }
    offset = end;
  }
  return false;
}

/** Common self-contained baseline/extended/progressive Huffman JPEG framing. */
function validJpeg(bytes: Uint8Array): boolean {
  let offset = 2;
  let frame = 0;
  let scanned = false;
  let entropy = false;
  const components = new Map<number, number>();
  const quantization = new Set<number>();
  const huffman = new Set<number>();
  while (offset < bytes.length) {
    if (bytes[offset++] !== 0xff) return false;
    while (bytes[offset] === 0xff) offset++;
    if (offset >= bytes.length) return false;
    const marker = bytes[offset++];
    if (marker === 0xd9)
      return offset === bytes.length && !!frame && scanned && entropy;
    if (
      !marker ||
      marker === 0xd8 ||
      marker === 0x01 ||
      (marker >= 0xd0 && marker <= 0xd7) ||
      offset + 2 > bytes.length
    )
      return false;
    const length = be16(bytes, offset);
    const end = offset + length;
    if (length < 2 || end > bytes.length) return false;
    const data = offset + 2;
    if ([0xc0, 0xc1, 0xc2].includes(marker)) {
      if (frame || length < 11) return false;
      const channels = bytes[data + 5];
      if (
        channels < 1 ||
        channels > 4 ||
        length !== 8 + channels * 3 ||
        ![8, 12].includes(bytes[data]) ||
        (marker === 0xc0 && bytes[data] !== 8) ||
        !be16(bytes, data + 1) ||
        !be16(bytes, data + 3)
      )
        return false;
      assertPhotoDimensions(be16(bytes, data + 3), be16(bytes, data + 1));
      for (let index = data + 6; index < end; index += 3) {
        const sampling = bytes[index + 1];
        if (
          components.has(bytes[index]) ||
          !(sampling >>> 4) ||
          sampling >>> 4 > 4 ||
          !(sampling & 15) ||
          (sampling & 15) > 4 ||
          bytes[index + 2] > 3
        )
          return false;
        components.set(bytes[index], bytes[index + 2]);
      }
      frame = marker;
    } else if (
      marker >= 0xc0 &&
      marker <= 0xcf &&
      ![0xc4, 0xc8, 0xcc].includes(marker)
    ) {
      return false;
    } else if (marker === 0xdb) {
      let index = data;
      while (index < end) {
        const table = bytes[index++];
        if (table >>> 4 > 1 || (table & 15) > 3) return false;
        quantization.add(table & 15);
        index += 64 * ((table >>> 4) + 1);
      }
      if (index !== end) return false;
    } else if (marker === 0xc4) {
      let index = data;
      while (index < end) {
        if (index + 17 > end) return false;
        const table = bytes[index++];
        if (table >>> 4 > 1 || (table & 15) > 3) return false;
        let count = 0;
        for (let bit = 0; bit < 16; bit++) count += bytes[index++];
        if (count > 256 || !count) return false;
        index += count;
        huffman.add(table);
      }
      if (index !== end) return false;
    } else if (marker === 0xdd && length !== 4) {
      return false;
    } else if (marker === 0xda) {
      if (!frame) return false;
      const channels = bytes[data];
      if (
        !channels ||
        channels > components.size ||
        length !== 6 + channels * 2
      )
        return false;
      const spectralStart = bytes[end - 3];
      const spectralEnd = bytes[end - 2];
      const approximation = bytes[end - 1];
      if (
        spectralStart > spectralEnd ||
        spectralEnd > 63 ||
        approximation >>> 4 > 13 ||
        (approximation & 15) > 13 ||
        (frame !== 0xc2 &&
          (spectralStart || spectralEnd !== 63 || approximation))
      )
        return false;
      const scanIds = new Set<number>();
      for (let index = data + 1; index < end - 3; index += 2) {
        const id = bytes[index];
        const tables = bytes[index + 1];
        if (
          scanIds.has(id) ||
          !components.has(id) ||
          !quantization.has(components.get(id)!) ||
          tables >>> 4 > 3 ||
          (tables & 15) > 3 ||
          (!spectralStart &&
            !(approximation >>> 4) &&
            !huffman.has(tables >>> 4)) ||
          (spectralEnd > 0 && !huffman.has(0x10 | (tables & 15)))
        )
          return false;
        scanIds.add(id);
      }
      scanned = true;
      offset = end;
      while (offset < bytes.length) {
        if (bytes[offset] !== 0xff) {
          entropy = true;
          offset++;
          continue;
        }
        const next = bytes[offset + 1];
        if (next === 0 || (next >= 0xd0 && next <= 0xd7)) {
          entropy = true;
          offset += 2;
        } else if (next === 0xff) offset++;
        else break;
      }
      continue;
    }
    offset = end;
  }
  return false;
}

function webpFrame(
  bytes: Uint8Array,
  type: string,
  start: number,
  size: number,
) {
  if (type === "VP8 ") {
    if (
      size <= 10 ||
      bytes[start] & 1 ||
      ((bytes[start] >>> 1) & 7) > 3 ||
      !(bytes[start] & 16) ||
      bytes[start + 3] !== 0x9d ||
      bytes[start + 4] !== 1 ||
      bytes[start + 5] !== 0x2a ||
      le24(bytes, start) >>> 5 > size - 3
    )
      return undefined;
    const width = le16(bytes, start + 6) & 0x3fff;
    const height = le16(bytes, start + 8) & 0x3fff;
    assertPhotoDimensions(width, height);
    return width && height ? { width, height } : undefined;
  }
  if (type === "VP8L") {
    if (size <= 5 || bytes[start] !== 0x2f) return undefined;
    const header = le32(bytes, start + 1);
    if (header >>> 29) return undefined;
    const dimensions = {
      width: (header & 0x3fff) + 1,
      height: ((header >>> 14) & 0x3fff) + 1,
    };
    assertPhotoDimensions(dimensions.width, dimensions.height);
    return dimensions;
  }
  return undefined;
}

/** RIFF size, chunk bounds/padding, and static or animated WebP frame headers. */
function validWebp(bytes: Uint8Array): boolean {
  if (bytes.length < 20 || le32(bytes, 4) + 8 !== bytes.length) return false;
  let offset = 12;
  let canvas: { width: number; height: number } | undefined;
  let animation = false;
  let animationHeader = false;
  let images = 0;
  while (offset + 8 <= bytes.length) {
    const type = fourcc(bytes, offset);
    const size = le32(bytes, offset + 4);
    const start = offset + 8;
    const end = start + size;
    const next = end + (size & 1);
    if (next > bytes.length || (size & 1 && bytes[end] !== 0)) return false;
    if (type === "VP8X") {
      if (
        canvas ||
        offset !== 12 ||
        size !== 10 ||
        bytes[start] & 0xc1 ||
        bytes[start + 1] ||
        bytes[start + 2] ||
        bytes[start + 3]
      )
        return false;
      canvas = {
        width: le24(bytes, start + 4) + 1,
        height: le24(bytes, start + 7) + 1,
      };
      assertPhotoDimensions(canvas.width, canvas.height);
      animation = !!(bytes[start] & 2);
    } else if (type === "ANIM") {
      if (!animation || animationHeader || images || size !== 6) return false;
      animationHeader = true;
    } else if (type === "ANMF") {
      if (
        !animation ||
        !animationHeader ||
        !canvas ||
        size < 24 ||
        bytes[start + 15] & 0xfc
      )
        return false;
      const width = le24(bytes, start + 6) + 1;
      const height = le24(bytes, start + 9) + 1;
      assertPhotoDimensions(width, height);
      if (
        le24(bytes, start) * 2 + width > canvas.width ||
        le24(bytes, start + 3) * 2 + height > canvas.height
      )
        return false;
      let frameOffset = start + 16;
      let frames = 0;
      while (frameOffset + 8 <= end) {
        const frameType = fourcc(bytes, frameOffset);
        const frameSize = le32(bytes, frameOffset + 4);
        const frameStart = frameOffset + 8;
        const frameEnd = frameStart + frameSize;
        const frameNext = frameEnd + (frameSize & 1);
        if (frameNext > end || (frameSize & 1 && bytes[frameEnd] !== 0))
          return false;
        if (frameType === "ALPH") {
          if (frames || !frameSize) return false;
        } else {
          const frame = webpFrame(bytes, frameType, frameStart, frameSize);
          if (!frame || frame.width !== width || frame.height !== height)
            return false;
          frames++;
        }
        frameOffset = frameNext;
      }
      if (frameOffset !== end || frames !== 1) return false;
      images++;
    } else if (type === "VP8 " || type === "VP8L") {
      const frame = webpFrame(bytes, type, start, size);
      if (
        animation ||
        images ||
        !frame ||
        (canvas &&
          (frame.width !== canvas.width || frame.height !== canvas.height))
      )
        return false;
      images++;
    }
    offset = next;
  }
  return (
    offset === bytes.length && images > 0 && (!animation || animationHeader)
  );
}

function inspectPhoto(bytes: Uint8Array) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && validJpeg(bytes))
    return { contentType: "image/jpeg", extension: "jpg" } as const;
  if (
    bytes.length >= 8 &&
    [137, 80, 78, 71, 13, 10, 26, 10].every(
      (value, index) => bytes[index] === value,
    ) &&
    validPng(bytes)
  )
    return { contentType: "image/png", extension: "png" } as const;
  if (
    fourcc(bytes, 0) === "RIFF" &&
    fourcc(bytes, 8) === "WEBP" &&
    validWebp(bytes)
  )
    return { contentType: "image/webp", extension: "webp" } as const;
  throw damagedPhoto();
}

function safeOriginalName(name: string, extension: string) {
  const leaf = name.split(/[\\/]/).at(-1) ?? "";
  const cleaned = leaf
    .replace(/\p{Cc}/gu, "")
    .trim()
    .slice(0, 200);
  return cleaned && cleaned !== "." && cleaned !== ".."
    ? cleaned
    : `photo.${extension}`;
}

/** Validates byte/container identity, not merely user-supplied names or MIME. */
export async function validateApplicationPhotos(
  files: File[],
): Promise<ValidatedApplicationPhoto[]> {
  if (files.length > MAX_PHOTOS)
    throw new ApplicationPhotoValidationError("Choose up to 3 photos.");
  const validated: ValidatedApplicationPhoto[] = [];
  for (const file of files) {
    if (
      !file ||
      typeof file.name !== "string" ||
      typeof file.arrayBuffer !== "function" ||
      !file.size
    )
      throw new ApplicationPhotoValidationError(
        "A photo is empty. Choose a JPEG, PNG, or WebP image.",
      );
    if (file.size > MAX_PHOTO_BYTES)
      throw new ApplicationPhotoValidationError(
        "Each photo must be 5 MB or smaller.",
        413,
      );
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!bytes.length) throw damagedPhoto();
    if (bytes.length > MAX_PHOTO_BYTES)
      throw new ApplicationPhotoValidationError(
        "Each photo must be 5 MB or smaller.",
        413,
      );
    const format = inspectPhoto(bytes);
    if (file.type && file.type.toLowerCase() !== format.contentType)
      throw new ApplicationPhotoValidationError(
        "A photo’s file type does not match its image contents. Choose a JPEG, PNG, or WebP image.",
      );
    validated.push({
      bytes,
      originalName: safeOriginalName(file.name, format.extension),
      ...format,
    });
  }
  return validated;
}
