import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Método VDE 2ª Fase | Aula fechada e gratuita 07/12',
  description:
    'Inscreva-se gratuitamente na aula fechada de 2ª fase do Método VDE, no dia 07/12 às 20h. Ainda dá tempo de ser aprovado com a repescagem.',
  icons: { icon: '/olho-2fase.svg' },
  openGraph: {
    title: 'Método VDE 2ª Fase | Aula fechada e gratuita 07/12',
    description:
      'Ainda dá tempo de ser aprovado com a repescagem. Aula fechada de 2ª fase no dia 07/12 às 20h.',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body>{children}</body>
    </html>
  )
}
