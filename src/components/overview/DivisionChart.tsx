/**
 * Division comparison: grouped bars, this month against last month, one metric at a time.
 * Tap or hover a division to see both values.
 */
import { AnimatePresence, motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DIVISIONS, METRICS, type MetricId } from '../../data/demo';
import { DUR, EASE_OUT } from '../../motion';
import { enter } from './Cards';

/** A round axis maximum above the largest value (1, 2, 2.5 or 5 × 10ⁿ steps). */
function niceMax(v: number) {
  const step = 10 ** Math.floor(Math.log10(v / 4));
  for (const m of [1, 2, 2.5, 5, 10]) {
    if (m * step * 4 >= v) return m * step * 4;
  }
  return v;
}

export function DivisionChart({
  index,
  initial,
  onAction,
}: {
  index: number;
  initial: MetricId;
  onAction: (msg: string) => void;
}) {
  const [metric, setMetric] = useState<MetricId>(initial);
  const [hover, setHover] = useState<number | null>(null);
  useEffect(() => setMetric(initial), [initial]);

  const m = METRICS.find((x) => x.id === metric)!;
  const max = niceMax(Math.max(...m.thisMonth, ...m.lastMonth));
  const ticks = [1, 0.75, 0.5, 0.25, 0].map((f) => f * max);
  const total = m.thisMonth.reduce((a, b) => a + b, 0);
  const lastTotal = m.lastMonth.reduce((a, b) => a + b, 0);
  const change = ((total - lastTotal) / lastTotal) * 100;

  return (
    <motion.section className="card chart-card" {...enter(index)}>
      <header className="card-top">
        <div>
          <h2>Division comparison</h2>
          <p>
            This month against last month ·{' '}
            {metric === 'acceptors' ? (
              <>
                <strong>{m.format(total)}</strong> nationally{' '}
                <span className={`delta ${change >= 0 ? 'good' : 'bad'}`}>
                  {change >= 0 ? '+' : ''}
                  {change.toFixed(1)}%
                </span>
              </>
            ) : (
              <strong>{m.label}</strong>
            )}
          </p>
        </div>
        <motion.button
          className="btn-soft"
          whileTap={{ scale: 0.96 }}
          onClick={() => onAction(`${m.label} by division exported`)}
        >
          <Download /> Export
        </motion.button>
      </header>

      <div className="chart-bar">
        <div className="seg" role="tablist" aria-label="Metric">
          {METRICS.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === metric}
              className={x.id === metric ? 'on' : ''}
              onClick={() => setMetric(x.id)}
            >
              {x.id === metric && (
                <motion.span layoutId="seg-metric" className="seg-pill" transition={{ duration: DUR.base, ease: EASE_OUT }} />
              )}
              <span>{x.label}</span>
            </button>
          ))}
        </div>
        <div className="legend" aria-hidden>
          <span>
            <i className="sw this" /> This month
          </span>
          <span>
            <i className="sw last" /> Last month
          </span>
        </div>
      </div>

      <div className="plot" onPointerLeave={() => setHover(null)}>
        <div className="grid-lines" aria-hidden>
          {ticks.map((t) => (
            <div key={t} className="gl">
              <span>{m.format(t)}</span>
            </div>
          ))}
        </div>
        <div className="groups">
          {DIVISIONS.map((d, i) => (
            <button
              key={d}
              className={`grp ${hover === i ? 'hot' : ''}`}
              onPointerEnter={() => setHover(i)}
              onClick={() => setHover(hover === i ? null : i)}
              aria-label={`${d}: this month ${m.format(m.thisMonth[i])}, last month ${m.format(m.lastMonth[i])}`}
            >
              <div className="bars">
                <motion.i
                  key={`${metric}-t`}
                  className="bar this"
                  style={{ height: `${(m.thisMonth[i] / max) * 100}%` }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.15 + i * 0.03, duration: 0.5, ease: EASE_OUT }}
                />
                <motion.i
                  key={`${metric}-l`}
                  className="bar last"
                  style={{ height: `${(m.lastMonth[i] / max) * 100}%` }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.18 + i * 0.03, duration: 0.5, ease: EASE_OUT }}
                />
              </div>
              <span className="grp-label">{d}</span>
              <AnimatePresence>
                {hover === i && (
                  <motion.div
                    className="tip"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.12 }}
                  >
                    <strong>{d}</strong>
                    <span>
                      <i className="sw this" /> This month <b>{m.format(m.thisMonth[i])}</b>
                    </span>
                    <span>
                      <i className="sw last" /> Last month <b>{m.format(m.lastMonth[i])}</b>
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
