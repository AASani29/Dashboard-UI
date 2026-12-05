import { motion, type Variants } from 'framer-motion';
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { EASE_OUT } from '../motion';

interface Props {
  series: number[];
  /** Optional comparison series (drawn as a grey line underneath). */
  previous?: number[];
  className?: string;
  /** Seconds before the line starts drawing. */
  delay?: number;
}

/** Small area chart: soft gradient fill, a line that draws left → right, grey comparison line. */
export function Sparkline({ series, previous, className, delay = 0 }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const gid = useId().replace(/:/g, '');

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize((s) => (Math.abs(s.w - r.width) < 1 && Math.abs(s.h - r.height) < 1 ? s : { w: r.width, h: r.height }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w, h } = size;
  const all = previous ? [...series, ...previous] : series;
  const min = Math.min(...all);
  const max = Math.max(...all);
  const span = max - min || 1;
  // keep the line in the lower part of the card: calm, like the reference charts
  const top = Math.max(6, h * 0.38);
  const bottom = h * 0.1;

  const pts = (vals: number[]) =>
    vals.map((v, i) => ({
      x: (i / (vals.length - 1)) * w,
      y: top + (1 - (v - min) / span) * (h - top - bottom),
    }));

  const line = smoothPath(pts(series));
  const prev = previous ? smoothPath(pts(previous)) : '';
  const area = `${line} L ${w} ${h} L 0 ${h} Z`;

  return (
    <svg ref={ref} className={className} aria-hidden>
      {w > 0 && h > 0 && (
        <>
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: 'var(--chart-line)', stopOpacity: 0.2 }} />
              <stop offset="1" style={{ stopColor: 'var(--chart-line)', stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <motion.path
            d={area}
            fill={`url(#${gid})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.25, duration: 0.5, ease: 'easeOut' }}
          />
          {prev && (
            <motion.path
              d={prev}
              fill="none"
              stroke="var(--chart-prev)"
              strokeWidth={2}
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay, duration: 0.4 }}
            />
          )}
          <motion.path
            d={line}
            fill="none"
            stroke="var(--chart-line)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={DRAW}
            initial="hidden"
            animate="show"
            transition={{ delay, duration: 0.6, ease: EASE_OUT }}
          />
        </>
      )}
    </svg>
  );
}

// cast: a typing clash between framer-motion and csstype over `pathLength`
const DRAW = { hidden: { pathLength: 0 }, show: { pathLength: 1 } } as unknown as Variants;

/** Gentle curve through the points (Catmull-Rom → Bézier, low tension like the reference charts). */
function smoothPath(p: { x: number; y: number }[], t = 0.2) {
  if (!p.length) return '';
  let d = `M ${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) * t;
    const c1y = p1.y + (p2.y - p0.y) * t;
    const c2x = p2.x - (p3.x - p1.x) * t;
    const c2y = p2.y - (p3.y - p1.y) * t;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}
