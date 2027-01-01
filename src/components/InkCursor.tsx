import { useEffect, useRef } from "react";
import { startInkCursor } from "@/lib/inkCursor";

/** Elements with `data-cursor-label` show that text in the cursor. */
const Ink = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (canvasRef.current && labelRef.current) return startInkCursor(canvasRef.current, labelRef.current);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      <span
        ref={labelRef}
        className="label absolute top-0 left-0 scale-0 rounded-full bg-brand px-4 py-2 text-background transition-[scale] duration-200 ease-out"
      />
    </div>
  );
};

/** Mouse users only; touch screens and reduced motion keep the native cursor. */
const InkCursor = () => {
  const enabled = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
  return enabled ? <Ink /> : null;
};

export default InkCursor;
