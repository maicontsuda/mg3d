// URL do Supabase. A variável de ambiente tem prioridade — assim, quando o
// projeto for recriado, basta trocar NEXT_PUBLIC_SUPABASE_URL na Vercel.
export const MG3D_SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://kzfbiyygbjrhjlbdsxsd.supabase.co'

export function getSupabaseUrl() {
  return MG3D_SUPABASE_URL
}
