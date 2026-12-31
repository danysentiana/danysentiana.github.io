type ImageMap = Record<string, string>;

const originals: ImageMap = import.meta.glob("@/assets/projects/*.webp", { eager: true, query: "?url", import: "default" });
const resized: ImageMap = import.meta.glob("@/assets/projects/{800,1080}/*.webp", { eager: true, query: "?url", import: "default" });

const srcSets = new Map(
  Object.entries(originals).map(([path, url]) => {
    const copies = [800, 1080].flatMap((width) => {
      const copy = resized[path.replace(/([^/]+)$/, `${width}/$1`)];
      return copy ? [`${copy} ${width}w`] : [];
    });
    return [url, [...copies, `${url} 1413w`].join(", ")];
  }),
);

/** Sizes the browser can pick from. Make the smaller copies with `npm run images`. */
export const projectSrcSet = (image: string) => srcSets.get(image);
