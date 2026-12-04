import Image from 'next/image'
import LeadForm from './lead-form'
import { EVENTO } from './config'

/* Data, hora e formato da aula ficam em app/config.ts (EVENTO).
   Áreas do formulário também (AREAS). */

/** Porcentagem mostrada na barra de ingressos do formulário */
const INGRESSOS_PREENCHIDOS = 90

const IconCalendar = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4m8-4v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>
)
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
)
const IconLock = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
)

export default function Page() {
  return (
    <>
      <div className="topbar">
        <img src="/estrela.svg" alt="" aria-hidden="true" />
        <span>Aula fechada · <b>{EVENTO.data} às {EVENTO.hora}</b></span>
        <img src="/estrela.svg" alt="" aria-hidden="true" />
      </div>

      <main>
        <img className="bg-mark" src="/olho-2fase.svg" alt="" aria-hidden="true" />

        <section className="hero" id="topo">
          <div className="wrap">
            <div className="hero-logo hero-in">
              <Image src="/logo-2fase.svg" alt="Método VDE · OAB 2ª fase" width={198} height={56} priority />
            </div>


            <h1 className="hero-in" style={{ '--delay': '0.08s' } as React.CSSProperties}>
              Descubra como resolver a <span className="grad-text">peça mais cobrada</span> da sua <span className="grad-text">2ª&nbsp;fase!</span>
            </h1>

            <p className="hero-sub hero-in" style={{ '--delay': '0.22s' } as React.CSSProperties}>
              Clique no botão abaixo e receba seu ingresso para a <b>aula fechada no dia {EVENTO.data}</b>.
            </p>

            <div className="hero-meta hero-in" style={{ '--delay': '0.3s' } as React.CSSProperties}>
              <span className="meta"><IconCalendar />{EVENTO.data}</span>
              <span className="meta"><IconClock />{EVENTO.hora}</span>
              <span className="meta"><IconLock />{EVENTO.formato}</span>
            </div>

            <div className="capture hero-in" id="inscricao" style={{ '--delay': '0.38s' } as React.CSSProperties}>
              <span className="flag">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.33 2q2 0 3.67-.8a1 1 0 0 1 1.4.9v9.5a1 1 0 0 1-.4.8 6 6 0 0 1-3.6 1.2c-3 0-5-2-7.33-2q-2 0-3.67.8" /></svg>
                Repescagem
              </span>
              <p className="capture-title">Garanta seu ingresso gratuito</p>
              <LeadForm />
              <div className="seats" style={{ '--pct': `${INGRESSOS_PREENCHIDOS}%` } as React.CSSProperties}>
                <div className="seats-top">
                  <b>Ingressos preenchidos</b>
                  <strong>{INGRESSOS_PREENCHIDOS}%</strong>
                </div>
                <div className="seats-bar" role="progressbar" aria-valuenow={INGRESSOS_PREENCHIDOS} aria-valuemin={0} aria-valuemax={100} aria-label="Ingressos preenchidos"><span /></div>
                <p className="seats-note">Restam poucos ingressos para a aula fechada.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site">
        <div className="wrap">© {new Date().getFullYear()} Método VDE · Todos os direitos reservados</div>
      </footer>
    </>
  )
}
