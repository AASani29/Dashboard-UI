/**
 * The 8 dashboards shown on the launcher, in display order (4 × 2 grid).
 *
 * To link a real dashboard, put its address in `url`.
 * `demo: true` means the page is built into this app (FP DHIS-2 demo).
 */
import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  FileText,
  BarChart3,
  ClipboardList,
  HeartPulse,
  Package,
  Truck,
  Users,
} from 'lucide-react';

export type DashboardId =
  | 'fp-dhis2'
  | 'hris'
  | 'emis'
  | 'ss'
  | 'sam'
  | 'elmis'
  | 'adolescent'
  | 'pds';

export interface DashboardConfig {
  id: DashboardId;
  /** Short name on the tile and in the status pill. */
  name: string;
  /** Second line on the tile. */
  subtitle: string;
  /** Real dashboard link. Leave empty ('') until it is available. */
  url: string;
  /** true = built-in demo page (only FP DHIS-2 for now). */
  demo?: boolean;
  icon: LucideIcon;
  /** Accent colour of the tile icon (a CSS colour). */
  accent: string;
}

export const DASHBOARDS: DashboardConfig[] = [
  {
    id: 'fp-dhis2',
    name: 'FP DHIS-2',
    subtitle: 'Family planning data (DHIS-2)',
    url: '',
    demo: true,
    icon: BarChart3,
    accent: 'var(--accent-1)',
  },
  {
    id: 'hris',
    name: 'HRIS (DGFP)',
    subtitle: 'Human Resource Information System',
    url: '',
    icon: Users,
    accent: 'var(--accent-2)',
  },
  {
    id: 'emis',
    name: 'eMIS',
    subtitle: 'Electronic Management Information System',
    url: '',
    icon: ClipboardList,
    accent: 'var(--accent-3)',
  },
  {
    id: 'ss',
    name: 'SS – Service Statistics',
    subtitle: 'Monthly service statistics',
    url: '',
    icon: Activity,
    accent: 'var(--accent-4)',
  },
  {
    id: 'sam',
    name: 'SAM',
    subtitle: 'SAM dashboard',
    url: '',
    icon: Package,
    accent: 'var(--accent-5)',
  },
  {
    id: 'elmis',
    name: 'eLMIS',
    subtitle: 'Electronic Logistics Management Information Systems',
    url: '',
    icon: Truck,
    accent: 'var(--accent-6)',
  },
  {
    id: 'adolescent',
    name: 'Adolescent health',
    subtitle: 'Adolescent health services',
    url: '',
    icon: HeartPulse,
    accent: 'var(--accent-7)',
  },
  {
    id: 'pds',
    name: 'PDS',
    subtitle: 'PDS dashboard',
    url: '',
    icon: FileText,
    accent: 'var(--accent-8)',
  },
];

export const getDashboard = (id: DashboardId) =>
  DASHBOARDS.find((d) => d.id === id)!;
