import type { AlarmTypeItem, AlarmTypeStats } from '../types';

/**
 * 生产管理「警报类型」页的数据源。
 *
 * 清单原先写死在 App.tsx，状态下拉也是写死的启用/停用两项，
 * 筛选与排序逻辑散落在表格渲染里。这里抽出清单，
 * 状态选项由预置状态与清单实际状态合并，
 * 筛选（名称关键字 + 状态）与汇总（总数、命中数、启用数、创建人数）
 * 随清单实时联动，表格仍按创建时间倒序展示。
 */

/** 预置状态：即使暂无该状态类型也保留在下拉中 */
export const ALARM_TYPE_PRESET_STATUSES = ['启用', '停用'];

export const INITIAL_ALARM_TYPES: AlarmTypeItem[] = [
  { id: '1', name: '管网超压告警', code: '0001', desc: '智慧灌溉主干管网压力超过安全上限阀值', status: '启用', creator: '陈建明', createTime: '2026-10-13 10:15:30' },
  { id: '2', name: '土壤干旱缺水预警', code: '0002', desc: '作物根系土层土壤含水量低于警戒极值', status: '启用', creator: '魏明华', createTime: '2026-10-12 16:45:10' },
  { id: '3', name: '数据超过阈值', code: '0003', desc: '环境温度、湿度或光照传感器检测数值越界', status: '停用', creator: '李四', createTime: '2026-10-12 14:00:13' },
  { id: '4', name: '温室高温超温保护', code: '0004', desc: '育苗大棚及连栋温室环境温度超过35℃上限', status: '启用', creator: '黄立新', createTime: '2026-10-12 11:20:00' },
  { id: '5', name: '肥液pH/EC偏离告警', code: '0005', desc: '水肥一体机母液池pH值或EC电导率指标超出设定范围', status: '启用', creator: '张建国', createTime: '2026-10-11 15:30:25' },
  { id: '6', name: '设备电量过低警告', code: '0006', desc: '野外无线网关及植保无人机地面站电池电压低于20%', status: '启用', creator: '郭志强', createTime: '2026-10-11 09:10:15' },
  { id: '7', name: '设备故障', code: '0007', desc: '终端硬件传感器脱落、短路或执行机构故障', status: '启用', creator: '张三', createTime: '2026-10-10 16:00:00' },
  { id: '8', name: '通信心跳中断掉线', code: '0008', desc: '终端节点连续3个心跳周期无数据上报，离线告警', status: '停用', creator: '刘晓梅', createTime: '2026-10-10 14:05:40' },
  { id: '9', name: '电机过载与干运转保护', code: '0009', desc: '水泵离心泵变频器电流超标或管道缺水干运转', status: '启用', creator: '王海峰', createTime: '2026-10-09 16:20:00' },
  { id: '10', name: '遮阳与通风机械堵转', code: '0010', desc: '连栋温室电动卷膜机或外遮阳网电磁继电器吸合阻碍', status: '启用', creator: '许玲霞', createTime: '2026-10-08 11:00:00' },
];

/** 状态下拉选项：预置状态保底，清单新增状态自动补入。 */
export function alarmTypeStatusOptions(items: AlarmTypeItem[]): string[] {
  const options = [...ALARM_TYPE_PRESET_STATUSES];
  for (const item of items) {
    if (item.status && !options.includes(item.status)) options.push(item.status);
  }
  return options;
}

/** 按名称关键字与状态过滤，并按创建时间倒序（与原表格顺序一致）。 */
export function filterAlarmTypes(
  items: AlarmTypeItem[],
  keyword: string,
  status: string,
): AlarmTypeItem[] {
  return items
    .filter((item) => {
      if (keyword && !item.name.includes(keyword)) return false;
      if (status !== '全部' && item.status !== status) return false;
      return true;
    })
    .sort((a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime());
}

/** 由警报类型清单与筛选结果算出总数、命中数、启用数与创建人数。 */
export function summarizeAlarmTypes(
  items: AlarmTypeItem[],
  filtered: AlarmTypeItem[],
): AlarmTypeStats {
  return {
    total: items.length,
    filteredCount: filtered.length,
    enabledCount: items.filter((item) => item.status === '启用').length,
    creatorCount: new Set(items.map((item) => item.creator)).size,
  };
}
