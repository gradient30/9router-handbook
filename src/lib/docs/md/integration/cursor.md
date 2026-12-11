# Cursor 集成

将 9Router 与 Cursor IDE 集成，通过 9Router 的智能路由系统转发你的 AI 请求。

## 前置要求

- 已安装 Cursor IDE
- Cursor Pro 账户（使用自定义 API endpoint 必需）
- 9Router 本地运行，或已启用隧道 / 云端 endpoint
- 来自 9Router 仪表盘的 API key

## 连接方式

上游 README 的「CLI Integration」一节给出的 Cursor 配置使用**本地地址**：

```
Settings → Models → Advanced:
  OpenAI API Base URL: http://localhost:20128/v1
  OpenAI API Key: [从 9router 仪表盘获取]
  Model: cc/claude-opus-4-7
```

也可以填写 Combo 名称，例如 `premium-coding`。

> **注意：** 上游仪表盘 **CLI Tools → Cursor** 卡片仍提示「Cursor 会通过自己的服务器转发请求，因此不支持本地 endpoint，请在设置中启用 Tunnel 或 Cloud Endpoint」，并要求 Cursor Pro。两种说法并存：先按 README 使用 `http://localhost:20128/v1`；如果 Cursor 报连接错误、无法访问本地地址，再改用 9Router 的隧道地址或云端 endpoint `https://9router.com/v1`（见下文「隧道 / 云端 Endpoint」）。

## 设置

### 1. 打开 Cursor 设置

1. 打开 Cursor IDE
2. 进入 **Settings**（Cmd/Ctrl + ,）
3. 导航到 **Models** 部分，展开 **Advanced**

### 2. 启用 OpenAI API

1. 找到 **OpenAI API key** 选项
2. 启用开关以激活自定义 API 配置

### 3. 配置 Base URL

将 **OpenAI API Base URL** 设为：

```
http://localhost:20128/v1
```

**步骤：**
1. 在 Models 设置中找到 **Base URL** 字段
2. 输入：`http://localhost:20128/v1`（末尾包含 `/v1`）
3. 点击 **Save**

### 4. 添加 API Key

1. 在 **API Key** 字段中输入你的 9Router API key
2. 可在 9Router 仪表盘的 API Keys / Endpoint 页面复制
3. 点击 **Save**

### 5. 添加自定义模型

1. 点击 **View All Models** 按钮
2. 点击 **Add Custom Model**
3. 输入 9Router 的模型名，需带提供商前缀，例如 `cc/claude-opus-4-7`，或 Combo 名称如 `premium-coding`
4. 点击 **Add**

### 6. 选择模型

1. 在 Cursor 聊天界面，点击模型选择下拉菜单
2. 从列表中选择你的自定义模型
3. 开始在 Cursor 中使用 9Router！

## 配置示例

你的 Cursor 设置应如下所示：

```
OpenAI API: ✓ 已启用
Base URL: http://localhost:20128/v1
API Key: [从 9Router 仪表盘复制]
Custom Models: cc/claude-opus-4-7, premium-coding
```

## 可用模型

你可以使用 9Router 中已连接提供商的任意模型或 Combo。模型名需要带提供商前缀：

| 模型名 | 提供商 | 描述 |
|------------|----------|-------------|
| `cc/claude-opus-4-7` | Claude Code | 上游 README 的 Cursor 示例模型 |
| `cc/claude-sonnet-4-6` | Claude Code | 平衡速度与质量 |
| `cx/gpt-5.3-codex` | OpenAI Codex | 编码任务 |
| `cu/claude-4.6-opus-max` | Cursor 订阅 | 通过 9Router 连接的 Cursor 订阅模型 |
| `kr/claude-sonnet-4.5` | Kiro | 免费层兜底 |
| `premium-coding` | Combo | 自定义回退链 |

实际可用模型以仪表盘或 `GET /v1/models` 为准。

## 使用

### 聊天界面

1. 打开 Cursor 聊天（Cmd/Ctrl + L）
2. 从下拉菜单中选择模型
3. 通过 9Router 与 AI 对话

### 内联代码生成

1. 在编辑器中选中代码
2. 按 Cmd/Ctrl + K
3. 输入 prompt
4. Cursor 会通过 9Router 生成代码

### 代码解释

1. 在编辑器中选中代码
2. 按 Cmd/Ctrl + L
3. 询问 "Explain this code"
4. 通过 9Router 获得 AI 驱动的解释

## 故障排除

### "Invalid API Key" 错误

1. 在 9Router 仪表盘中确认 API key
2. 确保复制了完整的 key
3. 检查 API key 是否已停用或过期（v0.6.1 起密钥可设置过期时间与用量限额）
4. 尝试重新生成 API key

### "Model Not Found" 错误

1. 确认模型名与 9Router 中的名称完全一致，并带提供商前缀
2. 检查 9Router 仪表盘中提供商连接是否激活
3. 确认连接的提供商中包含该模型
4. 例如使用 `cc/claude-opus-4-7`，而不是不带前缀的 `claude-opus-4-7`

### 连接问题

1. 确认 9Router 正在运行：`curl http://localhost:20128/api/health`
2. 确认 Base URL 为 `http://localhost:20128/v1`
3. 检查网络连接；若启用了 VPN 或代理，尝试关闭
4. 如果 Cursor 无法访问本地地址，改用隧道或云端 endpoint（见下节）

### Localhost 无法使用

上游 README 的 Cursor 示例使用 `http://localhost:20128/v1`。如果按此配置后 Cursor 仍无法连接本地 9Router（仪表盘 Cursor 卡片提示 Cursor 经自己的服务器转发请求），请使用 9Router 的隧道或云端 endpoint。

## 隧道 / 云端 Endpoint

当 Cursor 无法访问本地地址时：

1. 在 9Router 仪表盘中启用 **Tunnel**，或启用云端 endpoint 并执行同步
2. 复制得到的公网地址
3. 在 Cursor 的 **OpenAI API Base URL** 中填入该地址（云端为 `https://9router.com/v1`）
4. 使用已同步到云端的 API key

## 最佳实践

1. **使用模型别名或 Combo**：为常用模型在 9Router 中创建简短别名，或用 Combo 自动回退
2. **监控使用**：在 9Router 仪表盘查看用量统计和成本
3. **轮换 API Keys**：为安全起见定期轮换 API key
4. **测试模型**：尝试不同模型，找到最适合你场景的那个
