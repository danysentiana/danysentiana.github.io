/** The cat hiding behind a button. Place it beside the button in a `group relative isolate`; see `.peeking-cat` in index.css. */
const PeekingCat = () => (
  <>
    <svg
      className="peeking-cat pointer-events-none absolute right-9 bottom-full -z-10 -mb-5 w-12 overflow-visible text-brand"
      viewBox="0 0 48 44"
      aria-hidden="true"
    >
      <g className="head">
        <path
          d="M5 23L6 3L17 10C21 8.8 27 8.8 31 10L42 3L43 23C45 37 36 44 24 44C12 44 3 37 5 23Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <g className="fill-neutral-50 dark:fill-neutral-950">
          <g className="eyes">
            <circle cx="15.5" cy="20" r="2.9" />
            <circle cx="32.5" cy="20" r="2.9" />
          </g>
          <path d="M21.6 25.5C23 24.8 25 24.8 26.4 25.5C26.7 27.3 25 28.4 24 28.4C23 28.4 21.3 27.3 21.6 25.5Z" />
        </g>
      </g>
    </svg>
    <span className="peeking-paws pointer-events-none absolute -top-1 right-6.5 z-10 flex w-17 justify-between" aria-hidden="true">
      <span className="h-3 w-2.5 rounded-full bg-brand" />
      <span className="h-3 w-2.5 rounded-full bg-brand" />
    </span>
  </>
);

export default PeekingCat;
