import { motion } from 'framer-motion';
import { ChevronsLeft, LayoutGrid } from 'lucide-react';
import type { ReactNode } from 'react';
import { DASHBOARDS, type DashboardId } from '../config/dashboards';
import { DUR, EASE_OUT } from '../motion';
import logo from '../assets/dgfp-logo.png';

interface Props {
  active: DashboardId | null;
  onWall: DashboardId | null;
  collapsed: boolean;
  onToggle: () => void;
  onHome: () => void;
  onOpen: (id: DashboardId) => void;
}

export function Sidebar({ active, onWall, collapsed, onToggle, onHome, onOpen }: Props) {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`} aria-label="Dashboards">
      <div className="sb-brand">
        <div className="emblem">
          <img src={logo} alt="DGFP logo" />
        </div>
        <div className="sb-brand-text">
          <strong>DGFP</strong>
          <span>Dashboard launcher</span>
        </div>
      </div>

      <div className="sb-group">
        <h3>
          <span className="sb-heading">Overview</span>
          <span className="sb-dots" aria-hidden>
            •••
          </span>
        </h3>
        <div className="sb-list">
          <Item label="All dashboards" icon={<LayoutGrid />} active={!active} onClick={onHome} />
        </div>
      </div>

      <div className="sb-group">
        <h3>
          <span className="sb-heading">Dashboards</span>
          <span className="sb-dots" aria-hidden>
            •••
          </span>
        </h3>
        <div className="sb-list">
          {DASHBOARDS.map((d) => {
            const Icon = d.icon;
            return (
              <Item
                key={d.id}
                label={d.name}
                icon={<Icon />}
                active={active === d.id}
                onWall={onWall === d.id}
                onClick={() => onOpen(d.id)}
              />
            );
          })}
        </div>
      </div>

      <div className="sb-foot">
        <button
          className="sb-toggle"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <ChevronsLeft size={20} />
        </button>
      </div>
    </aside>
  );
}

function Item({
  label,
  icon,
  active,
  onWall,
  onClick,
}: {
  label: string;
  icon: ReactNode;
  active: boolean;
  onWall?: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      className={`sb-item ${active ? 'active' : ''}`}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.12 }}
      aria-current={active ? 'page' : undefined}
      title={label}
    >
      {active && (
        <motion.span
          layoutId="sb-active"
          className="sb-active"
          transition={{ duration: DUR.base, ease: EASE_OUT }}
        />
      )}
      {icon}
      <span className="sb-label">{label}</span>
      {onWall && <span className="sb-onwall" aria-label="On the wall screen" />}
    </motion.button>
  );
}
