/** 历史曲线相关类型：大屏「历史数据」面板使用 */

export interface HistoryPoint {
  /** 图表横轴显示的短日期，如 10/06 */
  date: string;
  /** 完整日期，用于按所选区间过滤，如 2026-10-06 */
  fullDate: string;
  val: number;
  note: string;
}

export interface HistoryMetricConfig {
  unit: string;
  domain: [number, number];
  ticks: number[];
  alertLine: number;
  baseline: number;
}

export interface HistorySummary {
  /** 区间内数据点数（天数） */
  count: number;
  peakVal: number;
  peakDate: string;
  valleyVal: number;
  valleyDate: string;
  /** 区间均值，保留 1 位小数 */
  avg: number;
}

export interface HistoryConfig extends HistoryMetricConfig {
  /** 按所选日期区间过滤后的数据点 */
  data: HistoryPoint[];
  /** 由 data 算出的区间统计；无数据时为 null */
  summary: HistorySummary | null;
}

/** 终端设备态势相关类型：大屏左侧「终端设备态势」面板使用 */

export type TerminalDeviceStation = 'station1' | 'station2';

export type TerminalDeviceType = 'valve' | 'sensor' | 'weather' | 'pump' | 'flow';

export interface TerminalDevice {
  id: string;
  name: string;
  station: TerminalDeviceStation;
  stationTag: string;
  type: TerminalDeviceType;
  /** 正常 / 异常，与 isAlert 同步 */
  status: '正常' | '异常';
  isAlert: boolean;
  telemetry: string;
  signal: string;
  /** 当日最后上报时间 HH:MM:SS，用于列表排序 */
  time: string;
}

export interface TerminalDeviceStats {
  /** 设备总数 */
  total: number;
  /** 在线数（状态正常） */
  online: number;
  /** 异常/告警数 */
  alert: number;
  /** 基站1# 设备数 */
  station1: number;
  /** 基站2# 设备数 */
  station2: number;
}

/** 离线 / 低电量预警相关类型：管理端「离线设备监控预警」「低电量设备警示」两块面板使用 */

export interface OfflineDevice {
  id: string;
  name: string;
  serial: string;
  /** 离线时间，如 2026-10-15 14:12:11 */
  time: string;
  type: string;
  /** 离线前最后上报电量，如 12% */
  battery: string;
}

export interface LowPowerDevice {
  id: string;
  name: string;
  serial: string;
  /** 记录时间，如 2026-10-15 15:12:11 */
  time: string;
  /** 当前电量，如 5% */
  battery: string;
}

export interface DeviceAlertStats {
  /** 离线设备数 */
  offlineCount: number;
  /** 低电量设备数 */
  lowPowerCount: number;
  /** 低电量设备中的最低电量，如 4% */
  lowestBattery: string;
  /** 最早离线时间，如 2026-10-12 22:40:11 */
  earliestOfflineTime: string;
}

/** 设备类型相关类型：管理端「设备类型」页使用 */
export interface DeviceTypeItem {
  id: string;
  no?: number;
  name: string;
  code: string;
  image?: string;
  category?: string;
  version: string;
  parentType: string;
  remark: string;
  creator: string;
  createTime: string;
  updater?: string;
  updateTime?: string;
  protocol?: string;
  model?: string;
  deviceCount?: number;
  status?: '启用' | '停用';
  moduleName?: string;
  sort?: number;
}

export interface DeviceTypeStats {
  /** 设备类型总数 */
  total: number;
  /** 启用状态的类型数 */
  enabled: number;
  /** 各类型关联设备数之和 */
  totalDeviceCount: number;
  /** 各分类的类型数，按首次出现顺序 */
  categories: { name: string; count: number }[];
  /** 各上级类型的类型数，按首次出现顺序 */
  parentTypes: { name: string; count: number }[];
}

/** 区域项目排行相关类型：大屏右侧「区域项目排行」面板使用 */
export interface RegionalRankingItem {
  /** 省份 / 直辖市，如 福建 */
  name: string;
  /** 该区域项目数，如 182 */
  count: number;
}

export interface RegionalRankingRow extends RegionalRankingItem {
  /** 名次，如 04 */
  rank: string;
  /** 计数文字颜色类名，如 text-rose-300 */
  color: string;
}

export interface RegionalRankingStats {
  /** 榜单 10 个区域的项目总数 */
  total: number;
  /** 前三名，按项目数降序 */
  top: RegionalRankingItem[];
  /** 第 4–10 名，带名次与计数颜色 */
  rest: RegionalRankingRow[];
}
