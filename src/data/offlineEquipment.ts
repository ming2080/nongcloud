import type {
  OfflineEquipmentItem,
  OfflineEquipmentProjectCount,
  OfflineEquipmentStats,
} from '../types';

/**
 * 大屏右侧「离线设备实时告警」面板的数据源。
 *
 * 原来 10 条离线设备清单写死在 App.tsx 里，面板标题角标却写死为
 * 「10台告警中」，增减一台设备要同步改两处数字。这里把清单抽出来，
 * 角标计数、涉及项目数与按项目分组的台数全部由清单实时算出。
 */

export const OFFLINE_EQUIPMENT: OfflineEquipmentItem[] = [
  { project: '健康步道智慧灌溉项目', device: '物联网灌溉控制器1#' },
  { project: '健康步道智慧灌溉项目', device: '物联网灌溉控制器4#' },
  { project: '金榜公园智慧灌溉项目', device: '物联网基站中信1#' },
  { project: '金榜公园智慧灌溉项目', device: '物联网基站中信1#' },
  { project: '金榜公园智慧灌溉项目', device: '物联网基站中信1#' },
  { project: '金榜公园智慧灌溉项目', device: '物联网基站中信1#' },
  { project: '金榜公园智慧灌溉项目', device: '物联网基站中信1#' },
  { project: '金榜公园智慧灌溉项目', device: '物联网灌溉控制器1#' },
  { project: '植物园智慧灌溉示范区', device: '物联网气象传感器2#' },
  { project: '园林植物园智慧滴灌工程', device: '物联网电磁阀X02#' },
];

/** 由离线告警清单算出告警总数、涉及项目数与按项目分组的台数。 */
export function summarizeOfflineEquipment(
  equipment: OfflineEquipmentItem[],
): OfflineEquipmentStats {
  const countByProject = new Map<string, number>();
  for (const item of equipment) {
    countByProject.set(item.project, (countByProject.get(item.project) ?? 0) + 1);
  }
  const byProject: OfflineEquipmentProjectCount[] = [...countByProject.entries()]
    .map(([project, count]) => ({ project, count }))
    .sort((a, b) => b.count - a.count);
  return {
    total: equipment.length,
    projectCount: byProject.length,
    byProject,
  };
}
