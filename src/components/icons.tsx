import { logos, type LogoName } from "./logos";

/** A technology or platform mark, drawn in the current text colour. */
export function BrandIcon({ name, className, style }: { name: LogoName; className?: string; style?: React.CSSProperties }) {
  const logo = logos[name];
  return (
    <svg viewBox={logo.viewBox} aria-hidden="true" focusable="false" className={`overflow-hidden ${className ?? ""}`} style={style} fill="currentColor">
      {logo.paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
