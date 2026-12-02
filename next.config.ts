import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/JS/CSS to out/, ready for GitHub Pages or any static host.
// GitHub Pages serves a project site from /<repo>/, so the Pages workflow sets BASE_PATH (e.g. "/gole-js-usecases").
// Locally BASE_PATH is empty and the site runs from "/".
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // out/<slug>/index.html, which GitHub Pages serves at /<slug>/
  basePath,
  images: { unoptimized: true },
  // @gole-number-system/gole-js@1.0.0 on npm ships TypeScript source only (no dist/), so Next compiles it.
  // tsconfig.json "paths" maps @gole-number-system/gole-core and /react-gole to that source.
  transpilePackages: ["@gole-number-system/gole-js"],
};

export default nextConfig;
