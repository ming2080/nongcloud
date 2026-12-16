import type { SystemUserItem, SystemUserStats } from '../types';

/**
 * 系统管理「用户管理」页的数据源。
 *
 * 原来 12 位用户清单写死在 App.tsx 里，页头没有汇总，
 * 新增、编辑、禁用或删除用户后看不出启用与机构分布。
 * 这里把清单抽出来，总数、已启用数、已禁用数、男女人数
 * 与涉及机构数全部由清单实时算出，随新增、编辑、删除同步变化。
 */

export const INITIAL_SYSTEM_USERS: SystemUserItem[] = [
    { id: 1, name: '张大大', nickname: '神经蛙', account: '1101221301', gender: '男', phone: '15986533321', idCard: '451203199611203214', status: '已启用', address: '福建省福州市鼓楼区温泉支路', remark: '-', org: '示范基地管理部' },
    { id: 2, name: '李晓明', nickname: '晨光', account: '1101221302', gender: '男', phone: '13955556666', idCard: '350102199003154312', status: '已启用', address: '福建省福州市仓山区上三路', remark: '系统运维员', org: '物联网运维保障部' },
    { id: 3, name: '王芳', nickname: '芳华', account: '1101221303', gender: '女', phone: '13722223344', idCard: '35018119950520212X', status: '已启用', address: '福建省福州市晋安区鼓山镇', remark: '农艺专家', org: '农艺技术研发部' },
    { id: 4, name: '赵勇', nickname: '勇者', account: '1101221304', gender: '男', phone: '13633334455', idCard: '440301198812105211', status: '已启用', address: '福建省福州市台江区金融街', remark: '巡检员', org: '水肥智能灌溉中心' },
    { id: 5, name: '林静', nickname: '静水', account: '1101221305', gender: '女', phone: '13811112233', idCard: '35042519920708342X', status: '已启用', address: '福建省三明市尤溪县西城镇', remark: '-', org: '综合办公室' },
    { id: 6, name: '刘强', nickname: '强哥', account: '1101221306', gender: '男', phone: '13912345678', idCard: '350121199403221234', status: '已启用', address: '福建省福州市长乐区滨海新城', remark: '管理员', org: '福建省智慧农业研究院 (总部)' },
    { id: 7, name: '陈建明', nickname: '专家', account: '1101221307', gender: '男', phone: '13888889999', idCard: '350101198010101234', status: '已启用', address: '福建省福州市鼓楼区杨桥西路', remark: '首席农艺', org: '示范基地管理部' },
    { id: 8, name: '周杰', nickname: '杰伦', account: '1101221308', gender: '男', phone: '13777778888', idCard: '350201199305125678', status: '已启用', address: '福建省厦门市思明区软件园', remark: '技术员', org: '农艺技术研发部' },
    { id: 9, name: '孙俪', nickname: '百合', account: '1101221309', gender: '女', phone: '13666667777', idCard: '350301199111113456', status: '已启用', address: '福建省泉州市丰泽区刺桐路', remark: '测试员', org: '物联网运维保障部' },
    { id: 10, name: '吴京', nickname: '战狼', account: '1101221310', gender: '男', phone: '13555556666', idCard: '110101197404031234', status: '已启用', address: '福建省福州市鼓楼区五四路', remark: '特约顾问', org: '福建省智慧农业研究院 (总部)' },
    { id: 11, name: '郑明', nickname: '明哥', account: '1101221311', gender: '男', phone: '13444445555', idCard: '35010219891204123X', status: '已启用', address: '福建省福州市台江区', remark: '高级工程师', org: '物联网运维保障部' },
    { id: 12, name: '林娜', nickname: '娜娜', account: '1101221312', gender: '女', phone: '13333334444', idCard: '350181199608123412', status: '已启用', address: '福建省福州市鼓楼区', remark: '数据分析', org: '农艺技术研发部' },
];

/** 由用户清单算出总数、已启用数、已禁用数、男女人数与涉及机构数。 */
export function summarizeSystemUsers(
  users: SystemUserItem[],
): SystemUserStats {
  const enabledCount = users.filter((u) => u.status === '已启用').length;
  return {
    total: users.length,
    enabledCount,
    disabledCount: users.length - enabledCount,
    maleCount: users.filter((u) => u.gender === '男').length,
    femaleCount: users.filter((u) => u.gender === '女').length,
    orgCount: new Set(users.map((u) => u.org)).size,
  };
}
