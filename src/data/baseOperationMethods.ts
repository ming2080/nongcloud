import type { OperationMethodItem, OperationMethodSummary } from '../types';

/**
 * 基础资料管理「作业方式」页的数据源。
 * 原来清单写死在 App.tsx，筛选下拉是与清单对不上的写死选项，
 * 日期条件也不参与过滤。这里把清单抽出来，创建人下拉、关键字与
 * 日期筛选、筛选后汇总全部由清单推导，新增/编辑/删除后自动跟随。
 */

export const INITIAL_OPERATION_METHODS: OperationMethodItem[] = [
  { id: '1', name: '水肥一体化首部加压滴灌', desc: '利用首部变频加压泵与文丘里施肥器通过PE管网精准滴灌', sort: 1, creator: '陈建明', createTime: '2026-10-13 11:30:00' },
  { id: '2', name: '物联网微喷灌自动化', desc: '通过地块温湿度传感器联动电磁阀进行定时定量微喷灌', sort: 2, creator: '魏明华', createTime: '2026-10-12 15:00:00' },
  { id: '3', name: '植保无人机飞防作业', desc: '使用多旋翼植保无人机对连栋大棚及露天基地高效喷洒叶面肥', sort: 3, creator: '黄立新', createTime: '2026-10-12 10:10:00' },
  { id: '4', name: '旋耕机起垄深翻整地', desc: '采用四轮拖拉机搭载旋耕犁进行基地土壤深翻与标准化起垄', sort: 4, creator: '张建国', createTime: '2026-10-11 16:20:00' },
  { id: '5', name: '人工精细中耕除草', desc: '组织劳动力针对中草药幼苗期行间杂草进行人工锄草与松土培土', sort: 5, creator: '郭志强', createTime: '2026-10-10 14:00:00' },
  { id: '6', name: '大棚电动卷膜通风', desc: '根据气象监控数据自动或远程遥控电动卷膜机收放卷帘通风', sort: 6, creator: '许玲霞', createTime: '2026-10-09 09:30:00' },
  { id: '7', name: '太阳能频振式诱控', desc: '利用太阳能频振式杀虫灯与性诱剂对鳞翅目害虫物理绿色防控', sort: 7, creator: '王海峰', createTime: '2026-10-08 16:00:00' },
  { id: '8', name: '滴灌管道反冲洗保养', desc: '定期打开末端冲洗阀对PE滴灌主管及毛管沉淀杂质进行高压冲洗', sort: 8, creator: '林晓东', createTime: '2026-10-07 11:15:00' },
  { id: '9', name: '中草药成熟期人工采挖', desc: '三年生多花黄精标准化人工采挖、去泥分级与转运筐装载作业', sort: 9, creator: '刘桂英', createTime: '2026-10-06 08:45:00' },
  { id: '10', name: '腐熟有机肥撒施翻压', desc: '采用有机肥抛撒机结合人工均匀撒施后旋耕机翻压入土改良', sort: 10, creator: '郑志强', createTime: '2026-10-05 15:30:00' },
];

/** 创建人筛选下拉选项：由当前清单创建人推导（去重），带同名条数。 */
export function operationMethodCreatorOptions(list: OperationMethodItem[]) {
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
export function filterOperationMethods(
  list: OperationMethodItem[],
  keyword: string,
  creator: string,
  dateInput: string,
): OperationMethodItem[] {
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
export function summarizeOperationMethods(list: OperationMethodItem[]): OperationMethodSummary {
  const latest = list.reduce((acc, item) => (item.createTime > acc ? item.createTime : acc), '');
  return {
    total: list.length,
    creators: new Set(list.map((item) => item.creator)).size,
    latestDate: latest ? latest.slice(0, 10) : '—',
  };
}
