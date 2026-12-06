import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DUR, EASE_OUT } from '../motion';
import { WallPill } from './WallPill';

interface Props {
  /** Current page name (null = overview). */
  pageName: string | null;
  wallLabel: string;
  wallOff: boolean;
  dark: boolean;
  onToggleDark: () => void;
}

export function Topbar({ pageName, wallLabel, wallOff, dark, onToggleDark }: Props) {
  const now = useNow();
  const title = pageName ?? `${greeting(now)}, DG`;
  return (
    <header className="topbar">
      <div className="tb-title">
        <span className="tb-h1">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.h1
              key={title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: DUR.base, ease: EASE_OUT }}
            >
              {title}
            </motion.h1>
          </AnimatePresence>
        </span>
        <div className="tb-sub">
          <span>{now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
          <span className="live-pill">
            <i aria-hidden /> Live · updated {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>

      <div className="spacer" />

      <WallPill label={wallLabel} off={wallOff} />
      <button
        className="round-btn"
        onClick={onToggleDark}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={dark ? 'moon' : 'sun'}
            style={{ display: 'grid' }}
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 45 }}
            transition={{ duration: DUR.base, ease: EASE_OUT }}
          >
            {dark ? <Moon /> : <Sun />}
          </motion.span>
        </AnimatePresence>
      </button>
      <div className="user">
        <span className="avatar" aria-hidden>
          DG
        </span>
        <span className="user-text">
          <strong>Director General</strong>
          <span>DGFP</span>
        </span>
      </div>
    </header>
  );
}

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(t);
  }, []);
  return now;
}

function greeting(d: Date) {
  const h = d.getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}
