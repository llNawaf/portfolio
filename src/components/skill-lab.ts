import { prefersReduced } from "@/design/morph";
import { springs } from "@/design/springs";

/**
 * Physical behaviour for the interactive skills layouts, loaded only when one of them is shown.
 * Each works on the technologies already in the page and returns its own clean-up.
 */
type Setup = (root: HTMLElement, keys: HTMLElement[]) => () => void;

const SVG = "http://www.w3.org/2000/svg";
const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Listeners that are all removed together. */
function events() {
  const c = new AbortController();
  return { signal: c.signal, off: () => c.abort() };
}
const center = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
const near = (e: Event) => (e.target as Element).closest<HTMLElement>(".tech:not([data-clone] *)");

/** Keyboard: a pressed key travels down and the board carries a little of it to its neighbours. */
const milled: Setup = (root, keys) => {
  const { signal, off } = events();
  const s = springs(keys.length, (x) => keys.forEach((k, i) => k.style.setProperty("--p", x[i].toFixed(3))), { stiffness: 900, damping: 34 });
  let at: { x: number; y: number }[] = [];
  const press = (k: HTMLElement) => {
    const n = keys.indexOf(k);
    at = keys.map(center);
    s.set(n, 1);
    keys.forEach((_, i) => {
      const d = Math.hypot(at[i].x - at[n].x, at[i].y - at[n].y);
      if (i !== n && d < 230) window.setTimeout(() => s.push(i, 24 * (1 - d / 230)), d * 0.22);
    });
  };
  const release = () => keys.forEach((k, i) => s.set(i, k.matches(":hover") && canHover() ? 0.28 : 0));
  root.addEventListener("pointerover", (e) => e.pointerType === "mouse" && near(e) && s.set(keys.indexOf(near(e)!), 0.28), { signal });
  root.addEventListener("pointerout", (e) => near(e) && s.set(keys.indexOf(near(e)!), 0), { signal });
  root.addEventListener("pointerdown", (e) => near(e) && press(near(e)!), { signal });
  window.addEventListener("pointerup", release, { signal });
  window.addEventListener("pointercancel", release, { signal });
  root.addEventListener("keydown", (e) => {
    if (!near(e) || e.repeat || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    press(near(e)!);
  }, { signal });
  root.addEventListener("keyup", release, { signal });
  return () => {
    off();
    s.stop();
    keys.forEach((k) => k.style.removeProperty("--p"));
  };
};

/** Puts a technology on the display beside the list. */
function show(root: HTMLElement, key: HTMLElement) {
  const stage = root.querySelector<HTMLElement>(".skill-stage")!;
  if (stage.dataset.tech === key.textContent) return;
  stage.dataset.tech = key.textContent ?? "";
  stage.style.cssText = key.style.cssText;
  const icon = key.querySelector(".tech-icon")!.cloneNode(true);
  const name = document.createElement("strong");
  name.textContent = key.textContent;
  const group = document.createElement("span");
  group.textContent = key.closest(".skill-group")!.querySelector(".skill-title")!.textContent;
  stage.replaceChildren(icon, name, group);
}

/** Dock: every icon has its own spring; the ones beside it step aside, so none ever overlap. */
const fluid: Setup = (root, keys) => {
  if (!window.matchMedia("(min-width: 77rem)").matches || !canHover()) return () => {};
  const { signal, off } = events();
  const GROW = 1.15;
  const REACH = 130;
  const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
  const width = keys[0].offsetWidth;
  let at: number[] = [];
  const s = springs(keys.length, (x) => {
    const extra = Array.from(x, (v) => v * GROW * width);
    // Growth spreads evenly to both sides of the middle, in reading order.
    const total = extra.reduce((a, b) => a + b, 0);
    let before = 0;
    root.style.setProperty("--grow", `${(total / 2).toFixed(1)}px`);
    keys.forEach((k, i) => {
      const shift = (before + extra[i] / 2 - total / 2) * rtl;
      before += extra[i];
      k.style.transform = `translateX(${shift.toFixed(2)}px) scale(${(1 + x[i] * GROW).toFixed(4)})`;
    });
  }, { stiffness: 520, damping: 34 });
  const list = root.querySelector<HTMLElement>(".skills")!;
  const rest = () => keys.forEach((_, i) => s.set(i, 0));
  show(root, keys[0]);
  const aim = (x: number) => {
    let best = 0;
    keys.forEach((_, i) => {
      const n = Math.max(0, 1 - Math.abs(x - at[i]) / REACH);
      if (Math.abs(x - at[i]) < Math.abs(x - at[best])) best = i;
      s.set(i, n * n * (3 - 2 * n));
    });
    show(root, keys[best]);
  };
  const measure = () => {
    // Resting centres: the springs' own shifts are taken out by reading layout, not the screen.
    const box = list.getBoundingClientRect();
    at = keys.map((k) => {
      let x = k.offsetWidth / 2;
      for (let el: HTMLElement | null = k; el && el !== list; el = el.offsetParent as HTMLElement | null) x += el.offsetLeft;
      return box.left + x;
    });
  };
  list.addEventListener("pointerenter", measure, { signal });
  list.addEventListener("pointermove", (e) => e.pointerType === "mouse" && at.length && aim(e.clientX), { signal, passive: true });
  list.addEventListener("pointerleave", rest, { signal });
  list.addEventListener("pointerdown", (e) => near(e) && s.push(keys.indexOf(near(e)!), 9), { signal });
  root.addEventListener("focusin", (e) => {
    if (!near(e)?.matches(":focus-visible")) return;
    measure();
    aim(at[keys.indexOf(near(e)!)]);
  }, { signal });
  root.addEventListener("focusout", rest, { signal });
  return () => {
    off();
    s.stop();
    rest();
    keys.forEach((k) => (k.style.transform = ""));
  };
};

/** Pairs that work together, beyond sharing a category. */
const RELATED: [string, string][] = [
  ["GitLab CI/CD", "GitLab Runner"],
  ["Docker", "Docker Compose"],
  ["Linux", "Bash"],
  ["Security Monitoring", "Log Analysis"],
];

/** Network: traced lines from a shared line to each category and on to its technologies. */
const network: Setup = (root, keys) => {
  const { signal, off } = events();
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("class", "net-lines");
  svg.setAttribute("aria-hidden", "true");
  root.append(svg);
  const groups = [...root.querySelectorAll<HTMLElement>(".skill-group")];
  const name = (k: HTMLElement) => k.closest<HTMLElement>("[data-tech]")!.dataset.tech!;
  const byName = new Map(keys.map((k) => [name(k), k]));

  const draw = () => {
    const box = root.getBoundingClientRect();
    if (!box.width) return;
    const rtl = document.documentElement.dir === "rtl";
    // Read from the layout, not the screen: an entrance in progress must not shift the lines.
    const at = (target: Element) => {
      const { offsetWidth: w, offsetHeight: h } = target as HTMLElement;
      let [left, top] = [0, 0];
      for (let el = target as HTMLElement | null; el && el !== root; el = el.offsetParent as HTMLElement | null) {
        left += el.offsetLeft;
        top += el.offsetTop;
      }
      return { start: rtl ? left + w : left, end: rtl ? left : left + w, y: top + h / 2, top, bottom: top + h };
    };
    const d = rtl ? -1 : 1;
    const path = (data: string, className: string, id = "") => `<path d="${data}" class="${className}" data-id="${id}" pathLength="1"/>`;
    let out = "";
    const hubs = groups.map((g) => at(g.querySelector(".skill-title")!));
    // The line the categories hang from: across on wide screens, down the side on narrow ones.
    const wide = hubs[1].top < hubs[0].bottom;
    const [a, b] = [hubs[0], hubs[hubs.length - 1]];
    out += wide ? path(`M${a.start + 14 * d} ${a.top - 28}H${b.start + 14 * d}`, "net-main") : path(`M${a.start - 16 * d} ${a.y}V${b.y}`, "net-main");
    groups.forEach((g, i) => {
      const h = hubs[i];
      const x = h.start + 14 * d;
      out += wide ? path(`M${x} ${h.top - 28}V${h.top}`, "net-main") : path(`M${h.start - 16 * d} ${h.y}H${h.start}`, "net-main");
      g.querySelectorAll(".tech").forEach((k) => {
        const t = at(k);
        out += path(`M${x} ${h.bottom}V${t.y - 10}Q${x} ${t.y} ${x + 10 * d} ${t.y}H${t.start}`, "net-link", name(k as HTMLElement));
      });
    });
    RELATED.filter((pair) => pair.every((id) => byName.has(id))).forEach(([p, q]) => {
      const [m, n] = [at(byName.get(p)!), at(byName.get(q)!)];
      const bow = 16 + Math.abs(m.y - n.y) * 0.16;
      const edge = Math.max(m.end * d, n.end * d) * d;
      out += path(`M${m.end} ${m.y}C${edge + bow * d} ${m.y} ${edge + bow * d} ${n.y} ${n.end} ${n.y}`, "net-pair", `${p}|${q}`);
    });
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    svg.innerHTML = out;
  };

  const trace = (k: HTMLElement | null) => {
    root.toggleAttribute("data-tracing", !!k);
    const id = k && name(k);
    const friends = new Set(RELATED.filter((pair) => id && pair.includes(id)).flat());
    svg.style.setProperty("--trace", k ? getComputedStyle(k).getPropertyValue("--brand") : "");
    svg.querySelectorAll<SVGPathElement>("[data-id]").forEach((p) => p.classList.toggle("on", !!id && (p.dataset.id === id || p.dataset.id!.split("|").includes(id))));
    keys.forEach((other) => other.toggleAttribute("data-friend", !!id && other !== k && friends.has(name(other))));
    groups.forEach((g) => g.toggleAttribute("data-near", !!k && g.contains(k)));
  };
  root.addEventListener("pointerover", (e) => trace(near(e)), { signal });
  root.addEventListener("pointerleave", () => trace(null), { signal });
  root.addEventListener("focusin", (e) => trace(near(e)), { signal });
  root.addEventListener("focusout", () => trace(null), { signal });
  const observer = new ResizeObserver(draw);
  observer.observe(root);
  observer.observe(root.querySelector(".skills")!);
  document.fonts.ready.then(() => svg.isConnected && draw());
  return () => {
    off();
    observer.disconnect();
    trace(null);
    svg.remove();
  };
};

/** Marquee: rows glide, ease to a stop under the pointer or keyboard, and can be dragged. */
const marquee: Setup = (root) => {
  if (prefersReduced()) return () => {};
  const { signal, off } = events();
  const SPEED = 26;
  const rtl = document.documentElement.dir === "rtl" ? 1 : -1;
  const undo: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>(".skill-group").forEach((group, row) => {
    const track = group.querySelector<HTMLElement>(".skill-list")!;
    const items = [...track.children] as HTMLElement[];
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const span = items.reduce((w, el) => w + el.offsetWidth + gap, 0);
    const copies = Math.ceil(group.offsetWidth / span) + 1;
    const clones: HTMLElement[] = [];
    for (let c = 0; c < copies; c++)
      for (const item of items) {
        const clone = item.cloneNode(true) as HTMLElement;
        clone.dataset.clone = "";
        clone.setAttribute("aria-hidden", "true");
        clone.querySelector(".tech")!.removeAttribute("tabindex");
        track.append(clone);
        clones.push(clone);
      }
    const duration = (span / SPEED) * 1000;
    const frames = [{ transform: "translateX(0)" }, { transform: `translateX(${span * rtl}px)` }];
    const run = track.animate(row % 2 ? frames.reverse() : frames, { duration, iterations: Infinity });
    run.currentTime = duration * 1000;
    // Which way the row travels on screen as its time goes forward.
    const way = row % 2 ? -rtl : rtl;

    // The speed itself is eased, so a row slows and picks up again instead of freezing.
    let frame = 0;
    const ease = (to: number) => {
      cancelAnimationFrame(frame);
      const step = () => {
        const next = run.playbackRate + (to - run.playbackRate) * 0.12;
        run.playbackRate = Math.abs(next - to) < 0.02 ? to : next;
        if (run.playbackRate !== to) frame = requestAnimationFrame(step);
      };
      step();
    };
    const move = (px: number) => (run.currentTime = (run.currentTime as number) + ((px * way) / SPEED) * 1000);
    let from: number | null = null;
    let held = false;
    group.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && ease(0), { signal });
    group.addEventListener("pointerleave", () => !held && !group.contains(document.activeElement) && ease(1), { signal });
    group.addEventListener("pointerdown", (e) => {
      from = e.clientX;
      held = false;
      ease(0);
    }, { signal });
    window.addEventListener("pointermove", (e) => {
      if (from === null) return;
      if (Math.abs(e.clientX - from) > 3) held = true;
      if (!held) return;
      move(e.clientX - from);
      from = e.clientX;
    }, { signal });
    const drop = () => {
      if (from === null) return;
      from = null;
      held = false;
      if (!group.matches(":hover") || !canHover()) window.setTimeout(() => from === null && ease(1), 900);
    };
    window.addEventListener("pointerup", drop, { signal });
    window.addEventListener("pointercancel", drop, { signal });
    group.addEventListener("focusin", (e) => {
      const key = near(e);
      // Pressing with a pointer focuses too, but must not move what is being pressed.
      if (!key?.matches(":focus-visible")) return;
      ease(0);
      run.playbackRate = 0;
      // Bring the focused technology towards the middle, within the one loop its original travels.
      const [k, g] = [key.getBoundingClientRect(), group.getBoundingClientRect()];
      const now = new DOMMatrix(getComputedStyle(track).transform).e;
      const wanted = now + g.left + g.width / 2 - (k.left + k.width / 2);
      const part = Math.min(Math.max((wanted * rtl) / span, 0.001), 0.999);
      run.currentTime = duration * (1000 + (row % 2 ? 1 - part : part));
    }, { signal });
    group.addEventListener("focusout", () => ease(1), { signal });
    const observer = new IntersectionObserver(([e]) => (e.isIntersecting ? run.play() : run.pause()));
    observer.observe(group);
    undo.push(() => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      run.cancel();
      clones.forEach((c) => c.remove());
    });
  });
  return () => {
    off();
    undo.forEach((u) => u());
  };
};

/** Shelf and colour chips: the light and the lean follow the pointer across each object. */
const shelf: Setup = (root, keys) => {
  const { signal, off } = events();
  const reset = (k: HTMLElement) => ["--lx", "--ly"].forEach((v) => k.style.removeProperty(v));
  root.addEventListener("pointermove", (e) => {
    const k = near(e);
    if (!k || e.pointerType !== "mouse" || prefersReduced()) return;
    const r = k.getBoundingClientRect();
    k.style.setProperty("--lx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    k.style.setProperty("--ly", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  }, { signal, passive: true });
  root.addEventListener("pointerout", (e) => near(e) && reset(near(e)!), { signal });
  return () => {
    off();
    keys.forEach(reset);
  };
};

/** Swiss: the technology under the pointer, or in keyboard focus, fills the display. */
const swiss: Setup = (root, keys) => {
  const { signal, off } = events();
  show(root, keys[0]);
  const read = (e: Event) => near(e) && show(root, near(e)!);
  root.addEventListener("pointerover", read, { signal });
  root.addEventListener("focusin", read, { signal });
  root.addEventListener("pointerdown", read, { signal });
  return off;
};

/** Magnet board: tiles can be pulled off and dragged, push their neighbours, and spring back. */
const magnets: Setup = (root, keys) => {
  const { signal, off } = events();
  const n = keys.length;
  const place = () => keys.forEach((k, i) => (k.style.translate = `${x.values[i].toFixed(1)}px ${y.values[i].toFixed(1)}px`));
  const x = springs(n, place, { stiffness: 260, damping: 19 });
  const y = springs(n, place, { stiffness: 260, damping: 19 });
  let home: { x: number; y: number }[] = [];
  let held = -1;
  let grab = { x: 0, y: 0, px: 0, py: 0, t: 0, vx: 0, vy: 0 };

  root.addEventListener("pointerdown", (e) => {
    const k = near(e);
    // On touch, dragging would fight page scrolling: a tap still lifts the tile and shows its colour.
    if (!k || e.pointerType === "touch" || e.button) return;
    e.preventDefault();
    k.focus({ preventScroll: true });
    held = keys.indexOf(k);
    home = keys.map((el, i) => {
      const c = center(el);
      return { x: c.x - x.values[i], y: c.y - y.values[i] };
    });
    grab = { x: e.clientX - x.values[held], y: e.clientY - y.values[held], px: e.clientX, py: e.clientY, t: e.timeStamp, vx: 0, vy: 0 };
    k.dataset.held = "";
    root.dataset.dragging = "";
  }, { signal });
  window.addEventListener("pointermove", (e) => {
    if (held < 0) return;
    const [dx, dy] = [e.clientX - grab.x, e.clientY - grab.y];
    const dt = Math.max(e.timeStamp - grab.t, 1) / 1000;
    grab.vx = (e.clientX - grab.px) / dt;
    grab.vy = (e.clientY - grab.py) / dt;
    [grab.px, grab.py, grab.t] = [e.clientX, e.clientY, e.timeStamp];
    x.hold(held, dx);
    y.hold(held, dy);
    const me = { x: home[held].x + dx, y: home[held].y + dy };
    keys.forEach((_, i) => {
      if (i === held) return;
      const [ax, ay] = [home[i].x - me.x, home[i].y - me.y];
      const d = Math.hypot(ax, ay) || 1;
      const push = d < 150 ? (1 - d / 150) * 46 : 0;
      x.set(i, (ax / d) * push);
      y.set(i, (ay / d) * push);
    });
  }, { signal });
  const drop = () => {
    if (held < 0) return;
    const cap = (v: number) => Math.max(-1600, Math.min(1600, v));
    x.hold(held, x.values[held], cap(grab.vx));
    y.hold(held, y.values[held], cap(grab.vy));
    delete keys[held].dataset.held;
    delete root.dataset.dragging;
    held = -1;
    keys.forEach((_, i) => {
      x.set(i, 0);
      y.set(i, 0);
    });
  };
  window.addEventListener("pointerup", drop, { signal });
  window.addEventListener("pointercancel", drop, { signal });
  return () => {
    off();
    x.stop();
    y.stop();
    keys.forEach((k) => {
      k.style.translate = "";
      delete k.dataset.held;
    });
  };
};

export const lab: Record<string, Setup> = { milled, fluid, network, marquee, shelf, swatches: shelf, swiss, magnets };
