import type { TimedIrrigationItem, TimedIrrigationStats } from '../types';

/**
 * 智慧灌溉「定时灌溉」页的数据源。
 * 清单原先写死在 App.tsx 的 useState 里；这里抽出清单，灌溉类型与
 * 状态下拉由预置项与清单实际取值合并，筛选与页脚汇总随清单联动。
 */

export const TIMED_IRRIGATION_PRESET_TYPES = ['定时', '单次', '循环'];
export const TIMED_IRRIGATION_PRESET_STATUSES = ['已启用', '已禁用'];

export const INITIAL_TIMED_IRRIGATION: TimedIrrigationItem[] = [
  {
    id: 'TI-001',
    taskName: '自动定时灌溉-01',
    deviceName: '主渠电磁阀-A01',
    type: '定时',
    mode: '每天',
    remark: '每日08:00, 18:00各灌溉30分钟; 水量: 15m³/h',
    status: '已启用',
    creator: '张伟',
    createTime: '2026-10-05 09:30:00',
    updateTime: '2026-10-12 14:20:15',
    checked: false,
  },
  {
    id: 'TI-002',
    taskName: '1号大棚轮灌计划',
    deviceName: '1号大棚水肥一体机',
    type: '定时',
    mode: '按周(周一,三,五)',
    remark: '每周一三五 09:00 灌溉45分钟',
    status: '已启用',
    creator: '李强',
    createTime: '2026-10-06 10:15:00',
    updateTime: '2026-10-11 11:05:20',
    checked: false,
  },
  {
    id: 'TI-003',
    taskName: '智能水肥定时补水',
    deviceName: '2号离心泵控制柜',
    type: '定时',
    mode: '隔1天',
    remark: '隔天10:00 灌溉20分钟',
    status: '已启用',
    creator: '王芳',
    createTime: '2026-10-07 14:22:10',
    updateTime: '2026-10-12 09:10:00',
    checked: false,
  },
  {
    id: 'TI-004',
    taskName: '育苗棚日常浇灌',
    deviceName: '水肥一体机-03',
    type: '定时',
    mode: '每天',
    remark: '每日07:30, 16:30 自动微喷20分钟',
    status: '已禁用',
    creator: '赵铁柱',
    createTime: '2026-10-08 16:00:00',
    updateTime: '2026-10-10 18:00:00',
    checked: false,
  },
  {
    id: 'TI-005',
    taskName: '东区果园定时水肥',
    deviceName: '南区滴灌总阀-B',
    type: '定时',
    mode: '按月(1日,15日)',
    remark: '每月1日, 15日 08:00 深度灌溉90分钟',
    status: '已启用',
    creator: '陈明',
    createTime: '2026-10-09 11:30:00',
    updateTime: '2026-10-12 15:45:10',
    checked: false,
  },
  {
    id: 'TI-006',
    taskName: '茶园微喷定时降温',
    deviceName: '武夷茶园喷灌阀-04',
    type: '定时',
    mode: '工作日',
    remark: '工作日 12:00 喷雾降温15分钟',
    status: '已禁用',
    creator: '刘洋',
    createTime: '2026-10-10 08:10:00',
    updateTime: '2026-10-11 17:20:30',
    checked: false,
  },
];

function mergeOptions(preset: string[], values: string[]): string[] {
  const options = [...preset];
  for (const v of values) if (v && !options.includes(v)) options.push(v);
  return options;
}

/** 灌溉类型下拉：预置类型保底，清单新增类型自动补入。 */
export function timedIrrigationTypeOptions(items: TimedIrrigationItem[]): string[] {
  return mergeOptions(TIMED_IRRIGATION_PRESET_TYPES, items.map((i) => i.type));
}

/** 状态下拉：预置状态保底，清单新增状态自动补入。 */
export function timedIrrigationStatusOptions(items: TimedIrrigationItem[]): string[] {
  return mergeOptions(TIMED_IRRIGATION_PRESET_STATUSES, items.map((i) => i.status));
}

/** 按设备/任务关键字、灌溉类型、状态过滤，按创建时间倒序（与原表格一致）。 */
export function filterTimedIrrigation(
  items: TimedIrrigationItem[],
  keyword: string,
  type: string,
  status: string,
): TimedIrrigationItem[] {
  return items
    .filter((item) => !keyword || item.deviceName.includes(keyword) || item.taskName.includes(keyword))
    .filter((item) => type === '全部' || item.type === type)
    .filter((item) => status === '全部' || item.status === status)
    .sort((a, b) => b.createTime.localeCompare(a.createTime));
}

/** 由清单与筛选结果算出总数、命中数、已启用数与涉及设备数。 */
export function summarizeTimedIrrigation(
  items: TimedIrrigationItem[],
  filtered: TimedIrrigationItem[],
): TimedIrrigationStats {
  return {
    total: items.length,
    filteredCount: filtered.length,
    enabledCount: items.filter((i) => i.status === '已启用').length,
    deviceCount: new Set(filtered.map((i) => i.deviceName)).size,
  };
}
