import { useRef } from "react";
import { useInkCursor } from "@/hooks/useInkCursor";

const InkCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useInkCursor(canvasRef);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9999 }}
    />
  );
};

/** Mouse users only; touch screens and reduced motion keep the native cursor. */
const InkCursor = () => {
  const enabled = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
  return enabled ? <InkCanvas /> : null;
};

export default InkCursor;
