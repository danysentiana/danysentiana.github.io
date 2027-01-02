/** One cockatiel looking right, as wide as its parent. */
const Cockatiel = () => (
  <svg viewBox="0 0 32 34" className="block w-full overflow-visible">
    <path d="M12 23L1.5 30.5L4.5 32L14.5 28Z" fill="#d99a1c" />
    <path d="M14.5 29V33.2H17M18.5 29V33.2H21" fill="none" stroke="#c9702b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path className="crest" d="M19 8.5C17 5 13.5 3.5 10.5 4C13 5 13.5 6.5 14 8C12.5 7.2 11 7.2 9.5 8C12.5 8.5 14 10.5 15.5 12Z" fill="#f2b32c" />
    <path d="M19.5 6C24.5 6 27.5 9.5 27 13.5C26.6 16.5 26.5 18 26 21C25 27 20.5 30.5 15.5 30C10.5 29.5 8.5 25.5 10.5 21.5C12 18.5 12.5 16 12.8 12.5C13.2 8.5 16 6 19.5 6Z" fill="#ffd34d" />
    <path d="M26.3 10.5C29.5 10.3 30.8 12.6 29.3 15.6C28.3 14.6 27.2 14.6 26.2 14.9Z" fill="#8a6a52" />
    <circle cx="20.3" cy="15" r="2.5" className="fill-cat" />
    <g className="eye-open">
      <circle cx="23" cy="11" r="1.45" fill="#2b170d" />
      <circle cx="23.5" cy="10.5" r="0.45" fill="#fff" />
    </g>
    <path className="eye-shut" d="M21 10.8Q22.8 12.8 24.6 10.8" fill="none" stroke="#2b170d" strokeWidth="1.3" strokeLinecap="round" />
    <path className="wing" d="M19.5 19C14.5 17.5 10 20.5 6.5 28C12.5 28.5 19 26.5 19.5 19Z" fill="#e5a823" />
  </svg>
);

export default Cockatiel;
