import type { AnomalyDeviceItem, AnomalyDeviceSummary } from '../types';

/**
 * 设备管理「设备异常监控」页的数据源。
 * 原来清单写死在 App.tsx，上级设备下拉只列了前几台、与清单对不上，
 * 关键字也只匹配设备名称。这里把清单抽出来，上级设备下拉、关键字
 * （名称/序列号/上级设备/位置）与最后在线日期筛选、筛选后汇总
 * 全部由清单推导。
 */

export const INITIAL_ANOMALY_DEVICES: AnomalyDeviceItem[] = [
  { id: '1', name: '黄精土壤湿度传感器', serial: 'HJ-A1-SEN-01', parentName: '黄精1号基站', location: '福建省邵武市和平镇坎下村中药材示范基地', lastOnlineTime: '2026-10-08 18:05:13', offlineDuration: 0 },
  { id: '2', name: '金线莲B1大棚空气温湿度传感器', serial: 'JL-B1-SEN-02', parentName: '金线莲智能控制箱', location: '福建省邵武市和平镇坎下村中药材示范基地', lastOnlineTime: '2026-10-08 17:03:22', offlineDuration: 0 },
  { id: '3', name: '茯苓C2菌棒区光照强度传感器', serial: 'FL-C2-SEN-03', parentName: '茯苓微灌控制器', location: '福建省邵武市和平镇坎下村中药材示范基地', lastOnlineTime: '2026-10-08 15:58:45', offlineDuration: 0 },
  { id: '4', name: '厚朴D1山地土壤温度传感器', serial: 'HP-D1-SEN-04', parentName: '厚朴环境调控终端', location: '福建省邵武市和平镇坎下村中药材示范基地', lastOnlineTime: '2026-10-08 14:55:30', offlineDuration: 0 },
  { id: '5', name: '淫羊藿E1遮阴区光照传感器', serial: 'YY-E1-SEN-05', parentName: '淫羊藿水肥一体机', location: '福建省邵武市和平镇坎下村中药材示范基地', lastOnlineTime: '2026-10-08 11:52:15', offlineDuration: 0 },
  { id: '6', name: '三七F1育苗基地CO2浓度传感器', serial: 'SQ-F1-SEN-06', parentName: '三七温室监控站', location: '福建省邵武市和平镇坎下村中药材示范基地', lastOnlineTime: '2026-10-07 16:49:08', offlineDuration: 0 },
  { id: '7', name: '土壤pH传感器', serial: 'HZ-G1-SEN-07', parentName: '智能灌溉站', location: '福建省邵武市和平镇坎下村中药材示范基地', lastOnlineTime: '2026-10-07 10:10:13', offlineDuration: 13 },
  { id: '8', name: '风速传感器', serial: 'GL-H2-SEN-08', parentName: '气象监测站', location: '福建省邵武市和平镇坎下村中药材示范基地', lastOnlineTime: '2026-10-06 15:10:13', offlineDuration: 18 },
  { id: '9', name: '铁皮石斛I3组培室湿度传感器', serial: 'TP-I3-SEN-09', parentName: '组培室环境控制器', location: '福建省邵武市和平镇坎下村中药材示范基地', lastOnlineTime: '2026-10-05 11:10:13', offlineDuration: 160 },
  { id: '10', name: '灵芝K1菌棚温湿度传感器', serial: 'LZ-K1-SEN-10', parentName: '灵芝智能培育柜', location: '福建省邵武市和平镇坎下村中药材示范基地', lastOnlineTime: '2026-10-04 10:56:13', offlineDuration: 165 },
];

/** 上级设备筛选下拉选项：由当前清单上级设备推导（去重），带下挂台数。 */
export function anomalyParentOptions(list: AnomalyDeviceItem[]) {
  const counts = new Map<string, number>();
  list.forEach((item) => counts.set(item.parentName, (counts.get(item.parentName) ?? 0) + 1));
  return Array.from(counts.entries()).map(([parentName, count]) => ({
    value: parentName,
    label: count > 1 ? `${parentName}（${count} 台）` : parentName,
  }));
}

/** 按名称/序列号/上级设备/位置关键字、上级设备与最后在线日期过滤。 */
export function filterAnomalyDevices(
  list: AnomalyDeviceItem[],
  keyword: string,
  parentName: string,
  date: string,
): AnomalyDeviceItem[] {
  const kw = keyword.trim().toLowerCase();
  return list.filter((item) => {
    if (kw && ![item.name, item.serial, item.parentName, item.location]
      .some((field) => field.toLowerCase().includes(kw))) return false;
    if (parentName && parentName !== '全部' && item.parentName !== parentName) return false;
    if (date && !item.lastOnlineTime.startsWith(date)) return false;
    return true;
  });
}

/** 由（筛选后的）清单汇总台数、在线/离线台数、上级设备数与最长离线时长。 */
export function summarizeAnomalyDevices(list: AnomalyDeviceItem[]): AnomalyDeviceSummary {
  const offline = list.filter((item) => item.offlineDuration > 0).length;
  return {
    total: list.length,
    online: list.length - offline,
    offline,
    parents: new Set(list.map((item) => item.parentName)).size,
    maxOfflineHours: list.reduce((acc, item) => Math.max(acc, item.offlineDuration), 0),
  };
}
