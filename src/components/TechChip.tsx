import { iconPath } from "@/data/techIcons";

const TechChip = ({ name }: { name: string }) => {
  const path = iconPath(name);

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-neutral-200/70 px-2 py-0.5 text-[0.9em] leading-snug whitespace-nowrap text-neutral-700 dark:bg-neutral-800/80 dark:text-neutral-200">
      {path && (
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-[1em]" aria-hidden="true">
          <path d={path} />
        </svg>
      )}
      {name}
    </span>
  );
};

export default TechChip;
