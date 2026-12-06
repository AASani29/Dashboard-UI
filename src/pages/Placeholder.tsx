import { motion } from 'framer-motion';
import { Link2Off } from 'lucide-react';
import type { DashboardConfig } from '../config/dashboards';
import { DUR, EASE_OUT } from '../motion';

/** Shown for dashboards that are not linked yet. If `url` is set, the real dashboard is embedded instead. */
export function Placeholder({ d }: { d: DashboardConfig }) {
  if (d.url) {
    return (
      <iframe
        src={d.url}
        title={d.name}
        className="card"
        style={{ flex: 1, border: 0, background: 'var(--surface)' }}
      />
    );
  }

  return (
    <div className="card placeholder">
      <header className="card-head">
        <h2>{d.name} dashboard</h2>
        <span className="tag">Link pending</span>
      </header>
      <div className="placeholder-body">
        <motion.div
          className="empty"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: DUR.slow, ease: EASE_OUT }}
        >
          <div className="empty-icon" aria-hidden>
            <Link2Off />
          </div>
          <h2>{d.name} will open here</h2>
          <p>The live {d.name} dashboard will be shown on this screen and on the wall once it is linked.</p>
        </motion.div>
      </div>
      <dl className="facts">
        <div>
          <dt>System</dt>
          <dd>{d.subtitle}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            {d.group === 'phase2' ? 'Phase 2 (upcoming)' : d.group === 'confirm' ? 'To be confirmed' : 'Not linked yet'}
          </dd>
        </div>
        <div>
          <dt>Wall screen</dt>
          <dd>Showing this page</dd>
        </div>
      </dl>
    </div>
  );
}
