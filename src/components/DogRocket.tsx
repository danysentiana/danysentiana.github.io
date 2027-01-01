/** A rocket with the dog as its pilot; the engine and the flight are in `.rocket` in index.css. */
const DogRocket = () => (
  <svg viewBox="0 0 32 40" className="w-7 overflow-visible" aria-hidden="true">
    <g className="flame">
      <path d="M10.5 38C10 44 13.5 47 16 53C18.5 47 22 44 21.5 38Z" className="fill-cat" />
      <path d="M13 38C13 42 14.8 44 16 47.5C17.2 44 19 42 19 38Z" fill="#ffc24b" />
    </g>
    <path d="M7 23L1 31V38L9 34ZM25 23L31 31V38L23 34Z" className="fill-cat" />
    <path d="M12 34H20L21 38.5H11Z" className="fill-neutral-500" />
    <path d="M16 0.5C23 6.5 26 14.5 26 23C26 28 25 32 23 35.5H9C7 32 6 28 6 23C6 14.5 9 6.5 16 0.5Z" className="fill-foreground" />
    <circle cx="16" cy="19.5" r="7.6" className="fill-neutral-100 dark:fill-neutral-900" />
    <path d="M16 13.6C19.6 13.6 20.9 16 20.9 19.2C20.9 23 19 25.4 16 25.4C13 25.4 11.1 23 11.1 19.2C11.1 16 12.4 13.6 16 13.6Z" fill="#dea057" />
    <path d="M12.9 14C10.6 14 9.3 16.6 9.5 19.6C9.6 21.8 11.4 22.3 12 20.4C12.5 18.6 12.6 16.4 12.9 14ZM19.1 14C21.4 14 22.7 16.6 22.5 19.6C22.4 21.8 20.6 22.3 20 20.4C19.5 18.6 19.4 16.4 19.1 14Z" fill="#7a4520" />
    <ellipse cx="16" cy="22.6" rx="2.9" ry="2.2" fill="#f3d3a4" />
    <g fill="#2b170d">
      <circle cx="14" cy="18.6" r="0.9" />
      <circle cx="18" cy="18.6" r="0.9" />
      <ellipse cx="16" cy="21.5" rx="1.3" ry="0.9" />
    </g>
  </svg>
);

export default DogRocket;
