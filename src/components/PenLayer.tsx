import { AnimatePresence, motion } from 'framer-motion';
import { PenLine } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { DUR } from '../motion';

type Point = { x: number; y: number };

interface Props {
  active: boolean;
  /** Increase to wipe all drawings. */
  clearToken: number;
}

const PEN_COLOR = '#e0262f';
const PEN_WIDTH = 4;

/**
 * Transparent canvas over the page. While `active`, finger / mouse / stylus draws
 * red lines. When inactive, drawings stay visible but taps go through to the page.
 */
export function PenLayer({ active, clearToken }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Point[][]>([]);
  const current = useRef<Point[] | null>(null);

  const ctx = () => canvasRef.current?.getContext('2d') ?? null;

  const redraw = () => {
    const c = canvasRef.current;
    const g = ctx();
    if (!c || !g) return;
    const dpr = window.devicePixelRatio || 1;
    const { width, height } = c.getBoundingClientRect();
    if (c.width !== Math.round(width * dpr) || c.height !== Math.round(height * dpr)) {
      c.width = Math.round(width * dpr);
      c.height = Math.round(height * dpr);
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, width, height);
    g.strokeStyle = PEN_COLOR;
    g.lineWidth = PEN_WIDTH;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (const s of strokes.current) {
      g.beginPath();
      s.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
      if (s.length === 1) g.lineTo(s[0].x + 0.01, s[0].y);
      g.stroke();
    }
  };

  useEffect(() => {
    redraw();
    const ro = new ResizeObserver(redraw);
    if (canvasRef.current) ro.observe(canvasRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    strokes.current = [];
    redraw();
  }, [clearToken]);

  const pos = (e: React.PointerEvent): Point => {
    const r = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const down = (e: React.PointerEvent) => {
    if (!active) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    current.current = [pos(e)];
    strokes.current.push(current.current);
    redraw();
  };

  const move = (e: React.PointerEvent) => {
    const s = current.current;
    const g = ctx();
    if (!active || !s || !g) return;
    const p = pos(e);
    const last = s[s.length - 1];
    s.push(p);
    g.beginPath();
    g.moveTo(last.x, last.y);
    g.lineTo(p.x, p.y);
    g.stroke();
  };

  const up = () => {
    current.current = null;
  };

  return (
    <>
      <div
        className="pen-layer"
        style={{ pointerEvents: active ? 'auto' : 'none', cursor: active ? 'crosshair' : undefined }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <canvas ref={canvasRef} />
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            key="frame"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.fast }}
          >
            <div className="pen-frame" />
            <motion.div
              className="pen-badge"
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              transition={{ duration: DUR.base }}
            >
              <PenLine /> Drawing mode: draw with your finger · tap Pen again to finish
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
