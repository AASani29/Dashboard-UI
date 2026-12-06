/**
 * Small cards on the overview: headline KPI, target ring, next meeting.
 */
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, PhoneOff, Video } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { DashboardId } from '../../config/dashboards';
import { MEETING, TARGET, type Kpi } from '../../data/demo';
import logo from '../../assets/dgfp-logo.png';
import { DUR, EASE_OUT } from '../../motion';
import { Sparkline } from '../Sparkline';

export const enter = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.05 + i * 0.05, duration: DUR.slow, ease: EASE_OUT },
});

/* ---------- Headline KPI (pastel card with a wave) ---------- */

export function KpiCard({ k, index, onOpen }: { k: Kpi; index: number; onOpen: (id: DashboardId) => void }) {
  const good = (k.delta >= 0) === (k.goodWhen === 'up');
  const Icon = k.icon;
  const unit = k.value.endsWith('%') ? ' pts' : '';
  return (
    <motion.button
      className={`kpi-card tone-${k.tone}`}
      onClick={() => onOpen(k.source)}
      whileTap={{ scale: 0.98 }}
      aria-label={`${k.label} ${k.value}. Open source system`}
      {...enter(index)}
    >
      <div className="kpi-top">
        <span className="kpi-icon" aria-hidden>
          <Icon />
        </span>
        {k.label}
      </div>
      <div className="kpi-big">{k.value}</div>
      <div className="kpi-note">
        <span>{k.note}</span>
        <span className={`delta ${good ? 'good' : 'bad'}`}>
          {k.delta >= 0 ? <ArrowUpRight /> : <ArrowDownRight />}
          {Math.abs(k.delta)}
          {unit}
        </span>
      </div>
      <Sparkline className="kpi-wave" series={k.series} delay={0.3 + index * 0.08} />
    </motion.button>
  );
}

/* ---------- Annual target (navy card with a progress ring) ---------- */

export function TargetCard({ index, onAction }: { index: number; onAction: (msg: string) => void }) {
  const share = TARGET.done / TARGET.goal;
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <motion.section className="target-card" {...enter(index)}>
      <img src={logo} alt="" aria-hidden className="target-watermark" />
      <div className="target-head">
        <div>
          <h2>{TARGET.title}</h2>
          <p>{TARGET.period}</p>
        </div>
        <svg className="ring" viewBox="0 0 96 96" role="img" aria-label={`${Math.round(share * 100)} percent reached`}>
          <circle cx="48" cy="48" r={r} className="ring-track" />
          <motion.circle
            cx="48"
            cy="48"
            r={r}
            className="ring-fill"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c * (1 - share) }}
            transition={{ delay: 0.3, duration: 1, ease: EASE_OUT }}
          />
          <text x="48" y="54" textAnchor="middle">
            {Math.round(share * 100)}%
          </text>
        </svg>
      </div>
      <div className="target-figs">
        <strong>
          {TARGET.done}
          {TARGET.unit}
        </strong>{' '}
        / {TARGET.goal}
        {TARGET.unit}
      </div>
      <p className="target-sub">
        {(TARGET.goal - TARGET.done).toFixed(2)}
        {TARGET.unit} to go · {TARGET.daysLeft} days left
      </p>
      <motion.button
        className="btn-soft"
        whileTap={{ scale: 0.96 }}
        onClick={() => onAction('Targets by division will open here')}
      >
        See targets
      </motion.button>
    </motion.section>
  );
}

/* ---------- Next meeting (Zoom / Google Meet / WhatsApp) ---------- */

const APPS = ['Zoom', 'Google Meet', 'WhatsApp'] as const;

export function MeetingCard({
  index,
  meeting,
  onJoin,
  onEnd,
}: {
  index: number;
  meeting: string | null;
  onJoin: (app: string) => void;
  onEnd: () => void;
}) {
  const [start] = useState(() => Date.now() + MEETING.startsInMinutes * 60_000);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  const left = Math.max(0, Math.round((start - now) / 1000));
  const hh = Math.floor(left / 3600);
  const mm = Math.floor((left % 3600) / 60);
  const ss = left % 60;

  return (
    <motion.section className="card meet-card" {...enter(index)}>
      <div className="meet-head">
        <span className="icon-chip" aria-hidden>
          <Video />
        </span>
        <div>
          <h2>{MEETING.title}</h2>
          <div className="chips">
            <span className="chip">{MEETING.who}</span>
            <span className="chip">{MEETING.time}</span>
          </div>
        </div>
      </div>

      <div className="meet-people">
        <div className="faces" aria-hidden>
          {MEETING.hosts.map((h) => (
            <span key={h} className="face">
              {h}
            </span>
          ))}
        </div>
        <span>Dhaka, Chattogram, Rajshahi, Sylhet and 4 more</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {meeting ? (
          <motion.div
            key="live"
            className="meet-live"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: DUR.fast }}
          >
            <span className="live-dot" aria-hidden />
            <span>
              In the meeting on <strong>{meeting}</strong> · shown on the wall screen
            </span>
            <motion.button className="btn-danger" whileTap={{ scale: 0.96 }} onClick={onEnd}>
              <PhoneOff /> End
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="join"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: DUR.fast }}
          >
            <p className="meet-count">
              Starts in{' '}
              <strong>
                {hh}h {String(mm).padStart(2, '0')}m {String(ss).padStart(2, '0')}s
              </strong>
            </p>
            <div className="meet-apps">
              {APPS.map((a, i) => (
                <motion.button
                  key={a}
                  className={i === 0 ? 'btn-ink' : 'btn-line'}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onJoin(a)}
                >
                  {a}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
