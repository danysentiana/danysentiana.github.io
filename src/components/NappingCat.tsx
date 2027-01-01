/** A cat asleep on a link. Hovering or focusing the link (a `group`) wakes it up; see `.cat` in index.css. */
const NappingCat = ({ className = "" }: { className?: string }) => (
  <svg className={`cat pointer-events-none overflow-visible text-brand ${className}`} viewBox="0 0 40 24" aria-hidden="true">
    <path
      className="tail"
      d="M33 21.5C39 21 40 26 38.5 30C37.5 33 39.5 35 41.5 33.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path d="M7 24C7 14 15 10.5 23 11C32 11.5 36 17 36 24Z" fill="currentColor" />
    <g className="head">
      <path
        d="M4.5 11L4.8 3.5L9.5 6.5C11 6.2 12.5 6.2 14 6.5L18.7 3.5L19 11C20.5 17 17 21 11.7 21C6.5 21 3 17 4.5 11Z"
        fill="currentColor"
        className="stroke-neutral-50 dark:stroke-neutral-950"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <g className="stroke-neutral-50 dark:stroke-neutral-950" fill="none" strokeWidth="1.3" strokeLinecap="round">
        <path className="asleep" d="M6.8 13.2Q8.2 14.8 9.6 13.2M13.8 13.2Q15.2 14.8 16.6 13.2" />
        <path className="awake" strokeWidth="2.6" d="M8.2 13.2V13.4M15.2 13.2V13.4" />
      </g>
    </g>
  </svg>
);

export default NappingCat;
