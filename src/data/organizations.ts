import type { OrganizationItem, OrganizationStats } from '../types';

/**
 * 系统管理「组织机构」页的数据源。
 *
 * 原来 6 个组织清单写死在 App.tsx 里，页头只显示组织个数，
 * 新增、删除或停用组织后看不出启用与部门分布。
 * 这里把清单抽出来，总数、启用数、顶级机构数与下属部门数
 * 全部由清单实时算出，随新增、编辑、删除同步变化。
 */

export const INITIAL_ORGANIZATIONS: OrganizationItem[] = [
    { id: 'hq', name: '福建省智慧农业研究院 (总部)', parent: '无 (顶级机构)', count: '128人', leader: '林院长 (党委书记)', phone: '0591-88889999', desc: '全面统筹全省智慧农业科研、物联网示范园区建设及重大专项推进工作。', status: '启用', sort: 1 },
    { id: 'dept-1', name: '农艺技术研发部', parent: '福建省智慧农业研究院 (总部)', count: '35人', leader: '王芳 (高级农艺师)', phone: '0591-88331122', desc: '负责多花黄精、葛根、铁皮石斛等道地中药材良种选育与高产栽培技术攻关。', status: '启用', sort: 2 },
    { id: 'dept-2', name: '示范基地管理部', parent: '福建省智慧农业研究院 (总部)', count: '48人', leader: '陈建明 (首席专家)', phone: '0591-88332211', desc: '全面负责园区多花黄精、葛根等中药材示范种植基地的大田物联网监控、水肥一体化管理及农事生产调度。', status: '启用', sort: 3 },
    { id: 'dept-3', name: '物联网运维保障部', parent: '福建省智慧农业研究院 (总部)', count: '45人', leader: '李伟 (运维总监)', phone: '0591-88333344', desc: '负责全园区气象站、土壤墒情传感器、视频监控及水肥灌溉控制设备的巡检与维护。', status: '启用', sort: 4 },
    { id: 'dept-4', name: '水肥智能灌溉中心', parent: '福建省智慧农业研究院 (总部)', count: '22人', leader: '周伟 (技术主管)', phone: '0591-88335566', desc: '负责数字大棚与露天大田水肥一体化脉冲滴灌设备的调度运维。', status: '启用', sort: 5 },
    { id: 'dept-5', name: '综合办公室', parent: '福建省智慧农业研究院 (总部)', count: '18人', leader: '林静 (办公室主任)', phone: '0591-88337788', desc: '负责研究院日常行政协调、对外合作及后勤综合保障。', status: '启用', sort: 6 },
];

/** 由组织清单算出总数、启用数、顶级机构数与下属部门数。 */
export function summarizeOrganizations(
  organizations: OrganizationItem[],
): OrganizationStats {
  const topLevelCount = organizations.filter(
    (o) => !o.parent || o.parent.startsWith('无'),
  ).length;
  return {
    total: organizations.length,
    enabledCount: organizations.filter((o) => o.status === '启用').length,
    topLevelCount,
    departmentCount: organizations.length - topLevelCount,
  };
}
