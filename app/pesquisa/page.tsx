import type { Metadata } from 'next'
import Image from 'next/image'
import Survey from './survey'

export const metadata: Metadata = {
  title: 'Método VDE | Pesquisa rápida',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <main className="flow">
      <img className="bg-mark" src="/olho-2fase.svg" alt="" aria-hidden="true" />
      <div className="wrap flow-wrap">
        <div className="flow-logo">
          <Image src="/logo-2fase.svg" alt="Método VDE · OAB 2ª fase" width={150} height={42} priority />
        </div>
        <Survey />
      </div>
    </main>
  )
}
