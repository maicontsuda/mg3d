import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'
import { products, formatJPY } from '../../catalog'
import { MG3D_SUPABASE_URL } from '../../lib/supabase-config'
import { fromDbProduct } from '../../lib/product-map'

export function generateStaticParams() {
  return products.map(product => ({ slug: product.slug }))
}

// Produto cadastrado no painel vai para a tabela products do Supabase e nao
// existe no catalog.js estatico. Buscamos no banco para o card da home nao
// levar a uma pagina 404.
async function carregarProduto(slug) {
  const local = products.find(item => item.slug === slug)
  if (local) return local
  const chave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY
  if (!chave) return null
  try {
    const supabase = createClient(MG3D_SUPABASE_URL, chave, { auth: { persistSession: false } })
    const { data } = await supabase.from('products').select('*').eq('slug', slug).maybeSingle()
    return data && data.active !== false ? fromDbProduct(data) : null
  } catch {
    return null
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const product = await carregarProduto(slug)
  if (!product) return {}
  const titulo = `${product.name} — MG3D`
  const descricao = product.desc || product.details || 'Peça impressa em 3D, feita sob demanda no Japão.'
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: `/produtos/${product.slug}` },
    openGraph: {
      title: titulo,
      description: descricao,
      type: 'website',
      url: `/produtos/${product.slug}`,
      images: product.image ? [{ url: product.image, alt: product.name }] : undefined,
    },
    twitter: {
      card: 'summary',
      title: titulo,
      description: descricao,
      images: product.image ? [product.image] : undefined,
    },
  }
}

export default async function ProductPage({ params }) {
  const { slug } = await params
  const product = await carregarProduto(slug)
  if (!product) notFound()

  const telefone = String(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '818036318604').replace(/\D/g, '')
  const mensagemWhats = encodeURIComponent(`Oi! Vi o ${product.name} (${formatJPY(product.price)}) no site e quero saber mais.`)
  const linkWhats = `https://wa.me/${telefone}?text=${mensagemWhats}`

  const imagemAbsoluta = product.image
    ? (String(product.image).startsWith('http') ? product.image : `https://mg3d.vercel.app${product.image}`)
    : undefined
  const disponivel = product.stock_quantity > 0 || product.allow_preorder !== false
  const esquemaProduto = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.details || product.desc || undefined,
    image: imagemAbsoluta ? [imagemAbsoluta] : undefined,
    brand: { '@type': 'Brand', name: 'MG 3D Print' },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'JPY',
      availability: disponivel ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `https://mg3d.vercel.app/produtos/${product.slug}`,
    },
  }

  return <main className="product-detail-page">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(esquemaProduto) }}
    />
    <header className="product-detail-header"><Link className="back-link" href="/#colecao">← Voltar para a coleção</Link><Link className="detail-brand" href="/" aria-label="MG3D início"><img src="/logo-mg.webp" alt="MG 3D Print" /></Link><span className="detail-code">MG3D / {String(product.id).padStart(2, '0')}</span></header>
    <section className="product-detail">
      <div className="detail-image">{product.photo_visible !== false ? <img src={product.image} alt={product.name} /> : <div className="detail-image-hidden">Imagem reservada para produção</div>}{product.badge && <span className="product-badge">{product.badge}</span>}</div>
      <div className="detail-copy"><p className="eyebrow"><span></span> {product.category} / feito no Japão</p><h1>{product.name}</h1><p className="detail-description">{product.details}</p><div className="detail-price">{formatJPY(product.price)}</div><p className="detail-production">{product.stock_quantity > 0 ? `${product.stock_quantity} unidade(s) em estoque` : (product.allow_preorder !== false ? `Disponível por encomenda · prazo de produção: ${product.production}` : 'Produto esgotado no momento')}</p><div className="detail-actions"><a className="button button-dark" href="/#colecao">Voltar e adicionar <span>→</span></a><a className="button whatsapp-button" style={{ background: '#25d366', color: '#06281a' }} href={linkWhats} target="_blank" rel="noopener noreferrer">Pedir pelo WhatsApp</a><a className="detail-contact" href="mailto:maicontsuda@gmail.com?subject=Interesse%20no%20produto%20MG3D">Tenho uma dúvida →</a></div><dl className="spec-grid"><div><dt>Material</dt><dd>{product.material}</dd></div><div><dt>Dimensões</dt><dd>{product.dimensions}</dd></div><div><dt>Cores</dt><dd>{product.colors}</dd></div><div><dt>Produção</dt><dd>{product.production}</dd></div><div><dt>Disponibilidade</dt><dd>{product.stock_quantity > 0 ? `${product.stock_quantity} em estoque` : (product.allow_preorder !== false ? 'Aceita encomenda' : 'Esgotado')}</dd></div></dl></div>
    </section>
    <section className="detail-note"><p className="eyebrow"><span></span> Cada peça tem seu tempo</p><p>Projetado, impresso e finalizado no Japão. Pequenas variações fazem parte do processo e tornam cada objeto especial.</p></section>
  </main>
}
