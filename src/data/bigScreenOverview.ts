import type {
  BigScreenDeviceType,
  BigScreenDeviceTypeStats,
  NationalMetric,
} from '../types';

/**
 * 管理端大屏总览面板的数据源。
 *
 * 原来「设备类型遥测」的 9 类设备台数与「全国核心运行数据中枢」
 * 的 6 项指标都写死在 App.tsx 的 ManagementBigScreen 里：面板标题
 * 上的「9类终端·470台在网」与下方 9 行台数之和 549 对不上，占比条
 * 的归一化分母 231 又在 map 回调里手写一份，增减一个类型或改一
 * 台台数要同步改三处。这里把两组数据抽出来，标题上的类型种数与
 * 在网台数、占比条分母全部由设备类型清单实时算出。
 */

export const BIG_SCREEN_DEVICE_TYPES: BigScreenDeviceType[] = [
  { id: 1, name: 'Lora基站', count: 31, icon: 'tower' },
  { id: 2, name: '小型气象站', count: 31, icon: 'windmill' },
  { id: 3, name: '视频监控设备', count: 82, icon: 'camera' },
  { id: 4, name: '电表监测设备', count: 31, icon: 'powerMeter' },
  { id: 5, name: '水表监测设备', count: 31, icon: 'waterMeter' },
  { id: 6, name: '水压传感器', count: 82, icon: 'sensor' },
  { id: 7, name: '电磁阀门', count: 231, icon: 'valve' },
  { id: 8, name: '水肥一体机', count: 17, icon: 'fertilizer' },
  { id: 9, name: '滤水处理器', count: 13, icon: 'filter' },
];

export const NATIONAL_METRICS: NationalMetric[] = [
  { label: '项目总数', val: '31', icon: 'projects' },
  { label: '设备总数', val: '232', icon: 'devices' },
  { label: '在线设备', val: '215', icon: 'online' },
  { label: '离线设备', val: '17', icon: 'offline' },
  { label: '地块数量', val: '122', icon: 'plots' },
  { label: '地块面积', val: '38476.2', icon: 'area', unit: 'm²' },
];

/** 由设备类型清单算出类型种数、在网台数之和与单类最大台数。 */
export function summarizeBigScreenDeviceTypes(
  deviceTypes: BigScreenDeviceType[],
): BigScreenDeviceTypeStats {
  const totalCount = deviceTypes.reduce((sum, item) => sum + item.count, 0);
  const maxCount = deviceTypes.reduce((max, item) => Math.max(max, item.count), 0);
  return { typeCount: deviceTypes.length, totalCount, maxCount };
}
