import overview from "./md/index.md?raw";
import quickStart from "./md/getting-started/quick-start.md?raw";
import installation from "./md/getting-started/installation.md?raw";
import localhost from "./md/deployment/localhost.md?raw";
import docker from "./md/deployment/docker.md?raw";
import cloud from "./md/deployment/cloud.md?raw";
import smartRouting from "./md/features/smart-routing.md?raw";
import combos from "./md/features/combos.md?raw";
import quota from "./md/features/quota-tracking.md?raw";
import tokenSaver from "./md/features/token-saver.md?raw";
import subProviders from "./md/providers/subscription.md?raw";
import cheapProviders from "./md/providers/cheap.md?raw";
import freeProviders from "./md/providers/free.md?raw";
import moreProviders from "./md/providers/more.md?raw";
import claudeCode from "./md/integration/claude-code.md?raw";
import cursor from "./md/integration/cursor.md?raw";
import codex from "./md/integration/codex.md?raw";
import cline from "./md/integration/cline.md?raw";
import continueTool from "./md/integration/continue.md?raw";
import roo from "./md/integration/roo.md?raw";
import otherTools from "./md/integration/other-tools.md?raw";
import api from "./md/reference/api.md?raw";
import env from "./md/reference/env.md?raw";
import architecture from "./md/architecture.md?raw";
import faq from "./md/faq.md?raw";
import troubleshooting from "./md/troubleshooting.md?raw";

export type DocPage = {
  slug: string;
  href: string;
  title: string;
  description: string;
  group: string;
  markdown: string;
  /** Page updated in the current docs sync (sidebar red dot). */
  updated?: boolean;
  /** Exact H2/H3 heading texts that got the main edits (content red dots). */
  updatedSections?: string[];
};

export type NavGroup = {
  title: string;
  items: { title: string; href: string; slug: string; updated?: boolean }[];
};

export const PAGES: DocPage[] = [
  {
    slug: "overview",
    href: "/",
    title: "概览",
    description: "9Router 是什么，以及它如何帮你把订阅用尽、把成本压低。",
    group: "开始",
    updated: true,
    updatedSections: [
      "什么是 9Router?",
      "核心特性",
      "接下来做什么?",
    ],
    markdown: overview,
  },
  {
    slug: "getting-started/quick-start",
    href: "/docs/getting-started/quick-start",
    title: "快速开始",
    description: "五分钟安装、启动并接上第一个提供商。",
    group: "开始",
    updated: true,
    updatedSections: [
      "可用模型",
      "3. 连接提供商",
      "成本优化策略",
    ],
    markdown: quickStart,
  },
  {
    slug: "getting-started/installation",
    href: "/docs/getting-started/installation",
    title: "安装",
    description: "npm、npx、源码与系统要求。",
    group: "开始",
    updated: true,
    updatedSections: [
      "要求",
      "安装方式",
      "首次运行",
      "配置",
      "验证安装",
    ],
    markdown: installation,
  },
  {
    slug: "deployment/localhost",
    href: "/docs/deployment/localhost",
    title: "本地运行",
    description: "在本机启动仪表盘与 /v1 端点。",
    group: "部署",
    updated: true,
    updatedSections: [
      "🚀 启动服务器",
      "🔧 配置",
      "🔍 故障排除",
      "📁 数据目录结构",
    ],
    markdown: localhost,
  },
  {
    slug: "deployment/docker",
    href: "/docs/deployment/docker",
    title: "Docker",
    description: "官方多架构镜像、数据卷与升级。",
    group: "部署",
    updated: true,
    updatedSections: [
      "官方 docker-compose（含 Headroom）",
      "升级到最新版",
      "开发者：本地构建镜像",
      "发布流程",
    ],
    markdown: docker,
  },
  {
    slug: "deployment/cloud",
    href: "/docs/deployment/cloud",
    title: "云端 / VPS",
    description: "VPS、PM2 与远程访问。",
    group: "部署",
    updated: true,
    updatedSections: [
      "🖥️ VPS 部署",
      "🐳 Docker 部署",
      "🌐 Nginx 反向代理",
      "🔒 安全注意事项",
      "🚨 故障排除",
    ],
    markdown: cloud,
  },
  {
    slug: "features/smart-routing",
    href: "/docs/features/smart-routing",
    title: "智能路由",
    description: "订阅 → 低价 → 免费的三层自动回退。",
    group: "功能",
    updated: true,
    updatedSections: [
      "Smart Router（组合策略）",
      "自动切换",
      "模型选择逻辑",
      "示例",
      "最佳实践",
      "配额重置策略",
      "监控与告警",
    ],
    markdown: smartRouting,
  },
  {
    slug: "features/combos",
    href: "/docs/features/combos",
    title: "模型组合",
    description: "回退、轮询、Fusion 与 Capacity 策略。",
    group: "功能",
    updated: true,
    updatedSections: [
      "组合策略（Fallback / Round-robin / Fusion / Capacity）",
      "什么是组合?",
      "如何创建组合",
      "示例组合",
      "高级配置",
    ],
    markdown: combos,
  },
  {
    slug: "features/quota-tracking",
    href: "/docs/features/quota-tracking",
    title: "配额跟踪",
    description: "实时用量、重置倒计时与成本估算。",
    group: "功能",
    updated: true,
    updatedSections: [
      "API 访问",
      "仪表盘总览",
      "实时 Token 消耗",
      "配额上限与重置时间",
      "成本估算",
      "使用仪表盘",
      "告警与通知",
      "最佳实践",
    ],
    markdown: quota,
  },
  {
    slug: "features/token-saver",
    href: "/docs/features/token-saver",
    title: "Token 节省",
    description: "RTK 压缩 tool_result，节省 20–40% 输入。",
    group: "功能",
    updated: true,
    updatedSections: [
      "工作方式",
      "按请求绕过",
      "Ponytail（懒惰资深开发者）",
      "Headroom",
      "能省多少",
    ],
    markdown: tokenSaver,
  },
  {
    slug: "providers/subscription",
    href: "/docs/providers/subscription",
    title: "订阅型提供商",
    description: "Claude Code、Codex、Gemini、Copilot、Antigravity。",
    group: "提供商",
    updated: true,
    updatedSections: [
      "概览",
      "Claude Code(Pro/Max)",
      "OpenAI Codex(Plus/Pro)",
      "GitHub Copilot",
      "Antigravity(Google 账户)",
      "Google AI Ultra（google-ai-plan）",
      "故障排除",
      "使用示例",
      "最佳实践",
    ],
    markdown: subProviders,
  },
  {
    slug: "providers/cheap",
    href: "/docs/providers/cheap",
    title: "低价提供商",
    description: "GLM、MiniMax M2.7、Kimi 等超低价备用。",
    group: "提供商",
    updated: true,
    updatedSections: [
      "MiniMax M2.7(5 小时重置)",
      "Kimi K2(固定 $9/月)",
      "使用示例",
      "真实案例",
    ],
    markdown: cheapProviders,
  },
  {
    slug: "providers/free",
    href: "/docs/providers/free",
    title: "免费提供商",
    description: "Kiro、OpenCode Free、Vertex 等免费回退（旧免费层已停用）。",
    group: "提供商",
    updated: true,
    updatedSections: [
      "Kiro AI（推荐首选）",
      "其他免费层提供商",
    ],
    markdown: freeProviders,
  },
  {
    slug: "providers/more",
    href: "/docs/providers/more",
    title: "更多提供商",
    description: "新增 OAuth / API Key / 网页版提供商、自托管语音与向量，以及 9 类服务。",
    group: "提供商",
    updated: true,
    updatedSections: [
      "新增 OAuth 提供商",
      "OpenCode Go / Zen：新增 Console 登录",
      "新增 API Key 提供商（节选）",
      "网页版（浏览器 Cookie）提供商",
      "自托管提供商（语音与向量）",
      "服务类型一览",
    ],
    markdown: moreProviders,
  },
  {
    slug: "integration/claude-code",
    href: "/docs/integration/claude-code",
    title: "Claude Code",
    description: "把 ANTHROPIC_BASE_URL 指到 9Router。",
    group: "工具接入",
    updated: true,
    updatedSections: [
      "设置",
      "模型别名",
      "使用示例",
    ],
    markdown: claudeCode,
  },
  {
    slug: "integration/cursor",
    href: "/docs/integration/cursor",
    title: "Cursor",
    description: "在 Cursor 中使用自定义 OpenAI 端点。",
    group: "工具接入",
    updated: true,
    updatedSections: [
      "连接方式",
      "设置",
      "配置示例",
      "可用模型",
      "故障排除",
      "隧道 / 云端 Endpoint",
    ],
    markdown: cursor,
  },
  {
    slug: "integration/codex",
    href: "/docs/integration/codex",
    title: "Codex",
    description: "OpenAI Codex CLI 接入。",
    group: "工具接入",
    updated: true,
    updatedSections: [
      "可用模型",
    ],
    markdown: codex,
  },
  {
    slug: "integration/cline",
    href: "/docs/integration/cline",
    title: "Cline",
    description: "VS Code Cline 扩展接入。",
    group: "工具接入",
    updated: true,
    updatedSections: [
      "设置",
      "配置示例",
      "可用模型",
      "故障排除",
      "高级配置",
      "最佳实践",
    ],
    markdown: cline,
  },
  {
    slug: "integration/continue",
    href: "/docs/integration/continue",
    title: "Continue",
    description: "Continue 扩展接入。",
    group: "工具接入",
    updated: true,
    updatedSections: [
      "下一步",
    ],
    markdown: continueTool,
  },
  {
    slug: "integration/roo",
    href: "/docs/integration/roo",
    title: "Roo",
    description: "Roo Code 接入。",
    group: "工具接入",
    updated: true,
    updatedSections: [
      "下一步",
      "配置步骤",
    ],
    markdown: roo,
  },
  {
    slug: "integration/other-tools",
    href: "/docs/integration/other-tools",
    title: "其他工具",
    description: "OpenClaw、Grok Build、MITM、通用 OpenAI SDK 等。",
    group: "工具接入",
    updated: true,
    updatedSections: [
      "Grok Build（xAI）",
      "仪表盘 CLI Tools 支持的更多工具",
    ],
    markdown: otherTools,
  },
  {
    slug: "reference/api",
    href: "/docs/reference/api",
    title: "API 参考",
    description: "OpenAI / Claude / Gemini 兼容端点。",
    group: "参考",
    updated: true,
    updatedSections: [
      "兼容端点一览",
      "API 密钥：限额、过期与访问范围",
    ],
    markdown: api,
  },
  {
    slug: "reference/env",
    href: "/docs/reference/env",
    title: "环境变量",
    description: "端口、存储、认证与云同步配置。",
    group: "参考",
    updated: true,
    updatedSections: [
      "变量表",
      "运行时文件",
    ],
    markdown: env,
  },
  {
    slug: "architecture",
    href: "/docs/architecture",
    title: "架构",
    description: "本地网关、翻译核心与数据流。",
    group: "参考",
    updated: true,
    updatedSections: [
      "系统上下文",
      "核心组件",
    ],
    markdown: architecture,
  },
  {
    slug: "faq",
    href: "/docs/faq",
    title: "常见问题",
    description: "价格、安全、配额与云同步问答。",
    group: "参考",
    updated: true,
    updatedSections: [
      "支持哪些提供商?",
      "可以自托管 9Router 吗?",
      "如何更新 9Router?",
      "如何贡献?",
      "需要更多帮助?",
      "价格是如何计算的?",
      "9Router 是免费的吗?",
      "配额跟踪是如何工作的?",
      "9Router 能配合 Cursor 使用吗?",
    ],
    markdown: faq,
  },
  {
    slug: "troubleshooting",
    href: "/docs/troubleshooting",
    title: "故障排除",
    description: "空响应、限流、OAuth 与端口问题。",
    group: "参考",
    updated: true,
    updatedSections: [
      "OAuth Token 过期",
      "连接被拒绝",
      "仪表盘无法打开",
      "需要更多帮助?",
      "模型未找到",
    ],
    markdown: troubleshooting,
  },
];

const GROUP_ORDER = ["开始", "部署", "功能", "提供商", "工具接入", "参考"];

export const NAV_GROUPS: NavGroup[] = GROUP_ORDER.map((title) => ({
  title,
  items: PAGES.filter((p) => p.group === title).map((p) => ({
    title: p.title,
    href: p.href,
    slug: p.slug,
    updated: p.updated,
  })),
}));

export function getPageBySlug(slug: string | undefined): DocPage | undefined {
  if (!slug || slug === "overview" || slug === "index") return PAGES[0];
  return PAGES.find((p) => p.slug === slug);
}

export function getPageByHref(href: string): DocPage | undefined {
  const clean = href.replace(/\/$/, "") || "/";
  return PAGES.find((p) => p.href === clean);
}

export function adjacentPages(slug: string) {
  const i = PAGES.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? PAGES[i - 1] : undefined,
    next: i >= 0 && i < PAGES.length - 1 ? PAGES[i + 1] : undefined,
  };
}

const FILE_TO_HREF: Record<string, string> = {
  "getting-started.md": "/docs/getting-started/quick-start",
  "getting-started/quick-start.md": "/docs/getting-started/quick-start",
  "getting-started/installation.md": "/docs/getting-started/installation",
  "installation.md": "/docs/getting-started/installation",
  "faq.md": "/docs/faq",
  "troubleshooting.md": "/docs/troubleshooting",
  "features/": "/docs/features/smart-routing",
  "features/smart-routing.md": "/docs/features/smart-routing",
  "features/combos.md": "/docs/features/combos",
  "features/quota-tracking.md": "/docs/features/quota-tracking",
  "features/token-saver.md": "/docs/features/token-saver",
  "deployment/localhost.md": "/docs/deployment/localhost",
  "deployment/cloud.md": "/docs/deployment/cloud",
  "deployment/docker.md": "/docs/deployment/docker",
  // Sibling links written as ./x.md inside a folder
  "smart-routing.md": "/docs/features/smart-routing",
  "combos.md": "/docs/features/combos",
  "quota-tracking.md": "/docs/features/quota-tracking",
  "cheap.md": "/docs/providers/cheap",
  "free.md": "/docs/providers/free",
  "subscription.md": "/docs/providers/subscription",
};

export function rewriteDocHref(raw: string): string {
  if (!raw) return raw;
  if (raw.startsWith("http://") || raw.startsWith("https://") || raw.startsWith("mailto:")) {
    return raw;
  }
  if (raw.startsWith("#") || raw.startsWith("/")) return raw;
  const [path, hash] = raw.split("#");
  const cleaned = path.replace(/^\.\//, "").replace(/^\.\.\//, "");
  const mapped = FILE_TO_HREF[cleaned] ?? FILE_TO_HREF[cleaned.replace(/^\//, "")];
  const href = mapped ?? (cleaned.endsWith(".md") ? `/docs/${cleaned.replace(/\.md$/, "")}` : raw);
  return hash ? `${href}#${hash}` : href;
}

export type SearchHit = {
  href: string;
  title: string;
  group: string;
  snippet: string;
};

function plainText(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_\-|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function searchDocs(query: string, limit = 8): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: (SearchHit & { score: number })[] = [];
  for (const page of PAGES) {
    const title = page.title.toLowerCase();
    const desc = page.description.toLowerCase();
    const body = plainText(page.markdown).toLowerCase();
    let score = 0;
    if (title === q) score += 80;
    else if (title.includes(q)) score += 50;
    if (desc.includes(q)) score += 20;
    const idx = body.indexOf(q);
    if (idx >= 0) score += 10;
    if (score === 0) continue;
    let snippet = page.description;
    if (idx >= 0) {
      const start = Math.max(0, idx - 24);
      snippet = `${start > 0 ? "…" : ""}${plainText(page.markdown).slice(start, start + 90)}${idx + q.length < body.length ? "…" : ""}`;
    }
    hits.push({ href: page.href, title: page.title, group: page.group, snippet, score });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
