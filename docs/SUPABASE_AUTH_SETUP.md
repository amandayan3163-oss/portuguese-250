# Arara Supabase 后端建库与 Google OAuth 最后 2 分钟配置清单

Supabase 项目 **`arara-app`**（区域 `sa-east-1` · South America São Paulo）已通过 MCP 自动创建并完成全部建表、触发器与 RLS 安全策略！前端 [data/auth-config.js](../data/auth-config.js) 已自动接入公开 URL 与 Publishable Key（未包含任何 `service_role` 密钥）。

## 关键项目信息
- **项目名称**：`arara-app`
- **Project Ref**：`uuxmfkeqdfvpboqzyjpa`
- **Supabase URL**：`https://uuxmfkeqdfvpboqzyjpa.supabase.co`
- **Google Cloud Console 回调地址（Callback URL）**：
  ```
  https://uuxmfkeqdfvpboqzyjpa.supabase.co/auth/v1/callback
  ```

## 你只需在控制台完成最后 2 分钟勾选（MCP 暂不开放 Auth 面板开关）
1. **开启匿名登录与手动绑定**：
   - 打开 [Authentication → Settings](https://supabase.com/dashboard/project/uuxmfkeqdfvpboqzyjpa/auth/settings)
   - 开启 **Allow anonymous sign-ins（匿名登录）**
   - 开启 **Enable Manual Linking（用于 `linkIdentity` 游客无感转正）**
2. **配置 Site URL 与 Redirect URLs**：
   - 打开 [Authentication → URL Configuration](https://supabase.com/dashboard/project/uuxmfkeqdfvpboqzyjpa/auth/url-configuration)
   - **Site URL**：`https://amandayan3163-oss.github.io/portuguese-250/`
   - **Redirect URLs** 新增：
     - `https://amandayan3163-oss.github.io/portuguese-250/**`
     - `http://localhost:*/**`
     - `http://127.0.0.1:*/**`
3. **在 Google Cloud Console 填入 Callback URL 并启用 Google Provider**：
   - 在 Google Cloud Console OAuth Web Client 的 **Authorized redirect URIs** 中填入：
     `https://uuxmfkeqdfvpboqzyjpa.supabase.co/auth/v1/callback`
   - 复制生成的 Client ID & Client Secret，填到 [Supabase → Authentication → Providers → Google](https://supabase.com/dashboard/project/uuxmfkeqdfvpboqzyjpa/auth/providers) 并开启保存即可全线打通！
