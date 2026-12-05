import { AnimatePresence, motion } from 'framer-motion';
import { MonitorPlay } from 'lucide-react';
import { DUR, EASE_OUT } from '../motion';

interface Props {
  /** What the 85" wall screen is showing right now. */
  label: string;
  off?: boolean;
}

export function WallPill({ label, off }: Props) {
  return (
    <div className="wall-pill" role="status" aria-live="polite">
      <span className="tv" aria-hidden>
        <MonitorPlay size={20} />
      </span>
      <span className={off ? 'dot off' : 'dot'} aria-hidden />
      <span>On the wall screen:</span>
      <span className="current">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}
