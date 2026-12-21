import type { BaseInputItem, BaseInputStats } from '../types';
import {
  countDistinctValues,
  filterCatalogItems,
  mergeCatalogOptions,
} from './baseCatalog';

/**
 * 基础资料管理「农资品类」页的数据源。
 *
 * 清单与农资分类下拉原先都写死在 App.tsx，
 * 新增其它分类的农资后下拉里选不到、也筛不出来。
 * 这里抽出清单与预置分类，选项由预置与清单实际分类合并，
 * 筛选与汇总（总数、命中数、分类数、负责人人数）随清单实时联动。
 */

/** 预置农资分类：即使暂无该分类品类也保留在下拉中 */
export const BASE_INPUT_PRESET_CATEGORIES = ['水溶性复合肥', '生物杀菌剂', '有机基质/土壤改良', '调节剂/营养液'];

export const INITIAL_BASE_INPUTS: BaseInputItem[] = [
  { id: '1', code: 'INP001', name: '高纯度三元水溶复合肥 (20-20-20)', category: '水溶性复合肥', spec: '25kg/袋', unit: '袋', shelfLife: '36 个月', safeDays: '7 天', manager: '钱晓霞', createTime: '2026-10-13 14:00:00' },
  { id: '2', code: 'INP002', name: '枯草芽孢杆菌生物高效杀菌剂', category: '生物杀菌剂', spec: '500ml/瓶', unit: '瓶', shelfLife: '24 个月', safeDays: '3 天', manager: '郭海涛', createTime: '2026-10-12 10:30:00' },
  { id: '3', code: 'INP003', name: '矿物源高活性黄腐酸钾', category: '有机基质/土壤改良', spec: '10kg/包', unit: '包', shelfLife: '36 个月', safeDays: '0 天', manager: '许伟国', createTime: '2026-10-11 17:20:00' },
  { id: '4', code: 'INP004', name: '阳光玫瑰专用微量元素叶面营养液', category: '调节剂/营养液', spec: '1000ml/瓶', unit: '瓶', shelfLife: '24 个月', safeDays: '5 天', manager: '张国华', createTime: '2026-10-10 13:10:00' },
];

/** 分类下拉选项：预置分类保底，清单新增分类自动补入。 */
export function baseInputCategoryOptions(inputs: BaseInputItem[]): string[] {
  return mergeCatalogOptions(
    BASE_INPUT_PRESET_CATEGORIES,
    inputs.map((i) => i.category),
  );
}

/** 按农资名称关键字与分类过滤品类。 */
export function filterBaseInputs(
  inputs: BaseInputItem[],
  keyword: string,
  category: string,
): BaseInputItem[] {
  return filterCatalogItems(inputs, keyword, category, (i) => i.category);
}

/** 由农资清单与筛选结果算出总数、命中数、分类数与负责人人数。 */
export function summarizeBaseInputs(
  inputs: BaseInputItem[],
  filtered: BaseInputItem[],
): BaseInputStats {
  return {
    total: inputs.length,
    filteredCount: filtered.length,
    categoryCount: countDistinctValues(inputs, (i) => i.category),
    managerCount: countDistinctValues(inputs, (i) => i.manager),
  };
}
