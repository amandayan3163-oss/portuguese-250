# Arara 「静默游客 + Google 一键无感转正」5 分钟免费配置指南

前端认证与无损云同步代码（[auth-sync.js](../src/engine/auth-sync.js) + [auth-view.js](../src/ui/auth-view.js)）已全部开发就绪，你只需按下面 3 步填入免费凭证即可立即上线跨设备云同步：

## 第 1 步：创建免费 Supabase 项目并开启匿名登录（2 分钟）
1. 登录 [Supabase Dashboard](https://supabase.com/dashboard) 新建一个免费项目（Free Tier 含 50,000 MAU，完全够用）。
2. 进入 **Authentication → Providers → Anonymous Sign-Ins**：勾选启用 **Allow anonymous sign-ins**。
3. 进入 **Authentication → Settings**：勾选启用 **Enable Manual Linking**（用于 `linkIdentity` 保持原游客 `user_id` 不变无损转正）。
4. 进入 **Authentication → URL Configuration**：
   - **Site URL** 填：`https://amandayan3163-oss.github.io/portuguese-250/`
   - **Redirect URLs** 新增：`https://amandayan3163-oss.github.io/portuguese-250/`

## 第 2 步：在 Google Cloud Console 创建免费 OAuth 客户端 ID（2 分钟）
1. 打开 [Google Cloud Console → APIs & Services → Credentials](https://console.cloud.google.com/apis/credentials)。
2. 点击 **Create Credentials → OAuth client ID** → 类型选 **Web application**。
3. 在 **Authorized redirect URIs** 中填入 Supabase 提供的回调地址：
   - `https://<你的Supabase项目Ref>.supabase.co/auth/v1/callback`
4. 复制生成的 **Client ID** 与 **Client Secret**，回到 Supabase **Authentication → Providers → Google** 填入并开启。

## 第 3 步：在 Supabase SQL Editor 创建云同步表（30 秒）
```sql
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

create policy "Users can read own progress"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "Users can upsert own progress"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on public.user_progress for update
  using (auth.uid() = user_id);
```

## 第 4 步：填入配置立即生效（30 秒）
在 [data/auth-config.js](../data/auth-config.js) 中填入你的 `supabaseUrl` 和 `supabaseAnonKey`（或者直接在网页端「我的 → 去绑定 → 使用 Google 账号登录」弹出的配置框中粘贴测试），推送即可全球生效！

> 未来打包上架 App Store 时，只需在同一个 Supabase 项目的 **Authentication → Providers → Apple** 中勾选开启即可，所有 `user_id` 与云同步表结构零改动。
