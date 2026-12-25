/**
 * Arara 云同步与认证公开配置（Supabase 项目：arara-app · South America São Paulo）
 * 安全说明：仅包含公开的 Project URL 与 Publishable Key（前端安全可暴露）；
 * 严禁在前端或仓库中存放任何 service_role / secret key！
 */
export const DEFAULT_AUTH_CONFIG = {
  supabaseUrl: 'https://uuxmfkeqdfvpboqzyjpa.supabase.co',
  supabaseAnonKey: 'sb_publishable_Lg6pmglZWFId20I-pr2poA_l3DMn-fl',
  redirectTo: '' // 留空自动使用当前运行域名 (如 https://amandayan3163-oss.github.io/portuguese-250/)
};
