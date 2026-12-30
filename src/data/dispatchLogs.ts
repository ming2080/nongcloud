import type { DispatchLogItem, DispatchLogSummary } from '../types';

/**
 * 日志管理「设备下发日志」页的数据源。
 * 原来清单写死在 App.tsx，类型下拉只列了清单里 10 种任务类型中的
 * 3 种（另有 3 项清单里根本没有），选了也筛不出数据。这里把清单
 * 抽出来，下拉选项、筛选与汇总全部由清单推导。
 */

export const INITIAL_DISPATCH_LOGS: DispatchLogItem[] = [
  { id: '1', device: '1号大棚水肥一体机控制柜', taskType: '水肥一体化配比', content: '下发第2轮高活性有机水肥混肥指令 (EC 1.8mS/cm, pH 6.5)', returnMsg: 'ACK 0x00 混肥吸肥泵启动成功，时延10ms', retryCount: 0, retryTime: '-', status: '成功', operator: '陈建明', time: '2026-10-12 16:45:10' },
  { id: '2', device: '多花黄精核心区灌溉基站', taskType: '智能灌溉下发', content: '下发轮灌组A区3阀同启与管道压力3.5kg配给策略', returnMsg: 'ACK 0x00 阀门已开启，压力平衡检测正常', retryCount: 0, retryTime: '-', status: '成功', operator: '王海峰', time: '2026-10-12 14:30:00' },
  { id: '3', device: '土壤气象多参数网关站#01', taskType: '传感器校准', content: '下发20cm/40cm深度土壤湿度及气压传感校准参数', returnMsg: 'ACK 0x00 校准参数存储成功，相对误差<1.2%', retryCount: 0, retryTime: '-', status: '成功', operator: '钱晓霞', time: '2026-10-12 10:15:22' },
  { id: '4', device: '植保无人机多光谱地面站', taskType: '无人机航线指令', content: '下发大红袍茶园病虫害光谱扫描航线与激光测距阈值', returnMsg: 'ACK 0x00 航线数据接收无误，准备就绪', retryCount: 0, retryTime: '-', status: '成功', operator: '魏明华', time: '2026-10-11 16:20:00' },
  { id: '5', device: '育苗温室微雾降温控制终端', taskType: '温室降温防霜', content: '下发高压微喷雾化降温3分钟与环流风机联动指令', returnMsg: 'ACK 0x00 继电器动作正常，微雾泵已启动', retryCount: 0, retryTime: '-', status: '成功', operator: '刘志强', time: '2026-10-11 11:05:40' },
  { id: '6', device: '2号大棚离心泵变频控制柜', taskType: '阀门故障复位', content: '下发2号电磁阀过流报警复位与重新自检指令', returnMsg: 'ACK 0x00 复位成功，阀芯密封圈检测通过', retryCount: 0, retryTime: '-', status: '成功', operator: '黄立新', time: '2026-10-11 09:45:00' },
  { id: '7', device: '武夷山茶园坡面管道控制节点', taskType: '微喷定时轮灌', content: '下发坡面茶园3号微喷区定时补水30min参数', returnMsg: 'ACK 0x00 管道水压稳定于2.8kg，开始计时', retryCount: 0, retryTime: '-', status: '成功', operator: '周建国', time: '2026-10-10 15:10:18' },
  { id: '8', device: '物联网主控无线通信网关', taskType: '设备固件升级', content: '下发4G/LoRa双模网关Firmware v3.2.5系统更新包', returnMsg: 'ACK 0x00 固件校验通过，系统重载成功', retryCount: 0, retryTime: '-', status: '成功', operator: '张正伟', time: '2026-10-10 08:30:00' },
  { id: '9', device: '连栋温室遮阳与风机控制柜', taskType: '环境控制', content: '下发外遮阳网展开70%与侧窗电动卷膜开度指令', returnMsg: 'ACK 0x00 限位开关正常，行程到位', retryCount: 0, retryTime: '-', status: '成功', operator: '郭丽丽', time: '2026-10-09 14:00:15' },
  { id: '10', device: '水质定点在线检测采样终端', taskType: '水质定量检测', content: '下发灌溉水源pH/EC电导率在线自动采样与比对指令', returnMsg: 'ACK 0x00 水质分析完成，pH: 6.8, EC: 1.25', retryCount: 0, retryTime: '-', status: '成功', operator: '钱晓霞', time: '2026-10-09 11:30:00' },
];

/** 下发任务类型筛选下拉选项：由清单类型推导（去重），带条数。 */
export function dispatchTypeOptions(list: DispatchLogItem[]) {
  const counts = new Map<string, number>();
  list.forEach((item) => counts.set(item.taskType, (counts.get(item.taskType) ?? 0) + 1));
  return Array.from(counts.entries()).map(([taskType, count]) => ({
    value: taskType,
    label: `${taskType}（${count} 条）`,
  }));
}

/** 按设备/内容关键字与所选任务类型过滤，并按下发时间倒序。 */
export function filterDispatchLogs(list: DispatchLogItem[], keyword: string, taskType: string): DispatchLogItem[] {
  const kw = keyword.trim();
  return list
    .filter((item) => {
      if (kw && !item.device.includes(kw) && !item.content.includes(kw) && !item.operator.includes(kw)) return false;
      if (taskType && taskType !== '全部' && item.taskType !== taskType) return false;
      return true;
    })
    .slice()
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
}

/** 由（筛选后的）清单汇总条数、成功数/成功率、涉及设备与重试合计。 */
export function summarizeDispatchLogs(list: DispatchLogItem[]): DispatchLogSummary {
  const success = list.filter((item) => item.status === '成功').length;
  return {
    total: list.length,
    success,
    successRate: list.length ? Math.round((success / list.length) * 1000) / 10 : 0,
    devices: new Set(list.map((item) => item.device)).size,
    retries: list.reduce((acc, item) => acc + item.retryCount, 0),
  };
}
