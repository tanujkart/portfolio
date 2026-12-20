import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // There is a stray pnpm-lock.yaml in ~/, so Next was inferring the home
  // directory as the workspace root and warning on every build. Pin it.
  turbopack: {
    root: path.join(__dirname),
  },
  // Single-page site: send any sub-path (e.g. /projects/portfolio) to "/".
  // Skips Next internals and anything ending in a file extension so static
  // assets in public/ (images, PDFs, favicon) keep working.
  async redirects() {
    return [
      {
        source: "/:path((?!_next/)(?!.*\\.[A-Za-z0-9]+$).+)",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
