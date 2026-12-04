'use client'

import { useEffect, useRef, useState } from 'react'
import { AREAS } from './config'

/* Caixa de seleção da área de 2ª fase, no lugar do <select> nativo
   (o menu nativo do sistema não segue a identidade da página).
   O valor vai num input escondido com name="area", então o FormData
   do formulário continua igual. Teclado: setas, Enter/Espaço, Esc, Tab. */
export default function AreaSelect() {
  const [value, setValue] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [invalid, setInvalid] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  function openList() {
    setActive(Math.max(0, AREAS.indexOf(value)))
    setOpen(true)
  }

  function choose(i: number) {
    setValue(AREAS[i])
    setInvalid(false)
    setOpen(false)
    btn.current?.focus()
  }

  function onKey(e: React.KeyboardEvent) {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openList() }
      return
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(AREAS.length - 1, a + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)) }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0) }
    else if (e.key === 'End') { e.preventDefault(); setActive(AREAS.length - 1) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active) }
    else if (e.key === 'Escape') { e.preventDefault(); setOpen(false) }
    else if (e.key === 'Tab') setOpen(false)
  }

  return (
    <div className={`pick${open ? ' open' : ''}${invalid ? ' invalid' : ''}`} ref={wrap}>
      <button
        type="button"
        id="area"
        ref={btn}
        className="pick-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="area-list"
        aria-activedescendant={open ? `area-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKey}
      >
        <span className={`val${value ? '' : ' ph'}`}>{value || 'Selecione a sua área'}</span>
        <svg className="chev" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
      </button>

      {/* valor real do formulário; required dispara a validação no envio */}
      <input
        className="pick-hidden"
        name="area"
        value={value}
        onChange={() => {}}
        required
        tabIndex={-1}
        aria-hidden="true"
        onInvalid={(e) => {
          e.preventDefault()
          setInvalid(true)
          btn.current?.focus()
        }}
      />

      {open && (
        <ul className="pick-list" id="area-list" role="listbox" ref={list} aria-label="Área de 2ª fase">
          {AREAS.map((a, i) => (
            <li
              key={a}
              id={`area-opt-${i}`}
              data-i={i}
              role="option"
              aria-selected={a === value}
              className={`pick-opt${i === active ? ' active' : ''}${a === value ? ' sel' : ''}`}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(i)}
            >
              <span className="bullet" />
              {a}
              {a === value && (
                <svg className="check" viewBox="0 0 24 24" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              )}
            </li>
          ))}
        </ul>
      )}
      {invalid && <p className="pick-err">Selecione a sua área de 2ª fase.</p>}
    </div>
  )
}
