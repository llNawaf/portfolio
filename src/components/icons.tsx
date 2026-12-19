import { brandPaths } from "./brand-paths";

export function BrandIcon({ name, className }: { name: keyof typeof brandPaths; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d={brandPaths[name]} />
    </svg>
  );
}
