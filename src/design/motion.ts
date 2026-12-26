/**
 * Motion values used from JavaScript, one row per style. Everything else (distances, durations,
 * easings) is in src/app/design/motion.css under html[data-motion].
 */
type Style = { leave: number; pill: { type: "spring"; duration: number; bounce: number } };

const pill = (duration: number, bounce = 0) => ({ type: "spring" as const, duration, bounce });

export const MOTION: Record<string, Style> = {
  elegant: { leave: 190, pill: pill(0.45) },
  cinematic: { leave: 320, pill: pill(0.6) },
  spring: { leave: 180, pill: pill(0.5, 0.25) },
  editorial: { leave: 260, pill: pill(0.4) },
  fluid: { leave: 200, pill: pill(0.45, 0.1) },
  minimal: { leave: 90, pill: pill(0.2) },
};
