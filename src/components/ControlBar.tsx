import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import {
  Eraser,
  Home,
  MonitorOff,
  PenLine,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { DUR, EASE_OUT } from '../motion';

export const ZOOM_MIN = 0.5;
export const ZOOM_MAX = 2;
export const ZOOM_STEP = 0.1;

interface Props {
  isHome: boolean;
  zoom: number;
  penOn: boolean;
  blankOn: boolean;
  onHome: () => void;
  onZoom: (z: number) => void;
  onRefresh: () => void;
  onTogglePen: () => void;
  onClearPen: () => void;
  onToggleBlank: () => void;
}

export function ControlBar(p: Props) {
  const spin = useAnimationControls();
  const zoomPct = Math.round(p.zoom * 100);

  const refresh = () => {
    // one calm turn of the icon, never a loop
    spin.set({ rotate: 0 });
    spin.start({ rotate: 360, transition: { duration: 0.6, ease: EASE_OUT } });
    p.onRefresh();
  };

  return (
    <nav className="control-bar" aria-label="Screen controls">
      <BarButton label="Home" icon={<Home />} active={p.isHome} onClick={p.onHome} />

      <span className="cb-sep" />

      <div className="cb-group">
        <BarButton
          label="Zoom out"
          iconOnly
          icon={<ZoomOut />}
          disabled={p.zoom <= ZOOM_MIN + 0.001}
          onClick={() => p.onZoom(Math.max(ZOOM_MIN, round(p.zoom - ZOOM_STEP)))}
        />
        <motion.button
          className="cb-btn cb-zoom"
          onClick={() => p.onZoom(1)}
          whileTap={{ scale: 0.94 }}
          aria-label={`Zoom ${zoomPct} percent. Tap to reset to 100 percent`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={zoomPct}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: DUR.fast }}
            >
              {zoomPct}%
            </motion.span>
          </AnimatePresence>
        </motion.button>
        <BarButton
          label="Zoom in"
          iconOnly
          icon={<ZoomIn />}
          disabled={p.zoom >= ZOOM_MAX - 0.001}
          onClick={() => p.onZoom(Math.min(ZOOM_MAX, round(p.zoom + ZOOM_STEP)))}
        />
      </div>

      <span className="cb-sep" />

      <BarButton
        label="Refresh"
        icon={
          <motion.span animate={spin} style={{ display: 'grid' }}>
            <RotateCw />
          </motion.span>
        }
        onClick={refresh}
      />

      <span className="cb-sep" />

      <BarButton
        label={p.penOn ? 'Drawing…' : 'Pen'}
        className="pen"
        icon={<PenLine />}
        active={p.penOn}
        onClick={p.onTogglePen}
      />
      <AnimatePresence initial={false}>
        {p.penOn && (
          <motion.div
            key="clear"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: DUR.fast, ease: EASE_OUT }}
            style={{ overflow: 'hidden', display: 'flex' }}
          >
            <BarButton label="Clear" className="cb-clear" icon={<Eraser />} onClick={p.onClearPen} />
          </motion.div>
        )}
      </AnimatePresence>

      <span className="cb-sep" />

      <BarButton
        label="Blank screen"
        icon={<MonitorOff />}
        active={p.blankOn}
        onClick={p.onToggleBlank}
      />
    </nav>
  );
}

const round = (n: number) => Math.round(n * 10) / 10;

function BarButton({
  label,
  icon,
  onClick,
  active,
  disabled,
  iconOnly,
  className = '',
}: {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  iconOnly?: boolean;
  className?: string;
}) {
  return (
    <motion.button
      className={`cb-btn ${iconOnly ? 'icon-only' : ''} ${active ? 'active' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      aria-label={label}
      whileTap={disabled ? undefined : { scale: 0.94 }}
      transition={{ duration: 0.12 }}
    >
      {icon}
      {!iconOnly && <span>{label}</span>}
    </motion.button>
  );
}
