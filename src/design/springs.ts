import { prefersReduced } from "./morph";

/**
 * A row of springs sharing one animation frame. Targets can change at any moment: each spring
 * carries on from its present position and speed, so interrupted gestures never jump.
 * The loop sleeps once everything is at rest.
 */
export function springs(count: number, apply: (values: Float32Array) => void, { stiffness = 420, damping = 30 } = {}) {
  const x = new Float32Array(count);
  const v = new Float32Array(count);
  const to = new Float32Array(count);
  let frame = 0;
  let last = 0;

  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    let moving = false;
    // Two half steps keep stiff springs stable on slow frames.
    for (let s = 0; s < 2; s++)
      for (let i = 0; i < count; i++) {
        v[i] += ((to[i] - x[i]) * stiffness - v[i] * damping) * (dt / 2);
        x[i] += v[i] * (dt / 2);
      }
    for (let i = 0; i < count; i++) {
      if (Math.abs(to[i] - x[i]) > 0.002 || Math.abs(v[i]) > 0.02) moving = true;
      else x[i] = to[i];
    }
    apply(x);
    frame = moving ? requestAnimationFrame(tick) : 0;
  };

  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  return {
    values: x,
    set(i: number, target: number) {
      to[i] = target;
      if (prefersReduced()) {
        x[i] = target;
        apply(x);
      } else wake();
    },
    /** Moves a spring by hand (while dragging); its speed is kept for the release. */
    hold(i: number, value: number, speed = 0) {
      x[i] = to[i] = value;
      v[i] = speed;
      apply(x);
    },
    push(i: number, speed: number) {
      if (prefersReduced()) return;
      v[i] += speed;
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
