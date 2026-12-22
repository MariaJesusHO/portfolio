import fs from "node:fs";
import path from "node:path";

/**
 * Build-time helpers for optional images in public/ (server only: never
 * import from a "use client" file). They let a page reference an image that
 * will be supplied later and render nothing until the file exists, so the
 * public site never shows a broken image or an empty slot.
 */

const PUBLIC_DIR = path.join(process.cwd(), "public");

function toFile(publicPath: string) {
  return path.join(PUBLIC_DIR, publicPath.replace(/^\/+/, ""));
}

export function publicAssetExists(publicPath: string): boolean {
  return fs.existsSync(toFile(publicPath));
}

/**
 * Pixel size of a PNG, JPEG or WebP file in public/, read from its header so
 * exports need no hand-written width and height. Returns null if the file is
 * missing or the format is not recognised.
 */
export function imageSize(publicPath: string): { width: number; height: number } | null {
  let buf: Buffer;
  try {
    buf = fs.readFileSync(toFile(publicPath));
  } catch {
    return null;
  }

  // PNG: IHDR follows the 8-byte signature.
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }

  // WebP: RIFF....WEBP, then a VP8 / VP8L / VP8X chunk.
  if (
    buf.length > 30 &&
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8 ") {
      return {
        width: buf.readUInt16LE(26) & 0x3fff,
        height: buf.readUInt16LE(28) & 0x3fff,
      };
    }
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") {
      return {
        width: buf.readUIntLE(24, 3) + 1,
        height: buf.readUIntLE(27, 3) + 1,
      };
    }
    return null;
  }

  // JPEG: walk the segments to the first start-of-frame marker.
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) return null;
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      const isSof =
        marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isSof) {
        return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      }
      i += 2 + len;
    }
  }
  return null;
}
