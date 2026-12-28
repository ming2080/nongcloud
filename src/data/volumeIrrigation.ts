import type { VolumeIrrigationItem, VolumeIrrigationStats } from '../types';

/**
 * 智慧灌溉「定量灌溉」页的数据源。
 * 清单原先写死在 App.tsx 的 useState 里，展开筛选里的模式/状态下拉
 * 也未接通；这里抽出清单并提供下拉推导、筛选与汇总，页面统一调用。
 */

export const VOLUME_IRRIGATION_PRESET_MODES = ['定量单次', '循环定量'];
export const VOLUME_IRRIGATION_PRESET_STATUSES = ['启用', '禁用'];

export const INITIAL_VOLUME_IRRIGATION: VolumeIrrigationItem[] = [
  {
    id: 'VOL-001',
    taskName: '1号大棚定量灌溉',
    taskCode: 'DLGG-20261012-01',
    deviceType: '物联网灌溉控制器',
    workPeriods: '3个时段',
    deviceCount: '20台',
    remark: '每日10点开始，轮流浇灌5分钟',
    status: '启用',
    creator: '管理员',
    createTime: '2026-10-12 18:30:13',
    updater: '管理员',
    updateTime: '2026-10-12 18:30:13',
    targetVolume: '15.0',
    flowLimit: '2.5',
    mode: '定量单次',
    deviceName: '黄精核心区主供水电磁阀#01',
  },
  {
    id: 'VOL-002',
    taskName: '2号大棚定量灌溉',
    taskCode: 'DLGG-20261012-02',
    deviceType: '物联网灌溉控制器',
    workPeriods: '3个时段',
    deviceCount: '20台',
    remark: '每周1至周5的10点开始，轮流浇灌5分钟',
    status: '启用',
    creator: '管理员',
    createTime: '2026-10-12 14:20:00',
    updater: '管理员',
    updateTime: '2026-10-12 14:20:00',
    targetVolume: '20.0',
    flowLimit: '3.0',
    mode: '循环定量',
    deviceName: '武夷山茶园坡面自动灌溉阀#04',
  },
  {
    id: 'VOL-003',
    taskName: '3号大棚定量灌溉',
    taskCode: 'DLGG-20261011-03',
    deviceType: '物联网灌溉控制器',
    workPeriods: '',
    deviceCount: '',
    remark: '每月指定日期10点开始，轮流浇灌5分钟',
    status: '启用',
    creator: '管理员',
    createTime: '2026-10-11 09:15:20',
    updater: '管理员',
    updateTime: '2026-10-11 09:15:20',
    targetVolume: '25.0',
    flowLimit: '3.5',
    mode: '定量单次',
    deviceName: '黄精苗床微喷高压电磁阀#03',
  },
  {
    id: 'VOL-004',
    taskName: '4号大棚定量灌溉',
    taskCode: 'DLGG-20261010-04',
    deviceType: '物联网灌溉控制器',
    workPeriods: '',
    deviceCount: '',
    remark: '每隔1日10点开始，轮流浇灌5分钟',
    status: '启用',
    creator: '管理员',
    createTime: '2026-10-10 16:00:13',
    updater: '管理员',
    updateTime: '2026-10-10 16:00:13',
    targetVolume: '10.0',
    flowLimit: '2.0',
    mode: '循环定量',
    deviceName: '寿光现代高科园温室水肥阀#05',
  },
  {
    id: 'VOL-005',
    taskName: '5号大棚定量灌溉',
    taskCode: 'DLGG-20261009-05',
    deviceType: '物联网灌溉控制器',
    workPeriods: '2个时段',
    deviceCount: '15台',
    remark: '每日14点开始，定量15m³精确节水浇灌',
    status: '启用',
    creator: '张工程师',
    createTime: '2026-10-09 11:30:00',
    updater: '张工程师',
    updateTime: '2026-10-09 11:30:00',
    targetVolume: '15.0',
    flowLimit: '2.8',
    mode: '定量单次',
    deviceName: '黄精核心区主供水电磁阀#01',
  },
  {
    id: 'VOL-006',
    taskName: '6号大棚定量灌溉',
    taskCode: 'DLGG-20261008-06',
    deviceType: '物联网灌溉控制器',
    workPeriods: '4个时段',
    deviceCount: '25台',
    remark: '育苗温室自动分段定量补水配比',
    status: '启用',
    creator: '李队长',
    createTime: '2026-10-08 10:00:00',
    updater: '李队长',
    updateTime: '2026-10-08 10:00:00',
    targetVolume: '30.0',
    flowLimit: '4.0',
    mode: '循环定量',
    deviceName: '寿光现代高科园温室水肥阀#05',
  },
  {
    id: 'VOL-007',
    taskName: '7号大棚定量灌溉',
    taskCode: 'DLGG-20261005-07',
    deviceType: '物联网灌溉控制器',
    workPeriods: '1个时段',
    deviceCount: '10台',
    remark: '苗床微喷定量供水高压控湿',
    status: '禁用',
    creator: '王管理员',
    createTime: '2026-10-05 15:45:10',
    updater: '王管理员',
    updateTime: '2026-10-05 15:45:10',
    targetVolume: '8.0',
    flowLimit: '1.5',
    mode: '定量单次',
    deviceName: '黄精苗床微喷高压电磁阀#03',
  },
  {
    id: 'VOL-008',
    taskName: '8号大棚定量灌溉',
    taskCode: 'DLGG-20260928-08',
    deviceType: '物联网灌溉控制器',
    workPeriods: '2个时段',
    deviceCount: '18台',
    remark: '茶园坡面蓄水池定量轮灌5m³',
    status: '启用',
    creator: '管理员',
    createTime: '2026-09-28 09:00:13',
    updater: '管理员',
    updateTime: '2026-09-28 09:00:13',
    targetVolume: '12.0',
    flowLimit: '2.2',
    mode: '循环定量',
    deviceName: '武夷山茶园坡面自动灌溉阀#04',
  },
];

function mergeOptions(preset: string[], values: string[]): string[] {
  const options = [...preset];
  for (const v of values) if (v && !options.includes(v)) options.push(v);
  return options;
}

/** 灌溉模式下拉：预置模式保底，清单新增模式自动补入。 */
export function volumeIrrigationModeOptions(items: VolumeIrrigationItem[]): string[] {
  return mergeOptions(VOLUME_IRRIGATION_PRESET_MODES, items.map((i) => i.mode));
}

/** 任务状态下拉：预置状态保底，清单新增状态自动补入。 */
export function volumeIrrigationStatusOptions(items: VolumeIrrigationItem[]): string[] {
  return mergeOptions(VOLUME_IRRIGATION_PRESET_STATUSES, items.map((i) => i.status));
}

/** 按任务名称、灌溉模式、状态过滤，按创建时间倒序（与原表格一致）。 */
export function filterVolumeIrrigation(
  items: VolumeIrrigationItem[],
  taskName: string,
  mode: string,
  status: string,
): VolumeIrrigationItem[] {
  return items
    .filter((item) => !taskName || item.taskName.includes(taskName))
    .filter((item) => mode === '全部' || item.mode === mode)
    .filter((item) => status === '全部' || item.status === status)
    .sort((a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime());
}

function parseLeadingNumber(text: string): number {
  const value = parseFloat(text);
  return Number.isFinite(value) ? value : 0;
}

/** 由清单与筛选结果算出总数、命中数、已启用数与命中任务的目标水量/浇灌设备合计。 */
export function summarizeVolumeIrrigation(
  items: VolumeIrrigationItem[],
  filtered: VolumeIrrigationItem[],
): VolumeIrrigationStats {
  return {
    total: items.length,
    filteredCount: filtered.length,
    enabledCount: items.filter((i) => i.status === '启用' || i.status === '已启用').length,
    targetVolumeTotal: filtered.reduce((sum, i) => sum + parseLeadingNumber(i.targetVolume), 0),
    deviceTotal: filtered.reduce((sum, i) => sum + parseLeadingNumber(i.deviceCount), 0),
  };
}
