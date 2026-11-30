/** Server-safe motion helpers (no hooks). */

/** Inline script for <head>: enables motion before first paint. */
export const motionBootScript =
  "try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&!/[?&]capture/.test(location.search))document.documentElement.classList.add('motion')}catch(e){}";

/** Masked line-by-line headline reveal. */
export function MaskLines({
  lines,
  as: Tag = "h2",
  className = "",
  id,
  lang,
}: {
  lines: React.ReactNode[];
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  id?: string;
  lang?: string;
}) {
  return (
    <Tag id={id} lang={lang} className={className} data-r="mask">
      {lines.map((l, i) => (
        <span key={i} className="ln">
          <span style={{ ["--i" as string]: i } as React.CSSProperties}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
