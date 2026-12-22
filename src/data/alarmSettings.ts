import type { AlarmSettingItem, AlarmSettingStats } from '../types';

/**
 * 日志管理「警报设置」页的数据源。
 *
 * 清单原先写死在 App.tsx，警报类型下拉写死为「警报类型1/警报类型2」，
 * 与清单实际类型（高于阈值、低于阈值、设备故障等）对不上，
 * 选了也筛不出任何一行。这里抽出清单，类型选项由预置类型与
 * 清单实际类型合并，筛选与汇总（总数、命中数、启用数、涉及类型数）
 * 随清单实时联动。
 */

/** 预置警报类型：即使暂无该类型设置也保留在下拉中 */
export const ALARM_SETTING_PRESET_TYPES = ['高于阈值', '低于阈值', '设备故障', '电量过低', '通信中断'];

export const INITIAL_ALARM_SETTINGS: AlarmSettingItem[] = [
  { id: '1', name: '1号大棚育苗温室空气超温报警', type: '高于阈值', scopeType: '设备类型', pushMethod: '平台消息、微信', pushMechanism: '仅推送一次', recipients: '陈建明、魏明华、刘晓梅', status: '启用', creator: '陈建明', createTime: '2026-10-13 09:15:22' },
  { id: '2', name: '武夷山茶园主干管网压力上限保护', type: '高于阈值', scopeType: '设备', pushMethod: '微信、短信', pushMechanism: '间隔30分钟推送', recipients: '黄立新、张建国、郭志强', status: '启用', creator: '黄立新', createTime: '2026-10-12 16:40:10' },
  { id: '3', name: '多花黄精示范基地土壤湿度偏低预警', type: '低于阈值', scopeType: '设备类型', pushMethod: '微信、短信、电话', pushMechanism: '间隔15分钟推送', recipients: '王海峰、许玲霞、郑金生', status: '启用', creator: '陈建明', createTime: '2026-10-12 11:20:05' },
  { id: '4', name: '水肥一体机肥液pH酸碱度异常', type: '低于阈值', scopeType: '设备', pushMethod: '平台消息、微信', pushMechanism: '间隔30分钟推送', recipients: '钱晓霞、魏明华、方国平', status: '停用', creator: '魏明华', createTime: '2026-10-11 14:05:30' },
  { id: '5', name: '离心泵变频器电机过载与干运转', type: '设备故障', scopeType: '设备', pushMethod: '微信、短信、电话', pushMechanism: '立即且连续推送', recipients: '郭志强、邓永胜、陈建明', status: '启用', creator: '黄立新', createTime: '2026-10-11 08:30:15' },
  { id: '6', name: '植保无人机多光谱基站电池低压', type: '电量过低', scopeType: '设备类型', pushMethod: '平台消息、微信', pushMechanism: '仅推送一次', recipients: '许玲霞、张建国', status: '启用', creator: '魏明华', createTime: '2026-10-10 17:12:40' },
  { id: '7', name: '连栋温室外遮阳网限位堵转告警', type: '设备故障', scopeType: '设备', pushMethod: '微信、短信', pushMechanism: '间隔20分钟推送', recipients: '刘晓梅、邓永胜', status: '启用', creator: '陈建明', createTime: '2026-10-10 10:25:00' },
  { id: '8', name: '气象网关4G心跳包通信中断掉线', type: '通信中断', scopeType: '设备类型', pushMethod: '平台消息、短信', pushMechanism: '间隔10分钟推送', recipients: '黄立新、王海峰', status: '停用', creator: '黄立新', createTime: '2026-10-09 15:50:18' },
  { id: '9', name: '水肥罐液位下限缺液干烧保护', type: '低于阈值', scopeType: '设备', pushMethod: '微信、短信、电话', pushMechanism: '立即且连续推送', recipients: '陈建明、王海峰', status: '启用', creator: '陈建明', createTime: '2026-10-09 11:15:30' },
  { id: '10', name: '日光温室二氧化碳浓度偏低预警', type: '低于阈值', scopeType: '设备类型', pushMethod: '平台消息、微信', pushMechanism: '间隔30分钟推送', recipients: '钱晓霞、魏明华', status: '启用', creator: '钱晓霞', createTime: '2026-10-08 14:40:00' },
];

/** 警报类型下拉选项：预置类型保底，清单新增类型自动补入。 */
export function alarmSettingTypeOptions(items: AlarmSettingItem[]): string[] {
  const options = [...ALARM_SETTING_PRESET_TYPES];
  for (const item of items) {
    if (item.type && !options.includes(item.type)) options.push(item.type);
  }
  return options;
}

/** 按设置名称关键字与警报类型过滤。 */
export function filterAlarmSettings(
  items: AlarmSettingItem[],
  keyword: string,
  type: string,
): AlarmSettingItem[] {
  return items.filter((item) => {
    if (keyword && !item.name.includes(keyword)) return false;
    if (type !== '全部' && item.type !== type) return false;
    return true;
  });
}

/** 由警报设置清单与筛选结果算出总数、命中数、启用数与涉及类型数。 */
export function summarizeAlarmSettings(
  items: AlarmSettingItem[],
  filtered: AlarmSettingItem[],
): AlarmSettingStats {
  return {
    total: items.length,
    filteredCount: filtered.length,
    enabledCount: items.filter((item) => item.status === '启用').length,
    typeCount: new Set(items.map((item) => item.type)).size,
  };
}
