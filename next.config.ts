import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tauri loads the frontend from a bundled directory, not a server — so we
  // emit fully static HTML/CSS/JS into ./out at build time.
  output: "export",

  // next/image's default loader requires a running Node server. In the
  // bundled app there is none, so we skip the optimizer. (Images are already
  // small SVG/placeholder assets.)
  images: { unoptimized: true },

  // Static exports emit directory-style URLs (e.g. /foo/index.html), which
  // behave correctly when loaded from the file system via the Tauri webview.
  trailingSlash: true,
};

export default nextConfig;
