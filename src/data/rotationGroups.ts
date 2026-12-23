import type { RotationGroupItem, RotationGroupStats } from '../types';

/**
 * 智慧灌溉「轮灌分组」页的数据源。
 *
 * 分组清单原先写死在 App.tsx 的 useState 里，页头也没有汇总。
 * 这里抽出清单，汇总（分组总数、轮灌中组数、组成阀门总数、
 * 最大同时开启阀门合计）随清单实时联动，新建分组后自动更新。
 */

export const INITIAL_ROTATION_GROUPS: RotationGroupItem[] = [
  { id: 'GRP-01', name: '黄精中药材一期轮灌组', maxConcurrent: 2, intervalDelay: '10', valves: ['黄精核心区主供水电磁阀#01', '黄精核心区支路线电磁阀#02'], status: '轮灌中' },
  { id: 'GRP-02', name: '生态茶园喷灌轮灌组', maxConcurrent: 1, intervalDelay: '15', valves: ['武夷山茶园坡面自动灌溉阀#04'], status: '空闲' },
];

/** 新建分组时的默认组成阀门（与原新建按钮行为一致）。 */
export const NEW_ROTATION_GROUP_VALVES = ['茶园雾化阀#02', '黄精核心区主供水电磁阀#01'];

/** 由轮灌分组清单算出总数、轮灌中组数、阀门总数与并发合计。 */
export function summarizeRotationGroups(items: RotationGroupItem[]): RotationGroupStats {
  return {
    total: items.length,
    runningCount: items.filter((item) => item.status === '轮灌中').length,
    valveCount: items.reduce((sum, item) => sum + item.valves.length, 0),
    maxConcurrentTotal: items.reduce((sum, item) => sum + item.maxConcurrent, 0),
  };
}
