"use client";

import { useState } from "react";

/**
 * Click-to-load Google Map. Avoids loading third-party map iframes (and
 * their cookies) until the visitor asks for the map.
 */
export function MapEmbed({
  src,
  title,
  label,
  address,
}: {
  src: string;
  title: string;
  label: string;
  address: string;
}) {
  const [show, setShow] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!show) {
    return (
      <button
        type="button"
        onClick={() => setShow(true)}
        className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 border border-line-dark bg-charcoal text-ivory transition-colors hover:border-gold"
      >
        <span aria-hidden="true" className="h-px w-8 bg-gold" />
        <span className="text-sm font-medium tracking-wide">{label}</span>
        <span className="px-6 text-center text-xs text-ivory-muted">{address}</span>
      </button>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full bg-charcoal">
      {!loaded && (
        <p className="absolute inset-0 flex items-center justify-center text-xs text-ivory-muted" aria-live="polite">
          …
        </p>
      )}
      <iframe
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => setLoaded(true)}
        className="absolute inset-0 h-full w-full border-0 grayscale"
      />
    </div>
  );
}
