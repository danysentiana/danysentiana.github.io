import { useEffect, useState } from "react";
import DogRocket from "@/components/DogRocket";
import { useLanguage } from "@/hooks/useLanguage";
import { playWhoosh } from "@/lib/sound";

/** Smaller movements are ignored so the button doesn't flicker. */
const MIN_MOVE = 6;
/** Near the page end the footer has its own link. */
const FOOTER_ZONE = 200;

const fade = "transition-[opacity,translate,visibility] duration-200 ease-out";
const hidden = "invisible translate-y-2 opacity-0";

/** Appears when scrolling up, once the page is more than a screen down. */
const BackToTop = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      // Clamped, so the bounce at the end of a page on iOS doesn't count as scrolling up.
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, maxY));

      if (y < window.innerHeight || maxY - y < FOOTER_ZONE) {
        setVisible(false);
      } else if (Math.abs(y - lastY) < MIN_MOVE) {
        return;
      } else {
        setVisible(y < lastY);
      }
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const launch = () => {
    window.scrollTo({ top: 0 });
    if (launching) return;
    setLaunching(true);
    void playWhoosh();
  };

  return (
    <div className="launchpad pointer-events-none fixed right-5 bottom-5 z-40 size-11 md:right-8 md:bottom-8">
      <button
        type="button"
        aria-label={t.backToTop}
        title={t.backToTop}
        onClick={launch}
        className={`pointer-events-auto size-full rounded-lg border bg-neutral-100 dark:bg-neutral-900 ${fade} ${visible ? "" : hidden}`}
      />
      {/* Beside the button, not inside: the button fades near the top while the rocket is still flying. */}
      <span
        onAnimationEnd={(event) => event.animationName === "rocket-launch" && setLaunching(false)}
        className={`rocket absolute inset-0 grid place-items-center ${fade} ${launching ? "launching" : visible ? "" : hidden}`}
      >
        <DogRocket />
      </span>
    </div>
  );
};

export default BackToTop;
