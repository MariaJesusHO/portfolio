import { LightboxImage } from "./LightboxImage";
import { imageSize, publicAssetExists } from "@/lib/assets";
import type { CaseFigure } from "@/lib/case-studies";

/**
 * Figures whose files are supplied separately (e.g. Figma exports). Each one
 * is resolved at build time: the export if it exists, otherwise an optional
 * fallback image, otherwise nothing at all — no broken image, empty frame or
 * placeholder reaches the public site. Width and height are read from the
 * file, so an export only needs the right name and location. Files are
 * served as exported (no re-encoding), so interface text stays legible.
 *
 * Server component (reads the file system at build time).
 */

type Resolved = CaseFigure & { file: string; width: number; height: number };

function resolve(figure: CaseFigure): Resolved | null {
  for (const file of [figure.src, figure.fallback]) {
    if (!file || !publicAssetExists(file)) continue;
    const size = imageSize(file);
    if (size) return { ...figure, file, ...size };
  }
  return null;
}

function Render({ f }: { f: Resolved }) {
  const mobile = f.frame === "mobile";
  // Long scrolling screens are cropped from the top inline and shown whole
  // in the lightbox.
  const tall = f.height > f.width * (mobile ? 2.4 : 1.1);
  const crop = tall ? (mobile ? "max-h-[34rem]" : "max-h-[30rem]") : "";
  return (
    <div className={mobile ? "mx-auto w-full max-w-[280px]" : "min-w-0"}>
      <LightboxImage
        src={f.file}
        alt={f.alt}
        width={f.width}
        height={f.height}
        caption={f.caption}
        containerClassName={crop}
        cropped={tall}
        unoptimized
      />
    </div>
  );
}

export function OptionalFigure({ figure }: { figure: CaseFigure }) {
  const f = resolve(figure);
  return f ? <Render f={f} /> : null;
}

/**
 * Side-by-side figures (e.g. desktop and mobile). Only the files that exist
 * are shown; the row stacks on small screens so it never overflows.
 */
export function OptionalFigureRow({ figures }: { figures: CaseFigure[] }) {
  const found = figures.map(resolve).filter((f): f is Resolved => f !== null);
  if (found.length === 0) return null;
  if (found.length === 1) return <Render f={found[0]} />;
  const mixed = found.some((f) => f.frame === "mobile") && found.some((f) => f.frame !== "mobile");
  const cols = mixed
    ? "sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]"
    : "sm:grid-cols-2";
  return (
    <div className={`grid items-start gap-6 sm:gap-4 ${cols}`}>
      {found.map((f) => (
        <Render key={f.file} f={f} />
      ))}
    </div>
  );
}
