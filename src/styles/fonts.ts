import localFont from "next/font/local";

export const spaceGrotesk = localFont({
  src: "../../public/fonts/space-grotesk-variable.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

export const instrumentSerif = localFont({
  src: "../../public/fonts/instrument-serif-400.woff2",
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export const yesiratEditorial = localFont({
  src: "../../public/fonts/yesirat-editorial-italic.woff2",
  weight: "100 900",
  style: "italic",
  variable: "--font-yesirat-editorial",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});
