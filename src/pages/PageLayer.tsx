import { motion, type MotionStyle } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import type { DashboardConfig } from '../config/dashboards';
import { WallPill } from '../components/WallPill';
import { DUR, EASE_OUT, PAGE_LAYOUT } from '../motion';

interface Props {
  d: DashboardConfig;
  wallLabel: string;
  wallOff: boolean;
  onBack: () => void;
  /** Changes when Refresh is pressed: replays the page's entry animations. */
  refreshKey: number;
  children: ReactNode;
}

/**
 * A full-screen page that grows out of its launcher tile.
 * The plain surface does the shared-element morph; the content fades in on top
 * once the surface has mostly expanded (so text is never stretched).
 */
export function PageLayer({ d, wallLabel, wallOff, onBack, refreshKey, children }: Props) {
  const Icon = d.icon;
  return (
    <motion.div
      className="page-layer"
      // keeps the layer mounted while the surface shrinks back into the tile
      exit={{ opacity: 1, transition: { duration: DUR.page } }}
    >
      <motion.div
        layoutId={`surface-${d.id}`}
        className="page-surface"
        style={{ borderRadius: 0 }}
        // starts white like the tile, then settles to the page background
        initial={{ backgroundColor: '#ffffff' }}
        animate={{ backgroundColor: 'var(--bg)' }}
        transition={{ ...PAGE_LAYOUT, backgroundColor: { delay: 0.35, duration: DUR.base } }}
      />
      <motion.div
        key={refreshKey}
        className="page"
        style={{ '--accent': d.accent } as unknown as MotionStyle}
        initial={{ opacity: 0, y: 14 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { delay: refreshKey ? 0.05 : 0.42, duration: DUR.base, ease: EASE_OUT },
        }}
        exit={{ opacity: 0, transition: { duration: 0.15 } }}
      >
        <header className="page-header">
          <motion.button className="back-btn" onClick={onBack} whileTap={{ scale: 0.96 }}>
            <ArrowLeft size={22} />
            Back
          </motion.button>
          <div className="tile-icon" aria-hidden>
            <Icon strokeWidth={1.9} />
          </div>
          <div>
            <h1>{d.name}</h1>
            <p>{d.subtitle}</p>
          </div>
          <div style={{ flex: 1 }} />
          <WallPill label={wallLabel} off={wallOff} />
        </header>
        {children}
      </motion.div>
    </motion.div>
  );
}
