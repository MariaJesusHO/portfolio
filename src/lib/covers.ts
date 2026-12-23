import { publicAssetExists } from "./assets";
import type { Project } from "./projects";

/**
 * Card illustrations, resolved at build time (server only). Drop a 16:9 file
 * named after the project slug into public/images/covers/ (e.g.
 * rl-delivery-optimisation.webp) and the card picks it up; an explicit
 * `coverImage` in the project data takes precedence. Without a file the card
 * renders no image slot. Covers are editorial illustrations, never charts.
 */
const EXTENSIONS = ["webp", "avif", "png", "jpg"];

export function withCover(project: Project): Project {
  if (project.coverImage) return project;
  for (const ext of EXTENSIONS) {
    const src = `/images/covers/${project.slug}.${ext}`;
    if (publicAssetExists(src)) return { ...project, coverImage: src };
  }
  return project;
}
