import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { lighthouse: lhModule } = require('tencentcloud-sdk-nodejs-lighthouse');

const LhClient = lhModule.v20200324.Client;

export interface LhClientConfig {
  secretId: string;
  secretKey: string;
}

const clientCache = new Map<string, any>();

function getClient(region: string, config: LhClientConfig): any {
  const cached = clientCache.get(region);
  if (cached) return cached;

  const client = new LhClient({
    credential: {
      secretId: config.secretId,
      secretKey: config.secretKey,
    },
    region,
    profile: {
      httpProfile: {
        endpoint: 'lighthouse.tencentcloudapi.com',
      },
    },
  });

  clientCache.set(region, client);
  return client;
}

export function createApi(config: LhClientConfig) {
  return {
    async describeRegions() {
      const client = new LhClient({
        credential: { secretId: config.secretId, secretKey: config.secretKey },
        region: 'ap-guangzhou',
        profile: { httpProfile: { endpoint: 'lighthouse.tencentcloudapi.com' } },
      });
      return client.DescribeRegions({});
    },

    async describeInstances(
      region: string,
      params?: { InstanceIds?: string[]; Limit?: number; Offset?: number },
    ) {
      const client = getClient(region, config);
      return client.DescribeInstances({
        Limit: params?.Limit ?? 20,
        Offset: params?.Offset ?? 0,
        InstanceIds: params?.InstanceIds,
      });
    },

    async getMonitorData(
      region: string,
      params: {
        InstanceId: string;
        Indicators: string[];
        StartTime?: string;
        EndTime?: string;
      },
    ) {
      const client = getClient(region, config);
      return client.DescribeMonitorData(params);
    },

    async describeFirewallRules(region: string, instanceId: string) {
      const client = getClient(region, config);
      return client.DescribeFirewallRules({ InstanceId: instanceId });
    },

    async createFirewallRules(
      region: string,
      params: { InstanceId: string; FirewallRules: any[] },
    ) {
      const client = getClient(region, config);
      return client.CreateFirewallRules(params);
    },

    async deleteFirewallRules(
      region: string,
      params: { InstanceId: string; FirewallRules: any[] },
    ) {
      const client = getClient(region, config);
      return client.DeleteFirewallRules(params);
    },

    async describeSnapshots(region: string, instanceId: string) {
      const client = getClient(region, config);
      return client.DescribeSnapshots({
        Filters: [{ Name: 'instance-id', Values: [instanceId] }],
      });
    },

    async executeCommand(
      region: string,
      params: { InstanceId: string; Command: string; SystemType?: 'Linux' | 'Windows' },
    ) {
      const client = getClient(region, config);
      return client.ExecuteCommand(params);
    },

    async describeCommandTasks(region: string, invocationTaskId: string) {
      const client = getClient(region, config);
      return client.DescribeCommandTasks({
        InvocationTaskIds: [invocationTaskId],
      });
    },
  };
}
