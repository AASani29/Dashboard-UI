import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { DashboardConfig, DashboardId } from '../config/dashboards';
import { DUR, EASE_IN_OUT, EASE_OUT } from '../motion';

interface Props {
  d: DashboardConfig;
  /** true once Back / Home was pressed: the page shrinks into its tile, then calls onClosed. */
  closing: boolean;
  onClosed: () => void;
  onBack: () => void;
  /** Changes when Refresh is pressed: replays the page's entry animations. */
  refreshKey: number;
  children: ReactNode;
}

const TILE_RADIUS = 12;
const FULL = 'inset(0px 0px 0px 0px round 0px)';

/** Clip-path that shows only the area of the launcher tile for `id`. */
function tileClip(id: DashboardId, layer: HTMLElement | null): string {
  const tile = document.querySelector<HTMLElement>(`[data-tile="${id}"]`);
  if (!tile || !layer) return FULL;
  const s = layer.getBoundingClientRect();
  const t = tile.getBoundingClientRect();
  const top = t.top - s.top;
  const left = t.left - s.left;
  const right = s.right - t.right;
  const bottom = s.bottom - t.bottom;
  return `inset(${top}px ${right}px ${bottom}px ${left}px round ${TILE_RADIUS}px)`;
}

/**
 * A page that grows out of its launcher tile and shrinks back into it.
 * The animation is driven here directly (measure the tile, animate a clip-path)
 * and the page is removed on a fixed timer, so a closed page can never get stuck
 * on screen, and every tap is handled even mid-animation.
 */
export function PageLayer({ d, closing, onClosed, onBack, refreshKey, children }: Props) {
  const layerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const pageDur = reduce ? 0 : DUR.page;

  // the surface starts at the tile and grows to fill the page
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState(FULL);

  // measure the tile before the first paint
  useLayoutEffect(() => {
    setFrom(tileClip(d.id, layerRef.current));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // closing: shrink into the tile of the dashboard shown now, then remove the page
  useEffect(() => {
    if (!closing) return;
    setTo(tileClip(d.id, layerRef.current));
    const t = window.setTimeout(onClosed, (pageDur + 0.3) * 1000);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closing]);

  // first appearance waits for the tile to finish growing; later changes are quick
  const firstShow = useRef(true);
  useEffect(() => {
    firstShow.current = false;
  }, []);
  const contentDelay = firstShow.current && !reduce ? 0.38 : 0.05;

  return (
    <motion.div
      ref={layerRef}
      className="page-layer"
      style={{ pointerEvents: closing ? 'none' : 'auto' }}
      initial={{ opacity: 1 }}
      // once shrunk into the tile, fade away so the real tile shows through
      animate={{ opacity: closing ? 0 : 1 }}
      transition={{ delay: closing ? pageDur : 0, duration: DUR.fast }}
    >
      {from && (
        <motion.div
          className="page-surface"
          initial={{ clipPath: from }}
          animate={{ clipPath: to }}
          transition={{ duration: pageDur, ease: EASE_IN_OUT, delay: closing && !reduce ? 0.08 : 0 }}
        >
          {/* white card at tile size, fading to the page background as it grows (and back) */}
          <motion.div
            className="page-surface-card"
            initial={{ opacity: 1 }}
            animate={{ opacity: closing ? 1 : 0 }}
            transition={closing ? { duration: DUR.fast } : { delay: 0.35, duration: DUR.base }}
          />
        </motion.div>
      )}

      <motion.div
        key={`${d.id}-${refreshKey}`}
        className="page"
        initial={{ opacity: 0, y: 14 }}
        animate={closing ? { opacity: 0, y: 0 } : { opacity: 1, y: 0 }}
        transition={
          closing ? { duration: 0.12 } : { delay: contentDelay, duration: DUR.base, ease: EASE_OUT }
        }
      >
        <div className="page-title title-row">
          <motion.button className="btn" onClick={onBack} whileTap={{ scale: 0.96 }}>
            <ArrowLeft />
            Overview
          </motion.button>
          <span className="icon-chip lg" aria-hidden>
            <d.icon />
          </span>
          <div className="grow">
            <h1>{d.name}</h1>
            <p>{d.subtitle}</p>
          </div>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}
