import { useEffect, useState, type CSSProperties } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { playCrunch } from "@/lib/sound";

/** Each bite is a few overlapping circles (x, y, radius) cut out of the cookie. */
const bites = [
  [[55, 11, 11], [44, 5, 8], [62, 23, 8]],
  [[57, 47, 11], [62, 35, 8], [47, 57, 9]],
  [[20, 59, 11], [33, 59, 9], [8, 50, 9]],
];

const crumbs = [[-16, 20], [-8, 30], [2, 24], [9, 32], [16, 18]];

const REBAKE_DELAY = 1800;

/** "No cookies here, except" a chocolate chip one: three bites, then the last piece, then a fresh one. */
const Cookie = () => {
  const { t } = useLanguage();
  const [eaten, setEaten] = useState(0);
  const gone = eaten > bites.length;

  useEffect(() => {
    if (!gone) return;
    const timer = setTimeout(() => setEaten(0), REBAKE_DELAY);
    return () => clearTimeout(timer);
  }, [gone]);

  const bite = () => {
    if (gone) return;
    setEaten(eaten + 1);
    void playCrunch();
  };

  const [crumbX, crumbY] = bites[eaten - 1]?.[0] ?? [26, 30];

  return (
    <div className="flex items-center gap-1">
      {/* Both texts share one grid cell, so the cookie stays in place when the text changes. */}
      <p role="status" className="grid justify-items-end *:[grid-area:1/1]">
        <span className={gone ? "invisible" : ""}>{t.cookie.note}</span>
        <span className={gone ? "" : "invisible"}>{t.cookie.gone}</span>
      </p>
      <button type="button" onClick={bite} aria-label={t.cookie.eat} aria-disabled={gone} className="cookie size-11 shrink-0 rounded-full p-1">
        <svg viewBox="0 0 64 64" className="size-full overflow-visible" aria-hidden="true">
          <mask id="cookie-bites">
            <rect width="64" height="64" fill="white" />
            {bites.slice(0, eaten).flat().map(([x, y, radius]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={radius} fill="black" />
            ))}
          </mask>
          {!gone && (
            <g className="whole" mask="url(#cookie-bites)">
              <path
                d="M32 3C39 2 45 5 50 9C56 13 60 20 61 28C62 36 60 43 55 49C50 56 43 60 35 61C27 62 19 60 13 55C7 50 3 43 3 34C2 26 5 18 10 13C16 7 24 3 32 3Z"
                fill="#b8742f"
              />
              <path
                d="M32 5C38 4 44 7 49 11C54 15 58 21 58 28C59 35 57 41 53 47C48 53 42 56 35 57C27 58 20 56 15 52C9 47 6 41 5 34C5 26 8 19 12 15C17 9 24 5 32 5Z"
                fill="#dea057"
              />
              <g fill="none" stroke="#b8742f" strokeWidth="1.5" strokeLinecap="round">
                <path d="M26 12L30 14M12 27L14 31M40 50L44 48M47 29L50 31M27 41L30 39" />
              </g>
              <g fill="#4a2818">
                <path d="M17 18C20 15 25 17 25 21C25 25 20 27 17 24C15 22 15 20 17 18Z" />
                <path d="M36 15C39 13 43 15 43 18C43 22 38 23 36 21C34 19 34 17 36 15Z" />
                <path d="M31 27C34 25 39 27 38 31C38 35 33 36 30 33C29 31 29 29 31 27Z" />
                <path d="M15 36C18 34 22 36 22 39C22 43 17 44 15 42C13 40 13 38 15 36Z" />
                <path d="M44 37C47 35 51 37 50 40C50 44 45 44 43 42C42 40 42 38 44 37Z" />
                <path d="M29 46C31 44 36 45 35 49C35 52 30 53 28 51C27 49 27 47 29 46Z" />
                <circle cx="49" cy="23" r="2" />
                <circle cx="28" cy="18" r="1.5" />
                <circle cx="11" cy="31" r="1.5" />
              </g>
            </g>
          )}
          {eaten > 0 && (
            <g key={eaten} fill="#dea057">
              {crumbs.map(([x, y], i) => (
                <circle
                  key={x}
                  className="crumb"
                  style={{ "--x": `${x}px`, "--y": `${y}px` } as CSSProperties}
                  cx={crumbX}
                  cy={crumbY}
                  r={1.5 + (i % 3) * 0.6}
                />
              ))}
            </g>
          )}
        </svg>
      </button>
    </div>
  );
};

export default Cookie;
