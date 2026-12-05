import { motion } from 'framer-motion';
import { DASHBOARDS, type DashboardConfig, type DashboardId } from '../config/dashboards';
import { TILE_PREVIEWS } from '../data/demo';
import { Sparkline } from '../components/Sparkline';
import { DUR, EASE_OUT } from '../motion';

interface Props {
  onOpen: (id: DashboardId) => void;
}

const TILE_RADIUS = 12;
/** Time for the press feedback to show before the tile starts to expand. */
const PRESS_MS = 90;
const STAGGER = 0.06;

export function Home({ onOpen }: Props) {
  return (
    <div className="home">
      <motion.div
        className="title-row"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.slow, ease: EASE_OUT }}
      >
        <div>
          <h1>{greeting()}</h1>
          <p>Tap a dashboard to open it here and on the wall screen.</p>
        </div>
        <div className="title-actions">
          <span className="tag demo">Figures shown are demo data</span>
        </div>
      </motion.div>

      <motion.div
        className="tile-grid"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: STAGGER, delayChildren: 0.12 } } }}
      >
        {DASHBOARDS.map((d, i) => (
          <Tile key={d.id} d={d} index={i} onOpen={onOpen} />
        ))}
      </motion.div>
    </div>
  );
}

function Tile({
  d,
  index,
  onOpen,
}: {
  d: DashboardConfig;
  index: number;
  onOpen: (id: DashboardId) => void;
}) {
  const p = TILE_PREVIEWS[d.id];
  const good = (p.delta >= 0) === (p.goodWhen === 'up');

  const open = () => {
    window.setTimeout(() => onOpen(d.id), PRESS_MS);
  };

  return (
    <motion.div
      className="tile-wrap"
      data-tile={d.id}
      variants={{
        hidden: { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0, transition: { duration: DUR.slow, ease: EASE_OUT } },
      }}
    >
      <motion.button
        className="tile"
        onClick={open}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.12, ease: 'easeOut' }}
        aria-label={`Open ${d.name}`}
      >
        {/* the page grows out of this card's position (see PageLayer) */}
        <div className="tile-surface" style={{ borderRadius: TILE_RADIUS }} />
        <div className="tile-content">
          <div className="tile-head">
            <div style={{ minWidth: 0 }}>
              <h2 className="tile-name">{d.name}</h2>
              <p className="tile-sub">{d.subtitle}</p>
            </div>
            {d.demo ? (
              <span className="tag demo">Demo</span>
            ) : d.url ? (
              <span className="tag live">Linked</span>
            ) : (
              <span className="tag">Link pending</span>
            )}
          </div>
          <div className="kpi-label">{p.label}</div>
          <div className="kpi-row">
            <span className="kpi-value">{p.value}</span>
            <span className={`delta ${good ? 'good' : 'bad'}`}>
              {p.delta > 0 ? '+' : ''}
              {p.delta}%
            </span>
          </div>
          <Sparkline
            className="tile-spark"
            series={p.series}
            previous={p.previous}
            delay={0.35 + index * STAGGER}
          />
        </div>
      </motion.button>
    </motion.div>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}
