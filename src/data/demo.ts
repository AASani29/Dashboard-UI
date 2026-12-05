/**
 * ALL DEMO DATA LIVES IN THIS FILE.
 * Every number here is made up for the prototype. Replace with real figures later.
 */
import type { DashboardId } from '../config/dashboards';

/** Month labels for the 12-month series below (oldest first). */
export const MONTHS = [
  'Dec 2025', 'Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026', 'May 2026',
  'Jun 2026', 'Jul 2026', 'Aug 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026',
];

export interface TilePreview {
  /** Small uppercase label above the number. */
  label: string;
  /** The headline value (already formatted for display). */
  value: string;
  /** Change vs the same month last year, in percent. */
  delta: number;
  /** Is a rise good news? (e.g. stock-outs: a fall is good) */
  goodWhen: 'up' | 'down';
  /** 12 monthly values, this year. */
  series: number[];
  /** 12 monthly values, same months last year (grey line). */
  previous: number[];
}

/** Headline figure + sparkline shown on each launcher tile. */
export const TILE_PREVIEWS: Record<DashboardId, TilePreview> = {
  'fp-dhis2': {
    label: 'New acceptors · Nov',
    value: '124,560',
    delta: 6.2,
    goodWhen: 'up',
    series: [108, 104, 111, 115, 112, 118, 116, 121, 119, 123, 120, 125],
    previous: [101, 99, 104, 106, 108, 107, 110, 112, 111, 114, 115, 117],
  },
  hris: {
    label: 'Sanctioned posts filled',
    value: '82.4%',
    delta: 1.1,
    goodWhen: 'up',
    series: [79.8, 80.0, 80.1, 80.6, 80.9, 81.0, 81.2, 81.6, 81.7, 82.0, 82.2, 82.4],
    previous: [79.0, 79.1, 79.4, 79.5, 79.9, 80.0, 80.4, 80.6, 81.0, 81.1, 81.3, 81.5],
  },
  emis: {
    label: 'Field workers reporting',
    value: '91.3%',
    delta: 2.7,
    goodWhen: 'up',
    series: [86, 87, 86, 88, 89, 88, 90, 89, 90, 91, 90, 91.3],
    previous: [84, 85, 85, 86, 85, 87, 87, 88, 87, 88, 89, 88.9],
  },
  ss: {
    label: 'Service contacts · Nov',
    value: '2.34M',
    delta: 3.4,
    goodWhen: 'up',
    series: [2.12, 2.05, 2.18, 2.22, 2.2, 2.26, 2.21, 2.3, 2.28, 2.31, 2.29, 2.34],
    previous: [2.06, 2.0, 2.1, 2.14, 2.15, 2.17, 2.16, 2.2, 2.22, 2.24, 2.25, 2.26],
  },
  sam: {
    label: 'Reports received · Nov',
    value: '1,248',
    delta: -2.1,
    goodWhen: 'up',
    series: [1302, 1290, 1275, 1281, 1266, 1270, 1259, 1262, 1251, 1257, 1244, 1248],
    previous: [1270, 1275, 1280, 1279, 1284, 1281, 1288, 1290, 1285, 1291, 1280, 1275],
  },
  elmis: {
    label: 'Stock-out rate at SDPs',
    value: '4.1%',
    delta: -0.6,
    goodWhen: 'down',
    series: [5.4, 5.2, 5.3, 5.0, 4.9, 4.8, 4.9, 4.6, 4.5, 4.4, 4.3, 4.1],
    previous: [5.9, 5.8, 5.6, 5.7, 5.5, 5.3, 5.2, 5.2, 5.0, 4.9, 4.8, 4.7],
  },
  adolescent: {
    label: 'Adolescent visits · Nov',
    value: '86,210',
    delta: 4.8,
    goodWhen: 'up',
    series: [74, 72, 76, 78, 77, 80, 79, 82, 81, 84, 83, 86.2],
    previous: [71, 70, 73, 74, 75, 76, 76, 78, 79, 80, 81, 82.3],
  },
  pds: {
    label: 'Records updated · Nov',
    value: '18,940',
    delta: 0.9,
    goodWhen: 'up',
    series: [17.6, 17.9, 18.0, 17.8, 18.2, 18.3, 18.1, 18.5, 18.4, 18.7, 18.6, 18.94],
    previous: [17.9, 18.0, 17.8, 18.1, 18.0, 18.2, 18.3, 18.1, 18.4, 18.5, 18.6, 18.77],
  },
};
