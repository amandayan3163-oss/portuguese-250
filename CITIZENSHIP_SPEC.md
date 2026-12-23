# CITIZENSHIP_SPEC.md — 葡语天天学 · 巴西入籍专区（Celpe-Bras 专项规范）

## 1. 业务定位与核心边界
- 面向巴西入籍（Naturalização Brasileira）语言门槛——**Celpe-Bras（目标等级：Intermediário 及以上）**的独立专项模块。
- **数据严格隔离**：所有入籍数据存放在 `data/citizenship/`，绝不修改或混入 `data/tiers/tier-t*.js` 的编号与内容。
- **能力复用**：复用纯 `pt-BR` 双层音频管线（三档语速）、IndexedDB 持久化（独立 `citizenship_progress` 键）与 JSON 备份/恢复机制；入籍高频词打标 `tags: ["celpe_bras"]`。

## 2. 4 份核心分片文件（MVP 全量实装）
- `data/citizenship/oral_qa.json`：口试破冰（前 5 分钟）**20 题**，覆盖 `self_intro` / `brazil_life` / `work` / `family` / `city` / `future` 六大维度。
- `data/citizenship/topic_cards.json`：看图聊巴西（后 15 分钟）**10 张**社会议题卡（环保、公交、SUS、租房物价、Pix、网络安全、职场、邻里社区、教育、节日文化）。
- `data/citizenship/writing_templates.json`：笔试应用文拆解 **4 种**高频文体（读者来信 / 正式建议投诉邮件 / 观点短文 / 社交平台倡议帖）。
- `data/citizenship/listening_briefs.json`：听转写微练习 **5 段** 45–90 秒新闻/电台/街采短文本（默认盲听模式 + 三档语速 + 关键事实与立场对照）。

## 3. UI 与验收
- “学习”页顶部与侧栏提供高亮入口：「巴西入籍专区 · Celpe-Bras」。
- 专区顶部显示轻量实时进度条，内部含 4 个平滑胶囊子 Tab。
- `scripts/validate-data.ps1` / `scripts/validate-data.mjs` 完整校验必填字段、ID 唯一性与零非 `pt-BR` 残留。
- `sw.js` 缓存清单纳入 `data/citizenship/*.json`，离线可用。
