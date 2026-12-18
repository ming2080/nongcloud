import type { VideoDeviceItem, VideoDeviceStats } from '../types';

/**
 * 设备管理「视频设备列表」页的数据源。
 *
 * 原来 7 台视频设备清单写死在 App.tsx 里，页头没有汇总，
 * 新增、编辑或删除设备后看不出在线情况与通道占用。
 * 这里把清单抽出来，总数、在线数、离线数、IPC 与 NVR 台数、
 * 通道总数与已激活通道数全部由清单实时算出，
 * 随新增、编辑、删除同步变化。
 */

export const INITIAL_VIDEO_DEVICES: VideoDeviceItem[] = [
  { id: '1', name: '12楼东南角球机', serial: '34020000001320000001', architecture: 'IPC', channelCount: 1, activeChannels: 1, protocol: 'GB28181', address: '12楼办公区东南角', regTime: '2026-10-08 18:30:00', status: '在线' },
  { id: '2', name: '13楼电梯口枪机', serial: '34020000001320000002', architecture: 'IPC', channelCount: 1, activeChannels: 1, protocol: 'GB28181', address: '13楼核心梯口迎宾处', regTime: '2026-10-08 17:45:12', status: '在线' },
  { id: '3', name: '1楼大厅NVR', serial: '34020000001180000001', architecture: 'NVR', channelCount: 16, activeChannels: 8, protocol: 'GB28181', address: '1楼主大厅客服中心机柜', regTime: '2026-10-08 15:20:00', status: '在线' },
  { id: '4', name: '户外停车场枪机1', serial: '34020000001320000003', architecture: 'IPC', channelCount: 1, activeChannels: 1, protocol: 'GB28181', address: '户外东侧停车场入口', regTime: '2026-10-08 11:10:05', status: '离线' },
  { id: '5', name: '户外停车场枪机2', serial: '34020000001320000004', architecture: 'IPC', channelCount: 1, activeChannels: 1, protocol: 'GB28181', address: '户外西侧停车场通道', regTime: '2026-10-07 16:30:11', status: '在线' },
  { id: '6', name: '2楼会议室球机', serial: '34020000001320000005', architecture: 'IPC', channelCount: 1, activeChannels: 0, protocol: 'GB28181', address: '2楼多功能中央会议室', regTime: '2026-10-07 09:15:00', status: '离线' },
  { id: '7', name: '12楼中岛NVR', serial: '34020000001180000002', architecture: 'NVR', channelCount: 32, activeChannels: 12, protocol: 'GB28181', address: '12楼中岛开放讨论区机柜', regTime: '2026-10-06 14:22:30', status: '在线' },
];

/** 由视频设备清单算出总数、在线/离线数、IPC/NVR 台数与通道占用。 */
export function summarizeVideoDevices(
  devices: VideoDeviceItem[],
): VideoDeviceStats {
  const onlineCount = devices.filter((d) => d.status === '在线').length;
  return {
    total: devices.length,
    onlineCount,
    offlineCount: devices.length - onlineCount,
    ipcCount: devices.filter((d) => d.architecture === 'IPC').length,
    nvrCount: devices.filter((d) => d.architecture === 'NVR').length,
    totalChannels: devices.reduce((sum, d) => sum + d.channelCount, 0),
    activeChannels: devices.reduce((sum, d) => sum + d.activeChannels, 0),
  };
}
