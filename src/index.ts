#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { registerTools } from './tools/index.js';
import { config as loadEnv } from 'dotenv';

// 加载 .env
loadEnv();

const secretId = process.env.TENCENT_SECRET_ID;
const secretKey = process.env.TENCENT_SECRET_KEY;

if (!secretId || !secretKey) {
  console.error(
    '❌ 缺少腾讯云 API 密钥。请设置环境变量 TENCENT_SECRET_ID 和 TENCENT_SECRET_KEY',
  );
  console.error('   方式 1: 创建 .env 文件（参考 .env.example）');
  console.error('   方式 2: export TENCENT_SECRET_ID=xxx && export TENCENT_SECRET_KEY=xxx');
  process.exit(1);
}

const server = new McpServer({
  name: 'lighthouse-mcp',
  version: '0.1.0',
});

registerTools(server, { secretId, secretKey });

const transport = new StdioServerTransport();
await server.connect(transport);

console.error('🦞 Lighthouse MCP Server 已启动');
console.error(`   注册工具: 9 个 (地域/实例/监控/防火墙/快照/TAT)`);
