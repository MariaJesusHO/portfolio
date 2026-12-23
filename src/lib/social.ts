import { imageSize, publicAssetExists } from "@/lib/assets";

/** Production URL, used to make Open Graph and Twitter image URLs absolute. */
export const SITE_URL = "https://mariajesusho-portfolio.vercel.app";

/**
 * Social sharing cover for Open Graph and Twitter cards. Place the image at
 * one of these paths (1200×630 recommended); it is picked up at build time.
 * Without a file, no image is declared, so shares never point to a 404.
 */
const CANDIDATES = [
  "/images/social-cover.png",
  "/images/social-cover.jpg",
  "/images/social-cover.jpeg",
];

export const SOCIAL_COVER_ALT =
  "María Jesús Huaccha — Systems Engineering & Applied AI. Illustration of a pixel-art duck on a grid path beside a dashboard and a robot.";

export function getSocialCover() {
  const url = CANDIDATES.find(publicAssetExists);
  if (!url) return null;
  const size = imageSize(url);
  return { url, alt: SOCIAL_COVER_ALT, ...(size ?? {}) };
}
