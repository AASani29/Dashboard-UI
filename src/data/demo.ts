/**
 * ALL DEMO DATA LIVES IN THIS FILE.
 * Every number here is made up for the design prototype. Replace with real figures later.
 */
import type { LucideIcon } from 'lucide-react';
import { BadgeCheck, CalendarClock, ClipboardCheck, Package, Ship, Users, Warehouse, Building2, Radio } from 'lucide-react';
import type { DashboardId } from '../config/dashboards';

export const DIVISIONS = [
  'Barishal',
  'Chattogram',
  'Dhaka',
  'Khulna',
  'Mymensingh',
  'Rajshahi',
  'Rangpur',
  'Sylhet',
] as const;

/* ---------- Scenes: what the home screen shows for each kind of meeting ---------- */

export type SceneId = 'morning' | 'supply' | 'quality';
export type MetricId = 'acceptors' | 'reporting' | 'stockouts' | 'quality';
export type Tone = 'peach' | 'sky' | 'mint';

export interface Kpi {
  label: string;
  value: string;
  note: string;
  /** Change vs last month, in percentage points or percent. */
  delta: number;
  /** Is a rise good news? (stock-outs: a fall is good) */
  goodWhen: 'up' | 'down';
  tone: Tone;
  icon: LucideIcon;
  source: DashboardId;
  /** 12 monthly values for the wave at the bottom of the card. */
  series: number[];
}

export interface Scene {
  id: SceneId;
  name: string;
  /** Chart metric shown first in this scene. */
  metric: MetricId;
  kpis: [Kpi, Kpi, Kpi];
}

export const SCENES: Scene[] = [
  {
    id: 'morning',
    name: 'Morning Brief',
    metric: 'acceptors',
    kpis: [
      { label: 'Stock-outs at SDPs', value: '2.1%', note: 'Service points with any method out', delta: -0.4, goodWhen: 'down', tone: 'peach', icon: Package, source: 'elmis', series: [3.4, 3.1, 3.3, 2.9, 3.0, 2.7, 2.8, 2.5, 2.6, 2.3, 2.4, 2.1] },
      { label: 'Reporting rate', value: '96%', note: 'Monthly reports received on time', delta: 1.8, goodWhen: 'up', tone: 'sky', icon: ClipboardCheck, source: 'fp-dhis2', series: [90, 92, 91, 93, 92, 94, 93, 95, 94, 95, 94, 96] },
      { label: 'Staff attendance', value: '91%', note: 'Present today across all units', delta: 0.6, goodWhen: 'up', tone: 'mint', icon: Users, source: 'hris', series: [88, 90, 87, 91, 89, 90, 88, 92, 90, 89, 91, 91] },
    ],
  },
  {
    id: 'supply',
    name: 'Supply Review',
    metric: 'stockouts',
    kpis: [
      { label: 'Stock-outs at SDPs', value: '2.1%', note: 'Service points with any method out', delta: -0.4, goodWhen: 'down', tone: 'peach', icon: Package, source: 'elmis', series: [3.4, 3.1, 3.3, 2.9, 3.0, 2.7, 2.8, 2.5, 2.6, 2.3, 2.4, 2.1] },
      { label: 'Months of stock · pills', value: '4.3', note: 'National level, central warehouse', delta: 0.3, goodWhen: 'up', tone: 'sky', icon: Warehouse, source: 'elmis', series: [3.6, 3.8, 3.7, 3.9, 4.1, 3.9, 4.0, 4.2, 4.0, 4.1, 4.0, 4.3] },
      { label: 'Shipments on schedule', value: '88%', note: 'Supply plan deliveries this quarter', delta: 3.0, goodWhen: 'up', tone: 'mint', icon: Ship, source: 'scmp', series: [80, 82, 79, 84, 83, 85, 82, 86, 85, 87, 85, 88] },
    ],
  },
  {
    id: 'quality',
    name: 'Quality Review',
    metric: 'quality',
    kpis: [
      { label: 'Below quality standard', value: '46', note: 'Facilities scoring under 70%', delta: -5, goodWhen: 'down', tone: 'peach', icon: Building2, source: 'fpcsqit', series: [64, 61, 62, 58, 59, 55, 56, 52, 53, 50, 51, 46] },
      { label: 'Average quality score', value: '82%', note: 'Across 1,240 facilities assessed', delta: 1.2, goodWhen: 'up', tone: 'sky', icon: BadgeCheck, source: 'fpcsqit', series: [76, 77, 76, 78, 79, 78, 80, 79, 81, 80, 81, 82] },
      { label: 'Assessments this month', value: '1,240', note: 'Quality improvement team visits', delta: 54, goodWhen: 'up', tone: 'mint', icon: CalendarClock, source: 'fpcsqit', series: [1020, 1080, 1050, 1110, 1090, 1150, 1120, 1180, 1160, 1200, 1190, 1240] },
    ],
  },
];

/* ---------- Division comparison chart ---------- */

export interface Metric {
  id: MetricId;
  label: string;
  /** Formats a value for labels and tooltips. */
  format: (v: number) => string;
  /** One value per division, in DIVISIONS order. */
  thisMonth: number[];
  lastMonth: number[];
}

const pct = (v: number) => `${v.toFixed(1)}%`;

export const METRICS: Metric[] = [
  {
    id: 'acceptors',
    label: 'New acceptors',
    format: (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v)),
    thisMonth: [9800, 21400, 31200, 15600, 11900, 18800, 16100, 8700],
    lastMonth: [9300, 20800, 29900, 15900, 11200, 18100, 15200, 8900],
  },
  {
    id: 'reporting',
    label: 'Reporting rate',
    format: pct,
    thisMonth: [95.1, 96.8, 97.9, 96.2, 94.0, 97.1, 96.5, 91.3],
    lastMonth: [93.8, 95.9, 97.5, 95.0, 92.2, 96.4, 95.1, 89.9],
  },
  {
    id: 'stockouts',
    label: 'Stock-out rate',
    format: pct,
    thisMonth: [2.4, 1.8, 1.2, 2.0, 2.6, 1.7, 3.1, 3.6],
    lastMonth: [2.9, 2.1, 1.5, 2.2, 3.0, 2.0, 3.0, 4.2],
  },
  {
    id: 'quality',
    label: 'Quality score',
    format: pct,
    thisMonth: [79.5, 83.1, 86.4, 81.7, 78.2, 84.0, 80.6, 76.9],
    lastMonth: [78.1, 82.0, 85.9, 80.8, 76.5, 82.7, 80.1, 75.4],
  },
];

/* ---------- Division ranking table ---------- */

export interface DivisionRow {
  division: (typeof DIVISIONS)[number];
  reporting: number;
  stockouts: number;
  attendance: number;
  quality: number;
}

export const DIVISION_ROWS: DivisionRow[] = DIVISIONS.map((division, i) => ({
  division,
  reporting: METRICS[1].thisMonth[i],
  stockouts: METRICS[2].thisMonth[i],
  attendance: [89.4, 92.1, 93.5, 88.2, 90.7, 92.8, 91.0, 86.9][i],
  quality: METRICS[3].thisMonth[i],
}));

/** Overall score: simple average of the four, with stock-outs counted as (100 − 10 × rate). */
export const divisionScore = (r: DivisionRow) =>
  (r.reporting + r.attendance + r.quality + (100 - r.stockouts * 10)) / 4;

/* ---------- Alerts ---------- */

export type AlertLevel = 'critical' | 'serious' | 'warning' | 'good';

export interface Alert {
  id: string;
  level: AlertLevel;
  title: string;
  detail: string;
  source: DashboardId;
  scenes: SceneId[];
}

export const ALERTS: Alert[] = [
  { id: 'a1', level: 'critical', title: 'Implant stock-out in 14 upazilas', detail: 'Sylhet and Rangpur divisions', source: 'elmis', scenes: ['morning', 'supply'] },
  { id: 'a2', level: 'serious', title: '3 facilities failed quality check', detail: 'Barishal division · last 7 days', source: 'fpcsqit', scenes: ['morning', 'quality'] },
  { id: 'a3', level: 'warning', title: 'Reporting below 85% in 2 districts', detail: 'Bandarban, Rangamati', source: 'fp-dhis2', scenes: ['morning'] },
  { id: 'a4', level: 'warning', title: 'Injectable shipment delayed 9 days', detail: 'Supply plan Q3 · Chattogram port', source: 'scmp', scenes: ['supply'] },
  { id: 'a5', level: 'warning', title: 'Attendance 86.9% in Sylhet', detail: 'Lowest of the 8 divisions today', source: 'hris', scenes: ['morning'] },
  { id: 'a6', level: 'serious', title: '12 facilities overdue for assessment', detail: 'Mymensingh division', source: 'fpcsqit', scenes: ['quality'] },
  { id: 'a7', level: 'good', title: '1.2M pill cycles received', detail: 'Central warehouse, Dhaka', source: 'scmp', scenes: ['morning', 'supply'] },
  { id: 'a8', level: 'good', title: 'Dhaka reached 86% quality score', detail: 'Highest this year', source: 'fpcsqit', scenes: ['quality'] },
];

/* ---------- Target card ---------- */

export const TARGET = {
  title: 'New acceptors target',
  period: 'FY 2026–27',
  done: 1.48,
  goal: 2.85,
  unit: 'M',
  daysLeft: 206,
};

/* ---------- Next meeting ---------- */

export const MEETING = {
  title: 'Divisional coordination meeting',
  time: '11:30 AM',
  who: 'All 8 divisional directors',
  hosts: ['DH', 'CT', 'RJ', 'SY'],
  /** Starts this many minutes after the page opens (demo). */
  startsInMinutes: 72,
  icon: Radio,
};

/* ---------- Data system status ---------- */

export type SystemState = 'ok' | 'delayed' | 'none' | 'phase2';

export const SYSTEM_STATUS: Record<DashboardId, { state: SystemState; text: string }> = {
  scmp: { state: 'ok', text: 'Updated 10:40' },
  elmis: { state: 'ok', text: 'Updated 10:35' },
  emis: { state: 'delayed', text: 'Delayed · last update 08:10' },
  'fp-dhis2': { state: 'ok', text: 'Updated 10:30' },
  hris: { state: 'ok', text: 'Updated 10:42' },
  fpcsqit: { state: 'ok', text: 'Updated yesterday' },
  ss: { state: 'none', text: 'To be confirmed' },
  sam: { state: 'none', text: 'To be confirmed' },
  adolescent: { state: 'none', text: 'To be confirmed' },
  pds: { state: 'none', text: 'To be confirmed' },
  primer: { state: 'phase2', text: 'Phase 2' },
  pharmacy: { state: 'phase2', text: 'Phase 2' },
};
