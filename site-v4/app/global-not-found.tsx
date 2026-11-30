import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { fontVars } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Page not found | HTN Lawyers",
  robots: { index: false, follow: false },
};

/** Bilingual 404 shared by both root layouts. */
export default function GlobalNotFound() {
  return (
    <html lang="en-AU" className={fontVars}>
      <body className="bg-ink text-ivory">
        <main className="container-site flex min-h-svh flex-col justify-center py-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/mark-gold.png" alt="" width={40} height={61} className="h-16 w-auto" />
          <p className="eyebrow mt-10 text-gold">404</p>
          <h1 className="mt-4 text-5xl md:text-7xl">Page not found</h1>
          <p className="mt-3 font-display text-3xl italic text-ivory-muted md:text-4xl" lang="vi">
            Không tìm thấy trang
          </p>
          <p className="mt-8 max-w-xl text-ivory-muted">
            The page you are looking for does not exist or has moved.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/" className="btn btn-solid-light">
              HTN Lawyers — Home
            </Link>
            <Link href="/vi" lang="vi" hrefLang="vi" className="btn btn-outline-light">
              Trang chủ tiếng Việt
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
