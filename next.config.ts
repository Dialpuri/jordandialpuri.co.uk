import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A static site for GitHub Pages: `next build` writes plain HTML files.
  output: "export",
  // Pages are served as folders, e.g. /coot/selections/ from
  // coot/selections/index.html.
  trailingSlash: true,
  // With `output: "export"`, distDir names the export folder. The deploy
  // workflow publishes ./dist.
  distDir: "dist",
};

export default nextConfig;
