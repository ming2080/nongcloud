import type { SystemRoleItem, SystemRoleStats } from '../types';

/**
 * 系统管理「角色管理」页的数据源。
 *
 * 原来 12 个角色清单写死在 App.tsx 里，页头没有汇总，
 * 新增、编辑、禁用或删除角色后看不出启用与关联用户分布。
 * 这里把清单抽出来，总数、已启用数、已禁用数、公开角色数
 * 与已关联用户合计全部由清单实时算出，随新增、编辑、删除同步变化。
 */

export const INITIAL_SYSTEM_ROLES: SystemRoleItem[] = [
    { id: 1, name: '超级管理员', code: 'SUPER_ADMIN', status: '已启用', isPublic: '否', count: 1, creator: '管理员', createTime: '2026-10-12 14:30:00', remark: '拥有全系统最高权限' },
    { id: 2, name: '农艺科研专家', code: 'AGRI_EXPERT', status: '已启用', isPublic: '是', count: 5, creator: '林院长', createTime: '2026-10-10 11:20:15', remark: '负责中药材育种与栽培指导' },
    { id: 3, name: '示范基地主管', code: 'BASE_DIRECTOR', status: '已启用', isPublic: '否', count: 12, creator: '陈建明', createTime: '2026-10-08 09:15:40', remark: '负责园区示范基地生产调度' },
    { id: 4, name: '物联网运维组长', code: 'IOT_LEADER', status: '已启用', isPublic: '否', count: 8, creator: '李伟', createTime: '2026-10-05 16:40:22', remark: '负责气象站与传感器运维' },
    { id: 5, name: '水肥智能灌溉员', code: 'IRRIGATION_OP', status: '已启用', isPublic: '否', count: 6, creator: '王芳', createTime: '2026-10-01 10:05:00', remark: '负责水肥一体化阀门控制' },
    { id: 6, name: '大田巡检专员', code: 'INSPECTOR', status: '已启用', isPublic: '是', count: 15, creator: '运维部', createTime: '2026-09-28 14:22:11', remark: '负责日常农情巡视与上报' },
    { id: 7, name: '质检合规专员', code: 'QUALITY_OFFICER', status: '已启用', isPublic: '否', count: 3, creator: '综合办', createTime: '2026-09-25 09:33:00', remark: '负责农产品质量安全检测' },
    { id: 8, name: '设备数据分析员', code: 'DATA_ANALYST', status: '已启用', isPublic: '否', count: 4, creator: '技术中心', createTime: '2026-09-20 15:10:45', remark: '负责环境与水肥曲线分析' },
    { id: 9, name: '园区安防监控员', code: 'SECURITY_GUARD', status: '已禁用', isPublic: '否', count: 2, creator: '保卫科', createTime: '2026-09-18 08:50:30', remark: '负责视频监控与出入管理' },
    { id: 10, name: '访客审计员', code: 'AUDITOR', status: '已启用', isPublic: '是', count: 1, creator: '审计处', createTime: '2026-09-15 13:00:00', remark: '负责系统日志与权限审计' },
    { id: 11, name: '气象监测主管', code: 'WEATHER_LEADER', status: '已启用', isPublic: '是', count: 4, creator: '气象台', createTime: '2026-09-12 10:00:00', remark: '负责气象站数据监控' },
    { id: 12, name: '农资仓储专员', code: 'STORAGE_CLERK', status: '已启用', isPublic: '否', count: 3, creator: '仓储科', createTime: '2026-09-10 09:30:00', remark: '负责种子化肥农药出入库管理' },
];

/** 由角色清单算出总数、已启用数、已禁用数、公开角色数与已关联用户合计。 */
export function summarizeSystemRoles(
  roles: SystemRoleItem[],
): SystemRoleStats {
  const enabledCount = roles.filter((r) => r.status === '已启用').length;
  return {
    total: roles.length,
    enabledCount,
    disabledCount: roles.length - enabledCount,
    publicCount: roles.filter((r) => r.isPublic === '是').length,
    totalUserCount: roles.reduce((sum, r) => sum + (r.count || 0), 0),
  };
}
