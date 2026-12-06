import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ControlBar } from './components/ControlBar';
import { PenLayer } from './components/PenLayer';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { getDashboard, type DashboardId } from './config/dashboards';
import type { SceneId } from './data/demo';
import { DUR } from './motion';
import { Home } from './pages/Home';
import { PageLayer } from './pages/PageLayer';
import { Placeholder } from './pages/Placeholder';

/** A dashboard page on screen. Closing pages stay until their shrink animation ends. */
type Page = { key: number; id: DashboardId; closing: boolean };

export default function App() {
  const [pages, setPages] = useState<Page[]>([]);
  const pageSeq = useRef(0);
  /** The dashboard currently open (null = launcher). */
  const active = pages.find((p) => !p.closing)?.id ?? null;
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const [collapsed, setCollapsed] = useState(false);
  const [onWall, setOnWall] = useState<DashboardId | null>(null);
  const [zoom, setZoom] = useState(1);
  const [penOn, setPenOn] = useState(false);
  const [penClear, setPenClear] = useState(0);
  const [blankOn, setBlankOn] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [homeKey, setHomeKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [scene, setScene] = useState<SceneId>('morning');
  /** Video meeting in progress (app name), shown on the wall screen. */
  const [meeting, setMeeting] = useState<string | null>(null);
  /** Latest active page, readable from delayed tap handlers without going stale. */
  const activeRef = useRef<DashboardId | null>(null);
  activeRef.current = active;
  const toastTimer = useRef<number>();

  useEffect(() => {
    document.documentElement.style.setProperty('--zoom', String(zoom));
  }, [zoom]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 1800);
  };

  // No tap is ever ignored: if an animation is still running, the new tap
  // simply takes over (a closing page keeps shrinking; a new one grows on top).
  const open = (id: DashboardId) => {
    if (id === activeRef.current) return;
    activeRef.current = id;
    setPenClear((n) => n + 1); // drawings belong to the screen they were made on
    setRefreshKey(0);
    setOnWall(id);
    setPages((ps) => {
      const current = ps.find((p) => !p.closing);
      // already on a page (e.g. via the sidebar): swap the content in place
      if (current) return ps.map((p) => (p === current ? { ...p, id } : p));
      // from the launcher: a new page grows out of the tile
      return [...ps, { key: ++pageSeq.current, id, closing: false }];
    });
  };

  const goHome = () => {
    if (!activeRef.current) return;
    activeRef.current = null;
    setOnWall(null);
    setPenClear((n) => n + 1);
    setPages((ps) => ps.map((p) => (p.closing ? p : { ...p, closing: true })));
  };

  const removePage = (key: number) => setPages((ps) => ps.filter((p) => p.key !== key));

  const refresh = () => {
    if (active) setRefreshKey((k) => k + 1);
    else setHomeKey((k) => k + 1);
    showToast(active ? `${getDashboard(active).name} refreshed` : 'Overview refreshed');
  };

  const wallLabel = blankOn
    ? 'Blank screen'
    : meeting
      ? `Meeting · ${meeting}`
      : onWall
        ? getDashboard(onWall).name
        : 'Overview';
  const d = active ? getDashboard(active) : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <div className="shell">
          <Sidebar
            active={active}
            onWall={onWall}
            collapsed={collapsed}
            onToggle={() => setCollapsed((c) => !c)}
            onHome={goHome}
            onOpen={open}
          />
          <div className="main-col">
            <Topbar
              pageName={d ? d.name : null}
              wallLabel={wallLabel}
              wallOff={blankOn}
              dark={dark}
              onToggleDark={() => setDark((v) => !v)}
            />
            <main className="stage">
              <Home
                key={homeKey}
                scene={scene}
                onScene={(s) => {
                  setScene(s);
                  setOnWall(null);
                }}
                onOpen={open}
                onToast={showToast}
                meeting={meeting}
                onJoin={(app) => {
                  setMeeting(app);
                  setBlankOn(false);
                  showToast(`Joining on ${app}: the call opens on the wall screen`);
                }}
                onEndMeeting={() => {
                  setMeeting(null);
                  showToast('Meeting ended');
                }}
              />
              {pages.map((p) => {
                const pd = getDashboard(p.id);
                return (
                  <PageLayer
                    key={p.key}
                    d={pd}
                    closing={p.closing}
                    onClosed={() => removePage(p.key)}
                    onBack={goHome}
                    refreshKey={refreshKey}
                  >
                    <Placeholder d={pd} />
                  </PageLayer>
                );
              })}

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
          </div>

          <PenLayer active={penOn} clearToken={penClear} />
        </div>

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
