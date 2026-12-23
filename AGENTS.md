# AGENTS.md — 葡语天天学（纯巴葡 pt-BR · V2 深度升级规范）

> 单一事实源。当前仓库为纯静态 Web / PWA 架构（GitHub Pages 根目录可直接部署），离线可用、零构建阻塞、校验 0 警告 / 0 错误。

## 1. 语种锁定（100% 纯巴西葡语 pt-BR）
- 全仓仅支持 **巴西葡萄牙语（`pt-BR`）**，严禁引入非巴西地区变体字段、开关、文案或对照数据。
- “巴西语速/口音听辨”仅对比 `pt-BR` 内的 **慢速跟读（`0.78x`）**、**自然语速（`1.0x`）**、**街头快语/连读吞音（`1.12x`）**。
- `scripts/validate-data.mjs` 与 `scripts/validate-data.ps1` 会全仓扫描并拦截任何违规变体残留键或文案。

## 2. 视觉与动效系统
- **环境复合底色**：`--bg-canvas: #F2F5F3`、`--bg-surface: #FFFFFF`、`--bg-surface-tinted: #F7FAF8`、`--bg-hero-grad`。
- **微信绿主色 + 克制 3D 唇边**：`--brand-primary: #07C160`、`--brand-deep: #05964A`、`--brand-soft: rgba(7, 193, 96, 0.12)`、`--accent-amber: #F59E0B`、`--accent-coral: #EF4444`、`--accent-sky: #0EA5E9`。
- **动效规范**：`--ease-out-expo`、`--ease-spring-tap`；解锁节点柔和光晕呼吸（2.4s）、切换 Tier 横向视差滑入、答对短促亮绿微缩放、答错水平微震（±5px / 260ms）+ 底部抽屉滑出、词块春弹飞入、骨架屏 shimmer、`prefers-reduced-motion: reduce` 完整降级。
- **三段式核心导航**：`练句子`、`刷高频词`、`工坊与备份`。

## 3. 目录结构
- `index.html`：单页入口与骨架加载壳
- `manifest.webmanifest` / `sw.js`：PWA 与离线缓存（`pt250-v2.0.0`）
- `src/app.js`：主应用控制器（三段式导航、四维练习、词句双轨、备份与迁移）
- `src/db/indexeddb.js`：IndexedDB `pt250_db` v2（含 `vocab_meta` 升级迁移与 v1/v2 JSON 备份兼容）
- `src/engine/srs-cross-modal.js`：听/读/写/说四维跨维 SRS + 巴西语速/口音听辨调度
- `src/engine/audio-eval.js`：零 404 双层音频管线、pt-BR 语音优选打分、三档语速、波形动画、麦克风跟读评测
- `src/engine/gacha-streak.js`：连击护盾、盲盒、熔炼炉、纯巴葡文化词条图鉴
- `src/ui/theme-v2.css`：V2 微信绿复合材质与动效系统
- `src/ui/mascot.js`：吉祥物 Bobo SVG 表情组件
- `data/manifest.json`：T1–T6 分层分片索引（当前 T1 250 + T2 首批 250 = **500 句**）
- `data/audio_manifest.json`：音频包版本、pt-BR 音色配置与分片映射
- `data/schemas/sentence.schema.json`：纯巴葡单句 JSON Schema
- `data/tiers/tier-t1-001.js`：T1 核心生存句（`t1_0001`–`t1_0250`）
- `data/tiers/tier-t2-001.js`：T2 日常流转首批（`t2_0251`–`t2_0500`）
- `data/vocab/manifest.json` / `data/vocab/vocab-t1-t2.js`：高频词库双轨（与句库双向反查）
- `scripts/validate-data.ps1` / `scripts/validate-data.mjs`：严格数据与语种锁定校验
- `scripts/generate-audio-manifest.mjs`：批量音频清单脚手架
- `scripts/serve.ps1`：按需启动的本地预览服务器（Windows 零依赖）
- `docs/AUDIO_EXPORT.md`：批量生成/导入 pt-BR `.mp3` 音频包说明

## 4. 校验与扩量约束
- 每批新增语料按 250–500 句独立存放于 `data/tiers/tier-tX-YYY.js`。
- 每次改动后运行校验，必须 `0 警告 / 0 错误`：
  - Windows：`powershell -ExecutionPolicy Bypass -File scripts/validate-data.ps1`
  - Node.js：`node scripts/validate-data.mjs`
- 本地按需预览（平时不要挂起常驻进程）：
  - `powershell -ExecutionPolicy Bypass -File scripts/serve.ps1`
