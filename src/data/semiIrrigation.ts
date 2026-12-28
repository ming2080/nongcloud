import type { SemiIrrigationItem, SemiIrrigationStats } from '../types';

/**
 * 智慧灌溉「半智能灌溉」页的数据源。
 * 清单原先写死在 App.tsx 的 useState 里，任务下拉只写死前三项；
 * 这里抽出清单，任务下拉由清单推导，筛选与页脚汇总随清单联动。
 */

export const INITIAL_SEMI_IRRIGATION: SemiIrrigationItem[] = [
  {
    id: 'SEMI-001',
    taskName: '1号大棚半智能灌溉',
    taskCode: 'BZNGG-20261012-01',
    deviceType: '物联网灌溉控制器',
    workPeriods: '3个时段',
    deviceCount: '20台',
    remark: '每日10点开启，根据土壤湿度联动下发轮灌5分钟',
    status: '启用',
    creator: '管理员',
    createTime: '2026-10-12 18:30:13',
    updater: '管理员',
    updateTime: '2026-10-12 18:30:13',
    deviceName: '1号大棚主控电磁阀',
    sensorName: '1号大棚土壤湿度传感器#01',
    triggerCond: '土壤湿度 < 30%',
    stopCond: '土壤湿度 ≥ 60%',
    maxDuration: '60分钟',
    mode: '半智能闭环',
  },
  {
    id: 'SEMI-002',
    taskName: '2号大棚半智能灌溉',
    taskCode: 'BZNGG-20261012-02',
    deviceType: '物联网灌溉控制器',
    workPeriods: '3个时段',
    deviceCount: '20台',
    remark: '每周1至周5的10点触发，湿度低于35%时轮浇灌5分钟',
    status: '启用',
    creator: '管理员',
    createTime: '2026-10-12 14:20:00',
    updater: '管理员',
    updateTime: '2026-10-12 14:20:00',
    deviceName: '武夷山茶园坡面自动灌溉阀#04',
    sensorName: '多层土壤水分速测仪#02',
    triggerCond: '土壤湿度 < 35%',
    stopCond: '土壤湿度 ≥ 65%',
    maxDuration: '45分钟',
    mode: '湿度上限智能切换',
  },
  {
    id: 'SEMI-003',
    taskName: '3号大棚半智能灌溉',
    taskCode: 'BZNGG-20261011-03',
    deviceType: '物联网灌溉控制器',
    workPeriods: '',
    deviceCount: '',
    remark: '每月指定日期10点检测，土壤含水率智能节水冲刷',
    status: '启用',
    creator: '管理员',
    createTime: '2026-10-11 09:15:20',
    updater: '管理员',
    updateTime: '2026-10-11 09:15:20',
    deviceName: '黄精苗床微喷高压电磁阀#03',
    sensorName: '温室环境综合传感器#03',
    triggerCond: '基质含水率 < 35%',
    stopCond: '基质含水率 ≥ 70%',
    maxDuration: '30分钟',
    mode: '含水率阈值控制',
  },
  {
    id: 'SEMI-004',
    taskName: '4号大棚半智能灌溉',
    taskCode: 'BZNGG-20261010-04',
    deviceType: '物联网灌溉控制器',
    workPeriods: '',
    deviceCount: '',
    remark: '每隔1日10点监测触发，达到低湿度阀门开启',
    status: '启用',
    creator: '管理员',
    createTime: '2026-10-10 16:00:13',
    updater: '管理员',
    updateTime: '2026-10-10 16:00:13',
    deviceName: '寿光现代高科园温室水肥阀#05',
    sensorName: '4号大棚墒情监测桩',
    triggerCond: '土壤湿度 < 28%',
    stopCond: '土壤湿度 ≥ 60%',
    maxDuration: '40分钟',
    mode: '半智能闭环',
  },
  {
    id: 'SEMI-005',
    taskName: '5号大棚半智能灌溉',
    taskCode: 'BZNGG-20261009-05',
    deviceType: '物联网灌溉控制器',
    workPeriods: '2个时段',
    deviceCount: '15台',
    remark: '温室花卉基质含水量自动补偿浇灌',
    status: '启用',
    creator: '管理员',
    createTime: '2026-10-09 11:30:00',
    updater: '管理员',
    updateTime: '2026-10-09 11:30:00',
    deviceName: '黄精核心区主供水电磁阀#01',
    sensorName: '5号花卉温室湿度针',
    triggerCond: '土壤湿度 < 32%',
    stopCond: '土壤湿度 ≥ 65%',
    maxDuration: '50分钟',
    mode: '湿度上限智能切换',
  },
  {
    id: 'SEMI-006',
    taskName: '6号大棚半智能灌溉',
    taskCode: 'BZNGG-20261008-06',
    deviceType: '物联网灌溉控制器',
    workPeriods: '4个时段',
    deviceCount: '25台',
    remark: '育苗温室自动分段半智能高压控湿',
    status: '禁用',
    creator: '管理员',
    createTime: '2026-10-08 10:00:00',
    updater: '管理员',
    updateTime: '2026-10-08 10:00:00',
    deviceName: '寿光现代高科园温室水肥阀#05',
    sensorName: '6号育苗大棚土壤多点采集仪',
    triggerCond: '土壤湿度 < 30%',
    stopCond: '土壤湿度 ≥ 70%',
    maxDuration: '60分钟',
    mode: '含水率阈值控制',
  },
  {
    id: 'SEMI-007',
    taskName: '7号大棚半智能灌溉',
    taskCode: 'BZNGG-20261005-07',
    deviceType: '物联网灌溉控制器',
    workPeriods: '1个时段',
    deviceCount: '10台',
    remark: '苗床微喷定量与湿度双因子驱动补水',
    status: '禁用',
    creator: '管理员',
    createTime: '2026-10-05 15:45:10',
    updater: '管理员',
    updateTime: '2026-10-05 15:45:10',
    deviceName: '黄精苗床微喷高压电磁阀#03',
    sensorName: '7号苗床湿度传感器',
    triggerCond: '土壤湿度 < 25%',
    stopCond: '土壤湿度 ≥ 55%',
    maxDuration: '20分钟',
    mode: '半智能闭环',
  },
  {
    id: 'SEMI-008',
    taskName: '8号大棚半智能灌溉',
    taskCode: 'BZNGG-20260928-08',
    deviceType: '物联网灌溉控制器',
    workPeriods: '2个时段',
    deviceCount: '18台',
    remark: '茶园坡面蓄水池半智能轮灌水肥',
    status: '启用',
    creator: '管理员',
    createTime: '2026-09-28 09:00:13',
    updater: '管理员',
    updateTime: '2026-09-28 09:00:13',
    deviceName: '武夷山茶园坡面自动灌溉阀#04',
    sensorName: '高山茶园土壤湿度网格',
    triggerCond: '土壤湿度 < 30%',
    stopCond: '土壤湿度 ≥ 60%',
    maxDuration: '45分钟',
    mode: '半智能闭环',
  },
];

/** 任务下拉选项：由清单任务名去重推导，新建任务自动出现在下拉中。 */
export function semiIrrigationTaskOptions(items: SemiIrrigationItem[]): string[] {
  return Array.from(new Set(items.map((i) => i.taskName).filter(Boolean)));
}

/** 按任务名称关键字、所选任务、状态过滤，按更新时间倒序（与原表格一致）。 */
export function filterSemiIrrigation(
  items: SemiIrrigationItem[],
  taskName: string,
  selectedTask: string,
  status: string,
): SemiIrrigationItem[] {
  return items
    .filter((item) => !taskName || item.taskName.includes(taskName))
    .filter((item) => selectedTask === '全部' || item.taskName === selectedTask)
    .filter((item) => status === '全部' || item.status === status)
    .sort((a, b) => new Date(b.updateTime || b.createTime).getTime() - new Date(a.updateTime || a.createTime).getTime());
}

/** 由清单与筛选结果算出总数、命中数、已启用数与命中任务涉及的传感器数。 */
export function summarizeSemiIrrigation(
  items: SemiIrrigationItem[],
  filtered: SemiIrrigationItem[],
): SemiIrrigationStats {
  return {
    total: items.length,
    filteredCount: filtered.length,
    enabledCount: items.filter((i) => i.status === '启用' || i.status === '已启用').length,
    sensorCount: new Set(filtered.map((i) => i.sensorName)).size,
  };
}
