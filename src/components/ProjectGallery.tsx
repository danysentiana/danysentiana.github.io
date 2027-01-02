import { useRef, useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { projectSrcSet } from "@/lib/projectImage";

interface ProjectGalleryProps {
  title: string;
  images: string[];
  captions?: string[];
}

/** One large image at a time: swipe it, or pick one from the thumbnails. */
const ProjectGallery = ({ title, images, captions }: ProjectGalleryProps) => {
  const { t } = useLanguage();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const several = images.length > 1;

  const show = (index: number) => {
    const el = track.current;
    el?.scrollTo({ left: index * el.clientWidth });
  };

  return (
    <div className="mt-8 md:mt-10">
      <div
        ref={track}
        onScroll={({ currentTarget: el }) => setActive(Math.round(el.scrollLeft / el.clientWidth))}
        tabIndex={several ? 0 : undefined}
        role={several ? "group" : undefined}
        aria-label={several ? t.gallery(title) : undefined}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-lg border [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {images.map((image, i) => (
          <img
            key={image}
            sizes="(min-width: 96rem) 1200px, (min-width: 72rem) 1072px, calc(100vw - 3rem)"
            srcSet={projectSrcSet(image)}
            src={image}
            alt={captions?.[i] ?? t.screenshot(title, i + 1)}
            width={1413}
            height={764}
            loading={i === 0 ? "eager" : "lazy"}
            className={`w-full shrink-0 snap-center snap-always ${several ? "aspect-[1413/764] object-cover object-top" : "h-auto"}`}
          />
        ))}
      </div>

      {several && (
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-8">
          <div className="grid shrink-0 auto-cols-fr grid-flow-col gap-2 md:auto-cols-[7.5rem] md:gap-3">
            {images.map((image, i) => (
              <button
                key={image}
                type="button"
                onClick={() => show(i)}
                aria-label={captions?.[i] ?? t.screenshot(title, i + 1)}
                aria-current={i === active}
                className="cursor-pointer overflow-hidden rounded-md border opacity-50 transition-[opacity,border-color] hover:opacity-100 aria-[current=true]:border-brand aria-[current=true]:opacity-100"
              >
                <img
                  sizes="120px"
                  srcSet={projectSrcSet(image)}
                  src={image}
                  alt=""
                  width={1413}
                  height={764}
                  className="aspect-[1413/764] w-full object-cover object-top"
                />
              </button>
            ))}
          </div>
          {/* Captions share one grid cell, so a longer one never moves the page. */}
          <div className="label grid text-neutral-600 dark:text-neutral-400">
            {images.map((image, i) => (
              <p key={image} className={`col-start-1 row-start-1 flex gap-3 md:justify-self-end ${i === active ? "" : "invisible"}`}>
                <span className="shrink-0 text-brand tabular-nums">
                  {i + 1}/{images.length}
                </span>
                {captions?.[i]}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectGallery;
