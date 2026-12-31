import type { CSSProperties } from "react";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

const Logo = ({ className = "" }: { className?: string }) => (
  <svg
    className={`logo ${className}`}
    viewBox="0 0 300 300"
    fill="none"
    stroke="currentColor"
    strokeWidth="20"
    aria-hidden="true"
  >
    <circle style={order(0)} pathLength={1} cx="150" cy="150" r="140" />
    <path style={order(1)} pathLength={1} d="M41.5 236.5C58.3333 176.833 126.4 61 264 75" />
    <path style={order(2)} pathLength={1} d="M41 235C114.167 229.333 262 190.8 268 82" />
    <path style={order(3)} pathLength={1} d="M106 20.5C102.5 59.6667 113.7 149.4 186.5 195" />
  </svg>
);

export default Logo;
