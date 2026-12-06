import { createClient } from '@supabase/supabase-js'
import { MG3D_SUPABASE_URL } from '../../lib/supabase-config'

export const dynamic = 'force-dynamic'

// Mantém o projeto Supabase do plano gratuito ativo: o plano Free pausa o
// projeto após 1 semana sem atividade. Esta rota é chamada por um cron da
// Vercel (ver vercel.json) e faz uma leitura mínima, o que conta como atividade.
export async function GET() {
  const chave =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY

  if (!chave) {
    return Response.json({ ok: false, motivo: 'chave_publica_ausente' }, { status: 500 })
  }

  try {
    const supabase = createClient(MG3D_SUPABASE_URL, chave, { auth: { persistSession: false } })
    const { error } = await supabase.from('products').select('id', { head: true, count: 'exact' })
    if (error) {
      return Response.json({ ok: false, motivo: error.message }, { status: 502 })
    }
    return Response.json({ ok: true, verificado_em: new Date().toISOString() })
  } catch (erro) {
    return Response.json({ ok: false, motivo: String(erro?.message || erro) }, { status: 502 })
  }
}
