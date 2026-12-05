import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ControlBar } from './components/ControlBar';
import { PenLayer } from './components/PenLayer';
import { getDashboard, type DashboardId } from './config/dashboards';
import { DUR, PAGE_MS } from './motion';
import { Home } from './pages/Home';
import { PageLayer } from './pages/PageLayer';
import { Placeholder } from './pages/Placeholder';

export default function App() {
  const [active, setActive] = useState<DashboardId | null>(null);
  const [onWall, setOnWall] = useState<DashboardId | null>(null);
  const [zoom, setZoom] = useState(1);
  const [penOn, setPenOn] = useState(false);
  const [penClear, setPenClear] = useState(0);
  const [blankOn, setBlankOn] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [homeKey, setHomeKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  /** true while a tile is expanding or shrinking, to ignore double taps */
  const [busy, setBusy] = useState(false);
  const toastTimer = useRef<number>();

  useEffect(() => {
    document.documentElement.style.setProperty('--zoom', String(zoom));
  }, [zoom]);

  const lockFor = (ms: number) => {
    setBusy(true);
    window.setTimeout(() => setBusy(false), ms);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 1800);
  };

  const open = (id: DashboardId) => {
    if (busy || active) return;
    lockFor(PAGE_MS + 100);
    setPenClear((n) => n + 1); // drawings belong to the screen they were made on
    setRefreshKey(0);
    setActive(id);
    setOnWall(id);
  };

  const goHome = () => {
    if (!active || busy) return;
    lockFor(PAGE_MS + 100);
    setPenClear((n) => n + 1);
    setActive(null);
  };

  const refresh = () => {
    if (active) setRefreshKey((k) => k + 1);
    else setHomeKey((k) => k + 1);
    showToast(active ? `${getDashboard(active).name} refreshed` : 'Launcher refreshed');
  };

  const wallLabel = blankOn ? 'Blank screen' : onWall ? getDashboard(onWall).name : 'Welcome screen';
  const d = active ? getDashboard(active) : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <main className="stage">
          <LayoutGroup>
            <Home
              key={homeKey}
              wallLabel={wallLabel}
              wallOff={blankOn || !onWall}
              onOpen={open}
              locked={busy || !!active}
            />
            <AnimatePresence>
              {d && (
                <PageLayer
                  key={d.id}
                  d={d}
                  wallLabel={wallLabel}
                  wallOff={blankOn}
                  onBack={goHome}
                  refreshKey={refreshKey}
                >
                  <Placeholder d={d} />
                </PageLayer>
              )}
            </AnimatePresence>
          </LayoutGroup>

          <PenLayer active={penOn} clearToken={penClear} />

          <AnimatePresence>
            {toast && (
              <motion.div
                key="toast"
                className="toast"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: DUR.fast }}
              >
                <CheckCircle2 /> {toast}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <ControlBar
          isHome={!active}
          zoom={zoom}
          penOn={penOn}
          blankOn={blankOn}
          onHome={goHome}
          onZoom={setZoom}
          onRefresh={refresh}
          onTogglePen={() => setPenOn((v) => !v)}
          onClearPen={() => setPenClear((n) => n + 1)}
          onToggleBlank={() => setBlankOn((v) => !v)}
        />

        <AnimatePresence>
          {blankOn && (
            <motion.div
              key="blank"
              className="blank"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              onClick={() => setBlankOn(false)}
              role="button"
              aria-label="Screen is blank. Tap to return"
            >
              <span>Screen blanked · tap anywhere to return</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
