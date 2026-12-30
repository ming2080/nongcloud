import type { TaskTypeItem, TaskTypeSummary } from '../types';

/**
 * 任务管理「任务类型」页的数据源。
 * 原来清单写死在 App.tsx，筛选下拉却是「作业类型1 / 巡检类」等与清单
 * 名称对不上的选项，选任何一项都筛不出数据。这里把清单抽出来，
 * 下拉选项、筛选与汇总全部由清单推导，新增/编辑/删除后自动跟随。
 */

export const INITIAL_TASK_TYPES: TaskTypeItem[] = [
  { id: '1', code: 'TT-20261012-01', name: '智能灌溉作业', desc: '电磁阀轮灌控制、管网压力检测与滴灌管道冲洗', sort: 1, creator: '陈建明', createTime: '2026-10-12 14:30:00' },
  { id: '2', code: 'TT-20261012-02', name: '水肥一体化施肥', desc: '液体有机肥水肥定量配比与精准多阶段灌施', sort: 2, creator: '王海峰', createTime: '2026-10-12 10:15:00' },
  { id: '3', code: 'TT-20261011-01', name: '气象墒情巡检', desc: '传感器数据校准、土壤湿度与农田微气象巡检监测', sort: 3, creator: '钱晓霞', createTime: '2026-10-11 16:20:00' },
  { id: '4', code: 'TT-20261011-02', name: '无人机植保巡查', desc: '多光谱航拍长势评估、病虫害早期预警与NDVI分析', sort: 4, creator: '魏明华', createTime: '2026-10-11 09:45:00' },
  { id: '5', code: 'TT-20261010-01', name: '泵站电气维护', desc: '变频水泵机组巡检、控制柜备用电源与供电线路检测', sort: 5, creator: '刘志强', createTime: '2026-10-10 15:10:00' },
  { id: '6', code: 'TT-20261009-01', name: '温室环控管理', desc: '遮阳网电机、环流风机与高压微雾降温系统例行检修', sort: 6, creator: '周建国', createTime: '2026-10-09 11:30:00' },
  { id: '7', code: 'TT-20261008-01', name: '水质定量检测', desc: '灌溉水源pH值、EC电导率及悬浮物定点采样检测', sort: 7, creator: '郭丽丽', createTime: '2026-10-08 14:00:00' },
  { id: '8', code: 'TT-20261007-01', name: '物联网设备校准', desc: '阀门控制器无线信道排查与传感终端Firmware固件升降级', sort: 8, creator: '张正伟', createTime: '2026-10-07 08:50:00' },
  { id: '9', code: 'TT-20261006-01', name: '土壤EC盐分检测', desc: '全域多点土壤电导率与盐渍化程度速测及改良评估', sort: 9, creator: '林芳', createTime: '2026-10-06 13:20:00' },
  { id: '10', code: 'TT-20261005-01', name: '大棚温室通风排湿', desc: '连栋温室顶窗侧窗联动开启、除湿风机定时与湿度联动', sort: 10, creator: '吴强', createTime: '2026-10-05 09:10:00' },
];

/** 任务类型筛选下拉选项：由当前清单名称推导（去重），带同名条数。 */
export function taskTypeNameOptions(list: TaskTypeItem[]) {
  const counts = new Map<string, number>();
  list.forEach((item) => counts.set(item.name, (counts.get(item.name) ?? 0) + 1));
  return Array.from(counts.entries()).map(([name, count]) => ({
    value: name,
    label: count > 1 ? `${name}（${count} 条）` : name,
  }));
}

/** 按名称关键字与下拉所选名称过滤，并按创建时间倒序。 */
export function filterTaskTypes(list: TaskTypeItem[], keyword: string, selectedName: string): TaskTypeItem[] {
  const kw = keyword.trim();
  return list
    .filter((item) => {
      if (kw && !item.name.includes(kw) && !item.desc.includes(kw) && !item.code.includes(kw)) return false;
      if (selectedName && selectedName !== '全部' && item.name !== selectedName) return false;
      return true;
    })
    .slice()
    .sort((a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime());
}

/** 由（筛选后的）清单汇总条数、创建人数与最近创建日期。 */
export function summarizeTaskTypes(list: TaskTypeItem[]): TaskTypeSummary {
  const latest = list.reduce((acc, item) => (item.createTime > acc ? item.createTime : acc), '');
  return {
    total: list.length,
    creators: new Set(list.map((item) => item.creator)).size,
    latestDate: latest ? latest.slice(0, 10) : '—',
  };
}
