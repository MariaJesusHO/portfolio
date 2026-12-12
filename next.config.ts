import type { NextConfig } from "next";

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
    ];
  },
};

export default nextConfig;
