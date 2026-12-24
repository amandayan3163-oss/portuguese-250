/**
 * Arara 云同步与 Google 一键绑定配置（Supabase 免费版）
 * 只需在 Supabase 控制台创建免费项目 + 在 Google Cloud Console 填入回调地址：
 *   https://amandayan3163-oss.github.io/portuguese-250/
 * 然后把你的 Project URL 与 Anon Public Key 填在下方（或直接在 App 内「我的 -> 绑定配置」粘贴保存即可立即生效）。
 */
export const DEFAULT_AUTH_CONFIG = {
  supabaseUrl: '',       // 例如: 'https://your-project-ref.supabase.co'
  supabaseAnonKey: '',   // 例如: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
  redirectTo: ''         // 留空自动使用当前 GitHub Pages 地址 (location.origin + location.pathname)
};
