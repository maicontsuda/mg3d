import './globals.css'

const SITE_URL = 'https://mg3d.vercel.app'
const DESCRICAO = 'Produtos impressos em 3D feitos sob demanda no Japão: luminárias, vasos e presentes personalizados.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'MG3D — Inovação em cada camada',
  description: DESCRICAO,
  keywords: ['impressão 3D', 'Japão', 'presente personalizado', 'luminária litofane', 'vaso 3D', '3Dプリント', 'オーダーメイド'],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: 'MG 3D Print',
    title: 'MG3D — Inovação em cada camada',
    description: DESCRICAO,
    images: [{ url: '/logo-mg.webp', width: 900, height: 900, alt: 'MG 3D Print' }],
  },
  twitter: {
    card: 'summary',
    title: 'MG3D — Inovação em cada camada',
    description: DESCRICAO,
    images: ['/logo-mg.webp'],
  },
}

const ORGANIZACAO = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MG 3D Print',
  alternateName: 'MG3DPrinterJapan',
  url: SITE_URL,
  logo: `${SITE_URL}/logo-mg.webp`,
  areaServed: 'JP',
  sameAs: [
    'https://www.instagram.com/mg3dprintjapan/',
    'https://www.facebook.com/people/MG3D/61595370638713/',
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZACAO) }}
        />
        {children}
      </body>
    </html>
  )
}
