import type { IrrigationLogItem, IrrigationLogStats } from '../types';

/**
 * 智慧灌溉「灌溉记录」页的数据源。
 *
 * 记录清单原先写死在 App.tsx 的 useState 里，页面只能整表展示。
 * 这里抽出清单，灌溉模式下拉由预置模式与清单实际模式合并，
 * 筛选（模式）与汇总（记录总数、命中数、已完成数、总耗水量、
 * 总灌溉时长）随清单实时联动，表格仍按开始时间倒序展示。
 */

/** 预置灌溉模式：即使暂无该模式记录也保留在下拉中 */
export const IRRIGATION_LOG_PRESET_MODES = ['定时模式', '定量模式', '手动模式'];

export const INITIAL_IRRIGATION_LOGS: IrrigationLogItem[] = [
  { id: 'LOG-20261012-01', name: '黄精核心区晨间轮灌计划', mode: '定时模式', plot: '多花黄精1号地块', startTime: '2026-10-12 08:30:00', duration: '45分钟', waterVolume: '12.8 m³', status: '已完成', operator: '系统自动(定时)' },
  { id: 'LOG-20261012-02', name: '大红袍茶园土壤保湿滴灌', mode: '定时模式', plot: '武夷山大红袍茶园', startTime: '2026-10-12 07:00:00', duration: '45分钟', waterVolume: '8.5 m³', status: '已完成', operator: '系统自动(定时)' },
  { id: 'LOG-20261011-03', name: '白茶核心区定量补水', mode: '定量模式', plot: '白茶核心园区', startTime: '2026-10-11 16:00:00', duration: '32分钟', waterVolume: '15.0 m³', status: '已完成', operator: '陈建明 (农艺师)' },
  { id: 'LOG-20261010-04', name: '温室水肥一体紧急冲刷', mode: '手动模式', plot: '现代蔬菜示范园棚区', startTime: '2026-10-10 11:20:00', duration: '20分钟', waterVolume: '5.2 m³', status: '已完成', operator: '李亮' },
];

/** 灌溉模式下拉选项：预置模式保底，清单新增模式自动补入。 */
export function irrigationLogModeOptions(items: IrrigationLogItem[]): string[] {
  const options = [...IRRIGATION_LOG_PRESET_MODES];
  for (const item of items) {
    if (item.mode && !options.includes(item.mode)) options.push(item.mode);
  }
  return options;
}

/** 按灌溉模式过滤，并按开始时间倒序（与原表格顺序一致）。 */
export function filterIrrigationLogs(
  items: IrrigationLogItem[],
  mode: string,
): IrrigationLogItem[] {
  return items
    .filter((item) => mode === '全部' || item.mode === mode)
    .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
}

/** 从「12.8 m³」「45分钟」这类展示文本里取出数值，取不到按 0 计。 */
function parseLeadingNumber(text: string): number {
  const value = parseFloat(text);
  return Number.isFinite(value) ? value : 0;
}

/** 由灌溉记录清单与筛选结果算出总数、命中数、已完成数与水耗/时长合计。 */
export function summarizeIrrigationLogs(
  items: IrrigationLogItem[],
  filtered: IrrigationLogItem[],
): IrrigationLogStats {
  return {
    total: items.length,
    filteredCount: filtered.length,
    completedCount: items.filter((item) => item.status === '已完成').length,
    totalWaterVolume: filtered.reduce((sum, item) => sum + parseLeadingNumber(item.waterVolume), 0),
    totalDurationMinutes: filtered.reduce((sum, item) => sum + parseLeadingNumber(item.duration), 0),
  };
}
