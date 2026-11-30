import type { Metadata, Viewport } from "next";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { baseMetadata } from "@/lib/site";
import { motionBootScript } from "@/components/MotionStatic";

export const metadata: Metadata = baseMetadata("en");
export const viewport: Viewport = { themeColor: "#0b0b0b" };

/** Root layout for the English site (default language, served at "/"). */
export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
