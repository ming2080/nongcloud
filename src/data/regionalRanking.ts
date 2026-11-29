import type {
  RegionalRankingItem,
  RegionalRankingRow,
  RegionalRankingStats,
} from '../types';

/**
 * 大屏右侧「区域项目排行」面板的数据源。
 *
 * 原来榜单写死在 App.tsx 里三处：一段从未被渲染的 regionalRanking
 * 常量（带手写渐变与占比宽度）、三张前三名卡片、以及 4–10 名网格
 * 里手写的名次与计数；网格末尾的「合计 704」与榜单 10 项之和
 * 800 也对不上，增减一个区域要同步改四处。这里把榜单抽出来，
 * 前三名、4–10 名名次与合计项数全部由榜单实时算出。
 */

export const REGIONAL_RANKING: RegionalRankingItem[] = [
  { name: '福建', count: 182 },
  { name: '江西', count: 154 },
  { name: '广东', count: 101 },
  { name: '湖南', count: 96 },
  { name: '山东', count: 83 },
  { name: '安徽', count: 68 },
  { name: '湖北', count: 42 },
  { name: '北京', count: 35 },
  { name: '四川', count: 23 },
  { name: '上海', count: 16 },
];

/** 第 4–10 名计数文字颜色，按名次顺序取。 */
const RANK_TEXT_COLORS = [
  'text-rose-300',
  'text-amber-300',
  'text-orange-300',
  'text-cyan-300',
  'text-purple-300',
  'text-red-300',
  'text-emerald-300',
];

/** 由榜单算出合计项数、前三名与第 4–10 名（含名次与计数颜色）。 */
export function summarizeRegionalRanking(
  ranking: RegionalRankingItem[],
): RegionalRankingStats {
  const sorted = [...ranking].sort((a, b) => b.count - a.count);
  const total = sorted.reduce((sum, item) => sum + item.count, 0);
  const top = sorted.slice(0, 3);
  const rest: RegionalRankingRow[] = sorted.slice(3).map((item, index) => ({
    rank: String(index + 4).padStart(2, '0'),
    name: item.name,
    count: item.count,
    color: RANK_TEXT_COLORS[index] ?? 'text-slate-300',
  }));
  return { total, top, rest };
}
