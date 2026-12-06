/**
 * The data systems the DG can open, grouped as in the Graphical Overview document:
 * Phase 1 (existing), systems still to be confirmed, and Phase 2 (upcoming).
 *
 * To link a real dashboard, put its address in `url`.
 */
import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  BadgeCheck,
  BarChart3,
  ClipboardList,
  FileSpreadsheet,
  FileText,
  HeartPulse,
  Package,
  Pill,
  Ship,
  Stethoscope,
  Users,
} from 'lucide-react';

export type DashboardId =
  | 'scmp'
  | 'elmis'
  | 'emis'
  | 'fp-dhis2'
  | 'hris'
  | 'fpcsqit'
  | 'ss'
  | 'sam'
  | 'adolescent'
  | 'pds'
  | 'primer'
  | 'pharmacy';

export type DashboardGroup = 'phase1' | 'confirm' | 'phase2';

export const GROUPS: { id: DashboardGroup; label: string }[] = [
  { id: 'phase1', label: 'Phase 1 systems' },
  { id: 'confirm', label: 'To be confirmed' },
  { id: 'phase2', label: 'Phase 2 (upcoming)' },
];

export interface DashboardConfig {
  id: DashboardId;
  /** Short name in lists and the status pill. */
  name: string;
  /** What the system holds. */
  subtitle: string;
  /** Real dashboard link. Leave empty ('') until it is available. */
  url: string;
  icon: LucideIcon;
  group: DashboardGroup;
}

export const DASHBOARDS: DashboardConfig[] = [
  { id: 'scmp', name: 'SCMP', subtitle: 'Supply plans and shipments', url: '', icon: Ship, group: 'phase1' },
  { id: 'elmis', name: 'eLMIS', subtitle: 'Stock and stock-outs', url: '', icon: Package, group: 'phase1' },
  { id: 'emis', name: 'eMIS', subtitle: 'Field-level reporting', url: '', icon: ClipboardList, group: 'phase1' },
  { id: 'fp-dhis2', name: 'FP-DHIS2', subtitle: 'Service indicators', url: '', icon: BarChart3, group: 'phase1' },
  { id: 'hris', name: 'HRIS', subtitle: 'Staff and attendance', url: '', icon: Users, group: 'phase1' },
  { id: 'fpcsqit', name: 'FPCSQIT', subtitle: 'Facility quality', url: '', icon: BadgeCheck, group: 'phase1' },
  { id: 'ss', name: 'SS', subtitle: 'Service statistics', url: '', icon: Activity, group: 'confirm' },
  { id: 'sam', name: 'SAM', subtitle: 'SAM dashboard', url: '', icon: FileSpreadsheet, group: 'confirm' },
  { id: 'adolescent', name: 'Adolescent health', subtitle: 'Adolescent services', url: '', icon: HeartPulse, group: 'confirm' },
  { id: 'pds', name: 'PDS', subtitle: 'PDS dashboard', url: '', icon: FileText, group: 'confirm' },
  { id: 'primer', name: 'PRIMER', subtitle: 'Upcoming system', url: '', icon: Stethoscope, group: 'phase2' },
  { id: 'pharmacy', name: 'Pharmacy app', subtitle: 'Upcoming system', url: '', icon: Pill, group: 'phase2' },
];

export const getDashboard = (id: DashboardId) => DASHBOARDS.find((d) => d.id === id)!;
