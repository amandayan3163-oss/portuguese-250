# 批量导出与接入 pt-BR 音频包说明

本仓库默认使用 **零 404 双层音频管线**：当 `data/manifest.json` 中 `"audio_pack_enabled": false` 时，应用不会发起任何 `.mp3` 探测请求，而是直接按 `pt-BR` 原生音色评分选择最佳 `speechSynthesis` 语音进行朗读。

## 接入真实 MP3 音频包步骤
1. 使用任意你偏好的 TTS / 录音管线（如 Edge-TTS、Azure Speech、Google Cloud TTS、ElevenLabs 或真人录制，**切勿把 API Key 写入仓库**），按 `audio_id` 导出巴西葡萄牙语（`pt-BR`）音频：
   - 路径格式：`audio/pt-br/T1/t1_0001.mp3`、`audio/pt-br/T2/t2_0251.mp3`
2. 运行清单生成脚本自动扫描并回填 `data/audio_manifest.json`：
   ```bash
   node scripts/generate-audio-manifest.mjs
   ```
3. 将 `data/manifest.json` 中的 `"audio_pack_enabled"` 改为 `true`，并将 `data/audio_manifest.json` 中的 `"enabled"` 改为 `true`。
4. Service Worker 与 `src/engine/audio-eval.js` 会自动按需播放 `.mp3` 并写入 Cache Storage 离线缓存；缺失的单条仍无缝降级至 `pt-BR` TTS。

## 推荐 Edge-TTS 免费本地批量命令示例（仅供参考）
```bash
# 示例：使用巴西神经女声 pt-BR-FranciscaNeural 批量合成（需本机自行安装 edge-tts）
edge-tts --voice pt-BR-FranciscaNeural --text "Você pode me ver um café com leite, por favor?" --write-media audio/pt-br/T1/t1_0001.mp3
```
