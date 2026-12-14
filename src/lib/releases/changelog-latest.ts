import type { GithubRelease } from "./types";

/**
 * Upstream stopped publishing GitHub Releases after v0.5.35 (2026-07-16).
 * Newer versions are documented only in the upstream CHANGELOG.md
 * (https://github.com/decolua/9router/blob/master/CHANGELOG.md) and as git tags.
 *
 * The latest versions are translated here in full (汉化) and prepended to the
 * changelog list. `LATEST_TAGS` drives the 「本次更新」 red dots on the changelog page.
 */
export const CHANGELOG_MD_URL =
  "https://github.com/decolua/9router/blob/master/CHANGELOG.md";

/** Set false after the next docs sync if the changelog is not part of that update. */
export const CHANGELOG_UPDATED = true;
export const CHANGELOG_UPDATED_SLUG = "changelog";

export const LATEST_TAGS = ["v0.6.2"] as const;

export const LATEST_TITLES: Record<string, string> = {
  "v0.6.2": "新功能：Cursor AgentService 代理与 Grok 模型、GPT 6.3 Astra、ChatGPT 预览提供商",
  "v0.6.1": "新功能：Google AI Plan、OpenCode Console 登录、API 密钥用量限额，仪表盘液态玻璃改版",
  "v0.5.131": "新功能：Claude Code TLS 指纹直连、Grok 语音与转写、Desearch 搜索",
};

export const LATEST_CHANGELOG_RELEASES: GithubRelease[] = [
  {
    tag_name: "v0.6.2",
    name: LATEST_TITLES["v0.6.2"],
    published_at: "2026-12-13T10:44:33Z",
    html_url: CHANGELOG_MD_URL,
    prerelease: false,
    draft: false,
    body: `Features:
- Cursor：AgentService 流经已配置的 HTTP 代理转发，支持在 macOS 上导入 IDE 会话，并自动刷新符合条件的会话。新增 Grok 4.7、4.6、4.5、4 和 3，以及 Grok Composer 2.5 和 2
- Codex：新增 GPT 6.3 Astra（gpt-6.3-astra）及其扩展上下文变体（gpt-6.3-astra[1m]），并将 Codex 客户端版本更新到 0.177.1 以便访问模型
- ChatGPT：新增面向 ChatGPT 套餐的预览提供商（cgt），与 Codex 和 ChatGPT Web 相互独立；支持浏览器登录，若授权以 invalid_grant 失败则自动重试一次
- Google AI Plan：在用量（Usage）中显示共享的每月额度，包括支持模型的剩余配额与重置时间
- OpenDesign Go：在 API 密钥之外新增设备码登录，并允许用户直接在配额卡片上填写 Control Key 与 Workspace ID
- MiniMax (China)：新增 MiniMax-M3.1-Flash

Fixes:
- Codex：排队中的请求最多保持四分钟仍可故障转移，使长时间等待后遇到过载时不再返回空的 HTTP 200 响应
- 定价：新增 GPT 6.3 Astra 的费率，并修正 GPT 6.2 Astra 与 Sol 被估算为零成本的问题，包括超过 272K 输入 Token 的定价档
- Google AI Plan：在服务端处理登录回调，避免重复弹出授权同意，并在授权出错时显示错误而不是成功页。不受支持的按用户配额检查不再把有效连接标记为失败
- Antigravity：账号没有 Cloud Code 项目时主动申请，并使用返回的项目 ID，避免首次使用时出现 403 错误
- Kimi：Moonshot Platform API 密钥改经 api.moonshot.ai 校验与路由，而不是 Kimi Code 端点（后者会以 401 拒绝这些密钥）
- Kiro：将 OpenAI 的推理强度（reasoning effort）转换为 Claude 模型的思考预算，同时保留显式的 Kiro 设置与原生 GPT 推理选项
- Ollama：当一个 UTF-8 字符跨越两个流式分块时，保留带重音的文本、CJK 字符和 emoji
- Cursor：报告 AgentService 认证错误，而不是返回空回复
- 仪表盘：移除 CLI 工具卡片中的空列，对齐侧边栏间距，简化总成本显示，并在只有一页的配额列表上隐藏分页`,
  },
  {
    tag_name: "v0.6.1",
    name: LATEST_TITLES["v0.6.1"],
    published_at: "2026-12-11T04:05:42Z",
    html_url: CHANGELOG_MD_URL,
    prerelease: false,
    draft: false,
    body: `Features:
- Google AI Plan：新增 google-ai-plan（gaip）OAuth 提供商，通过 Gemini Interactions 使用 Google AI Ultra 额度调用 Gemini 4 与 Flash-Lite —— 采用 PKCE + OIDC 登录，每次登录生成与刷新令牌绑定的 DPoP 密钥；按 Gemini 格式路由，并在多轮对话中回放 thought signatures；计费隔离只发送套餐 bearer；处理 Google 的 429/403 错误矩阵；仪表盘「测试」可探测套餐配额
- OpenCode Go / Zen：在 API 密钥之外新增 OpenCode Console 登录（设备码）作为第二种认证方式；令牌经 Console 刷新，并以访问令牌作为推理请求的 bearer
- MiniMax：从 OpenAI 与 Anthropic 模型端点实时发现模型（按连接缓存 10 分钟，失败时回退到静态列表），在 /v1/models 中按 MiniMax 自身的输出上限发布；API 密钥目录新增 MiniMax-M4（1M 上下文，262144 输出）与 M3.1 Flash
- API 密钥：支持按密钥设置周期用量限额（按美元或 Token，每日 / 每周 / 每月）及可选过期时间 —— /v1 返回 401 key_expired / 429 quota_exceeded，并带 x-should-retry: false；可编辑密钥名称与备注，每行密钥显示用量进度条
- TTS：新增 Eleven v4 Turbo 与 Fish Audio Drama 3，并接受请求体中指定的音色
- 仪表盘：用量、端点、提供商、组合、配额与 CLI 工具页面改为液态玻璃（liquid-glass）风格，并优化移动端布局；提供商状态筛选移到页头；输入框新增清空按钮；新建连接自动填入下一个可用的「<提供商> <n>」名称；可在媒体提供商卡片上直接开关连接
- i18n：翻译「组合」与「Token Saver」页面（越南语、简体中文、印尼语、泰语），包括占位符、标题与 aria 标签

Fixes:
- 认证：一旦新的用量读取显示配额已恢复（在 9Router 之外重置或购买），立即解除 429 锁定；其他账号提供服务时，Claude/Codex 的锁定探测在后台运行；401/403 与软失败仍保持锁定
- Claude：探测实时 OAuth 用量端点，以解除在 claude.ai 或 Claude Code 中被重置的锁定（每个连接最多每 5 分钟一次）；仪表盘重置消耗授权后清除模型锁定
- Token Saver：在单块系统提示中保持 Claude Code 身份块位于最前，使基于 OAuth 的 Anthropic 节点不再对 Opus/Sonnet 触发 429 锁定
- Codex：将 Responses 握手保持到 response.metadata，使流内过载时能够故障转移或返回真正的 503，而不是空的 200；移除工具 schema pattern 中 Codex 拒绝的正则前瞻 / 后顾
- Responses：缓冲 JSON 回复时，对停滞的上游 SSE 进行超时处理并返回可路由的 504，使组合能够回退（默认 120 秒，可由 RESPONSES_JSON_IDLE_TIMEOUT_MS 配置）
- OpenRouter：TTS 改走 /api/v1/audio/speech，并按上游 content type 返回二进制音频
- OpenCode Go：向 Muse Ember 1.1 Free 转发请求时省略 stop，使上游接受发送停止序列的客户端
- Headroom：探测前先解析 pipx venv，使扩展检测与安装使用正确的 Python，并支持含空格的路径
- 安全：将 node-forge、dompurify、ws、cross-spawn 与 minimatch 升级到已修复版本；根目录与 CLI 的 npm audit 均无告警`,
  },
  {
    tag_name: "v0.5.131",
    name: LATEST_TITLES["v0.5.131"],
    published_at: "2026-12-09T11:36:12Z",
    html_url: CHANGELOG_MD_URL,
    prerelease: false,
    draft: false,
    body: `Features:
- Claude：以 Claude Code 的 TLS 指纹直连 Anthropic 第一方接口 —— 通过 wreq-js 重放捕获的 ClientHello 与握手，并按 Claude Code 的顺序和大小写写入请求头；在 wreq-js 加载期间，或遇到会检查 TLS 的代理导致握手失败时，回退到原生路径；wreq-js 升级到 3.3.0，运行时副本低于声明的最低版本时改为重新安装，而不是直接导入
- xAI：新增 Grok 语音合成与文件转写
- 搜索：新增 Desearch 网页搜索提供商

Fixes:
- Claude：在多轮对话与签名格式变化时保留带签名的思考 —— 识别 CAIS/CAQS 封装；不再丢弃 Anthropic 接受的「有签名但无文本」块；记住经网关签发的签名，使将来格式变化时无需改代码即可回放；对只接收推理文本的客户端，在服务端保留带签名的思考；Anthropic 拒绝恢复的块时，去掉这些块重发一次
- OpenDesign Go：解除聊天通道的推理别名限制，使 delta.reasoning 以思考内容的形式到达 OpenAI 格式客户端，与 Responses 通道保持一致
- Codex：分发时移除不支持的工具 schema 关键字 uniqueItems；在 JSON、流式最终 done 事件与二进制响应头中返回图像 Token 用量
- Muse Web：以 host-only 方式写入 __Host- Cookie，Chrome 不再以「Invalid cookie fields」拒绝整批 addCookies()
- Mistral：将 Vibe 范围的密钥经 metadata.call_source = "vibe_code" 路由，使请求计入 vibe_budget，而不是在 api_budget 耗尽后以 HTTP 402 失败
- Tailscale：改用 execFileSync 探测守护进程，在 dash 系统上 pgrep 不再匹配到自身的 /bin/sh 包装进程，恢复「启用」与看门狗功能
- TTS：对 Fish Audio 等配置驱动的提供商回退到 ttsConfig.models 并转发请求体中的音色；语音请求成功后清除账号不可用状态
- STT：音频上传改用 Gemini Live 的 BidiGenerateContent 协议 —— 以 realtimeInput.audio 流式发送 PCM，等待 setupComplete 确认，以 audioStreamEnd 结束，并以 TEXT 响应模态注册 gemini-3.5-transcribe-live
- HuggingFace：对 fal-ai 路径经 Inference Providers 路由发送 fal 自身的 JSON；自托管端点仍使用旧的 { inputs } 载荷与二进制回复
- Kiro：对 API 密钥与外部 IdP 凭证，在刷新目录时发送 TokenType，使实时目录能够填充，而不是回退到静态目录
- 能力：GLM-5.4 接受图像、视频与文档输入；在服务端读取 customModels kv 作用域，只应用显式布尔值，从而尊重用户为自定义模型声明的能力
- 模型：在按类型筛选的选择器中显示已注册的自定义模型 —— 先按请求的类型过滤目录与注册项，再去重
- 回退：对规则表遗漏的提供商配额措辞进行退避 —— rate_limit_exceeded、每分钟 Token / 请求数以及「exceeded your current quota」现在会锁定该模型并跳过被限流的成员，而不是在整个配额窗口内反复重试
- 代理：限制代理 dispatcher 的 keep-alive，并重放失效的套接字连接`,
  },
];
