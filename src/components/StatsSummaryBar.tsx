import React from 'react';
import type { StatsSummaryEntry } from '../types';

/**
 * 统计报表页共用的筛选后汇总条：区域统计与项目统计两页共用，
 * 条目由各页数据模块的 summarize 函数推导后传入，随筛选联动。
 */
export function StatsSummaryBar({ entries }: { entries: StatsSummaryEntry[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 rounded border border-slate-100 bg-[#fafafa] px-3 py-2 text-xs text-slate-500">
      {entries.map((entry) => (
        <span key={entry.label}>
          {entry.label}{' '}
          <span className={`font-mono font-medium ${entry.tone ?? 'text-slate-700'}`}>{entry.value}</span>
        </span>
      ))}
    </div>
  );
}
