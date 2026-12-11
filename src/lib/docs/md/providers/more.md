# 更多提供商与服务类型

上游 9Router 的提供商数量已远超「订阅 / 低价 / 免费」三类。本页整理 2026 年 9–12 月新增、以及手册此前未覆盖的提供商与服务类型，依据上游提供商注册表（`open-sse/providers/registry`）、CHANGELOG 与 README。具体可用性以仪表盘为准。

---

## 新增 OAuth 提供商

| 提供商 | 前缀 | 说明 |
|------|------|------|
| **Google AI Ultra**（`google-ai-plan`） | `gaip/` | v0.6.1 新增。通过 Gemini Interactions 使用 Google AI Ultra 套餐额度，提供 Gemini 4（Hydrogen / Neon / Carbon）与 Flash-Lite。采用 PKCE + OIDC 登录，每次登录生成与刷新令牌绑定的 DPoP 密钥；仪表盘「测试」可探测套餐配额 |
| **MiniMax Code** / **MiniMax Code（Global）** | `mm/` / `mmg/` | 2026-10 新增的 OAuth 提供商（与 API Key 方式的 MiniMax 并存） |
| **Muse（Meta Model API）** | `muse/` | 2026-10 新增的 OAuth 提供商 |
| **Qoder CN** | `qdcn/` | Qoder 国内版 OAuth |
| **Zed** | `zd/` | Zed 编辑器订阅 OAuth，已加入实时模型目录 |
| **Grok CLI（Grok Build）** | `gcli/` | xAI Grok 订阅 OAuth |

> 部分订阅 / OAuth 提供商在仪表盘带有风险提示：该提供商使用的订阅 / OAuth 会话并非官方授权用于代理 / 路由，账号可能被限制或封禁，请自行承担风险。

## OpenCode Go / Zen：新增 Console 登录

- **OpenCode Go** 与 **OpenCode Zen**（`ocz/`）除 API Key 外，新增 **OpenCode Console 登录（设备码）** 作为第二种认证方式。
- 令牌经 Console 刷新，推理请求以访问令牌作为 bearer（v0.6.1）。
- OpenCode Zen 同时提供 LLM 与 System One 模型。

## 新增 API Key 提供商（节选）

| 提供商 | 前缀 | 类型 |
|------|------|------|
| AWS Bedrock | `br/` | LLM（支持 AWS SSO 凭据） |
| AWS Bedrock（xAI） | `brx/` | LLM |
| SenseNova / SenseNova（Intl） | `sensenova/` / `sensenova-intl/` | LLM、图像、图像理解 |
| OpenDesign Go | `opendesign-go/` | LLM |
| QwenCloud | `qwencloud/` | LLM |
| Synthetic | `synthetic/` | LLM |
| DeepRelay | `deeprelay/` | LLM |
| Runcrate | `runcrate/` | LLM |
| Agnes AI | `agnes/` | 免费层 |
| Nous Research | `nous/` | 免费层（LLM、图像理解） |
| Atria Dawn、B.AI、Dahl Inference、Token Harbor | — | LLM |
| Nace Drex、v1m（System One） | `nace/` / `v1m/` | System One 决策模型 |
| Desearch | `desearch/` | 网页搜索（v0.5.131 新增） |
| TinyFish | `tinyfish/` | 网页搜索 / 网页抓取 |

MiniMax（API Key）自 v0.6.1 起会从 OpenAI 与 Anthropic 模型端点**实时发现模型**（按连接缓存 10 分钟，失败时回退静态列表），并在 `/v1/models` 中按 MiniMax 自身的输出上限发布；目录新增 **MiniMax-M4**（1M 上下文，262144 输出）与 **M3.1 Flash**。

## 网页版（浏览器 Cookie）提供商

上游新增一组通过网页会话 Cookie 接入的提供商，适合把网页版订阅接到统一端点：

- **ChatGPT Web**（图像）、**DeepSeek Web**、**Gemini Web**（图像）
- **Muse Web**、**UC Web**（图像 / 视频）
- **Veo AI Free Web**（图像 / 视频）、**Grok Web（订阅）**、**Perplexity Web（Pro/Max）**

这些提供商依赖浏览器会话，Cookie 失效后需重新导入。

## 自托管提供商（语音与向量）

用于运行在**你自己机器**上的语音与向量服务：whisper.cpp、faster-whisper、Speaches、Kokoro-FastAPI、openedai-speech、llama.cpp / llama-server、vLLM、Infinity、text-embeddings-inference 等 OpenAI 格式服务。

| 提供商 | 使用的端点 | 典型服务 |
|------|------|------|
| **Self-hosted STT** | `/v1/audio/transcriptions` | whisper.cpp、faster-whisper |
| **Self-hosted TTS** | `/v1/audio/speech` | Kokoro-FastAPI、openedai-speech |
| **Self-hosted Embedding** | `/v1/embeddings` | llama-server、vLLM、Infinity |

三者的地址从**每个连接**读取（`providerSpecificData.baseUrl`），因此同一提供商可以挂多台机器并像其他提供商一样负载均衡：

| 提供商 | 填写内容 | 结果 |
|------|------|------|
| Self-hosted STT | 完整 URL，如 `http://host:8080/v1/audio/transcriptions` | 原样使用 |
| Self-hosted TTS | 服务根地址，如 `http://host:8880` | 追加 `/v1/audio/speech` |
| Self-hosted Embedding | **OpenAI base**（含 `/v1`），如 `http://host:8080/v1` | 追加 `/embeddings` |

> **Embedding 注意 `/v1`：** 适配器会追加 `/embeddings`，填 `http://host:8080` 会变成 `http://host:8080/embeddings`，错过 OpenAI 路由，llama-server 会返回 **501**。也可以直接填完整的 `.../v1/embeddings`。

- 多数本地服务不校验 API Key，但字段不能为空（连接凭据记录依赖它，`baseUrl` 也存放在其中），填任意占位值即可。
- Self-hosted Embedding **设计上没有云端回退**：连接未保存 `baseUrl` 时会报配置错误，而不会悄悄回退到 `api.openai.com`，以免把输入文本和 API Key 发给第三方。

## 服务类型一览

官网列出 9 类服务，均通过 OpenAI 兼容端点调用：

| 服务 | 端点 | 代表提供商 |
|------|------|------|
| 聊天 / LLM | `/v1/chat/completions`、`/v1/messages`、`/v1/responses` | 60+ 提供商 |
| 向量 Embedding | `/v1/embeddings` | Voyage、Jina、OpenAI、Cohere、Mistral、NVIDIA、Together、Fireworks |
| 文本转语音 TTS | `/v1/audio/speech` | ElevenLabs、Deepgram、Inworld、AWS Polly、Google / Edge TTS、OpenAI、xAI Grok、Fish Audio |
| 语音转文字 STT | `/v1/audio/transcriptions` | Deepgram、AssemblyAI、OpenAI Whisper、Codex 转写（`cx/transcribe`） |
| 图像生成 | `/v1/images/generations` | Fal、Stability、BFL Flux、Recraft、OpenAI、Gemini、MiniMax |
| 视觉 / 图像理解 | 聊天端点 | OpenAI、Gemini、Anthropic、Groq、xAI、Mistral、HuggingFace |
| 视频生成 | `/v1/videos/generations` | Runway ML、Topaz、xAI Grok Imagine |
| 网页搜索 | `/v1/search` | Tavily、Brave、Serper、Exa、Linkup、Perplexity、Google PSE、SearchAPI、SearXNG、Desearch |
| 网页抓取 | `/v1/web/fetch` | Tavily、Exa、Firecrawl、Jina Reader |

另外还有 **System One** 决策模型端点 `/v1/systemone`（OpenCode Go / Zen、Ollama 的 `clef` / `clef-flash`、Nace Drex、v1m 等）。

## 相关页面

- [订阅型提供商](/docs/providers/subscription)
- [低价提供商](/docs/providers/cheap)
- [免费提供商](/docs/providers/free)
- [API 参考](/docs/reference/api)
