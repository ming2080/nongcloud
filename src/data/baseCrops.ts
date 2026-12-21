import type { BaseCropItem, BaseCropStats } from '../types';
import {
  countDistinctValues,
  filterCatalogItems,
  mergeCatalogOptions,
} from './baseCatalog';

/**
 * 基础资料管理「作物档案」页的数据源。
 *
 * 清单原先写死在 App.tsx，分类下拉也是写死的五项，
 * 新增其它分类的作物后下拉里选不到、也筛不出来。
 * 这里抽出清单与预置分类，选项由预置与清单实际分类合并，
 * 筛选与汇总（总数、命中数、分类数、负责人人数）随清单实时联动。
 */

/** 预置作物分类：即使暂无该分类档案也保留在下拉中 */
export const BASE_CROP_PRESET_CATEGORIES = ['中药材', '茶叶', '水果', '蔬菜', '粮油'];

export const INITIAL_BASE_CROPS: BaseCropItem[] = [
  { id: '1', code: 'CR001', name: '多花黄精', category: '中药材', tempRange: '15 - 28 ℃', humidityRange: '60% - 80%', growthDays: '1095 天', manager: '陈建明', createTime: '2026-10-13 11:20:00' },
  { id: '2', code: 'CR002', name: '武夷大红袍', category: '茶叶', tempRange: '18 - 25 ℃', humidityRange: '55% - 75%', growthDays: '365 天', manager: '黄立新', createTime: '2026-10-12 16:30:10' },
  { id: '3', code: 'CR003', name: '阳光玫瑰葡萄', category: '水果', tempRange: '20 - 32 ℃', humidityRange: '50% - 70%', growthDays: '150 天', manager: '张建国', createTime: '2026-10-12 09:15:00' },
  { id: '4', code: 'CR004', name: '铁皮石斛', category: '中药材', tempRange: '15 - 26 ℃', humidityRange: '70% - 85%', growthDays: '730 天', manager: '魏明华', createTime: '2026-10-11 14:10:25' },
  { id: '5', code: 'CR005', name: '连栋大棚草莓', category: '水果', tempRange: '15 - 25 ℃', humidityRange: '60% - 75%', growthDays: '120 天', manager: '刘晓梅', createTime: '2026-10-10 10:45:00' },
];

/** 分类下拉选项：预置分类保底，清单新增分类自动补入。 */
export function baseCropCategoryOptions(crops: BaseCropItem[]): string[] {
  return mergeCatalogOptions(
    BASE_CROP_PRESET_CATEGORIES,
    crops.map((c) => c.category),
  );
}

/** 按作物名称关键字与分类过滤档案。 */
export function filterBaseCrops(
  crops: BaseCropItem[],
  keyword: string,
  category: string,
): BaseCropItem[] {
  return filterCatalogItems(crops, keyword, category, (c) => c.category);
}

/** 由作物清单与筛选结果算出总数、命中数、分类数与负责人人数。 */
export function summarizeBaseCrops(
  crops: BaseCropItem[],
  filtered: BaseCropItem[],
): BaseCropStats {
  return {
    total: crops.length,
    filteredCount: filtered.length,
    categoryCount: countDistinctValues(crops, (c) => c.category),
    managerCount: countDistinctValues(crops, (c) => c.manager),
  };
}
