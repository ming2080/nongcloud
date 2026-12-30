import type { OperationLogItem, OperationLogSummary } from '../types';

/**
 * 日志管理「操作日志」页的数据源。
 * 原来清单写死在 App.tsx，操作模块下拉漏了清单里的「系统管理」。
 * 这里把清单抽出来，下拉选项、筛选与汇总全部由清单推导。
 */

export const INITIAL_OPERATION_LOGS: OperationLogItem[] = [
  { id: '1', org: '福建武夷山智慧农业科技股份有限公司', user: 'admin', ip: '192.168.1.103', module: '系统管理', type: '登录', content: 'admin超级管理员登录控制台主站', time: '2026-10-13 08:45:12' },
  { id: '2', org: '武夷山多花黄精中药材示范基地', user: 'chenjianming', ip: '192.168.1.108', module: '智能灌溉', type: '修改', content: 'chenjianming调整黄精1号地块轮灌组电磁阀水压平衡策略', time: '2026-10-12 16:30:00' },
  { id: '3', org: '邵武高标准数字农田物联网中心', user: 'wanghaifeng', ip: '192.168.1.112', module: '任务管理', type: '下发', content: 'wanghaifeng下发气象墒情巡检与传感器数据校准作业', time: '2026-10-12 14:15:22' },
  { id: '4', org: '泉州阳光玫瑰葡萄现代园区', user: 'zhangsan', ip: '192.168.1.105', module: '登录', type: '登录', content: 'zhangsan登录智能农事移动APP端', time: '2026-10-12 10:20:00' },
  { id: '5', org: '福建武夷山智慧农业科技股份有限公司', user: 'qianxiaoxia', ip: '192.168.1.115', module: '生产管理', type: '新增', content: 'qianxiaoxia录入新到货高纯度氨基酸水溶肥生资数据', time: '2026-10-11 15:40:10' },
  { id: '6', org: '武夷山多花黄精中药材示范基地', user: 'weiminghua', ip: '192.168.1.120', module: '设备管理', type: '配置', content: 'weiminghua配置4G/LoRa双模网关Firmware升级包', time: '2026-10-11 11:10:00' },
  { id: '7', org: '邵武高标准数字农田物联网中心', user: 'liuzhiqiang', ip: '192.168.1.118', module: '智能灌溉', type: '下发', content: 'liuzhiqiang下发2号温室大棚高压微雾降温联动指令', time: '2026-10-10 16:25:30' },
  { id: '8', org: '福建武夷山智慧农业科技股份有限公司', user: 'guolili', ip: '192.168.1.125', module: '地图管理', type: '修改', content: 'guolili调整忠仑公园电子围栏区域地理坐标系', time: '2026-10-10 09:30:00' },
  { id: '9', org: '泉州阳光玫瑰葡萄现代园区', user: 'zhangzhengwei', ip: '192.168.1.130', module: '设备管理', type: '新增', content: 'zhangzhengwei绑定新激活的土壤多深度墒情传感器#08', time: '2026-10-09 14:00:15' },
  { id: '10', org: '武夷山多花黄精中药材示范基地', user: 'huanglixin', ip: '192.168.1.132', module: '任务管理', type: '验收', content: 'huanglixin完成大红袍茶园水肥管网压力测试任务验收', time: '2026-10-08 10:15:00' },
];

/** 操作模块筛选下拉选项：由清单模块推导（去重），带条数。 */
export function operationModuleOptions(list: OperationLogItem[]) {
  const counts = new Map<string, number>();
  list.forEach((item) => counts.set(item.module, (counts.get(item.module) ?? 0) + 1));
  return Array.from(counts.entries()).map(([module, count]) => ({
    value: module,
    label: `${module}（${count} 条）`,
  }));
}

/** 按内容/用户/组织关键字与所选模块过滤，并按操作时间倒序。 */
export function filterOperationLogs(list: OperationLogItem[], keyword: string, module: string): OperationLogItem[] {
  const kw = keyword.trim();
  return list
    .filter((item) => {
      if (kw && !item.content.includes(kw) && !item.user.includes(kw) && !item.org.includes(kw)) return false;
      if (module && module !== '全部' && item.module !== module) return false;
      return true;
    })
    .slice()
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
}

/** 由（筛选后的）清单汇总条数、涉及组织/用户/模块数（去重）。 */
export function summarizeOperationLogs(list: OperationLogItem[]): OperationLogSummary {
  return {
    total: list.length,
    organizations: new Set(list.map((item) => item.org)).size,
    users: new Set(list.map((item) => item.user)).size,
    modules: new Set(list.map((item) => item.module)).size,
  };
}
