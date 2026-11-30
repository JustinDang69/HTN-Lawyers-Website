import type { Metadata, Viewport } from "next";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { baseMetadata } from "@/lib/site";
import { motionBootScript } from "@/components/MotionStatic";

export const metadata: Metadata = baseMetadata("vi");
export const viewport: Viewport = { themeColor: "#0b0b0b" };

/** Root layout for the Vietnamese site (served under "/vi"). */
export default function VietnameseRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
