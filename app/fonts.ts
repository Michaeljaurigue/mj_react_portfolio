import localFont from "next/font/local";

// Self-hosted fonts: no request to Google, preloaded, and no layout shift while loading.
export const pixel = localFont({
  src: "../node_modules/@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2",
  variable: "--font-pixel",
  display: "swap",
  fallback: ["monospace"],
});

export const pixelSans = localFont({
  src: [
    { path: "../node_modules/@fontsource/pixelify-sans/files/pixelify-sans-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/pixelify-sans/files/pixelify-sans-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-pixel-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const reading = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-reading",
  display: "swap",
  weight: "100 900",
  fallback: ["system-ui", "sans-serif"],
});
