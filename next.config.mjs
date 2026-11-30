/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pre-render every page to plain HTML at build time: fastest possible load,
  // and Google sees the full content without running any JavaScript.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true }, // images are pre-optimized to WebP by scripts/optimize-images.mjs
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
