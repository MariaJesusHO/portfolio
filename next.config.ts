import type { NextConfig } from "next";
import fs from "node:fs";
import path from "node:path";

// The header downloads the CV directly. /cv is kept for old links: it
// redirects to the PDF when the file exists, otherwise the /cv page renders a
// minimal "available on request" fallback.
const cvPdfExists = fs.existsSync(path.join(process.cwd(), "public", "cv.pdf"));

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/experiments",
        destination: "/projects",
        permanent: false,
      },
      {
        source: "/case-studies/refood",
        destination: "/projects/refood",
        permanent: true,
      },
      ...(cvPdfExists
        ? [{ source: "/cv", destination: "/cv.pdf", permanent: false }]
        : []),
    ];
  },
};

export default nextConfig;
