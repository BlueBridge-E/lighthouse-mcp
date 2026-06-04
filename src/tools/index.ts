import { z } from 'zod';
import { createApi } from '../client.js';
import type { LhClientConfig } from '../client.js';

export function registerTools(server: any, config: LhClientConfig) {
  const api = createApi(config);

  server.tool(
    'describe_regions',
    '查询所有可用的 Lighthouse 地域列表',
    {} as any,
    async () => {
      const result = await api.describeRegions();
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    },
  );

  server.tool(
    'describe_instances',
    '查询轻量应用服务器实例列表',
    {
      region: z.string().describe('地域，如 ap-guangzhou, ap-shanghai'),
      instanceIds: z.array(z.string()).optional().describe('实例 ID 列表（可选）'),
      limit: z.number().optional().describe('返回数量限制，默认 20'),
      offset: z.number().optional().describe('偏移量，默认 0'),
    },
    async (args: any) => {
      const result = await api.describeInstances(args.region, {
        InstanceIds: args.instanceIds,
        Limit: args.limit,
        Offset: args.offset,
      });
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    },
  );

  server.tool(
    'get_monitor_data',
    '获取实例监控数据（CPU/内存/带宽/磁盘IO等）',
    {
      region: z.string().describe('地域'),
      instanceId: z.string().describe('实例 ID'),
      indicators: z.array(z.string()).describe('监控指标：CPU利用率, 内存利用率, 公网出带宽, 公网入带宽, 系统盘读IO, 系统盘写IO'),
      startTime: z.string().optional().describe('开始时间，格式 2026-01-01 00:00:00（可选）'),
      endTime: z.string().optional().describe('结束时间（可选）'),
    },
    async (args: any) => {
      const result = await api.getMonitorData(args.region, {
        InstanceId: args.instanceId,
        Indicators: args.indicators,
        StartTime: args.startTime,
        EndTime: args.endTime,
      });
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    },
  );

  server.tool(
    'describe_firewall_rules',
    '查询实例的防火墙规则',
    {
      region: z.string().describe('地域'),
      instanceId: z.string().describe('实例 ID'),
    },
    async (args: any) => {
      const result = await api.describeFirewallRules(args.region, args.instanceId);
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    },
  );

  server.tool(
    'create_firewall_rules',
    '为实例添加防火墙规则',
    {
      region: z.string().describe('地域'),
      instanceId: z.string().describe('实例 ID'),
      firewallRules: z
        .array(
          z.object({
            Protocol: z.string().describe('协议：TCP/UDP/ICMP/ALL'),
            Port: z.string().optional().describe('端口，如 "8080" 或 "80-90"'),
            CidrBlock: z.string().describe('CIDR，如 0.0.0.0/0'),
            Action: z.string().describe('ACCEPT 或 DROP'),
            FirewallRuleDescription: z.string().optional().describe('规则描述'),
          }),
        )
        .describe('防火墙规则列表'),
    },
    async (args: any) => {
      const result = await api.createFirewallRules(args.region, {
        InstanceId: args.instanceId,
        FirewallRules: args.firewallRules,
      });
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    },
  );

  server.tool(
    'delete_firewall_rules',
    '删除实例的防火墙规则',
    {
      region: z.string().describe('地域'),
      instanceId: z.string().describe('实例 ID'),
      firewallRules: z
        .array(
          z.object({
            Protocol: z.string(),
            Port: z.string().optional(),
          }),
        )
        .describe('要删除的防火墙规则（按协议+端口匹配）'),
    },
    async (args: any) => {
      const result = await api.deleteFirewallRules(args.region, {
        InstanceId: args.instanceId,
        FirewallRules: args.firewallRules,
      });
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    },
  );

  server.tool(
    'describe_snapshots',
    '查询实例的快照列表',
    {
      region: z.string().describe('地域'),
      instanceId: z.string().describe('实例 ID'),
    },
    async (args: any) => {
      const result = await api.describeSnapshots(args.region, args.instanceId);
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    },
  );

  server.tool(
    'execute_command',
    '在实例上远程执行命令（通过 TAT）',
    {
      region: z.string().describe('地域'),
      instanceId: z.string().describe('实例 ID'),
      command: z.string().describe('要执行的命令，最大 2048 字符'),
      systemType: z.string().optional().describe('系统类型：Linux 或 Windows，默认 Linux'),
    },
    async (args: any) => {
      const result = await api.executeCommand(args.region, {
        InstanceId: args.instanceId,
        Command: args.command,
        SystemType: args.systemType,
      });
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    },
  );

  server.tool(
    'describe_command_tasks',
    '查询 TAT 命令执行任务状态',
    {
      region: z.string().describe('地域'),
      invocationTaskId: z.string().describe('任务 ID'),
    },
    async (args: any) => {
      const result = await api.describeCommandTasks(args.region, args.invocationTaskId);
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    },
  );
}
