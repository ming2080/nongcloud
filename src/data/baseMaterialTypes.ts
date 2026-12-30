import type { MaterialTypeItem, MaterialTypeSummary } from '../types';

/**
 * 基础资料管理「生资类型」页的数据源。
 * 原来清单写死在 App.tsx，筛选下拉是与清单对不上的写死选项，
 * 日期条件也不参与过滤。这里把清单抽出来，创建人下拉、关键字与
 * 日期筛选、筛选后汇总全部由清单推导，新增/编辑/删除后自动跟随。
 */

export const INITIAL_MATERIAL_TYPES: MaterialTypeItem[] = [
  { id: '1', name: '水溶性复合肥类', desc: '富含大量元素及中微量元素的高效滴灌水溶肥料', sort: 1, creator: '陈建明', createTime: '2026-10-13 10:30:00' },
  { id: '2', name: '生物杀菌农药', desc: '用于防治中草药根腐病及霜霉病的纯天然生物制剂', sort: 2, creator: '魏明华', createTime: '2026-10-12 15:20:00' },
  { id: '3', name: '有机腐殖酸基质', desc: '用于大棚穴盘育苗及多花黄精种植的优质改良基质', sort: 3, creator: '黄立新', createTime: '2026-10-12 09:10:00' },
  { id: '4', name: '植物生长调节剂', desc: '促进根系发育与抗旱保苗的天然芸苔素内酯', sort: 4, creator: '张建国', createTime: '2026-10-11 14:00:00' },
  { id: '5', name: '农用降解地膜', desc: '环保可自然降解的多花黄精覆膜种植专用聚乳酸地膜', sort: 5, creator: '郭志强', createTime: '2026-10-10 16:45:00' },
  { id: '6', name: '中草药优质种子', desc: '多花黄精三年生繁育壮苗与脱毒核心种薯原种', sort: 6, creator: '许玲霞', createTime: '2026-10-09 11:20:00' },
  { id: '7', name: '微滴灌管配件', desc: '压力补偿式滴头、PE主管及过滤器反冲洗阀门组件', sort: 7, creator: '王海峰', createTime: '2026-10-08 08:50:00' },
  { id: '8', name: '缓释控释肥料', desc: '长效控释氮磷钾复合肥，满足中药材全周期养分需求', sort: 8, creator: '林晓东', createTime: '2026-10-07 14:15:00' },
  { id: '9', name: '杀虫灯诱虫剂', desc: '太阳能频振式杀虫灯专用高效引诱剂及粘虫板', sort: 9, creator: '刘桂英', createTime: '2026-10-06 10:20:00' },
  { id: '10', name: '土壤酸碱度调节剂', desc: '改良红壤酸碱度与活化土壤微生物菌群专用调理剂', sort: 10, creator: '郑志强', createTime: '2026-10-05 16:00:00' },
];

/** 创建人筛选下拉选项：由当前清单创建人推导（去重），带同名条数。 */
export function materialTypeCreatorOptions(list: MaterialTypeItem[]) {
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
export function filterMaterialTypes(
  list: MaterialTypeItem[],
  keyword: string,
  creator: string,
  dateInput: string,
): MaterialTypeItem[] {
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
export function summarizeMaterialTypes(list: MaterialTypeItem[]): MaterialTypeSummary {
  const latest = list.reduce((acc, item) => (item.createTime > acc ? item.createTime : acc), '');
  return {
    total: list.length,
    creators: new Set(list.map((item) => item.creator)).size,
    latestDate: latest ? latest.slice(0, 10) : '—',
  };
}
