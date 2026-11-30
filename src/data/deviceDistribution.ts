import type {
  DeviceTypeDistributionItem,
  DeviceTypeDistributionRow,
  DeviceTypeDistributionStats,
  WaterTrendMonth,
  WaterTrendStats,
} from '../types';

/**
 * 设备类型分布与用水趋势的数据源。
 *
 * 原来同一份分布数据写死在 App.tsx 里四处：管理端大屏的
 * 「设备类型分布」手写四行（台数 5 / 178 / 7 / 10 与占比条宽度
 * 15% / 89% / 25% / 35% 各写一份，宽度还不是按台数算的）、
 * 同页「设备类型占比」的行内数组（台数与占比 89.0 / 5.0 /
 * 3.5 / 2.5 又写一份）、两处面板标题上的「200台」与
 * 「4类·共200台」「总容量: 200/200」，以及用水趋势柱状图的
 * waterTrendData；增减一个类型或改一个月用水量要同步改五处，
 * 数字很容易对不上。这里把分布与月度用水量抽出来，三处分布
 * 面板的总数、类数、台数与占比、两处趋势图的累计与峰值月份
 * 全部由这份数据实时算出。
 */

export const DEVICE_TYPE_DISTRIBUTION: DeviceTypeDistributionItem[] = [
  { name: '物联网基站', value: 5, color: '#3b82f6', icon: '📦', badge: 'LoRa骨干', dotClass: 'bg-sky-500', barBg: 'bg-sky-50', textClass: 'text-sky-700' },
  { name: '物联网灌溉控制器', value: 178, color: '#10b981', icon: '📦', badge: '核心执行端', dotClass: 'bg-emerald-500', barBg: 'bg-emerald-50', textClass: 'text-emerald-700' },
  { name: '物联网转换网关', value: 7, color: '#f59e0b', icon: '📦', badge: '协议汇聚', dotClass: 'bg-amber-500', barBg: 'bg-amber-50', textClass: 'text-amber-700' },
  { name: '视频监控设备', value: 10, color: '#8b5cf6', icon: '📹', badge: '图像视讯', dotClass: 'bg-purple-500', barBg: 'bg-purple-50', textClass: 'text-purple-700' },
];

export const WATER_TREND: WaterTrendMonth[] = [
  { month: '06月', water1: 120, water2: 80 },
  { month: '07月', water1: 360, water2: 150 },
  { month: '08月', water1: 220, water2: 190 },
  { month: '09月', water1: 280, water2: 240 },
  { month: '10月', water1: 260, water2: 210 },
  { month: '11月', water1: 330, water2: 280 },
  { month: '12月', water1: 250, water2: 230 },
];

/** 由分布数据算出设备总数、类型种数与按台数降序的占比行。 */
export function summarizeDeviceDistribution(
  distribution: DeviceTypeDistributionItem[],
): DeviceTypeDistributionStats {
  const total = distribution.reduce((sum, item) => sum + item.value, 0);
  const rows: DeviceTypeDistributionRow[] = [...distribution]
    .sort((a, b) => b.value - a.value)
    .map((item) => ({
      ...item,
      pct: total === 0 ? 0 : Math.round((item.value / total) * 1000) / 10,
    }));
  return { total, categoryCount: distribution.length, rows };
}

/** 由月度用水量算出两表累计与用水峰值月份。 */
export function summarizeWaterTrend(trend: WaterTrendMonth[]): WaterTrendStats {
  const totalWater1 = trend.reduce((sum, item) => sum + item.water1, 0);
  const totalWater2 = trend.reduce((sum, item) => sum + item.water2, 0);
  let peakMonth = '';
  let peakTotal = 0;
  for (const item of trend) {
    const monthTotal = item.water1 + item.water2;
    if (monthTotal > peakTotal) {
      peakTotal = monthTotal;
      peakMonth = item.month;
    }
  }
  return { totalWater1, totalWater2, peakMonth, peakTotal };
}
