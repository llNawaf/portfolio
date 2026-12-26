/**
 * Marks an element to be revealed when it first enters the screen. The look and timing come from
 * the active motion style (src/app/design/motion.css); RevealObserver does the watching.
 */
type Props = React.HTMLAttributes<HTMLElement> & {
  as?: "div" | "li" | "section";
  kind?: "block" | "cert" | "heading";
  /** Place in the group, for the stagger. */
  i?: number;
  /** Name for layout morphs (src/design/morph.ts). */
  vt?: string;
};

/** Delays close up as a group goes on, so it reads as one wave. */
export const beat = (i: number) => [0, 1, 1.8, 2.4, 2.9][Math.min(i, 4)];

export function Reveal({ as: Tag = "div", kind = "block", i = 0, vt, style, ...rest }: Props) {
  return <Tag data-reveal={kind} data-vt={vt} style={{ "--i": kind === "cert" ? i : beat(i), ...style } as React.CSSProperties} {...rest} />;
}
