import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

/** Four-point sparkle – used as a playful accent. */
export function Sparkle(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12 6.2-.6 11.4-5.8 12-12Z" />
    </svg>
  );
}

/** Hand-drawn underline squiggle. */
export function Squiggle(props: P) {
  return (
    <svg viewBox="0 0 200 14" aria-hidden="true" fill="none" preserveAspectRatio="none" {...props}>
      <path
        d="M3 9c22-8 38 6 62-1s40-6 62 0 46 4 70-3"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Soft organic blob. */
export function Blob(props: P) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" fill="currentColor" {...props}>
      <g transform="translate(100 100)">
        <path d="M44.7-51.2c12.7 10.6 22.3 25.2 25.7 41.5 3.4 16.3.6 34.3-9 47.3-9.6 13-26 21-43.3 25.6-17.3 4.6-35.5 5.8-51.6-.5-16.1-6.3-30.1-20.1-36.1-36.6-6-16.5-4-35.7 4.2-50.7 8.2-15 22.6-25.8 37.1-35.9 14.5-10.1 29-19.5 42.6-16.9 13.6 2.6 17.7 15.6 30.4 26.2Z" />
      </g>
    </svg>
  );
}

/** Grid of dots – subtle texture. */
export function DotGrid(props: P) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" fill="currentColor" {...props}>
      {Array.from({ length: 6 }).flatMap((_, row) =>
        Array.from({ length: 6 }).map((__, col) => (
          <circle key={`${row}-${col}`} cx={10 + col * 20} cy={10 + row * 20} r="3" />
        )),
      )}
    </svg>
  );
}

/** Thick outlined ring. */
export function Ring(props: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" {...props}>
      <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="12" />
    </svg>
  );
}

/** WhatsApp glyph (lucide has no brand icons). */
export function WhatsAppIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Zm-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.88-9.88 9.88Zm8.41-18.3A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.42Z" />
    </svg>
  );
}

/** Tooth glyph for decorative use. */
export function ToothIcon(props: P) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" {...props}>
      <path
        d="M12 13.5c0-2.2 1.9-3.5 4.2-3.5 1.4 0 2.5.5 3.8.5s2.4-.5 3.8-.5c2.3 0 4.2 1.3 4.2 3.5 0 3-1.4 4.6-1.8 7.2-.3 2-.7 7.3-2.6 7.3-1.7 0-1.7-4.6-3.6-4.6s-1.9 4.6-3.6 4.6c-1.9 0-2.3-5.3-2.6-7.3C13.4 18.1 12 16.5 12 13.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
