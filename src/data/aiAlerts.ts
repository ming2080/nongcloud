import type { AiAlertItem, AiAlertSummary } from '../types';

/**
 * 设备管理「AI预警」页的数据源。
 * 原来清单写死在 App.tsx，报警类型下拉为写死选项，关键字只匹配设备名称。
 * 这里把清单抽出来，报警类型下拉、关键字（设备/警报名称/属性/触发条件）
 * 与警报日期筛选、筛选后汇总全部由清单推导，处理预警后自动跟随。
 */

export const INITIAL_AI_ALERTS: AiAlertItem[] = [
  { id: '1', deviceName: '温室温湿度传感器', alarmName: '温度过高报警', alarmType: '高于阈值', attribute: '温度', currentValue: '30.5', triggerCondition: '警报值30.5℃，已大于您设置的值28℃', alarmTime: '2026-10-08 16:00:00', alarmStatus: '警报', processStatus: '待处理', processDescription: '-' },
  { id: '2', deviceName: '光照强度传感器', alarmName: '光照不足报警', alarmType: '低于阈值', attribute: '光照', currentValue: '800', triggerCondition: '已恢复正常状态', alarmTime: '2026-10-08 15:05:00', alarmStatus: '正常', processStatus: '待处理', processDescription: '-' },
  { id: '3', deviceName: '土壤墒情传感器', alarmName: '土壤过干报警', alarmType: '低于阈值', attribute: '土壤湿度', currentValue: '25%', triggerCondition: '警报值25%，已小于您设置的值30%', alarmTime: '2026-10-08 10:05:00', alarmStatus: '警报', processStatus: '已处理', processDescription: '已处理' },
  { id: '4', deviceName: '自动灌溉控制器', alarmName: '水压过低报警', alarmType: '低于阈值', attribute: '水压', currentValue: '4.2', triggerCondition: '警报值4.2bar，已小于您设置的值5bar', alarmTime: '2026-10-07 12:05:00', alarmStatus: '警报', processStatus: '误报', processDescription: '设置错误' },
  { id: '5', deviceName: 'CO2浓度传感器', alarmName: 'CO2浓度过低报警', alarmType: '低于阈值', attribute: 'CO2', currentValue: '350ppm', triggerCondition: '警报值350ppm，已小于您设置的值400ppm', alarmTime: '2026-10-07 10:05:00', alarmStatus: '警报', processStatus: '待处理', processDescription: '-' },
  { id: '6', deviceName: '病虫害监测摄像头', alarmName: '发现叶斑病预警', alarmType: '图像识别异常', attribute: '视频分析', currentValue: '-', triggerCondition: 'AI识别到叶片有疑似褐斑病症状', alarmTime: '2026-10-06 10:05:00', alarmStatus: '警报', processStatus: '待处理', processDescription: '-' },
];

/** 报警类型筛选下拉选项：由当前清单报警类型推导（去重），带同类条数。 */
export function aiAlertTypeOptions(list: AiAlertItem[]) {
  const counts = new Map<string, number>();
  list.forEach((item) => counts.set(item.alarmType, (counts.get(item.alarmType) ?? 0) + 1));
  return Array.from(counts.entries()).map(([alarmType, count]) => ({
    value: alarmType,
    label: count > 1 ? `${alarmType}（${count} 条）` : alarmType,
  }));
}

/** 按设备/警报名称/属性/触发条件关键字、报警类型与警报日期过滤。 */
export function filterAiAlerts(
  list: AiAlertItem[],
  keyword: string,
  alarmType: string,
  date: string,
): AiAlertItem[] {
  const kw = keyword.trim().toLowerCase();
  return list.filter((item) => {
    if (kw && ![item.deviceName, item.alarmName, item.attribute, item.triggerCondition]
      .some((field) => field.toLowerCase().includes(kw))) return false;
    if (alarmType && alarmType !== '全部' && item.alarmType !== alarmType) return false;
    if (date && !item.alarmTime.startsWith(date)) return false;
    return true;
  });
}

/** 由（筛选后的）清单汇总条数、警报中/待处理/已闭环条数与涉及设备数。 */
export function summarizeAiAlerts(list: AiAlertItem[]): AiAlertSummary {
  const pending = list.filter((item) => item.processStatus === '待处理').length;
  return {
    total: list.length,
    alarming: list.filter((item) => item.alarmStatus === '警报').length,
    pending,
    closed: list.length - pending,
    devices: new Set(list.map((item) => item.deviceName)).size,
  };
}
