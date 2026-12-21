/**
 * 基础资料四页共用的筛选与汇总工具。
 *
 * 作物档案、园区资料、农资品类、人员档案四页原来各自在 App.tsx 里
 * 写死下拉选项、内联过滤条件，新增一条新分类的记录后下拉里选不到，
 * 筛选后也看不出命中多少。这里把「全部」口径、选项合并、名称加分组
 * 双条件过滤与去重计数收敛到一处，四页共用同一套规则：
 * 预置选项保底保留，清单里出现的新分组自动补进下拉；
 * 名称按包含匹配，分组选「全部」时不限制。
 */

/** 分组下拉的「不限制」选项文案，四页统一 */
export const BASE_CATALOG_ALL = '全部';

/** 合并预置选项与清单实际出现的分组，去重并保持预置顺序在前。 */
export function mergeCatalogOptions(
  preset: string[],
  actual: string[],
): string[] {
  const merged = [...preset];
  for (const value of actual) {
    if (value && !merged.includes(value)) merged.push(value);
  }
  return merged;
}

/** 按名称关键字与分组双条件过滤，关键字为空、分组为「全部」时不限制。 */
export function filterCatalogItems<T extends { name: string }>(
  items: T[],
  keyword: string,
  group: string,
  groupOf: (item: T) => string,
): T[] {
  const trimmed = keyword.trim();
  return items.filter((item) => {
    if (trimmed && !item.name.includes(trimmed)) return false;
    if (group !== BASE_CATALOG_ALL && groupOf(item) !== group) return false;
    return true;
  });
}

/** 统计清单中某个字段的去重个数，空值不计。 */
export function countDistinctValues<T>(
  items: T[],
  valueOf: (item: T) => string,
): number {
  return new Set(items.map(valueOf).filter(Boolean)).size;
}

/** 从「1500 亩」这类展示文案里解析首个数字，解析不到按 0 计。 */
export function parseLeadingNumber(text: string): number {
  const matched = text.replace(/,/g, '').match(/[\d.]+/);
  return matched ? Number(matched[0]) || 0 : 0;
}
