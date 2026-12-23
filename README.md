# 多语言 API 代码生成器 · API code generator

生成 Python、Node.js、Go、PHP 调用代码，按目录约束支持三种接口。

[打开工具](https://kit.modbapi.com/ai-api-code-generator/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-code-generator&utm_content=readme&utm_term=markdown) · [English](README.en.md) · [ModbAPI 模型和价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-code-generator&utm_content=readme&utm_term=markdown)

## 示例

先选 Python 和 Chat Completions，检查 messages 字段。改用 Responses 后路径变为 /v1/responses，正文改为 input。

## 使用方法

通过运行环境中的 MODB_API_KEY 读取凭据。Node.js 以 .mjs 保存，PHP 需安装 cURL 扩展。代码会打印原始 JSON 供核对。运行前确认模型支持所选路径。

下载仓库，直接打开 `index.html`，无需安装依赖或填写密钥。仅生成示例，外部执行 API 请求可能计费。

## 配套资源

[模型指南](https://guide.modbapi.com/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-code-generator&utm_content=readme&utm_term=markdown) · [Codex Auto Review 和 Kimi Code：如何验收审查意见？](https://guide.modbapi.com/guide-code-review.html?utm_source=github&utm_medium=referral&utm_campaign=ai-api-code-generator&utm_content=readme&utm_term=markdown) · [codex-auto-review](https://guide.modbapi.com/codex-auto-review.html?utm_source=github&utm_medium=referral&utm_campaign=ai-api-code-generator&utm_content=readme&utm_term=markdown) · [kimi-k2.7-code](https://guide.modbapi.com/kimi-k2.7-code.html?utm_source=github&utm_medium=referral&utm_campaign=ai-api-code-generator&utm_content=readme&utm_term=markdown) · [API 请求组装台](https://kit.modbapi.com/ai-api-playground/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-code-generator&utm_content=readme&utm_term=markdown) · [AI API 错误排查手册](https://kit.modbapi.com/ai-api-error-guide/?utm_source=github&utm_medium=referral&utm_campaign=ai-api-code-generator&utm_content=readme&utm_term=markdown)

## Kit · 2026-12-23

仅按公开目录交集生成 Chat Completions、Responses、Messages。四种语言均从环境读取密钥，未执行示例。


Guide · 2026-12-23 · [models.json](https://guide.modbapi.com/models.json) · [capabilities.json](https://guide.modbapi.com/capabilities.json)
