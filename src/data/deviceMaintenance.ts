import type {
  DeviceMaintenanceItem,
  DeviceMaintenanceStats,
} from '../types';

/**
 * 设备管理「设备维护」页的数据源。
 *
 * 原来 10 台设备清单写死在 App.tsx 里，页头没有任何台数统计，
 * 新建/删除设备后无法直观看到在册总数与启用、停用分布。
 * 这里把清单抽出来，总数、启用数、停用数与覆盖类型数全部由
 * 清单实时算出，随新建、编辑、删除同步变化。
 */

export const DEVICE_MAINTENANCE: DeviceMaintenanceItem[] = [
  { id: '1', name: '华东大区LoRa汇聚基站1号', code: 'LORA-001', type: 'LORA基站', superior: '-', serial: '9bd6e0f4c41011eb88ee00163e13011f', expiry: '2029-10-10', address: '浙江省杭州市西湖区西湖街道龙井村核心茶园基地', status: '启用' },
  { id: '2', name: '华东大区LoRa汇聚基站2号', code: 'LORA-002', type: 'LORA基站', superior: '-', serial: 'a1c8f2e5d7b311ec9a2200163e13022a', expiry: '2029-10-10', address: '浙江省湖州市安吉县递铺街道天荒坪村白茶核心园区', status: '启用' },
  { id: '3', name: '华南茶园主水源电磁阀', code: 'X01', type: '灌溉控制器', superior: '华东大区LoRa汇聚基站1号', serial: 'b3d9e1f6c8a411ed8b3300163e13033b', expiry: '2029-10-10', address: '福建省南平市武夷山市星村镇黄村大红袍母树核心区', status: '启用' },
  { id: '4', name: '智慧大棚光照度传感器', code: 'CGQ-001', type: '传感器', superior: '华东大区LoRa汇聚基站2号', serial: 'c4e0f2g7d9b511ee9c4400163e13044c', expiry: '2029-10-10', address: '山东省潍坊市寿光市洛城街道现代农业高新技术示范园', status: '启用' },
  { id: '5', name: '稻田土壤温湿度雷达', code: 'CGQ-002', type: '传感器', superior: '华东大区LoRa汇聚基站2号', serial: 'd5f1g3h8e0c611efad5500163e13055d', expiry: '2029-10-10', address: '江苏省扬州市邗江区公道镇里下河地区农业科学研究所试验田', status: '启用' },
  { id: '6', name: '水产养殖pH水质传感器', code: 'CGQ-003', type: '传感器', superior: '华东大区LoRa汇聚基站2号', serial: 'e6g2h4i9f1d711f0be6600163e13066e', expiry: '2029-10-10', address: '江苏省苏州市吴中区太湖流域水产物联网增氧科研基地', status: '启用' },
  { id: '7', name: '果园微喷灌自动电磁阀', code: 'DCF-001', type: '执行器', superior: '华南茶园主水源电磁阀', serial: 'f7h3i5j0g2e811f1cf7700163e13077f', expiry: '2029-10-10', address: '陕西省延安市洛川县旧县镇苹果现代高标准示范果园', status: '启用' },
  { id: '8', name: 'AI农作物病虫害智能视频监视仪', code: 'CAM-001', type: '视频设备', superior: '华东大区LoRa汇聚基站2号', serial: 'g8i4j6k1h3f911f2dg8800163e13088g', expiry: '2029-10-10', address: '新疆维吾尔自治区石河子市经济技术开发区棉花高产核心区', status: '启用' },
  { id: '9', name: '华北温室大棚智能控制阀X31', code: 'X31', type: '灌溉控制器', superior: '华东大区LoRa汇聚基站1号', serial: 'x31-serial-id-001', expiry: '2029-10-10', address: '山东省潍坊市寿光市洛城街道现代农业高新技术示范园', status: '停用1' },
  { id: '10', name: '华北温室大棚智能控制阀X32', code: 'X32', type: '灌溉控制器', superior: '华东大区LoRa汇聚基站1号', serial: 'x32-serial-id-002', expiry: '2029-10-10', address: '山东省潍坊市寿光市洛城街道现代农业高新技术示范园', status: '停用1' },
];

/** 由设备维护清单算出总数、启用数、停用数与覆盖类型数。 */
export function summarizeDeviceMaintenance(
  devices: DeviceMaintenanceItem[],
): DeviceMaintenanceStats {
  const enabledCount = devices.filter((d) => d.status === '启用').length;
  const typeCount = new Set(devices.map((d) => d.type)).size;
  return {
    total: devices.length,
    enabledCount,
    disabledCount: devices.length - enabledCount,
    typeCount,
  };
}
