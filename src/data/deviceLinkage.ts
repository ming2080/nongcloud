import type { DeviceLinkageItem, DeviceLinkageStats } from '../types';

/**
 * 设备管理「设备联动配置」页的数据源。
 *
 * 联动清单原先写死在 App.tsx 的 useState 里，筛选栏的设备名称、
 * 联动类型、日期三个条件只是摆设，查询/重置只弹提示。
 * 这里抽出清单，联动类型下拉由预置类型与清单实际类型合并，
 * 筛选（名称关键字 + 联动类型 + 创建日期）真实过滤卡片，
 * 汇总（规则总数、命中数、启用数、涉及类型数）随清单实时联动。
 */

/** 预置联动类型：即使暂无该类型规则也保留在下拉中 */
export const DEVICE_LINKAGE_PRESET_TYPES = ['控制联动', '报警联动', '图像识别联动'];

export const INITIAL_DEVICE_LINKAGES: DeviceLinkageItem[] = [
  { id: '1', name: '智慧灌溉', type: '控制联动', remark: '当土壤湿度 30% 时，开启灌溉控制器', status: '启用', creator: '张珊', createTime: '2026-10-06 11:00:13', updater: '张珊', updateTime: '2026-10-07 15:00:13' },
  { id: '2', name: '智能降温', type: '控制联动', remark: '当温度 > 32°C 且湿度 > 80% 时，启动通风系统', status: '停用', creator: '张珊', createTime: '2026-10-06 10:00:13', updater: '张珊', updateTime: '2026-10-07 11:00:13' },
  { id: '4', name: '高温预警联动', type: '报警联动', remark: '温度 > 35°C 时发送短信通知管理员', status: '启用', creator: '张珊', createTime: '2026-10-06 09:30:13', updater: '张珊', updateTime: '2026-10-07 10:10:13' },
  { id: '3', name: '智能开关', type: '控制联动', remark: '每日早晚各开启照明灯30分钟', status: '停用', creator: '张珊', createTime: '2026-10-06 09:50:13', updater: '张珊', updateTime: '2026-10-07 10:00:50' },
  { id: '5', name: '病虫害AI识别联动', type: '图像识别联动', remark: '发现病斑后自动喷洒生物农药', status: '启用', creator: '张珊', createTime: '2026-10-06 09:00:13', updater: '张珊', updateTime: '2026-10-07 10:00:13' },
];

/** 联动类型下拉选项：预置类型保底，清单新增类型自动补入。 */
export function deviceLinkageTypeOptions(items: DeviceLinkageItem[]): string[] {
  const options = [...DEVICE_LINKAGE_PRESET_TYPES];
  for (const item of items) {
    if (item.type && !options.includes(item.type)) options.push(item.type);
  }
  return options;
}

/** 按名称关键字、联动类型与创建日期（yyyy-MM-dd）过滤，保持清单原序。 */
export function filterDeviceLinkages(
  items: DeviceLinkageItem[],
  keyword: string,
  type: string,
  date: string,
): DeviceLinkageItem[] {
  return items.filter((item) => {
    if (keyword && !item.name.includes(keyword)) return false;
    if (type && item.type !== type) return false;
    if (date && !item.createTime.startsWith(date)) return false;
    return true;
  });
}

/** 由联动清单与筛选结果算出总数、命中数、启用数与涉及类型数。 */
export function summarizeDeviceLinkages(
  items: DeviceLinkageItem[],
  filtered: DeviceLinkageItem[],
): DeviceLinkageStats {
  return {
    total: items.length,
    filteredCount: filtered.length,
    enabledCount: items.filter((item) => item.status === '启用').length,
    typeCount: new Set(items.map((item) => item.type)).size,
  };
}
