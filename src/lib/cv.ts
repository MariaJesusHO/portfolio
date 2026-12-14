import fs from "node:fs";
import path from "node:path";

/**
 * Academic CV download. Resolved at build time from public/cv.pdf so the
 * header never shows a broken download action: if the file is missing,
 * getCv() returns null and the action is hidden.
 */
export const CV_PUBLIC_PATH = "/cv.pdf";
export const CV_DOWNLOAD_NAME = "Maria-Jesus-Huaccha-Academic-CV.pdf";

export type CvInfo = { href: string; fileName: string; sizeLabel: string };

export function getCv(): CvInfo | null {
  try {
    const { size } = fs.statSync(path.join(process.cwd(), "public", "cv.pdf"));
    const sizeLabel =
      size >= 1024 * 1024
        ? `${(size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.round(size / 1024)} KB`;
    return { href: CV_PUBLIC_PATH, fileName: CV_DOWNLOAD_NAME, sizeLabel };
  } catch {
    return null;
  }
}
