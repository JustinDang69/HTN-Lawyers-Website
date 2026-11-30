import { Cormorant_Garamond, Inter, Source_Serif_4 } from "next/font/google";

// Self-hosted at build time. All subsets (incl. Vietnamese) are bundled;
// `subsets` only controls preloading. Vietnamese glyphs load on demand.
const brand = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const display = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const fontVars = `${brand.variable} ${display.variable} ${sans.variable}`;
