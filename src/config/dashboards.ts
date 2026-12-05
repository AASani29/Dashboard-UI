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
  /** Icon in the sidebar and on the page. */
  icon: LucideIcon;
}

export const DASHBOARDS: DashboardConfig[] = [
  {
    id: 'fp-dhis2',
    name: 'FP DHIS-2',
    subtitle: 'Family planning data (DHIS-2)',
    url: '',
    demo: true,
    icon: BarChart3,
  },
  {
    id: 'hris',
    name: 'HRIS (DGFP)',
    subtitle: 'Human Resource Information System',
    url: '',
    icon: Users,
  },
  {
    id: 'emis',
    name: 'eMIS',
    subtitle: 'Electronic Management Information System',
    url: '',
    icon: ClipboardList,
  },
  {
    id: 'ss',
    name: 'SS – Service Statistics',
    subtitle: 'Monthly service statistics',
    url: '',
    icon: Activity,
  },
  {
    id: 'sam',
    name: 'SAM',
    subtitle: 'SAM dashboard',
    url: '',
    icon: Package,
  },
  {
    id: 'elmis',
    name: 'eLMIS',
    subtitle: 'Electronic Logistics Management Information Systems',
    url: '',
    icon: Truck,
  },
  {
    id: 'adolescent',
    name: 'Adolescent health',
    subtitle: 'Adolescent health services',
    url: '',
    icon: HeartPulse,
  },
  {
    id: 'pds',
    name: 'PDS',
    subtitle: 'PDS dashboard',
    url: '',
    icon: FileText,
  },
];

export const getDashboard = (id: DashboardId) =>
  DASHBOARDS.find((d) => d.id === id)!;
