import type { ProjectStatItem, ProjectStatSummary } from '../types';

/**
 * 管理端「项目统计」页的数据源。
 * 原来 10 行项目数据写死在 App.tsx 表格里，筛选下拉只列了 3 个项目、
 * 页头「共 10 个项目」与页脚条数也是手写数字。这里把清单抽出来，
 * 下拉选项、所属区域筛选、关键字过滤与汇总全部由清单推导。
 */

export const PROJECT_STATS: ProjectStatItem[] = [
  { project: '时代玫瑰园', organization: '厦门农业科技集团', area: '福建厦门', devices: 113, onlineDevices: 105, offlineDevices: 8, plots: 8, plotArea: 1532.6, plantingPlans: 22, finishedPlans: 18, unfinishedPlans: 4 },
  { project: '阳光葡萄园', organization: '漳州果业发展有限公司', area: '福建漳州', devices: 98, onlineDevices: 90, offlineDevices: 8, plots: 7, plotArea: 5532.6, plantingPlans: 32, finishedPlans: 26, unfinishedPlans: 6 },
  { project: '绿色火龙果园', organization: '泉州生态农业公司', area: '福建泉州', devices: 85, onlineDevices: 80, offlineDevices: 5, plots: 9, plotArea: 8532.6, plantingPlans: 21, finishedPlans: 16, unfinishedPlans: 5 },
  { project: '寿光高标准蔬菜大棚', organization: '鲁中农业科技有限公司', area: '山东潍坊', devices: 140, onlineDevices: 132, offlineDevices: 8, plots: 12, plotArea: 12400.0, plantingPlans: 45, finishedPlans: 40, unfinishedPlans: 5 },
  { project: '德州现代农业产业园', organization: '齐鲁现代农业股份', area: '山东德州', devices: 115, onlineDevices: 110, offlineDevices: 5, plots: 10, plotArea: 10200.5, plantingPlans: 38, finishedPlans: 33, unfinishedPlans: 5 },
  { project: '安吉白茶核心生态园', organization: '浙茶集团有限公司', area: '浙江湖州', devices: 95, onlineDevices: 90, offlineDevices: 5, plots: 8, plotArea: 7600.0, plantingPlans: 30, finishedPlans: 27, unfinishedPlans: 3 },
  { project: '桐乡杭白菊种植基地', organization: '江南农垦科技', area: '浙江嘉兴', devices: 78, onlineDevices: 72, offlineDevices: 6, plots: 6, plotArea: 6100.0, plantingPlans: 25, finishedPlans: 21, unfinishedPlans: 4 },
  { project: '苏州太湖现代生态农场', organization: '吴中农业开发', area: '江苏苏州', devices: 88, onlineDevices: 84, offlineDevices: 4, plots: 7, plotArea: 7200.0, plantingPlans: 28, finishedPlans: 25, unfinishedPlans: 3 },
  { project: '广州从化荔枝智慧果园', organization: '岭南果业股份有限公司', area: '广东广州', devices: 72, onlineDevices: 68, offlineDevices: 4, plots: 5, plotArea: 5800.0, plantingPlans: 20, finishedPlans: 18, unfinishedPlans: 2 },
  { project: '昆明高原特色花卉基地', organization: '云花产业集团', area: '云南昆明', devices: 105, onlineDevices: 98, offlineDevices: 7, plots: 9, plotArea: 9400.0, plantingPlans: 35, finishedPlans: 30, unfinishedPlans: 5 },
];

/** 所属区域筛选下拉选项：按省份前缀去重，带项目数。 */
export function projectStatAreaOptions(list: ProjectStatItem[]) {
  const counts = new Map<string, number>();
  list.forEach((item) => {
    const province = item.area.slice(0, 2);
    counts.set(province, (counts.get(province) ?? 0) + 1);
  });
  return [...counts.entries()].map(([province, count]) => ({
    value: province,
    label: `${province}（${count} 个项目）`,
  }));
}

/** 按关键字（项目 / 组织 / 区域）与所属省份过滤。 */
export function filterProjectStats(list: ProjectStatItem[], keyword: string, province: string): ProjectStatItem[] {
  const kw = keyword.trim();
  return list.filter((item) => {
    if (province && !item.area.startsWith(province)) return false;
    if (kw && !`${item.project}${item.organization}${item.area}`.includes(kw)) return false;
    return true;
  });
}

/** 由（筛选后的）清单汇总各列合计与设备在线率、计划完成率。 */
export function summarizeProjectStats(list: ProjectStatItem[]): ProjectStatSummary {
  const sum = (pick: (item: ProjectStatItem) => number) => list.reduce((acc, item) => acc + pick(item), 0);
  const devices = sum((i) => i.devices);
  const onlineDevices = sum((i) => i.onlineDevices);
  const plantingPlans = sum((i) => i.plantingPlans);
  const finishedPlans = sum((i) => i.finishedPlans);
  return {
    projects: list.length,
    organizations: new Set(list.map((i) => i.organization)).size,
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
