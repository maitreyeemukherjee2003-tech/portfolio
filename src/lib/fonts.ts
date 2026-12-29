import localFont from "next/font/local";

/** Headings, titles and subtext. */
export const manrope = localFont({
  src: "../fonts/manrope.woff2",
  variable: "--font-manrope",
  weight: "200 800",
});

/** Body copy. */
export const jetBrainsMono = localFont({
  src: [
    { path: "../fonts/jetbrains-mono.woff2", weight: "100 800", style: "normal" },
    { path: "../fonts/jetbrains-mono-italic.woff2", weight: "100 800", style: "italic" },
  ],
  variable: "--font-jetbrains-mono",
});
