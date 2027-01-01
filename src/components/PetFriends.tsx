import LyingDog from "@/components/LyingDog";
import NappingCat from "@/components/NappingCat";
import { voiceOnHover } from "@/lib/sound";

/** The dog and the cat, face to face on the top edge of a card. Touching either one wakes the cat. */
const PetFriends = ({ className = "" }: { className?: string }) => (
  <div className={`group flex items-end gap-1.5 ${className}`} aria-hidden="true">
    <LyingDog className="block w-14 -scale-x-100" />
    <span onPointerEnter={voiceOnHover("trill")}>
      <NappingCat className="block w-11" />
    </span>
  </div>
);

export default PetFriends;
