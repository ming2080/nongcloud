import type { ParamSeriesConfig } from '../types';

/**
 * 生产管理「历史曲线」面板的数据源：传感参数逐时监测序列。
 *
 * 原来 9 个传感参数（温度/湿度/风速/雨量/PM2.5/大气压/光照度/风向/氧气）
 * 的单位与 9 点时序数据都写死在 App.tsx 的 getParamConfig() switch 里，
 * 调用处（平均值/峰值/谷值/KPI 卡片与柱状图）每次都重复调一次 switch。
 * 这里把参数配置抽成一张查表：按参数名取数，未知参数落回默认配置，
 * 均值/峰值/谷值仍由调用处按数据实时算出，显示数值与原来完全一致。
 */
export const PARAM_SERIES_CONFIG: Record<string, ParamSeriesConfig> = {
  温度: {
    unit: '摄氏度 ℃',
    data: [
      { time: '10-13 14:00', val: 22 }, { time: '10-13 15:00', val: 25 }, { time: '10-13 16:00', val: 28 },
      { time: '10-13 17:00', val: 32 }, { time: '10-13 18:00', val: 36 }, { time: '10-13 19:00', val: 35 },
      { time: '10-13 20:00', val: 33 }, { time: '10-13 21:00', val: 30 }, { time: '10-13 22:00', val: 26 }
    ]
  },
  湿度: {
    unit: '%RH',
    data: [
      { time: '10-13 14:00', val: 68 }, { time: '10-13 15:00', val: 64 }, { time: '10-13 16:00', val: 58 },
      { time: '10-13 17:00', val: 50 }, { time: '10-13 18:00', val: 45 }, { time: '10-13 19:00', val: 48 },
      { time: '10-13 20:00', val: 52 }, { time: '10-13 21:00', val: 59 }, { time: '10-13 22:00', val: 63 }
    ]
  },
  风速: {
    unit: 'm/s',
    data: [
      { time: '10-13 14:00', val: 1.5 }, { time: '10-13 15:00', val: 2.2 }, { time: '10-13 16:00', val: 3.8 },
      { time: '10-13 17:00', val: 4.2 }, { time: '10-13 18:00', val: 3.5 }, { time: '10-13 19:00', val: 2.9 },
      { time: '10-13 20:00', val: 2.1 }, { time: '10-13 21:00', val: 1.8 }, { time: '10-13 22:00', val: 1.2 }
    ]
  },
  雨量: {
    unit: 'mm',
    data: [
      { time: '10-13 14:00', val: 0 }, { time: '10-13 15:00', val: 0.5 }, { time: '10-13 16:00', val: 2.1 },
      { time: '10-13 17:00', val: 4.5 }, { time: '10-13 18:00', val: 1.2 }, { time: '10-13 19:00', val: 0.1 },
      { time: '10-13 20:00', val: 0 }, { time: '10-13 21:00', val: 0 }, { time: '10-13 22:00', val: 0 }
    ]
  },
  'PM2.5': {
    unit: 'μg/m³',
    data: [
      { time: '10-13 14:00', val: 30 }, { time: '10-13 15:00', val: 38 }, { time: '10-13 16:00', val: 45 },
      { time: '10-13 17:00', val: 36 }, { time: '10-13 18:00', val: 28 }, { time: '10-13 19:00', val: 32 },
      { time: '10-13 20:00', val: 35 }, { time: '10-13 21:00', val: 40 }, { time: '10-13 22:00', val: 42 }
    ]
  },
  大气压: {
    unit: 'kPa',
    data: [
      { time: '10-13 14:00', val: 101.2 }, { time: '10-13 15:00', val: 101.3 }, { time: '10-13 16:00', val: 101.1 },
      { time: '10-13 17:00', val: 100.9 }, { time: '10-13 18:00', val: 100.7 }, { time: '10-13 19:00', val: 100.8 },
      { time: '10-13 20:00', val: 101.0 }, { time: '10-13 21:00', val: 101.2 }, { time: '10-13 22:00', val: 101.3 }
    ]
  },
  光照度: {
    unit: 'Lux',
    data: [
      { time: '10-13 14:00', val: 1500 }, { time: '10-13 15:00', val: 4200 }, { time: '10-13 16:00', val: 8900 },
      { time: '10-13 17:00', val: 12000 }, { time: '10-13 18:00', val: 14500 }, { time: '10-13 19:00', val: 13200 },
      { time: '10-13 20:00', val: 9800 }, { time: '10-13 21:00', val: 5400 }, { time: '10-13 22:00', val: 2100 }
    ]
  },
  风向: {
    unit: '°',
    data: [
      { time: '10-13 14:00', val: 45 }, { time: '10-13 15:00', val: 90 }, { time: '10-13 16:00', val: 135 },
      { time: '10-13 17:00', val: 180 }, { time: '10-13 18:00', val: 225 }, { time: '10-13 19:00', val: 270 },
      { time: '10-13 20:00', val: 315 }, { time: '10-13 21:00', val: 45 }, { time: '10-13 22:00', val: 90 }
    ]
  },
  氧气: {
    unit: '%',
    data: [
      { time: '10-13 14:00', val: 20.9 }, { time: '10-13 15:00', val: 20.8 }, { time: '10-13 16:00', val: 20.9 },
      { time: '10-13 17:00', val: 21.0 }, { time: '10-13 18:00', val: 20.9 }, { time: '10-13 19:00', val: 20.8 },
      { time: '10-13 20:00', val: 20.9 }, { time: '10-13 21:00', val: 21.0 }, { time: '10-13 22:00', val: 20.9 }
    ]
  },
};

/** 未知参数的默认配置：与原来 switch 的 default 分支一致。 */
export const DEFAULT_PARAM_SERIES_CONFIG: ParamSeriesConfig = {
    unit: '单位',
    data: [
      { time: '10-13 14:00', val: 20 }, { time: '10-13 16:00', val: 25 }, { time: '10-13 18:00', val: 30 },
      { time: '10-13 20:00', val: 28 }, { time: '10-13 22:00', val: 22 }
    ]
  };

/** 按参数名取配置；未收录的参数落回默认配置。 */
export function getParamConfig(param: string): ParamSeriesConfig {
  return PARAM_SERIES_CONFIG[param] ?? DEFAULT_PARAM_SERIES_CONFIG;
}
