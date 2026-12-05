import { motion, type MotionStyle } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DASHBOARDS, type DashboardConfig, type DashboardId } from '../config/dashboards';
import { WallPill } from '../components/WallPill';
import { DUR, EASE_OUT, PAGE_LAYOUT } from '../motion';

interface Props {
  wallLabel: string;
  wallOff: boolean;
  onOpen: (id: DashboardId) => void;
  /** Ignore taps while a page is opening/open. */
  locked: boolean;
}

const TILE_RADIUS = 18;
/** Time for the press feedback to show before the tile starts to expand. */
const PRESS_MS = 140;

export function Home({ wallLabel, wallOff, onOpen, locked }: Props) {
  return (
    <div className="home">
      <motion.header
        className="home-header"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.slow, ease: EASE_OUT }}
      >
        <div className="emblem" aria-hidden>
          DGFP
        </div>
        <div className="home-title">
          <h1>Directorate General of Family Planning</h1>
          <p>Director General · Dashboard launcher</p>
        </div>
        <div className="spacer" />
        <Clock />
        <WallPill label={wallLabel} off={wallOff} />
      </motion.header>

      <motion.div
        className="tile-grid"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } } }}
      >
        {DASHBOARDS.map((d) => (
          <Tile key={d.id} d={d} locked={locked} onOpen={onOpen} />
        ))}
      </motion.div>
    </div>
  );
}

function Tile({
  d,
  locked,
  onOpen,
}: {
  d: DashboardConfig;
  locked: boolean;
  onOpen: (id: DashboardId) => void;
}) {
  const Icon = d.icon;
  const status = d.demo ? 'demo' : d.url ? 'live' : 'pending';

  const open = () => {
    if (locked) return;
    window.setTimeout(() => onOpen(d.id), PRESS_MS);
  };

  return (
    <motion.div
      className="tile-wrap"
      variants={{
        hidden: { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0, transition: { duration: DUR.slow, ease: EASE_OUT } },
      }}
    >
      <motion.button
        className="tile"
        style={{ '--accent': d.accent } as unknown as MotionStyle}
        onClick={open}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.12, ease: 'easeOut' }}
        aria-label={`Open ${d.name}`}
      >
        {/* this surface is shared with the page: it expands into it */}
        <motion.div
          layoutId={`surface-${d.id}`}
          className="tile-surface"
          style={{ borderRadius: TILE_RADIUS }}
          transition={PAGE_LAYOUT}
        />
        <div className="tile-content">
          <div className="tile-icon">
            <Icon strokeWidth={1.9} />
          </div>
          <div className="tile-name">{d.name}</div>
          <div className="tile-sub">{d.subtitle}</div>
          <div className="tile-foot">
            {status === 'demo' && <span className="tag demo">Demo data</span>}
            {status === 'live' && <span className="tag live">Linked</span>}
            {status === 'pending' && <span className="tag">Link pending</span>}
            <span className="tile-go" aria-hidden>
              <ArrowUpRight size={20} />
            </span>
          </div>
        </div>
      </motion.button>
    </motion.div>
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
      <strong>
        {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
      </strong>
      {now.toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })}
    </div>
  );
}
