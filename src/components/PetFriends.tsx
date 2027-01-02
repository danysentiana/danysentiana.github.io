import Cockatiel from "@/components/Cockatiel";
import NappingCat from "@/components/NappingCat";
import { playChirp } from "@/lib/sound";

/** A cockatiel asleep against the sleeping cat, on the top edge of a card. Hovering wakes them both; see `.nap` and `.cat` in index.css. */
const PetFriends = ({ className = "" }: { className?: string }) => (
  <div className={`group flex items-end ${className}`} aria-hidden="true" onPointerEnter={playChirp}>
    <span className="nap -mr-1.5 -mb-px">
      <span className="sleeper"><Cockatiel /></span>
    </span>
    <NappingCat className="block w-11" />
  </div>
);

export default PetFriends;
