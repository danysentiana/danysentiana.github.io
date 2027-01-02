import { useEffect, useRef } from "react";
import Cockatiel from "@/components/Cockatiel";
import { playChirp } from "@/lib/sound";

const FLOCK = [0, 1, 2];
const GAP = 0.17; // closest two birds may sit, as a part of the perch's width

const between = (min: number, max: number) => min + Math.random() * (max - min);

type Bird = {
  el: HTMLElement; // moves sideways
  lift: HTMLElement; // moves up and down; both together make a curved path
  spot: number | null; // where it sits on the perch, 0 to 1
  scared: boolean;
  wake: () => void;
};

/** Runs the birds: each one follows its own random schedule. Returns the function that stops them. */
const startFlock = (perch: HTMLElement) => {
  let stopped = false;
  const timers = new Set<number>();

  const birds: Bird[] = [...perch.querySelectorAll<HTMLElement>(".bird")].map((el) => ({
    el,
    lift: el.firstElementChild as HTMLElement,
    spot: null,
    scared: false,
    wake: () => {},
  }));

  /** Waits, or less when something scares the bird. */
  const rest = (bird: Bird, seconds: number) =>
    new Promise<void>((resolve) => {
      const done = () => {
        clearTimeout(timer);
        timers.delete(timer);
        resolve();
      };
      const timer = window.setTimeout(done, seconds * 1000);
      timers.add(timer);
      bird.wake = done;
    });

  const isFree = (spot: number, self: Bird) =>
    birds.every((other) => other === self || other.spot === null || Math.abs(other.spot - spot) >= GAP);

  const findSpot = (self: Bird, min = 0.06, max = 0.94) => {
    for (let i = 0; i < 20; i++) {
      const spot = between(min, max);
      if (isFree(spot, self)) return spot;
    }
    return null;
  };

  const face = (bird: Bird, direction: number) => bird.el.style.setProperty("--face", direction < 0 ? "-1" : "1");

  const move = async (bird: Bird, x: number[], y: number[], opacity: number[], ms: number, easing: [string, string]) => {
    const options = { duration: ms, fill: "both" } as const;
    const sideways = bird.el.animate({ translate: x.map((px) => `${px}px 0`), opacity }, { ...options, easing: easing[0] });
    const upward = bird.lift.animate({ translate: y.map((px) => `0 ${px}px`) }, { ...options, easing: easing[1] });
    await Promise.all([sideways.finished, upward.finished]).catch(() => {});
  };

  /** How far off a bird starts or ends, kept inside the window so the page never scrolls sideways. */
  const awayX = (spot: number) => {
    const { left, width } = perch.getBoundingClientRect();
    const room = document.documentElement.clientWidth - (left + width * spot) - 40;
    return Math.random() < 0.5 ? -between(90, 180) : Math.min(between(90, 180), Math.max(room, 0));
  };

  const flyIn = async (bird: Bird, spot: number) => {
    const x = awayX(spot);
    bird.spot = spot;
    bird.el.style.left = `${spot * 100}%`;
    face(bird, -x);
    bird.el.classList.add("flying");
    await move(bird, [x, 0], [-between(50, 110), 0], [0, 1, 1], between(650, 950), ["ease-out", "cubic-bezier(0.3, 0, 0.3, 1)"]);
    bird.el.classList.remove("flying");
  };

  const flyOut = async (bird: Bird) => {
    const x = awayX(bird.spot ?? 0.5);
    face(bird, x);
    bird.el.classList.add("flying");
    bird.spot = null;
    await move(bird, [0, x], [0, -between(70, 130)], [1, 1, 0], between(550, 750), ["ease-in", "ease-out"]);
    bird.el.classList.remove("flying");
  };

  const hop = async (bird: Bird) => {
    const from = bird.spot ?? 0.5;
    const to = findSpot(bird, Math.max(0.06, from - 0.14), Math.min(0.94, from + 0.14));
    if (to === null) return;
    bird.spot = to;
    bird.el.style.left = `${to * 100}%`;
    face(bird, to - from);
    await move(bird, [(from - to) * perch.offsetWidth, 0], [0, -9, 0], [1, 1], 240, ["linear", "ease-out"]);
  };

  const live = async (bird: Bird, index: number) => {
    await rest(bird, [0.5, between(2.5, 6), between(5, 12)][index]);
    while (!stopped) {
      const spot = findSpot(bird);
      if (spot !== null) {
        await flyIn(bird, spot);
        // The first bird stays; the others visit for a while.
        const leaveAt = index === 0 ? Infinity : performance.now() + between(8, 22) * 1000;
        while (!stopped && !bird.scared && performance.now() < leaveAt) {
          await rest(bird, between(1.2, 4));
          if (stopped || bird.scared) break;
          if (Math.random() < 0.5) await hop(bird);
          else face(bird, Math.random() - 0.5);
        }
        if (stopped) return;
        if (bird.scared) await rest(bird, between(0, 0.15));
        await flyOut(bird);
      }
      const wasScared = bird.scared;
      bird.scared = false;
      await rest(bird, wasScared ? between(1.5, 3) + index * between(0.5, 2.5) : between(4, 12));
    }
  };

  const scare = () => {
    const sitting = birds.filter((bird) => bird.spot !== null && !bird.scared);
    if (!sitting.length) return;
    playChirp();
    for (const bird of sitting) {
      bird.scared = true;
      bird.wake();
    }
  };

  perch.addEventListener("pointerenter", scare);
  birds.forEach((bird, index) => void live(bird, index));

  return () => {
    stopped = true;
    perch.removeEventListener("pointerenter", scare);
    timers.forEach(clearTimeout);
    for (const { el, lift } of birds) {
      el.classList.remove("flying");
      [el, lift].forEach((node) => node.getAnimations().forEach((animation) => animation.cancel()));
    }
  };
};

/** Cockatiels that land on top of their parent element, one by one, and fly off when touched; see `.bird` in index.css. */
const BirdFlock = () => {
  const layer = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const perch = layer.current?.parentElement;
    if (!perch) return;

    // With reduced motion the first bird just sits there.
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    // Off screen the birds rest, so they cost nothing.
    const observer = new IntersectionObserver(([entry]) => {
      stop?.();
      stop = entry.isIntersecting && !reduced.matches ? startFlock(perch) : undefined;
    });
    observer.observe(perch);

    return () => {
      observer.disconnect();
      stop?.();
    };
  }, []);

  return (
    <span ref={layer} aria-hidden="true">
      {FLOCK.map((i) => (
        <span key={i} className="bird">
          <span className="block">
            <Cockatiel />
          </span>
        </span>
      ))}
    </span>
  );
};

export default BirdFlock;
