# 其他工具集成

9Router 兼容任何支持 OpenAI / Anthropic API 格式的工具。本节补充 OpenClaw、Grok Build、通用 SDK 与自定义集成。

## OpenClaw

OpenClaw 可把 AI 接到 WhatsApp / Telegram / Slack 等渠道。把 Base URL 指到 9Router 后，用免费 Combo 即可接近 $0 运行：

```
Base URL: http://localhost:20128/v1
API Key:  [仪表盘复制]
Model:    openclaw-free   # 或直接 kr/claude-sonnet-4.5
```

推荐 Combo（官方 README 示例）:

```
1. kr/claude-sonnet-4.5
2. kr/glm-5
3. kr/MiniMax-M2.5
```

仪表盘 → CLI Tools 中若有 OpenClaw 一键写入，优先用一键配置。

## Grok Build（xAI）

上游支持把 `[model.9router]` 写入 `~/.grok/config.toml`，将 Grok Build 指到本地网关。亦可在仪表盘 **CLI Tools → Grok Build** 一键写入。视频生成走 `/v1/videos/generations`（需连接 xAI / Grok Imagine 提供商），见 [API 参考](/docs/reference/api)。

## 仪表盘 CLI Tools 支持的更多工具

上游仪表盘 **CLI Tools** 页面可以为下列工具一键写入配置（或给出配置指引）。除特别说明外，都是把工具指向 `http://localhost:20128/v1`：

| 工具 | 配置位置 / 方式 | 说明 |
|------|------|------|
| **OpenCode** | 一键配置 | OpenCode 终端助手 |
| **Claude Cowork** | 一键配置 | Claude Desktop Cowork（第三方推理） |
| **Hermes Agent** | 一键配置 | Nous Research 的自我改进型 Agent |
| **Factory Droid** | 一键配置 | Factory 的 Droid 助手 |
| **GitHub Copilot** | VS Code 扩展指引 | 通过 9Router for GitHub Copilot 扩展接入 |
| **Amp CLI** | 指引 | 建议用 9Router 模型别名保持简写映射稳定 |
| **Qwen Code** | `~/.qwen/settings.json` 的 `modelProviders` | 作为 OpenAI 兼容端点；Qwen OAuth 免费层已于 2026-04-15 停用 |
| **DeepSeek TUI** | `~/.deepseek/config.toml` | 切换为 `openai` 模式并写入 base_url、api_key、model |
| **CodeWhale** | `~/.codewhale/config.toml` | DeepSeek TUI 的后续项目，配置 `[openai]` 提供商 |
| **jcode** | OpenAI 兼容提供商 | Rust 编写的编码 Agent |
| **Pi（pi-coding-agent）** | `~/.pi/agent/models.json` | 在 `providers.9router` 下配置为 OpenAI 兼容端点 |
| **Oh My Pi** | `~/.omp/agent/models.yml` | 通过代理自动发现，所有模型会出现在 `/model` 中 |
| **Crush** | `~/.config/crush/crush.json` | 注册为 `openai-compat` 提供商 |
| **ForgeCode** | `~/.forge/config.toml` | 更新 `[openai]` 段 |
| **Smelt** | `~/.smelt/config.json` | OpenAI 兼容端点配置 |
| **Devin CLI** | 本地依赖 | 不是被路由的 CLI：Devin CLI 提供商会启动 `devin acp` 并转发输出；需先安装并执行 `devin auth login` |
| **OpenDesign** | 宿主 Agent 插件 | 安装到 Claude Code、Cursor、Codex、Gemini CLI 或 OpenCode 后继承宿主配置，宿主指向 9Router 即自动经 9Router 路由 |

Windows 下 `~/` 对应 `%USERPROFILE%\`。

## MITM / IDE 拦截（进阶）

9Router 可拦截 Antigravity / GitHub Copilot / Kiro IDE 流量，把 IDE 订阅接到任意后端。请遵守各工具服务条款；根证书与开关在仪表盘 MITM / Bridge 相关页面。

---

## 通用 OpenAI 兼容模式

## 通用设置模式

任何 OpenAI 兼容的工具都可以通过以下设置连接到 9Router:

**本地 9Router:**
```
Base URL: http://localhost:20128/v1
API Key: your-api-key-from-dashboard
Model: 任意 9Router 模型(cc/*, cx/*, glm/*, 等)
```

**云端 9Router:**
```
Base URL: https://9router.com/v1
API Key: your-api-key-from-dashboard
Model: 任意 9Router 模型(cc/*, cx/*, glm/*, 等)
```

## 可用模型

### Claude 模型(Anthropic)
- `cc/claude-opus-4-7`
- `cc/claude-sonnet-4-6`
- `cc/claude-haiku-4-5`

### DeepSeek 模型
- `cx/gpt-5.5`
- `deepseek/deepseek-reasoner`

### GLM 模型(Zhipu AI)
- `glm/glm-4.7`
- `glm/glm-5.1`

## 集成示例

### Python 使用 OpenAI SDK

```python
from openai import OpenAI

client = OpenAI(
    api_key="your-api-key-from-dashboard",
    base_url="http://localhost:20128/v1"
)

response = client.chat.completions.create(
    model="cc/claude-sonnet-4-6",
    messages=[
        {"role": "user", "content": "Hello, how are you?"}
    ]
)

print(response.choices[0].message.content)
```

### Node.js 使用 OpenAI SDK

```javascript
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "your-api-key-from-dashboard",
  baseURL: "http://localhost:20128/v1"
});

const response = await client.chat.completions.create({
  model: "cc/claude-sonnet-4-6",
  messages: [
    { role: "user", content: "Hello, how are you?" }
  ]
});

console.log(response.choices[0].message.content);
```

### cURL 命令

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-api-key-from-dashboard" \
  -d '{
    "model": "cc/claude-sonnet-4-6",
    "messages": [
      {"role": "user", "content": "Hello, how are you?"}
    ]
  }'
```

### HTTP 客户端(Postman、Insomnia)

**Request:**
```
POST http://localhost:20128/v1/chat/completions
```

**Headers:**
```
Content-Type: application/json
Authorization: Bearer your-api-key-from-dashboard
```

**Body:**
```json
{
  "model": "cc/claude-sonnet-4-6",
  "messages": [
    {"role": "user", "content": "Hello, how are you?"}
  ],
  "temperature": 0.7,
  "max_tokens": 1000
}
```

### LangChain 集成

```python
from langchain.chat_models import ChatOpenAI
from langchain.schema import HumanMessage

llm = ChatOpenAI(
    model_name="cc/claude-sonnet-4-6",
    openai_api_key="your-api-key-from-dashboard",
    openai_api_base="http://localhost:20128/v1",
    temperature=0.7
)

messages = [HumanMessage(content="Explain quantum computing")]
response = llm(messages)
print(response.content)
```

### LlamaIndex 集成

```python
from llama_index.llms import OpenAI

llm = OpenAI(
    model="cc/claude-sonnet-4-6",
    api_key="your-api-key-from-dashboard",
    api_base="http://localhost:20128/v1"
)

response = llm.complete("What is machine learning?")
print(response.text)
```

## 自定义脚本示例

### 批处理脚本

```python
import openai
import json

openai.api_key = "your-api-key-from-dashboard"
openai.api_base = "http://localhost:20128/v1"

def process_batch(prompts, model="cx/gpt-5.5"):
    results = []
    for prompt in prompts:
        response = openai.ChatCompletion.create(
            model=model,
            messages=[{"role": "user", "content": prompt}]
        )
        results.append({
            "prompt": prompt,
            "response": response.choices[0].message.content
        })
    return results

prompts = [
    "Explain AI in one sentence",
    "What is machine learning?",
    "Define neural networks"
]

results = process_batch(prompts)
print(json.dumps(results, indent=2))
```

### 流式响应处理

```javascript
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: "your-api-key-from-dashboard",
  baseURL: "http://localhost:20128/v1"
});

async function streamResponse(prompt) {
  const stream = await client.chat.completions.create({
    model: "cc/claude-sonnet-4-6",
    messages: [{ role: "user", content: prompt }],
    stream: true
  });

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || "";
    process.stdout.write(content);
  }
}

streamResponse("Write a short story about AI");
```

### 多模型对比

```python
from openai import OpenAI

client = OpenAI(
    api_key="your-api-key-from-dashboard",
    base_url="http://localhost:20128/v1"
)

models = [
    "cc/claude-sonnet-4-6",
    "cx/gpt-5.5",
    "glm/glm-4.7"
]

prompt = "Explain quantum computing in simple terms"

for model in models:
    response = client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": prompt}]
    )
    print(f"\n=== {model} ===")
    print(response.choices[0].message.content)
```

## 常见集成模式

### 环境变量

安全地存储凭据:

```bash
# .env file
ROUTER_API_KEY=your-api-key-from-dashboard
ROUTER_BASE_URL=http://localhost:20128/v1
ROUTER_MODEL=cc/claude-sonnet-4-6
```

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.getenv("ROUTER_API_KEY"),
    base_url=os.getenv("ROUTER_BASE_URL")
)
```

### 错误处理

```python
from openai import OpenAI, OpenAIError

client = OpenAI(
    api_key="your-api-key",
    base_url="http://localhost:20128/v1"
)

try:
    response = client.chat.completions.create(
        model="cc/claude-sonnet-4-6",
        messages=[{"role": "user", "content": "Hello"}]
    )
    print(response.choices[0].message.content)
except OpenAIError as e:
    print(f"Error: {e}")
```

### 重试逻辑

```python
import time
from openai import OpenAI, RateLimitError

client = OpenAI(
    api_key="your-api-key",
    base_url="http://localhost:20128/v1"
)

def chat_with_retry(prompt, max_retries=3):
    for attempt in range(max_retries):
        try:
            response = client.chat.completions.create(
                model="cc/claude-sonnet-4-6",
                messages=[{"role": "user", "content": prompt}]
            )
            return response.choices[0].message.content
        except RateLimitError:
            if attempt < max_retries - 1:
                time.sleep(2 ** attempt)  # Exponential backoff
            else:
                raise
```

## 故障排除

### 连接问题

**问题:** 无法连接到 9Router
```bash
# 检查 9Router 是否运行
curl http://localhost:20128/api/health

# 预期响应:
{"ok": true}
```

**方案:**
- 确认 9Router 正在运行
- 检查 20128 端口未被阻止
- 确保 base URL 正确(包含 `/v1`)

### 认证错误

**问题:** 401 Unauthorized
```
Error: Invalid API key
```

**方案:**
- 在仪表盘中确认 API key
- 检查 Authorization 头格式:`Bearer your-api-key`
- 确保 API key 中没有多余的空格或换行

### 模型未找到

**问题:** 404 Model not found
```
Error: Model 'cc/claude-opus' not found
```

**方案:**
- 使用精确的模型名(大小写敏感)
- 查看可用模型:`curl http://localhost:20128/v1/models`
- 确认套餐中已启用该模型

### 超时问题

**问题:** 请求超时
```
Error: Request timed out after 30s
```

**方案:**
- 在客户端配置中增大超时
- 时间敏感任务使用更快的模型
- 检查到 9Router 的网络连接

### 速率限制

**问题:** 429 Too Many Requests
```
Error: Rate limit exceeded
```

**方案:**
- 实现指数退避
- 降低请求频率
- 在仪表盘中查看速率限制
- 考虑升级套餐

## 最佳实践

### 安全
- 将 API key 存储在环境变量中
- 绝不将 API key 提交到版本控制
- 云端部署使用 HTTPS
- 定期轮换 API keys

### 性能
- 根据任务复杂度选择合适的模型
- 对重复查询实现缓存
- 长响应使用流式输出
- 尽可能批量请求

### 错误处理
- 始终用 try-catch 块包裹
- 添加带指数退避的重试逻辑
- 记录错误以便调试
- 提供回退机制

### 成本优化
- 简单任务选择高性价比的模型
- 适当时缓存响应
- 在仪表盘监控使用
- 在代码中设置请求上限

## 下一步

- [配置 Cursor](/docs/integration/cursor)
- [设置 Continue](/docs/integration/continue)
- [快速开始](/docs/getting-started/quick-start)
- [免费提供商](/docs/providers/free)
- [API 参考](/docs/reference/api)
