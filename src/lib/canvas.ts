import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { SlideActive } from "./slide";

export interface CanvasSize {
  w: number;
  h: number;
}

/**
 * Figures are drawn in units of CANVAS_ZOOM CSS pixels, so that axis labels
 * and line widths stay readable on a 1920 x 1080 slide.
 */
export const CANVAS_ZOOM = 1.6;

/**
 * Canvas sized by CSS (width 100%, height from the aspect ratio). `size` and
 * `context()` use drawing units (CSS pixels / CANVAS_ZOOM); `context()` returns
 * a cleared 2D context. The backing store has at least two device pixels per
 * CSS pixel, so a slide stays sharp when it is scaled up or printed.
 */
export function useCanvas(aspect: number) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState<CanvasSize>({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      setSize({ w: w / CANVAS_ZOOM, h: Math.round(w / aspect) / CANVAS_ZOOM });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [aspect]);

  const context = useCallback(() => {
    const el = ref.current;
    if (!el || size.w === 0) return null;
    const k = Math.max(2, window.devicePixelRatio || 1) * CANVAS_ZOOM;
    if (el.width !== Math.round(size.w * k) || el.height !== Math.round(size.h * k)) {
      el.width = Math.round(size.w * k);
      el.height = Math.round(size.h * k);
      el.style.height = `${size.h * CANVAS_ZOOM}px`;
    }
    const ctx = el.getContext("2d")!;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.clearRect(0, 0, size.w, size.h);
    return ctx;
  }, [size]);

  return { ref, size, context };
}

/**
 * Pointer position in the drawing units of a canvas. Uses the on-screen box,
 * because the slide around the canvas is scaled by a CSS transform.
 */
export function pointerPos(e: { clientX: number; clientY: number; currentTarget: Element }, size: CanvasSize): [number, number] {
  const r = e.currentTarget.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * size.w, ((e.clientY - r.top) / r.height) * size.h];
}

/** Calls `frame(dtSeconds)` on every animation frame while `running` is true. */
export function useAnimationLoop(running: boolean, frame: (dt: number) => void) {
  const frameRef = useRef(frame);
  frameRef.current = frame;
  useEffect(() => {
    if (!running) return;
    let id = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // the frame timestamp can lie before performance.now(): never step backwards
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      frameRef.current(dt);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [running]);
}

/** True while the element is on screen and its slide is the one shown, so other animations pause. */
export function useVisible<T extends Element>() {
  const ref = useRef<T>(null);
  const active = useContext(SlideActive);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible: visible && active };
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
