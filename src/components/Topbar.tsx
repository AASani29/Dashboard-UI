import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DUR, EASE_OUT } from '../motion';
import { WallPill } from './WallPill';

interface Props {
  /** Current page name for the breadcrumb (null = launcher). */
  pageName: string | null;
  wallLabel: string;
  wallOff: boolean;
  dark: boolean;
  onToggleDark: () => void;
}

export function Topbar({ pageName, wallLabel, wallOff, dark, onToggleDark }: Props) {
  const here = pageName ?? 'All dashboards';
  return (
    <header className="topbar">
      <nav className="crumbs" aria-label="Breadcrumb">
        <span>DGFP</span>
        <ChevronRight aria-hidden />
        <span>Dashboards</span>
        <ChevronRight aria-hidden />
        <span className="here">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={here}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: DUR.base, ease: EASE_OUT }}
            >
              {here}
            </motion.span>
          </AnimatePresence>
        </span>
      </nav>

      <div className="spacer" />

      <WallPill label={wallLabel} off={wallOff} />
      <span className="vsep" />
      <Clock />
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
      <span className="vsep" />
      <div className="user">
        <span className="avatar" aria-hidden>
          DG
        </span>
        <span>Director General</span>
      </div>
    </header>
  );
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="clock">
      <strong>{now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</strong>
      {now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
    </div>
  );
}
