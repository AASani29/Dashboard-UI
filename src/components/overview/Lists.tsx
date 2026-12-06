/**
 * List cards on the overview: alerts, division ranking, data systems.
 */
import { motion } from 'framer-motion';
import { AlertCircle, AlertOctagon, AlertTriangle, CheckCircle2, ChevronRight } from 'lucide-react';
import { DASHBOARDS, GROUPS, getDashboard, type DashboardId } from '../../config/dashboards';
import {
  ALERTS,
  DIVISION_ROWS,
  SYSTEM_STATUS,
  divisionScore,
  type AlertLevel,
  type SceneId,
} from '../../data/demo';
import { EASE_OUT } from '../../motion';
import { enter } from './Cards';

/** Wait for the press feedback before the page starts to grow. */
const PRESS_MS = 90;
const later = (fn: () => void) => () => window.setTimeout(fn, PRESS_MS);

/* ---------- Alerts ---------- */

const LEVEL: Record<AlertLevel, { label: string; icon: typeof AlertCircle }> = {
  critical: { label: 'Critical', icon: AlertOctagon },
  serious: { label: 'Serious', icon: AlertTriangle },
  warning: { label: 'Warning', icon: AlertCircle },
  good: { label: 'Good news', icon: CheckCircle2 },
};

export function AlertsCard({
  index,
  scene,
  onOpen,
}: {
  index: number;
  scene: SceneId;
  onOpen: (id: DashboardId) => void;
}) {
  const list = ALERTS.filter((a) => a.scenes.includes(scene));
  const urgent = list.filter((a) => a.level !== 'good').length;
  return (
    <motion.section className="card alerts-card" {...enter(index)}>
      <header className="card-top">
        <div>
          <h2>Alerts</h2>
          <p>{urgent} need attention</p>
        </div>
      </header>
      <ul className="alert-list">
        {list.map((a) => {
          const L = LEVEL[a.level];
          return (
            <li key={a.id}>
              <motion.button className="alert-row" whileTap={{ scale: 0.98 }} onClick={later(() => onOpen(a.source))}>
                <span className={`lvl lvl-${a.level}`} aria-hidden>
                  <L.icon />
                </span>
                <span className="alert-text">
                  <span className={`lvl-label lvl-${a.level}`}>{L.label}</span>
                  <strong>{a.title}</strong>
                  <span>
                    {a.detail} · {getDashboard(a.source).name}
                  </span>
                </span>
                <ChevronRight className="chev" />
              </motion.button>
            </li>
          );
        })}
      </ul>
    </motion.section>
  );
}

/* ---------- Division ranking ---------- */

export function RankingCard({ index, onAction }: { index: number; onAction: (msg: string) => void }) {
  const rows = [...DIVISION_ROWS].sort((a, b) => divisionScore(b) - divisionScore(a));
  return (
    <motion.section className="card rank-card" {...enter(index)}>
      <header className="card-top">
        <div>
          <h2>Division ranking</h2>
          <p>This month, overall score from reporting, stock-outs, attendance and quality</p>
        </div>
        <motion.button className="btn-soft" whileTap={{ scale: 0.96 }} onClick={() => onAction('Ranking shared')}>
          Share
        </motion.button>
      </header>
      <table className="rank">
        <thead>
          <tr>
            <th>#</th>
            <th>Division</th>
            <th className="num">Reporting</th>
            <th className="num">Stock-outs</th>
            <th className="num">Attendance</th>
            <th className="num">Quality</th>
            <th className="score-col">Overall score</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const s = divisionScore(r);
            return (
              <tr key={r.division} onClick={() => onAction(`${r.division}: district drill-down will open here`)}>
                <td>
                  <span className={`rank-no ${i < 3 ? 'top' : ''}`}>{i + 1}</span>
                </td>
                <td className="div-name">{r.division}</td>
                <td className="num">{r.reporting.toFixed(1)}%</td>
                <td className="num">{r.stockouts.toFixed(1)}%</td>
                <td className="num">{r.attendance.toFixed(1)}%</td>
                <td className="num">{r.quality.toFixed(1)}%</td>
                <td className="score-col">
                  <div className="score">
                    <div className="track">
                      <motion.i
                        initial={{ width: 0 }}
                        animate={{ width: `${s}%` }}
                        transition={{ delay: 0.3 + i * 0.04, duration: 0.6, ease: EASE_OUT }}
                      />
                    </div>
                    <b>{s.toFixed(0)}</b>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </motion.section>
  );
}

/* ---------- Data systems ---------- */

export function SystemsCard({ index, onOpen }: { index: number; onOpen: (id: DashboardId) => void }) {
  return (
    <motion.section className="card systems-card" {...enter(index)}>
      <header className="card-top">
        <div>
          <h2>Data systems</h2>
          <p>Read-only · tap to open on the wall screen</p>
        </div>
      </header>
      {GROUPS.map((g) => (
        <div key={g.id} className="sys-group">
          <h3>{g.label}</h3>
          {DASHBOARDS.filter((d) => d.group === g.id).map((d) => {
            const st = SYSTEM_STATUS[d.id];
            return (
              <motion.button
                key={d.id}
                data-tile={d.id}
                className={`sys-row ${g.id !== 'phase1' ? 'dim' : ''}`}
                whileTap={{ scale: 0.98 }}
                onClick={later(() => onOpen(d.id))}
              >
                <span className="icon-chip sm" aria-hidden>
                  <d.icon />
                </span>
                <span className="sys-text">
                  <strong>{d.name}</strong>
                  <span>
                    <i className={`st st-${st.state}`} aria-hidden />
                    {st.text}
                  </span>
                </span>
                <ChevronRight className="chev" />
              </motion.button>
            );
          })}
        </div>
      ))}
    </motion.section>
  );
}
