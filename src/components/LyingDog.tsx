import { voiceOnHover } from "@/lib/sound";

/** A dog lying on a title. It wags, lifts its head and barks on hover; see `.lying-dog` in index.css. */
const LyingDog = ({ className = "" }: { className?: string }) => (
  <span className={`lying-dog ${className}`} onPointerEnter={voiceOnHover("woof")} aria-hidden="true">
    <svg viewBox="0 0 60 36" className="block w-full -scale-x-100 overflow-visible">
      <path className="wag" d="M10 29C4 27 0 22 1 15" fill="none" stroke="#dea057" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M7 36C4 27 9 19 19 19H35C43 19 45 27 44 36Z" fill="#dea057" />
      <path d="M12 33.5H25M20 31C22 26 18 23 14 24" fill="none" stroke="#b8742f" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M36 33.5H53" stroke="#dea057" strokeWidth="5" strokeLinecap="round" />
      <g className="head">
        <path d="M36 23C38 27 42 29.5 47 29" fill="none" strokeWidth="3.5" strokeLinecap="round" className="stroke-cat" />
        <path className="tongue" d="M51 21V26.5C51 29 55 29 55 26.5V20.5Z" fill="#f0717a" />
        <path
          d="M36 16C36 9 41 6 46 6C51 6 54 9 54.5 13L58 14.5C60 15.5 60 20 57.5 21.5C55 23 52 23 50 24C48 27 44 28 41 27C37 26 36 21 36 16Z"
          fill="#dea057"
        />
        <path d="M40 6.5C36 7 32.5 12 32.5 18C32.5 22.5 36 24 39 22C42 20 43.5 14 43.5 9.5C43 7 42 6.5 40 6.5Z" fill="#7a4520" />
        <circle cx="49" cy="13.5" r="1.7" fill="#2b170d" />
        <ellipse cx="57.5" cy="16" rx="2.3" ry="1.9" fill="#2b170d" />
      </g>
    </svg>
  </span>
);

export default LyingDog;
