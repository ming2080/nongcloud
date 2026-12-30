import type { JobTypeItem, JobTypeSummary } from '../types';

/**
 * 基础资料管理「作业类型」页的数据源。
 * 原来清单写死在 App.tsx，筛选下拉是与清单对不上的写死选项，
 * 日期条件也不参与过滤。这里把清单抽出来，创建人下拉、关键字与
 * 日期筛选、筛选后汇总全部由清单推导，新增/编辑/删除后自动跟随。
 */

export const INITIAL_JOB_TYPES: JobTypeItem[] = [
  { id: '1', name: '水肥一体化灌溉作业', desc: '根据土壤湿度传感器自动开启首部变频泵及电磁阀施肥浇水', sort: 1, creator: '陈建明', createTime: '2026-10-13 11:00:00' },
  { id: '2', name: '智能化植保喷淋', desc: '连栋温室顶喷及杀虫灯物理与生物防治植保作业', sort: 2, creator: '魏明华', createTime: '2026-10-12 14:30:00' },
  { id: '3', name: '大棚温湿度调控', desc: '电动卷膜机开闭与外遮阳网收拢释放通风降温作业', sort: 3, creator: '黄立新', createTime: '2026-10-11 09:20:00' },
  { id: '4', name: '土壤深翻与旋耕整地', desc: '多花黄精种植基地底肥施入与旋耕机起垄作业', sort: 4, creator: '张建国', createTime: '2026-10-10 16:10:00' },
  { id: '5', name: '中耕除草与培土', desc: '人工结合机械化中耕松土与根系培土追肥作业', sort: 5, creator: '郭志强', createTime: '2026-10-09 10:00:00' },
  { id: '6', name: '采收与分级包装', desc: '中药材成熟期人工采挖、分拣清洗与包装入库作业', sort: 6, creator: '许玲霞', createTime: '2026-10-08 08:30:00' },
  { id: '7', name: '滴灌系统反冲洗与维护', desc: '定期对首部网式过滤器及田间滴灌管网进行反冲洗保养', sort: 7, creator: '王海峰', createTime: '2026-10-07 15:40:00' },
  { id: '8', name: '农田气象监测设备巡检', desc: '对物联网自动气象站传感器及太阳能供电系统日常巡检', sort: 8, creator: '林晓东', createTime: '2026-10-06 09:10:00' },
  { id: '9', name: '智能大棚补光灯控制', desc: '阴雨天及育苗期智能LED补光灯自动开关与光照调节', sort: 9, creator: '刘桂英', createTime: '2026-10-05 16:20:00' },
  { id: '10', name: '有机肥深施与翻压', desc: '基地土壤改良阶段腐熟农家有机肥均匀撒施与深翻作业', sort: 10, creator: '郑志强', createTime: '2026-10-04 11:00:00' },
];

/** 创建人筛选下拉选项：由当前清单创建人推导（去重），带同名条数。 */
export function jobTypeCreatorOptions(list: JobTypeItem[]) {
  const counts = new Map<string, number>();
  list.forEach((item) => counts.set(item.creator, (counts.get(item.creator) ?? 0) + 1));
  return Array.from(counts.entries()).map(([creator, count]) => ({
    value: creator,
    label: count > 1 ? `${creator}（${count} 条）` : creator,
  }));
}

/**
 * 按名称/描述关键字、创建人与创建日期过滤，并按创建时间倒序。
 * 日期输入可为单日（YYYY-MM-DD）或区间（起止两个日期），
 * 单日只保留当天创建的，区间保留起止日之间（含两端）创建的。
 */
export function filterJobTypes(
  list: JobTypeItem[],
  keyword: string,
  creator: string,
  dateInput: string,
): JobTypeItem[] {
  const kw = keyword.trim();
  const dates = dateInput.match(/\d{4}-\d{2}-\d{2}/g) ?? [];
  const startDate = dates[0];
  const endDate = dates[1] ?? dates[0];
  return list
    .filter((item) => {
      if (kw && !item.name.includes(kw) && !item.desc.includes(kw)) return false;
      if (creator && creator !== '全部' && item.creator !== creator) return false;
      const day = item.createTime.slice(0, 10);
      if (startDate && (day < startDate || day > endDate)) return false;
      return true;
    })
    .slice()
    .sort((a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime());
}

/** 由（筛选后的）清单汇总条数、创建人数与最近创建日期。 */
export function summarizeJobTypes(list: JobTypeItem[]): JobTypeSummary {
  const latest = list.reduce((acc, item) => (item.createTime > acc ? item.createTime : acc), '');
  return {
    total: list.length,
    creators: new Set(list.map((item) => item.creator)).size,
    latestDate: latest ? latest.slice(0, 10) : '—',
  };
}
