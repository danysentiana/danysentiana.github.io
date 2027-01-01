/**
 * Ink cursor: a dot that sits exactly on the pointer and a short ink trail behind it.
 * Everything is timed in milliseconds, so it looks the same at any refresh rate, and
 * the frame loop stops as soon as nothing moves.
 */

const DOT_RADIUS = 3;
const LINK_RADIUS = 18;
const TRAIL_LIFE = 220;
const TRAIL_LENGTH = 170;
const TRAIL_STEP = 5;
const IDLE_DELAY = 800;
const DROPS = 5;
const DROP_LIFE = 450;
/** A scroll jump longer than this is a page change, not ink being dragged. */
const MAX_SCROLL_DRAG = 300;

type Point = { x: number; y: number; time: number };
type Drop = { x: number; y: number; dx: number; dy: number; radius: number; start: number };

/** Moves `value` toward `target`; `speed` is the time constant in ms. */
const approach = (value: number, target: number, delta: number, speed: number) => {
  const next = target + (value - target) * Math.exp(-delta / speed);
  return Math.abs(next - target) < 0.01 ? target : next;
};

/** The trail as evenly spaced points on a smooth curve (Catmull-Rom), newest first. */
const smoothTrail = (points: Point[]) => {
  const result: (Point & { distance: number })[] = [];
  let distance = 0;

  for (let i = points.length - 1; i > 0; i--) {
    const before = points[i + 1] ?? points[i];
    const from = points[i];
    const to = points[i - 1];
    const after = points[i - 2] ?? to;
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.ceil(length / TRAIL_STEP));

    for (let step = 0; step < steps; step++) {
      if (distance > TRAIL_LENGTH) return result;
      const t = step / steps;
      const curve = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
      result.push({
        x: curve(before.x, from.x, to.x, after.x),
        y: curve(before.y, from.y, to.y, after.y),
        time: from.time + (to.time - from.time) * t,
        distance,
      });
      distance += length / steps;
    }
  }
  return result;
};

export const startInkCursor = (canvas: HTMLCanvasElement, label: HTMLElement) => {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const root = document.documentElement;
  const pointer = { x: 0, y: 0 };
  let trail: Point[] = [];
  let drops: Drop[] = [];
  let visible = false;
  let overField = false;
  let overLink = false;
  let labelText = "";
  let labelShown = false;
  let link = 0; // 0 = dot, 1 = ring around a link
  let idle = 0; // 0 = dot, 1 = amoeba
  let wobble = 0;
  let scrollY = window.scrollY;
  let scrolled = false;
  let lastInput = 0;
  let lastFrame = 0;
  let frame = 0;
  let idleTimer = 0;
  let ink = "";
  let brand = "";
  let dirty = { left: 0, top: 0, right: 0, bottom: 0 };

  const wake = () => {
    if (!frame) {
      lastFrame = performance.now();
      frame = requestAnimationFrame(draw);
    }
  };

  const registerInput = () => {
    lastInput = performance.now();
    clearTimeout(idleTimer);
    idleTimer = window.setTimeout(wake, IDLE_DELAY + 10);
    wake();
  };

  const readColors = () => {
    const style = getComputedStyle(root);
    ink = style.getPropertyValue("--foreground");
    brand = style.getPropertyValue("--brand");
    wake();
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    wake();
  };

  const readTarget = (target: EventTarget | null) => {
    const element = target instanceof Element ? target : null;
    overField = Boolean(element?.closest("input, textarea"));
    overLink = Boolean(element?.closest("a, button"));
    labelText = element?.closest<HTMLElement>("[data-cursor-label]")?.dataset.cursorLabel ?? "";
  };

  const circle = (x: number, y: number, radius: number, color: string, alpha = 1) => {
    context.globalAlpha = alpha;
    context.fillStyle = color;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
    mark(x, y, radius);
  };

  const mark = (x: number, y: number, radius: number) => {
    dirty.left = Math.min(dirty.left, x - radius - 2);
    dirty.top = Math.min(dirty.top, y - radius - 2);
    dirty.right = Math.max(dirty.right, x + radius + 2);
    dirty.bottom = Math.max(dirty.bottom, y + radius + 2);
  };

  const drawTrail = (now: number) => {
    const points = smoothTrail(trail);
    if (points.length < 2) return;

    const left: [number, number][] = [];
    const right: [number, number][] = [];
    points.forEach(({ x, y, time, distance }, i) => {
      const next = points[Math.min(i + 1, points.length - 1)];
      const previous = points[Math.max(i - 1, 0)];
      const dx = next.x - previous.x;
      const dy = next.y - previous.y;
      const length = Math.hypot(dx, dy) || 1;
      const faded = Math.min(1, Math.max((now - time) / TRAIL_LIFE, distance / TRAIL_LENGTH));
      const width = DOT_RADIUS * (1 - faded);
      left.push([x - (dy / length) * width, y + (dx / length) * width]);
      right.push([x + (dy / length) * width, y - (dx / length) * width]);
      mark(x, y, DOT_RADIUS);
    });

    context.globalAlpha = 1;
    context.fillStyle = ink;
    context.beginPath();
    [...left, ...right.reverse()].forEach(([x, y]) => context.lineTo(x, y));
    context.fill();
  };

  const drawAmoeba = () => {
    context.globalAlpha = 1;
    context.fillStyle = ink;
    context.beginPath();
    for (let i = 0; i < 48; i++) {
      const angle = (i / 48) * Math.PI * 2;
      const shape =
        5 +
        Math.sin(angle * 2 + wobble * 1.1) * 2.5 +
        Math.sin(angle * 3 - wobble * 0.7) * 1.8 +
        Math.sin(angle + wobble * 1.5) * 1.2 +
        Math.sin(angle * 4 + wobble * 0.9) * 0.8;
      const radius = DOT_RADIUS + (shape - DOT_RADIUS) * idle;
      context.lineTo(pointer.x + Math.cos(angle) * radius, pointer.y + Math.sin(angle) * radius);
    }
    context.fill();
    mark(pointer.x, pointer.y, 12);
  };

  const drawDrops = (now: number) => {
    drops = drops.filter(({ start }) => now - start < DROP_LIFE);
    for (const { x, y, dx, dy, radius, start } of drops) {
      const progress = Math.max(0, (now - start) / DROP_LIFE);
      const eased = 1 - (1 - progress) ** 3;
      circle(x + dx * eased, y + dy * eased, radius * (1 - progress * 0.7), brand, 1 - progress);
    }
  };

  const draw = (time: number) => {
    const now = Math.max(time, performance.now());
    const delta = Math.min(50, now - lastFrame);
    lastFrame = now;

    // Scrolling moves the page under a still pointer.
    if (scrolled) {
      scrolled = false;
      readTarget(document.elementFromPoint(pointer.x, pointer.y));
    }

    const showLabel = visible && labelText !== "";
    const linkTarget = overLink && !showLabel ? 1 : 0;
    const idleTarget = now - lastInput >= IDLE_DELAY && !overLink ? 1 : 0;
    link = approach(link, linkTarget, delta, 60);
    idle = approach(idle, idleTarget, delta, idleTarget ? 110 : 50);
    if (idleTarget) wobble += delta * 0.0011;
    trail = trail.filter((point) => now - point.time < TRAIL_LIFE);

    context.clearRect(dirty.left, dirty.top, dirty.right - dirty.left, dirty.bottom - dirty.top);
    dirty = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };

    if (visible && !overField) {
      drawTrail(now);
      if (link > 0) circle(pointer.x, pointer.y, DOT_RADIUS + (LINK_RADIUS - DOT_RADIUS) * link, brand, 0.3 * link);
      if (link > 0.5) circle(pointer.x, pointer.y, DOT_RADIUS, brand);
      else if (!showLabel) drawAmoeba();
    }
    drawDrops(now);
    if (dirty.left === Infinity) dirty = { left: 0, top: 0, right: 0, bottom: 0 };

    if (showLabel) {
      if (label.textContent !== labelText) label.textContent = labelText;
      label.style.translate = `calc(${pointer.x}px - 50%) calc(${pointer.y}px - 50%)`;
    }
    if (showLabel !== labelShown) {
      labelShown = showLabel;
      label.style.scale = showLabel ? "1" : "0";
    }

    const settled = link === linkTarget && idle === idleTarget && !trail.length && !drops.length;
    frame = settled ? 0 : requestAnimationFrame(draw);
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    if (!visible) {
      visible = true;
      trail = [];
      // The native cursor is hidden only once this one is on screen.
      root.classList.add("ink-cursor");
    }
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    const moves = event.getCoalescedEvents?.() ?? [];
    for (const { clientX, clientY, timeStamp } of moves.length ? moves : [event]) {
      trail.push({ x: clientX, y: clientY, time: timeStamp });
    }
    readTarget(event.target);
    registerInput();
  };

  const onScroll = () => {
    const moved = window.scrollY - scrollY;
    scrollY = window.scrollY;
    if (!visible) return;
    if (Math.abs(moved) > MAX_SCROLL_DRAG) {
      trail = [];
    } else {
      // The ink stays on the page while the dot stays under the hand.
      const time = performance.now();
      if (!trail.length) trail.push({ ...pointer, time });
      for (const point of trail) point.y -= moved;
      trail.push({ ...pointer, time });
    }
    scrolled = true;
    registerInput();
  };

  const onDown = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const start = performance.now();
    for (let i = 0; i < DROPS; i++) {
      const angle = ((i + Math.random() * 0.8) / DROPS) * Math.PI * 2;
      const distance = 16 + Math.random() * 20;
      drops.push({
        x: event.clientX,
        y: event.clientY,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance,
        radius: 1.5 + Math.random() * 1.5,
        start,
      });
    }
    registerInput();
  };

  const onLeave = () => {
    visible = false;
    trail = [];
    wake();
  };

  const themeObserver = new MutationObserver(readColors);
  themeObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
  const controller = new AbortController();
  const { signal } = controller;
  window.addEventListener("resize", resize, { signal });
  window.addEventListener("scroll", onScroll, { passive: true, signal });
  document.addEventListener("pointermove", onMove, { passive: true, signal });
  document.addEventListener("pointerdown", onDown, { passive: true, signal });
  root.addEventListener("pointerleave", onLeave, { signal });
  resize();
  readColors();

  return () => {
    controller.abort();
    themeObserver.disconnect();
    clearTimeout(idleTimer);
    cancelAnimationFrame(frame);
    root.classList.remove("ink-cursor");
  };
};
