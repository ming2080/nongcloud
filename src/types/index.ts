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

/** 设备维护相关类型：设备管理「设备维护」页使用 */
export interface DeviceMaintenanceItem {
  id: string;
  name: string;
  code: string;
  type: string;
  superior: string;
  serial: string;
  /** 过期时间，如 2029-10-10 */
  expiry: string;
  address: string;
  /** 启用 / 停用（历史数据含「停用1」写法，按非「启用」计入停用） */
  status: string;
}

export interface DeviceMaintenanceStats {
  /** 设备总数 */
  total: number;
  /** 启用设备数 */
  enabledCount: number;
  /** 停用设备数 */
  disabledCount: number;
  /** 覆盖的设备类型数 */
  typeCount: number;
}

/** 大屏「离线设备实时告警」相关类型：大屏右侧离线告警面板使用 */
export interface OfflineEquipmentItem {
  /** 所属项目，如 健康步道智慧灌溉项目 */
  project: string;
  /** 离线设备名称，如 物联网灌溉控制器1# */
  device: string;
}

export interface OfflineEquipmentProjectCount {
  project: string;
  count: number;
}

export interface OfflineEquipmentStats {
  /** 告警总数，即清单条数 */
  total: number;
  /** 涉及项目数 */
  projectCount: number;
  /** 按项目分组的告警台数，按台数从多到少排列 */
  byProject: OfflineEquipmentProjectCount[];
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
  /** 各通讯协议的类型数与关联设备数，按类型数从多到少排列 */
  protocols: { name: string; count: number; deviceCount: number }[];
  /** 各创建人的类型数，按首次出现顺序 */
  creators: { name: string; count: number }[];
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

/** 设备类型分布相关类型：三处「设备类型分布 / 占比」面板与两处「用水趋势分析」共用 */
export interface DeviceTypeDistributionItem {
  /** 类型名称，如 物联网灌溉控制器 */
  name: string;
  /** 该类型设备台数 */
  value: number;
  /** 饼图 / 占比条主色（十六进制） */
  color: string;
  /** 列表行前的图标，如 📦 / 📹 */
  icon: string;
  /** 类型定位角标，如 核心执行端 */
  badge: string;
  /** 占比面板圆点颜色类名，如 bg-emerald-500 */
  dotClass: string;
  /** 占比面板百分比角标底色类名，如 bg-emerald-50 */
  barBg: string;
  /** 占比面板百分比角标文字颜色类名，如 text-emerald-700 */
  textClass: string;
}

export interface DeviceTypeDistributionRow extends DeviceTypeDistributionItem {
  /** 占总台数的百分比，保留 1 位小数 */
  pct: number;
}

export interface DeviceTypeDistributionStats {
  /** 全部类型设备台数之和 */
  total: number;
  /** 类型种数 */
  categoryCount: number;
  /** 各类型行，按台数降序，带占比 */
  rows: DeviceTypeDistributionRow[];
}

/** 用水趋势相关类型：两处「用水趋势分析」柱状图使用 */
export interface WaterTrendMonth {
  /** 月份，如 06月 */
  month: string;
  /** 水表1 当月用水量 */
  water1: number;
  /** 水表2 当月用水量 */
  water2: number;
}

export interface WaterTrendStats {
  /** 水表1 累计用水量 */
  totalWater1: number;
  /** 水表2 累计用水量 */
  totalWater2: number;
  /** 用水峰值月份，如 11月 */
  peakMonth: string;
  /** 峰值月份两表合计用水量 */
  peakTotal: number;
}

/** 传感参数逐时序列相关类型：生产管理「历史曲线」面板使用 */
export interface ParamSeriesPoint {
  /** 采样时刻，如 10-13 14:00 */
  time: string;
  /** 监测值 */
  val: number;
}

export interface ParamSeriesConfig {
  /** 参数单位，如 摄氏度 ℃ / %RH / m/s */
  unit: string;
  /** 逐时监测序列 */
  data: ParamSeriesPoint[];
}

/** 大屏总览相关类型：管理端大屏「设备类型遥测」与「全国核心运行数据中枢」两块面板使用 */
export interface BigScreenDeviceType {
  id: number;
  /** 类型名称，如 电磁阀门 */
  name: string;
  /** 该类型设备台数 */
  count: number;
  /** 行首图标键名，如 tower / valve */
  icon: string;
}

export interface NationalMetric {
  /** 指标名称，如 设备总数 */
  label: string;
  /** 指标数值（展示用字符串） */
  val: string;
  /** 图标键名，如 projects / online */
  icon: string;
  /** 数值单位，如 m²，无单位时省略 */
  unit?: string;
}

export interface BigScreenDeviceTypeStats {
  /** 设备类型种数 */
  typeCount: number;
  /** 全部类型设备台数之和 */
  totalCount: number;
  /** 单类最大台数，用于占比条归一化 */
  maxCount: number;
}

/** 组织机构相关类型：系统管理「组织机构」页使用 */
export interface OrganizationItem {
  id: string;
  name: string;
  /** 上级机构名称，顶级机构为「无 (顶级机构)」 */
  parent: string;
  /** 编制人数展示文案，如 35人 */
  count: string;
  leader: string;
  phone: string;
  desc: string;
  /** 启用 / 停用 */
  status: string;
  sort: number;
}

export interface OrganizationStats {
  /** 组织总数 */
  total: number;
  /** 启用状态的组织数 */
  enabledCount: number;
  /** 顶级机构数（无上级） */
  topLevelCount: number;
  /** 下属部门数（有上级机构） */
  departmentCount: number;
}

/** 系统角色相关类型：系统管理「角色管理」页使用 */
export interface SystemRoleItem {
  id: number;
  name: string;
  /** 角色代码，如 SUPER_ADMIN */
  code: string;
  /** 已启用 / 已禁用 */
  status: string;
  /** 是否公开角色：是 / 否 */
  isPublic: string;
  /** 已关联用户数 */
  count: number;
  creator: string;
  /** 创建时间，如 2026-10-12 14:30:00 */
  createTime: string;
  remark: string;
}

export interface SystemRoleStats {
  /** 角色总数 */
  total: number;
  /** 已启用角色数 */
  enabledCount: number;
  /** 已禁用角色数 */
  disabledCount: number;
  /** 公开角色数 */
  publicCount: number;
  /** 各角色已关联用户数之和 */
  totalUserCount: number;
}

/** 系统用户相关类型：系统管理「用户管理」页使用 */
export interface SystemUserItem {
  id: number;
  name: string;
  nickname: string;
  /** 登录账号 */
  account: string;
  /** 男 / 女 */
  gender: string;
  phone: string;
  idCard: string;
  /** 已启用 / 已禁用 */
  status: string;
  address: string;
  remark: string;
  /** 所属机构名称 */
  org: string;
}

export interface SystemUserStats {
  /** 用户总数 */
  total: number;
  /** 已启用用户数 */
  enabledCount: number;
  /** 已禁用用户数 */
  disabledCount: number;
  /** 男性用户数 */
  maleCount: number;
  /** 女性用户数 */
  femaleCount: number;
  /** 用户涉及的机构数（去重） */
  orgCount: number;
}

/** 视频设备相关类型：设备管理「视频设备列表」页使用 */
export interface VideoDeviceItem {
  id: string;
  name: string;
  /** 设备ID/国际码 */
  serial: string;
  /** 设备架构，如 IPC / NVR */
  architecture: string;
  /** 设备通道数 */
  channelCount: number;
  /** 已激活通道数 */
  activeChannels: number;
  /** 协议类型，如 GB28181 */
  protocol: string;
  /** 安装部署地址 */
  address: string;
  /** 注册时间，如 2026-10-08 18:30:00 */
  regTime: string;
  /** 在线 / 离线 */
  status: string;
}

export interface VideoDeviceStats {
  /** 视频设备总数 */
  total: number;
  /** 在线设备数 */
  onlineCount: number;
  /** 离线设备数 */
  offlineCount: number;
  /** IPC 台数 */
  ipcCount: number;
  /** NVR 台数 */
  nvrCount: number;
  /** 全部设备通道总数 */
  totalChannels: number;
  /** 已激活通道总数 */
  activeChannels: number;
}

/** 基础资料相关类型：基础资料管理「作物档案 / 园区资料 / 农资品类 / 人员档案」四页使用 */
export interface BaseCropItem {
  id: string;
  code: string;
  name: string;
  /** 作物分类，如 中药材 / 茶叶 / 水果 */
  category: string;
  tempRange: string;
  humidityRange: string;
  /** 生长周期展示文案，如 1095 天 */
  growthDays: string;
  manager: string;
  createTime: string;
}

export interface BaseCropStats {
  /** 作物档案总数 */
  total: number;
  /** 当前筛选命中的档案数 */
  filteredCount: number;
  /** 档案涉及的作物分类数（去重） */
  categoryCount: number;
  /** 档案涉及的负责人人数（去重） */
  managerCount: number;
}

export interface BaseFarmItem {
  id: string;
  code: string;
  name: string;
  /** 园区类型，如 种植示范基地 / 智能大棚园区 */
  type: string;
  /** 园区面积展示文案，如 1500 亩 */
  area: string;
  plotsCount: string;
  manager: string;
  phone: string;
  address: string;
  createTime: string;
}

export interface BaseFarmStats {
  /** 园区资料总数 */
  total: number;
  /** 当前筛选命中的园区数 */
  filteredCount: number;
  /** 园区涉及的类型数（去重） */
  typeCount: number;
  /** 全部园区面积合计（亩，由面积文案解析） */
  totalAreaMu: number;
}

export interface BaseInputItem {
  id: string;
  code: string;
  name: string;
  /** 农资分类，如 水溶性复合肥 / 生物杀菌剂 */
  category: string;
  spec: string;
  unit: string;
  /** 保质期展示文案，如 36 个月 */
  shelfLife: string;
  safeDays: string;
  manager: string;
  createTime: string;
}

export interface BaseInputStats {
  /** 农资品类总数 */
  total: number;
  /** 当前筛选命中的品类数 */
  filteredCount: number;
  /** 品类涉及的分类数（去重） */
  categoryCount: number;
  /** 品类涉及的负责人人数（去重） */
  managerCount: number;
}

export interface BasePersonnelItem {
  id: string;
  empCode: string;
  name: string;
  /** 男 / 女 */
  gender: string;
  /** 所属部门 */
  dept: string;
  post: string;
  phone: string;
  area: string;
  /** 在职等状态 */
  status: string;
  createTime: string;
}

export interface BasePersonnelStats {
  /** 人员档案总数 */
  total: number;
  /** 当前筛选命中的人员数 */
  filteredCount: number;
  /** 人员涉及的部门数（去重） */
  deptCount: number;
  /** 在职人数 */
  activeCount: number;
}

/** 警报相关类型：生产管理「警报类型」与日志管理「警报设置」两页使用 */
export interface AlarmTypeItem {
  id: string;
  name: string;
  /** 警报类型代码，如 0001 */
  code: string;
  desc: string;
  /** 启用 / 停用 */
  status: string;
  creator: string;
  createTime: string;
}

export interface AlarmTypeStats {
  /** 警报类型总数 */
  total: number;
  /** 当前筛选命中的类型数 */
  filteredCount: number;
  /** 启用中的类型数 */
  enabledCount: number;
  /** 类型涉及的创建人数（去重） */
  creatorCount: number;
}

export interface AlarmSettingItem {
  id: string;
  name: string;
  /** 警报类型，如 高于阈值 / 低于阈值 / 设备故障 */
  type: string;
  /** 报警范围类型，如 设备类型 / 设备 */
  scopeType: string;
  pushMethod: string;
  pushMechanism: string;
  /** 推送人（顿号分隔） */
  recipients: string;
  /** 启用 / 停用 */
  status: string;
  creator: string;
  createTime: string;
  /** 新建/编辑弹窗补充字段（初始清单无此项） */
  deviceType?: string;
  attribute?: string;
  triggerOperator?: string;
  triggerValue?: string;
  alarmMessage?: string;
  recoveryMessage?: string;
}

export interface AlarmSettingStats {
  /** 警报设置总数 */
  total: number;
  /** 当前筛选命中的设置数 */
  filteredCount: number;
  /** 启用中的设置数 */
  enabledCount: number;
  /** 设置涉及的警报类型数（去重） */
  typeCount: number;
}

/** 轮灌分组与灌溉记录类型：智慧灌溉「轮灌分组」「灌溉记录」两页使用 */
export interface RotationGroupItem {
  id: string;
  name: string;
  /** 最大同时开启阀门数 */
  maxConcurrent: number;
  /** 切换重叠间隔（秒，展示文本） */
  intervalDelay: string;
  /** 组成阀门名称清单 */
  valves: string[];
  /** 轮灌中 / 空闲 */
  status: string;
}

export interface RotationGroupStats {
  /** 轮灌分组总数 */
  total: number;
  /** 轮灌中的分组数 */
  runningCount: number;
  /** 全部组成阀门数 */
  valveCount: number;
  /** 最大同时开启阀门数合计 */
  maxConcurrentTotal: number;
}

export interface IrrigationLogItem {
  id: string;
  name: string;
  /** 灌溉模式，如 定时模式 / 定量模式 / 手动模式 */
  mode: string;
  /** 关联地块 */
  plot: string;
  startTime: string;
  /** 灌溉时长展示文本，如 45分钟 */
  duration: string;
  /** 耗水量展示文本，如 12.8 m³ */
  waterVolume: string;
  /** 已完成等状态 */
  status: string;
  /** 操作员/来源 */
  operator: string;
}

export interface IrrigationLogStats {
  /** 灌溉记录总数 */
  total: number;
  /** 当前筛选命中的记录数 */
  filteredCount: number;
  /** 已完成的记录数 */
  completedCount: number;
  /** 筛选命中记录的总耗水量（m³） */
  totalWaterVolume: number;
  /** 筛选命中记录的总灌溉时长（分钟） */
  totalDurationMinutes: number;
}

/** 设备联动类型：设备管理「设备联动配置」页使用 */
export interface DeviceLinkageItem {
  id: string;
  name: string;
  /** 联动类型，如 控制联动 / 报警联动 / 图像识别联动 */
  type: string;
  /** 规则说明 */
  remark: string;
  /** 启用 / 停用 */
  status: string;
  creator: string;
  createTime: string;
  updater: string;
  updateTime: string;
  /** 编辑弹窗补充字段（初始清单无此项） */
  triggerDevice?: string;
  triggerParam?: string;
  operator?: string;
  threshold?: string;
  actionDevice?: string;
  actionValue?: string;
}

export interface DeviceLinkageStats {
  /** 联动规则总数 */
  total: number;
  /** 当前筛选命中的规则数 */
  filteredCount: number;
  /** 启用中的规则数 */
  enabledCount: number;
  /** 规则涉及的联动类型数（去重） */
  typeCount: number;
}

/** 定时/定量/半智能灌溉类型：智慧灌溉三页使用 */
export interface TimedIrrigationItem {
  id: string;
  taskName: string;
  deviceName: string;
  /** 灌溉类型，如 定时 / 单次 / 循环 */
  type: string;
  /** 周期模式，如 每天 / 按周(周一,三,五) */
  mode: string;
  remark: string;
  /** 已启用 / 已禁用 */
  status: string;
  creator: string;
  createTime: string;
  updateTime: string;
  checked: boolean;
}

export interface TimedIrrigationStats {
  total: number;
  filteredCount: number;
  enabledCount: number;
  /** 筛选命中任务涉及的设备数（去重） */
  deviceCount: number;
}

export interface VolumeIrrigationItem {
  id: string;
  taskName: string;
  taskCode: string;
  deviceType: string;
  /** 工作时段展示文本，如 3个时段 */
  workPeriods: string;
  /** 浇灌设备展示文本，如 20台 */
  deviceCount: string;
  remark: string;
  /** 启用 / 禁用 */
  status: string;
  creator: string;
  createTime: string;
  updater: string;
  updateTime: string;
  /** 目标水量（m³，展示文本） */
  targetVolume: string;
  flowLimit: string;
  /** 灌溉模式，如 定量单次 / 循环定量 */
  mode: string;
  deviceName: string;
}

export interface VolumeIrrigationStats {
  total: number;
  filteredCount: number;
  enabledCount: number;
  /** 筛选命中任务的目标水量合计（m³） */
  targetVolumeTotal: number;
  /** 筛选命中任务的浇灌设备合计（台） */
  deviceTotal: number;
}

export interface SemiIrrigationItem {
  id: string;
  taskName: string;
  taskCode: string;
  deviceType: string;
  workPeriods: string;
  deviceCount: string;
  remark: string;
  /** 启用 / 禁用 */
  status: string;
  creator: string;
  createTime: string;
  updater: string;
  updateTime: string;
  deviceName: string;
  sensorName: string;
  triggerCond: string;
  stopCond: string;
  maxDuration: string;
  mode: string;
}

export interface SemiIrrigationStats {
  total: number;
  filteredCount: number;
  enabledCount: number;
  /** 筛选命中任务涉及的传感器数（去重） */
  sensorCount: number;
}

/** 区域统计 / 项目统计报表相关类型：管理端两张统计报表共用汇总条 */
export interface StatsSummaryEntry {
  /** 汇总项名称，如 设备在线率 */
  label: string;
  /** 汇总值（已格式化），如 95.8% */
  value: string;
  /** 数值文字颜色类名，缺省 slate-700 */
  tone?: string;
}

export interface RegionStatItem {
  /** 区域名称，如 福建省 */
  region: string;
  projects: number;
  enabledProjects: number;
  disabledProjects: number;
  devices: number;
  onlineDevices: number;
  offlineDevices: number;
  plots: number;
  /** 地块面积 m² */
  plotArea: number;
  plantingPlans: number;
  finishedPlans: number;
  unfinishedPlans: number;
}

export interface RegionStatSummary {
  regions: number;
  projects: number;
  enabledProjects: number;
  devices: number;
  onlineDevices: number;
  /** 设备在线率 %，保留一位小数 */
  onlineRate: number;
  plots: number;
  plotArea: number;
  plantingPlans: number;
  finishedPlans: number;
  /** 种植计划完成率 %，保留一位小数 */
  planRate: number;
}

export interface ProjectStatItem {
  /** 项目名称，如 时代玫瑰园 */
  project: string;
  /** 所属组织 */
  organization: string;
  /** 区域，如 福建厦门 */
  area: string;
  devices: number;
  onlineDevices: number;
  offlineDevices: number;
  plots: number;
  /** 地块面积 m² */
  plotArea: number;
  plantingPlans: number;
  finishedPlans: number;
  unfinishedPlans: number;
}

export interface ProjectStatSummary {
  projects: number;
  /** 涉及组织数（去重） */
  organizations: number;
  devices: number;
  onlineDevices: number;
  /** 设备在线率 %，保留一位小数 */
  onlineRate: number;
  plots: number;
  plotArea: number;
  plantingPlans: number;
  finishedPlans: number;
  /** 种植计划完成率 %，保留一位小数 */
  planRate: number;
}

/** 任务类型 / 设备下发日志 / 操作日志三页相关类型 */
export interface TaskTypeItem {
  id: string;
  /** 任务类型编码，如 TT-20261012-01 */
  code: string;
  name: string;
  desc: string;
  sort: number;
  creator: string;
  createTime: string;
}

export interface TaskTypeSummary {
  total: number;
  /** 创建人数（去重） */
  creators: number;
  /** 最近创建日期 YYYY-MM-DD，无数据时为 — */
  latestDate: string;
}

export interface DispatchLogItem {
  id: string;
  /** 下发设备 */
  device: string;
  /** 下发任务类型 */
  taskType: string;
  content: string;
  returnMsg: string;
  retryCount: number;
  retryTime: string;
  status: string;
  operator: string;
  time: string;
}

export interface DispatchLogSummary {
  total: number;
  success: number;
  /** 下发成功率 %，保留一位小数 */
  successRate: number;
  /** 涉及设备数（去重） */
  devices: number;
  retries: number;
}

export interface OperationLogItem {
  id: string;
  /** 所属组织 */
  org: string;
  user: string;
  ip: string;
  /** 操作模块 */
  module: string;
  /** 操作类型 */
  type: string;
  content: string;
  time: string;
}

export interface OperationLogSummary {
  total: number;
  organizations: number;
  users: number;
  modules: number;
}

/** 基础资料管理作业方式 / 作业类型 / 生资类型三页相关类型 */
export interface OperationMethodItem {
  id: string;
  name: string;
  desc: string;
  sort: number;
  creator: string;
  createTime: string;
}

export interface OperationMethodSummary {
  total: number;
  /** 创建人数（去重） */
  creators: number;
  /** 最近创建日期 YYYY-MM-DD，无数据时为 — */
  latestDate: string;
}

export interface JobTypeItem {
  id: string;
  name: string;
  desc: string;
  sort: number;
  creator: string;
  createTime: string;
}

export interface JobTypeSummary {
  total: number;
  /** 创建人数（去重） */
  creators: number;
  /** 最近创建日期 YYYY-MM-DD，无数据时为 — */
  latestDate: string;
}

export interface MaterialTypeItem {
  id: string;
  name: string;
  desc: string;
  sort: number;
  creator: string;
  createTime: string;
}

export interface MaterialTypeSummary {
  total: number;
  /** 创建人数（去重） */
  creators: number;
  /** 最近创建日期 YYYY-MM-DD，无数据时为 — */
  latestDate: string;
}

/** 设备配置升级 / 设备异常监控 / AI预警三页相关类型 */
export interface DeviceConfigUpgradeItem {
  id: string;
  name: string;
  /** 设备类型，如 LORA基站 */
  type: string;
  serial: string;
  version: string;
  serverIp: string;
  port: string;
  lastUpgrader: string;
  lastUpgradeTime: string;
  lastConfigurer: string;
  lastConfigTime: string;
}

export interface DeviceConfigUpgradeSummary {
  total: number;
  /** 设备类型数（去重） */
  types: number;
  /** 当前版本数（去重） */
  versions: number;
  /** 服务器地址:端口组合数（去重） */
  servers: number;
  /** 最近升级日期 YYYY-MM-DD，无数据时为 — */
  latestUpgradeDate: string;
}

export interface AnomalyDeviceItem {
  id: string;
  name: string;
  serial: string;
  /** 上级设备名称 */
  parentName: string;
  location: string;
  lastOnlineTime: string;
  /** 离线时长（小时），0 表示在线 */
  offlineDuration: number;
}

export interface AnomalyDeviceSummary {
  total: number;
  online: number;
  offline: number;
  /** 上级设备数（去重） */
  parents: number;
  /** 最长离线时长（小时） */
  maxOfflineHours: number;
}

export interface AiAlertItem {
  id: string;
  deviceName: string;
  alarmName: string;
  /** 报警类型，如 高于阈值 */
  alarmType: string;
  attribute: string;
  currentValue: string;
  triggerCondition: string;
  alarmTime: string;
  /** 警报状态：警报 / 正常 */
  alarmStatus: string;
  /** 处理状态：待处理 / 已处理 / 误报 */
  processStatus: string;
  processDescription: string;
}

export interface AiAlertSummary {
  total: number;
  /** 警报状态为「警报」的条数 */
  alarming: number;
  /** 待处理条数 */
  pending: number;
  /** 已闭环条数（已处理 + 误报） */
  closed: number;
  /** 涉及设备数（去重） */
  devices: number;
}
