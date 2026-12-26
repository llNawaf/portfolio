/**
 * A phone screen without a device frame: the recording itself, with rounded corners, a
 * hairline edge and a soft shadow, so it sits on the card like a printed screenshot rather
 * than inside a black bezel. 480:1040 is the recordings' own shape, so nothing is cropped.
 * Sized by height so it always fits its stage.
 */
export function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative aspect-[480/1040] shrink-0 overflow-hidden rounded-[1.35rem] bg-[#111717] shadow-lifted ring-1 ring-black/[0.07] dark:ring-white/[0.1] ${className}`}
    >
      {children}
    </div>
  );
}
