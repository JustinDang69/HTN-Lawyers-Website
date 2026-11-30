/**
 * Original fine-line legal motifs drawn for HTN Lawyers (no third-party
 * artwork). They inherit `currentColor`, so they can be gold on black or
 * ink on stone. Decorative only — always aria-hidden.
 */
type P = { className?: string; strokeWidth?: number };

export function LegalDocument({ className = "", strokeWidth = 1 }: P) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M11 4h17l9 9v31H11z M28 4v10h9 M17 20h14m-14 6h14m-14 6h7" vectorEffect="non-scaling-stroke" />
      <circle cx="29" cy="35" r="3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Courthouse({ className = "", strokeWidth = 1 }: P) {
  const cols = [0, 1, 2, 3, 4, 5].map((i) => 78 + i * 46);
  return (
    <svg viewBox="0 0 400 300" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className} aria-hidden="true" vectorEffect="non-scaling-stroke">
      {/* pediment */}
      <path d="M36 92 L200 26 L364 92 Z" vectorEffect="non-scaling-stroke" />
      <path d="M72 86 L200 40 L328 86 Z" vectorEffect="non-scaling-stroke" opacity=".55" />
      <circle cx="200" cy="66" r="9" vectorEffect="non-scaling-stroke" opacity=".7" />
      {/* entablature */}
      <rect x="42" y="92" width="316" height="22" vectorEffect="non-scaling-stroke" />
      <line x1="42" y1="102" x2="358" y2="102" vectorEffect="non-scaling-stroke" opacity=".55" />
      {/* columns */}
      {cols.map((x) => (
        <g key={x}>
          <rect x={x - 3} y="114" width="28" height="8" vectorEffect="non-scaling-stroke" />
          <rect x={x} y="122" width="22" height="126" vectorEffect="non-scaling-stroke" />
          <line x1={x + 7.5} y1="126" x2={x + 7.5} y2="244" vectorEffect="non-scaling-stroke" opacity=".45" />
          <line x1={x + 14.5} y1="126" x2={x + 14.5} y2="244" vectorEffect="non-scaling-stroke" opacity=".45" />
          <rect x={x - 3} y="248" width="28" height="8" vectorEffect="non-scaling-stroke" />
        </g>
      ))}
      {/* stylobate & steps */}
      <rect x="44" y="256" width="312" height="10" vectorEffect="non-scaling-stroke" />
      <line x1="34" y1="276" x2="366" y2="276" vectorEffect="non-scaling-stroke" />
      <line x1="24" y1="286" x2="376" y2="286" vectorEffect="non-scaling-stroke" />
      <line x1="14" y1="296" x2="386" y2="296" vectorEffect="non-scaling-stroke" />
      <path d="M44 266 L34 276 M356 266 L366 276" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Scales({ className = "", strokeWidth = 1 }: P) {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <circle cx="150" cy="30" r="7" vectorEffect="non-scaling-stroke" />
      <line x1="150" y1="37" x2="150" y2="252" vectorEffect="non-scaling-stroke" />
      <path d="M150 62 C 120 62, 80 70, 46 74 M150 62 C 180 62, 220 70, 254 74" vectorEffect="non-scaling-stroke" />
      <circle cx="46" cy="75" r="3" vectorEffect="non-scaling-stroke" />
      <circle cx="254" cy="75" r="3" vectorEffect="non-scaling-stroke" />
      {/* left pan */}
      <path d="M46 78 L16 164 M46 78 L76 164" vectorEffect="non-scaling-stroke" opacity=".7" />
      <path d="M10 164 L82 164 Q46 204 10 164 Z" vectorEffect="non-scaling-stroke" />
      {/* right pan */}
      <path d="M254 78 L224 164 M254 78 L284 164" vectorEffect="non-scaling-stroke" opacity=".7" />
      <path d="M218 164 L290 164 Q254 204 218 164 Z" vectorEffect="non-scaling-stroke" />
      {/* base */}
      <path d="M150 252 L112 280 L188 280 Z" vectorEffect="non-scaling-stroke" />
      <line x1="96" y1="290" x2="204" y2="290" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Column({ className = "", strokeWidth = 1 }: P) {
  return (
    <svg viewBox="0 0 120 400" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M8 14 H112 M14 14 Q4 24 14 34 M106 14 Q116 24 106 34 M14 34 H106" vectorEffect="non-scaling-stroke" />
      <rect x="22" y="34" width="76" height="10" vectorEffect="non-scaling-stroke" />
      <rect x="28" y="44" width="64" height="310" vectorEffect="non-scaling-stroke" />
      {[40, 52, 60, 68, 80].map((x) => (
        <line key={x} x1={x} y1="50" x2={x} y2="348" vectorEffect="non-scaling-stroke" opacity=".45" />
      ))}
      <rect x="22" y="354" width="76" height="12" vectorEffect="non-scaling-stroke" />
      <rect x="12" y="366" width="96" height="14" vectorEffect="non-scaling-stroke" />
      <line x1="2" y1="388" x2="118" y2="388" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
