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
    'Descubra como resolver a peça mais cobrada da sua 2ª fase. Aula fechada e gratuita do Método VDE no dia 07/12 às 20h, para quem vai pela repescagem.',
  icons: { icon: '/olho-2fase.svg' },
  openGraph: {
    title: 'Método VDE 2ª Fase | Aula fechada e gratuita 07/12',
    description:
      'Descubra como resolver a peça mais cobrada da sua 2ª fase. Aula fechada no dia 07/12 às 20h.',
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
