import type { RegionStatItem, RegionStatSummary } from '../types';

/**
 * 管理端「区域统计」页的数据源。
 * 原来 10 行省份数据写死在 App.tsx 表格里，筛选下拉只列了 5 个省、
 * 页头「共 10 个省份区域」与页脚条数也是手写数字，增减一行要改四处。
 * 这里把清单抽出来，下拉选项、筛选与汇总全部由清单推导。
 */

export const REGION_STATS: RegionStatItem[] = [
  { region: '福建省', projects: 110, enabledProjects: 102, disabledProjects: 8, devices: 867, onlineDevices: 832, offlineDevices: 35, plots: 308, plotArea: 89532.6, plantingPlans: 221, finishedPlans: 201, unfinishedPlans: 20 },
  { region: '山东省', projects: 85, enabledProjects: 78, disabledProjects: 7, devices: 620, onlineDevices: 595, offlineDevices: 25, plots: 210, plotArea: 65420.4, plantingPlans: 160, finishedPlans: 145, unfinishedPlans: 15 },
  { region: '浙江省', projects: 64, enabledProjects: 60, disabledProjects: 4, devices: 510, onlineDevices: 488, offlineDevices: 22, plots: 180, plotArea: 52310.8, plantingPlans: 135, finishedPlans: 120, unfinishedPlans: 15 },
  { region: '江苏省', projects: 48, enabledProjects: 45, disabledProjects: 3, devices: 420, onlineDevices: 402, offlineDevices: 18, plots: 150, plotArea: 41200.5, plantingPlans: 110, finishedPlans: 98, unfinishedPlans: 12 },
  { region: '广东省', projects: 35, enabledProjects: 32, disabledProjects: 3, devices: 310, onlineDevices: 298, offlineDevices: 12, plots: 110, plotArea: 30120.0, plantingPlans: 85, finishedPlans: 75, unfinishedPlans: 10 },
  { region: '安徽省', projects: 29, enabledProjects: 27, disabledProjects: 2, devices: 260, onlineDevices: 245, offlineDevices: 15, plots: 95, plotArea: 25400.0, plantingPlans: 70, finishedPlans: 62, unfinishedPlans: 8 },
  { region: '四川省', projects: 26, enabledProjects: 24, disabledProjects: 2, devices: 230, onlineDevices: 215, offlineDevices: 15, plots: 85, plotArea: 22800.5, plantingPlans: 60, finishedPlans: 52, unfinishedPlans: 8 },
  { region: '云南省', projects: 22, enabledProjects: 20, disabledProjects: 2, devices: 190, onlineDevices: 178, offlineDevices: 12, plots: 70, plotArea: 19500.0, plantingPlans: 50, finishedPlans: 43, unfinishedPlans: 7 },
  { region: '河南省', projects: 18, enabledProjects: 16, disabledProjects: 2, devices: 150, onlineDevices: 140, offlineDevices: 10, plots: 60, plotArea: 16200.0, plantingPlans: 40, finishedPlans: 35, unfinishedPlans: 5 },
  { region: '广西壮族自治区', projects: 15, enabledProjects: 14, disabledProjects: 1, devices: 120, onlineDevices: 112, offlineDevices: 8, plots: 50, plotArea: 13400.0, plantingPlans: 32, finishedPlans: 28, unfinishedPlans: 4 },
];

/** 区域筛选下拉选项：由清单区域名推导，带项目数。 */
export function regionStatOptions(list: RegionStatItem[]) {
  return list.map((item) => ({ value: item.region, label: `${item.region}（${item.projects} 个项目）` }));
}

/** 按关键字与所选区域过滤。 */
export function filterRegionStats(list: RegionStatItem[], keyword: string, region: string): RegionStatItem[] {
  const kw = keyword.trim();
  return list.filter((item) => {
    if (region && item.region !== region) return false;
    if (kw && !item.region.includes(kw)) return false;
    return true;
  });
}

/** 由（筛选后的）清单汇总各列合计与设备在线率、计划完成率。 */
export function summarizeRegionStats(list: RegionStatItem[]): RegionStatSummary {
  const sum = (pick: (item: RegionStatItem) => number) => list.reduce((acc, item) => acc + pick(item), 0);
  const devices = sum((i) => i.devices);
  const onlineDevices = sum((i) => i.onlineDevices);
  const plantingPlans = sum((i) => i.plantingPlans);
  const finishedPlans = sum((i) => i.finishedPlans);
  return {
    regions: list.length,
    projects: sum((i) => i.projects),
    enabledProjects: sum((i) => i.enabledProjects),
    devices,
    onlineDevices,
    onlineRate: devices ? Math.round((onlineDevices / devices) * 1000) / 10 : 0,
    plots: sum((i) => i.plots),
    plotArea: Math.round(sum((i) => i.plotArea) * 10) / 10,
    plantingPlans,
    finishedPlans,
    planRate: plantingPlans ? Math.round((finishedPlans / plantingPlans) * 1000) / 10 : 0,
  };
}
