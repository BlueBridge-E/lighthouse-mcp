// 腾讯云 Lighthouse API 返回的类型定义（文档参考）
// 参考: https://cloud.tencent.com/document/api/1207/55551
// 注意: 当前 SDK ESM 导出类型不完整，client.ts 使用 createRequire 绕过。
// 这些接口保留作为数据结构参考，等待 SDK 修复后启用类型校验。

export interface RegionInfo {
  Region: string;
  RegionName: string;
  RegionState: string;
  IsChinaMainland: boolean;
}

export interface Instance {
  InstanceId: string;
  InstanceName: string;
  InstanceState: string;
  PublicAddresses: string[];
  CPU: number;
  Memory: number;
  SystemDisk: { DiskType: string; DiskSize: number };
  InternetAccessible: {
    InternetMaxBandwidthOut: number;
    MonthlyTraffic: number;
  };
  OsName: string;
  BlueprintId: string;
  CreatedTime: string;
  ExpiredTime: string;
  Zone: string;
}

export interface FirewallRule {
  Protocol: 'TCP' | 'UDP' | 'ICMP' | 'ALL';
  Port?: string;
  CidrBlock: string;
  Action: 'ACCEPT' | 'DROP';
  FirewallRuleDescription?: string;
}

export interface MonitorIndicator {
  Indicator: string;
  DataPoints: Array<{
    Timestamp: number;
    Value: number;
  }>;
  Unit: string;
}

export interface SnapshotInfo {
  SnapshotId: string;
  SnapshotName: string;
  SnapshotState: string;
  DiskSize: number;
  CreatedTime: string;
}

// 支持的监控指标
export const MONITOR_INDICATORS = [
  'CPU利用率',
  '内存利用率',
  '公网出带宽',
  '公网入带宽',
  '系统盘读IO',
  '系统盘写IO',
  '公网流量包',
] as const;

export type MonitorIndicatorName = (typeof MONITOR_INDICATORS)[number];
