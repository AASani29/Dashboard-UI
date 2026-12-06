import { motion } from 'framer-motion';
import { Coffee, PackageSearch, ShieldCheck } from 'lucide-react';
import type { DashboardId } from '../config/dashboards';
import { SCENES, type SceneId } from '../data/demo';
import { DUR, EASE_OUT } from '../motion';
import { KpiCard, MeetingCard, TargetCard } from '../components/overview/Cards';
import { DivisionChart } from '../components/overview/DivisionChart';
import { AlertsCard, RankingCard, SystemsCard } from '../components/overview/Lists';

interface Props {
  scene: SceneId;
  onScene: (s: SceneId) => void;
  onOpen: (id: DashboardId) => void;
  onToast: (msg: string) => void;
  meeting: string | null;
  onJoin: (app: string) => void;
  onEndMeeting: () => void;
}

const SCENE_ICON = { morning: Coffee, supply: PackageSearch, quality: ShieldCheck };

/** The executive overview: headline figures, comparison, alerts, meeting and data systems. */
export function Home({ scene, onScene, onOpen, onToast, meeting, onJoin, onEndMeeting }: Props) {
  const s = SCENES.find((x) => x.id === scene)!;

  return (
    <div className="home">
      <motion.div
        className="home-head"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.slow, ease: EASE_OUT }}
      >
        <div className="seg seg-lg" role="tablist" aria-label="Scene">
          {SCENES.map((x) => {
            const Icon = SCENE_ICON[x.id];
            return (
              <button
                key={x.id}
                role="tab"
                aria-selected={x.id === scene}
                className={x.id === scene ? 'on' : ''}
                onClick={() => onScene(x.id)}
              >
                {x.id === scene && (
                  <motion.span layoutId="seg-scene" className="seg-pill" transition={{ duration: DUR.base, ease: EASE_OUT }} />
                )}
                <Icon />
                <span>{x.name}</span>
              </button>
            );
          })}
        </div>
        <span className="tag demo">Figures shown are demo data</span>
      </motion.div>

      <div className="ov-grid">
        <div className="ov-main" key={scene}>
          <div className="kpi-row">
            {s.kpis.map((k, i) => (
              <KpiCard key={k.label} k={k} index={i} onOpen={onOpen} />
            ))}
          </div>
          <div className="ov-mid">
            <DivisionChart index={3} initial={s.metric} onAction={onToast} />
            <AlertsCard index={4} scene={scene} onOpen={onOpen} />
          </div>
          <RankingCard index={5} onAction={onToast} />
        </div>

        <aside className="ov-rail">
          <TargetCard index={1} onAction={onToast} />
          <MeetingCard index={2} meeting={meeting} onJoin={onJoin} onEnd={onEndMeeting} />
          <SystemsCard index={3} onOpen={onOpen} />
        </aside>
      </div>
    </div>
  );
}
