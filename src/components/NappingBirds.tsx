import { useEffect, useRef, useState } from "react";
import Cockatiel from "@/components/Cockatiel";
import { playChirp } from "@/lib/sound";

const AWAKE_MS = 2600;

/** Two cockatiels asleep against each other. A touch startles them, then they doze off again; see `.nap` in index.css. */
const NappingBirds = () => {
  const [awake, setAwake] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const wake = () => {
    if (awake) return;
    setAwake(true);
    playChirp();
    timer.current = window.setTimeout(() => setAwake(false), AWAKE_MS);
  };

  return (
    <span className={`nap ${awake ? "startled" : ""}`} aria-hidden="true" onPointerEnter={wake}>
      <span className="sleeper"><Cockatiel /></span>
      <span className="sleeper"><Cockatiel /></span>
    </span>
  );
};

export default NappingBirds;
