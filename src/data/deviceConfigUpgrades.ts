import type { DeviceConfigUpgradeItem, DeviceConfigUpgradeSummary } from '../types';

/**
 * 设备管理「设备配置升级」页的数据源。
 * 原来清单写死在 App.tsx，类型下拉为写死选项，关键字只匹配设备名称。
 * 这里把清单抽出来，类型下拉、关键字（名称/序列号/版本/服务器）与
 * 升级日期筛选、筛选后汇总全部由清单推导，配置/升级后自动跟随。
 */

export const INITIAL_DEVICE_CONFIG_UPGRADES: DeviceConfigUpgradeItem[] = [
  { id: '1', name: '基站中心1号', type: 'LORA基站', serial: 'SN-LORA-01', version: '1.11', serverIp: '192.168.0.100', port: '8080', lastUpgrader: 'admin', lastUpgradeTime: '2026-10-08 17:15:30', lastConfigurer: 'admin', lastConfigTime: '2026-10-08 17:12:20' },
  { id: '2', name: '基站中心2号', type: 'LORA基站', serial: 'SN-LORA-02', version: '1.11', serverIp: '192.168.0.100', port: '32863', lastUpgrader: 'admin', lastUpgradeTime: '2026-10-08 16:45:12', lastConfigurer: 'admin', lastConfigTime: '2026-10-08 16:41:01' },
  { id: '3', name: '总水源阀门', type: '灌溉控制器', serial: 'SN-VALVE-01', version: '1.11', serverIp: '192.168.0.100', port: '32863', lastUpgrader: 'admin', lastUpgradeTime: '2026-10-08 14:10:00', lastConfigurer: 'admin', lastConfigTime: '2026-10-08 14:00:00' },
  { id: '4', name: '光照传感器', type: '传感器', serial: 'SN-LIGHT-01', version: '1.11', serverIp: '192.168.0.100', port: '32863', lastUpgrader: 'admin', lastUpgradeTime: '2026-10-08 10:05:11', lastConfigurer: 'admin', lastConfigTime: '2026-10-08 10:00:00' },
  { id: '5', name: '气压传感器', type: '传感器', serial: 'SN-PRESS-01', version: '1.11', serverIp: '192.168.0.100', port: '41122', lastUpgrader: 'admin', lastUpgradeTime: '2026-10-07 15:30:20', lastConfigurer: 'admin', lastConfigTime: '2026-10-07 15:15:13' },
  { id: '6', name: '水压传感器', type: '传感器', serial: 'SN-WATER-01', version: '1.11', serverIp: '192.168.0.100', port: '41122', lastUpgrader: 'admin', lastUpgradeTime: '2026-10-07 11:20:00', lastConfigurer: 'admin', lastConfigTime: '2026-10-07 11:30:13' },
  { id: '7', name: '温度传感器', type: '传感器', serial: 'SN-TEMP-01', version: '1.11', serverIp: '192.168.0.100', port: '32863', lastUpgrader: 'admin', lastUpgradeTime: '2026-10-06 16:12:45', lastConfigurer: 'admin', lastConfigTime: '2026-10-06 16:00:13' },
  { id: '8', name: 'X35阀门', type: '灌溉控制器', serial: 'SN-VALVE-35', version: '1.11', serverIp: '192.168.0.100', port: '32863', lastUpgrader: 'admin', lastUpgradeTime: '2026-10-06 09:44:12', lastConfigurer: 'admin', lastConfigTime: '2026-10-06 09:10:13' },
  { id: '9', name: 'X31阀门', type: '灌溉控制器', serial: 'SN-VALVE-31', version: '1.11', serverIp: '192.168.0.100', port: '32863', lastUpgrader: 'admin', lastUpgradeTime: '2026-10-05 14:22:30', lastConfigurer: 'admin', lastConfigTime: '2026-10-05 14:15:13' },
  { id: '10', name: 'X32阀门', type: '灌溉控制器', serial: 'SN-VALVE-32', version: '1.11', serverIp: '192.168.0.100', port: '32863', lastUpgrader: 'admin', lastUpgradeTime: '2026-10-04 10:15:00', lastConfigurer: 'admin', lastConfigTime: '2026-10-04 10:00:13' },
];

/** 设备类型筛选下拉选项：由当前清单类型推导（去重），带同类台数。 */
export function deviceConfigTypeOptions(list: DeviceConfigUpgradeItem[]) {
  const counts = new Map<string, number>();
  list.forEach((item) => counts.set(item.type, (counts.get(item.type) ?? 0) + 1));
  return Array.from(counts.entries()).map(([type, count]) => ({
    value: type,
    label: count > 1 ? `${type}（${count} 台）` : type,
  }));
}

/** 按名称/序列号/版本/服务器关键字、设备类型与最后升级日期过滤。 */
export function filterDeviceConfigUpgrades(
  list: DeviceConfigUpgradeItem[],
  keyword: string,
  type: string,
  date: string,
): DeviceConfigUpgradeItem[] {
  const kw = keyword.trim().toLowerCase();
  return list.filter((item) => {
    if (kw && ![item.name, item.serial, item.version, item.serverIp, item.port]
      .some((field) => field.toLowerCase().includes(kw))) return false;
    if (type && type !== '全部' && item.type !== type) return false;
    if (date && !item.lastUpgradeTime.startsWith(date)) return false;
    return true;
  });
}

/** 由（筛选后的）清单汇总台数、类型数、版本数、服务器数与最近升级日期。 */
export function summarizeDeviceConfigUpgrades(
  list: DeviceConfigUpgradeItem[],
): DeviceConfigUpgradeSummary {
  const latest = list.reduce(
    (acc, item) => (item.lastUpgradeTime > acc ? item.lastUpgradeTime : acc),
    '',
  );
  return {
    total: list.length,
    types: new Set(list.map((item) => item.type)).size,
    versions: new Set(list.map((item) => item.version)).size,
    servers: new Set(list.map((item) => `${item.serverIp}:${item.port}`)).size,
    latestUpgradeDate: latest ? latest.slice(0, 10) : '—',
  };
}
