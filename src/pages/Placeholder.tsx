import { motion } from 'framer-motion';
import type { DashboardConfig } from '../config/dashboards';
import { DUR, EASE_OUT } from '../motion';

/** Shown for dashboards that are not linked yet. If `url` is set, the real dashboard is embedded instead. */
export function Placeholder({ d }: { d: DashboardConfig }) {
  const Icon = d.icon;

  if (d.url) {
    return (
      <iframe
        src={d.url}
        title={d.name}
        style={{
          flex: 1,
          border: '1px solid var(--line)',
          borderRadius: 'var(--radius)',
          background: '#fff',
        }}
      />
    );
  }

  return (
    <div className="placeholder">
      <motion.div
        className="placeholder-inner"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: DUR.slow, ease: EASE_OUT }}
      >
        <div className="tile-icon" aria-hidden>
          <Icon strokeWidth={1.7} />
        </div>
        <h2>{d.name} will open here</h2>
        <p>
          The live {d.name} dashboard will be shown here once it is linked.
          <br />
          For now this is a placeholder.
        </p>
      </motion.div>
    </div>
  );
}
