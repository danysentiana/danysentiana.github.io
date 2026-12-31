import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

/** Smaller movements are ignored so the button doesn't flicker. */
const MIN_MOVE = 6;
/** Near the page end the footer has its own link. */
const FOOTER_ZONE = 160;

/** Appears when scrolling up, once the page is more than a screen down. */
const BackToTop = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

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

  return (
    <button
      type="button"
      aria-label={t.backToTop}
      onClick={() => window.scrollTo({ top: 0 })}
      className={`fixed right-5 bottom-5 z-40 grid size-11 place-items-center rounded-lg border bg-neutral-100 transition-[opacity,translate,visibility,color] duration-200 ease-out hover:text-brand active:text-brand md:right-8 md:bottom-8 dark:bg-neutral-900 ${
        visible ? "" : "invisible translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
};

export default BackToTop;
