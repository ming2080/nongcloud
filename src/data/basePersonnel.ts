import type { BasePersonnelItem, BasePersonnelStats } from '../types';
import {
  countDistinctValues,
  filterCatalogItems,
  mergeCatalogOptions,
} from './baseCatalog';

/**
 * 基础资料管理「人员档案」页的数据源。
 *
 * 清单与部门下拉原先都写死在 App.tsx，
 * 新增其它部门的人员后下拉里选不到、也筛不出来。
 * 这里抽出清单与预置部门，选项由预置与清单实际部门合并，
 * 筛选与汇总（总数、命中数、部门数、在职人数）随清单实时联动。
 */

/** 预置部门：即使暂无该部门人员也保留在下拉中 */
export const BASE_PERSONNEL_PRESET_DEPTS = ['农艺技术部', '示范基地管理部', '物联网运维部', '智能温室作业队'];

export const INITIAL_BASE_PERSONNEL: BasePersonnelItem[] = [
  { id: '1', empCode: 'EMP001', name: '陈建明', gender: '男', dept: '农艺技术部', post: '首席农艺专家', phone: '139****1122', area: '多花黄精1号地块、2号地块', status: '在职', createTime: '2026-10-13 08:30:00' },
  { id: '2', empCode: 'EMP002', name: '黄立新', gender: '男', dept: '示范基地管理部', post: '园区生产主管', phone: '138****6688', area: '武夷山大红袍茶园核心区', status: '在职', createTime: '2026-10-12 11:00:00' },
  { id: '3', empCode: 'EMP003', name: '魏明华', gender: '男', dept: '物联网运维部', post: '硬件智控工程师', phone: '137****5566', area: '全园区传感器与网关终端', status: '在职', createTime: '2026-10-11 09:15:00' },
  { id: '4', empCode: 'EMP004', name: '郭志强', gender: '男', dept: '智能温室作业队', post: '设施温室组长', phone: '136****9988', area: '现代蔬菜示范园1-4号棚', status: '在职', createTime: '2026-10-10 14:20:00' },
  { id: '5', empCode: 'EMP005', name: '许玲霞', gender: '女', dept: '农艺技术部', post: '植物保护研究员', phone: '150****6623', area: '苗木组培与病虫害防控区', status: '在职', createTime: '2026-10-09 16:05:00' },
];

/** 部门下拉选项：预置部门保底，清单新增部门自动补入。 */
export function basePersonnelDeptOptions(personnel: BasePersonnelItem[]): string[] {
  return mergeCatalogOptions(
    BASE_PERSONNEL_PRESET_DEPTS,
    personnel.map((p) => p.dept),
  );
}

/** 按人员姓名关键字与部门过滤档案。 */
export function filterBasePersonnel(
  personnel: BasePersonnelItem[],
  keyword: string,
  dept: string,
): BasePersonnelItem[] {
  return filterCatalogItems(personnel, keyword, dept, (p) => p.dept);
}

/** 由人员清单与筛选结果算出总数、命中数、部门数与在职人数。 */
export function summarizeBasePersonnel(
  personnel: BasePersonnelItem[],
  filtered: BasePersonnelItem[],
): BasePersonnelStats {
  return {
    total: personnel.length,
    filteredCount: filtered.length,
    deptCount: countDistinctValues(personnel, (p) => p.dept),
    activeCount: personnel.filter((p) => p.status === '在职').length,
  };
}
