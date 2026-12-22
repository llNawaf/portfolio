/**
 * Nawaf's monogram: a solid block with the two counters of an N carved out of it, so the
 * letter exists only through negative space. Stems are 11 units wide and the diagonal about
 * 11.6 across, which reads as one weight. Drawn in currentColor.
 *
 * Geometry (viewBox 0 0 64 64): block 10..54 with 9-unit outer corners; upper counter
 * (21,10)–(43,10)–(43,36); lower counter (21,28)–(21,54)–(43,54).
 */
export const MONOGRAM_BLOCK = "M19 10h26a9 9 0 0 1 9 9v26a9 9 0 0 1-9 9H19a9 9 0 0 1-9-9V19a9 9 0 0 1 9-9z";
export const MONOGRAM_UPPER = "M21 10h22v26z";
export const MONOGRAM_LOWER = "M21 28l22 26H21z";
export const MONOGRAM_PATH = `${MONOGRAM_BLOCK} ${MONOGRAM_UPPER} ${MONOGRAM_LOWER}`;

export function Monogram({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="10 10 44 44" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} focusable="false">
      {title ? <title>{title}</title> : null}
      <path fill="currentColor" fillRule="evenodd" d={MONOGRAM_PATH} />
    </svg>
  );
}
