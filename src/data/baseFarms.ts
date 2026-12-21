import type { BaseFarmItem, BaseFarmStats } from '../types';
import {
  countDistinctValues,
  filterCatalogItems,
  mergeCatalogOptions,
  parseLeadingNumber,
} from './baseCatalog';

/**
 * 基础资料管理「园区资料」页的数据源。
 *
 * 清单与园区类型下拉原先都写死在 App.tsx，
 * 新增其它类型的园区后下拉里选不到，面积合计也无从查看。
 * 这里抽出清单与预置类型，选项由预置与清单实际类型合并，
 * 筛选与汇总（总数、命中数、类型数、面积合计）随清单实时联动。
 */

/** 预置园区类型：即使暂无该类型园区也保留在下拉中 */
export const BASE_FARM_PRESET_TYPES = ['露地生态茶园', '种植示范基地', '智能大棚园区', '科研育种中心'];

export const INITIAL_BASE_FARMS: BaseFarmItem[] = [
  { id: '1', code: 'FM001', name: '武夷山生态茶园核心示范区', type: '露地生态茶园', area: '1500 亩', plotsCount: '12 个地块', manager: '黄立新', phone: '138****6688', address: '福建省南平市武夷山市星村镇', createTime: '2026-10-13 09:10:00' },
  { id: '2', code: 'FM002', name: '建瓯多花黄精数字化种植基地', type: '种植示范基地', area: '800 亩', plotsCount: '8 个地块', manager: '陈建明', phone: '139****1122', address: '福建省南平市建瓯市川石乡', createTime: '2026-10-12 15:40:00' },
  { id: '3', code: 'FM003', name: '现代智慧设施温室大棚园区', type: '智能大棚园区', area: '350 亩', plotsCount: '16 个温室', manager: '魏明华', phone: '137****5566', address: '福建省福州市闽侯县竹岐乡', createTime: '2026-10-11 11:20:00' },
  { id: '4', code: 'FM004', name: '闽台农业融合科研育种中心', type: '科研育种中心', area: '200 亩', plotsCount: '6 个试验地', manager: '郭志强', phone: '136****9988', address: '福建省厦门市同安区五显镇', createTime: '2026-10-10 16:15:00' },
];

/** 类型下拉选项：预置类型保底，清单新增类型自动补入。 */
export function baseFarmTypeOptions(farms: BaseFarmItem[]): string[] {
  return mergeCatalogOptions(
    BASE_FARM_PRESET_TYPES,
    farms.map((f) => f.type),
  );
}

/** 按园区名称关键字与类型过滤资料。 */
export function filterBaseFarms(
  farms: BaseFarmItem[],
  keyword: string,
  type: string,
): BaseFarmItem[] {
  return filterCatalogItems(farms, keyword, type, (f) => f.type);
}

/** 由园区清单与筛选结果算出总数、命中数、类型数与面积合计。 */
export function summarizeBaseFarms(
  farms: BaseFarmItem[],
  filtered: BaseFarmItem[],
): BaseFarmStats {
  return {
    total: farms.length,
    filteredCount: filtered.length,
    typeCount: countDistinctValues(farms, (f) => f.type),
    totalAreaMu: farms.reduce((sum, f) => sum + parseLeadingNumber(f.area), 0),
  };
}
