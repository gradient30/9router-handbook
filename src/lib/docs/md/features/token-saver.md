# Token 节省（RTK）

RTK（Router Token Saver）会在请求进入上游之前压缩工具结果（`tool_result`）等内容，通常可节省 **20–40%** 输入 Token。配合 Caveman 模式，输出侧最高可再降约 65%。

---

## 解决什么问题

编码代理会把 `git diff`、`grep`、`ls`、测试日志等大段工具输出原样塞回上下文。这些内容往往：

- 重复、冗长、对下一轮推理贡献有限
- 快速吃掉订阅的 5 小时窗口
- 在多轮 Agent 循环里指数膨胀

RTK 针对这类 `tool_result` 做结构化压缩，而不是简单截断对话。

## 工作方式

```
CLI 工具
  └─ 带 tool_result 的请求
        ▼
   9Router RTK
   · 压缩 git / 搜索 / 文件列表类输出
   · 保留路径、错误、关键 diff 行
   · 可选 Headroom 代理做更激进的压缩
        ▼
   上游模型（Claude / GLM / Kimi …）
```

压缩发生在网关内部，客户端无需改协议。对 Claude Code、Cline、Cursor、OpenClaw 等走 `/v1` 的工具都生效。

**过滤器：** `git-status`、`find`、`ls`、`tree`、`dedup-log`、`search-list`、`build-output`，以及 v0.5.128 新增的 `pytest` 与 `go-test`（`go test -json`）。测试类过滤器会原样保留失败信息（完整的 FAILURES / ERRORS 段、失败用例的每一行、包与构建错误），只丢弃通过用例的输出；同时按上游风格规范化 ANSI / OSC 序列、回车重绘与末尾空行。`Read` / `read_file` / `view` 的结果不压缩，保证后续 Edit 仍能匹配磁盘上的字节。

RTK 会查看每个 `tool_result` 的前 1KB 自动选择过滤器；如果过滤器失败、抛错或反而让输出变大，会静默保留原文。它在格式翻译之前执行，因此对 OpenAI、Claude、Gemini、Cursor、Kiro、OpenAI Responses 等格式都生效。

v0.5.109 起，RTK 还支持用户自定义系统提示，可注入到 OpenAI、Responses、Claude、Gemini 与 Kiro 各种请求格式中。

## 仪表盘入口

```
仪表盘 → Endpoint → Token Saver
```

可查看：

- 是否启用 RTK / Headroom / Caveman
- 压缩前后 Token 对比
- 按请求的节省量

## 按请求绕过

个别请求不想压缩时，加上：

```http
X-9Router-Token-Saver: off
```

网关会跳过该请求的全部 Token Saver（v0.5.35 起）。

## Caveman 模式

Caveman 用更短、更指令化的系统风格约束模型输出，减少客套话与重复解释。适合：

- 只要补丁 / 命令、不要长篇分析的循环
- 需要压低输出 Token 的批量任务

可在提供商或 Endpoint 页按模型启用，并支持针对上游的风格规则。

## Ponytail（懒惰资深开发者）

Ponytail 会向每个请求注入一段「懒惰资深开发者」系统提示，引导模型写出最小、YAGNI 优先的代码：优先删除而不是新增，优先用标准库而不是新依赖，优先一行写法而不是抽象层。改编自 [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)。

| 级别 | 行为 |
|------|------|
| **Lite** | 只做被要求的事，并指出更省事的替代方案 |
| **Full** | 执行 YAGNI 阶梯：标准库 → 平台原生能力 → 已有依赖 → 一行写法 → 最少代码 |
| **Ultra** | YAGNI 极端模式：先删减，交付一行实现，并在同一回复中质疑需求的其余部分 |

Ponytail 不会牺牲输入校验、防止数据丢失的错误处理、安全性、无障碍，或任何明确要求的内容。在 **仪表盘 → Endpoint → Ponytail** 启用，可与 Caveman（输出简洁）和 RTK（输入压缩）叠加。

## Headroom

Headroom 是可选的外部压缩代理，不打进 9Router 镜像。Docker 中作为边车运行，详见 [Docker 部署](/docs/deployment/docker)。

本地安装：

```bash
pip install "headroom-ai[proxy]"
headroom proxy --port 8787
```

在 **仪表盘 → Endpoint → Token Saver → Headroom** 启用，默认地址 `http://localhost:8787`。Headroom 不可用或返回错误时，9Router 会放行并发送原始请求。Headroom 只压缩文本叶子并写回原字段，保留 Claude 原生文档、工具调用 id / 输入、工具结果、带签名的思考、引用与缓存控制。

典型组合：

1. 本地 RTK 做第一层 tool_result 压缩
2. Headroom 对超长上下文再压缩
3. 仍按 OpenAI / Claude 形状转发给上游

## 能省多少

官方 README 的经验值：

| 手段 | 大致效果 |
|------|----------|
| RTK 压缩 tool_result | 输入 Token 减少 20–40% |
| Caveman 约束输出 | 输出最高再降约 65% |
| Ponytail 精简代码 | 输出 Token 更少，后续重构更少 |
| 三层回退（订阅 → 低价 → 免费） | 避免把溢出流量打到高价 API |

实际比例取决于仓库大小、测试日志长度和 Agent 轮数。建议在仪表盘用量页对比开启前后的 input tokens。

## 相关功能

- [智能路由](/docs/features/smart-routing) — 配额耗尽时自动换模型
- [配额跟踪](/docs/features/quota-tracking) — 看每个提供商还剩多少
- [模型组合](/docs/features/combos) — 把省 Token 的模型串进回退链
