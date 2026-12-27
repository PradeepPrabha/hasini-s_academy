import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Menu } from 'lucide-react'
import { nav } from '../data'

export function Header() {
  const [open, set] = useState(false)
  return <header className="bg-navy text-white"><div className="wrap flex flex-wrap items-center justify-between py-3">
    <Link to="/" aria-label="Hasini’s Academy home" className="flex shrink-0 items-center gap-4"><img src="/logo.webp" alt="" className="h-16 w-auto"/>
      <span className="flex flex-col gap-1 leading-none"><span className="text-2xl font-bold tracking-wide">HASINI’S</span><span className="flex justify-between text-xs font-medium" aria-hidden>{[...'ACADEMY'].map((c,i) => <span key={i}>{c}</span>)}</span></span></Link>
    <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => set(!open)}><Menu/></button>
    <nav onClick={() => set(false)} className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 py-3 text-sm font-medium lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-10`}>
      {nav.map(([to,l]) => <NavLink key={to} to={to} className={({isActive}) => `border-b-2 pb-1 ${isActive ? 'border-sky text-sky' : 'border-transparent'}`}>{l}</NavLink>)}
    </nav>
    <Link to="/admission" className="hidden items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-navy lg:flex">Admission <ArrowRight size={16}/></Link>
    {open && <Link to="/admission" onClick={() => set(false)} className="w-full font-semibold lg:hidden">Admission</Link>}
  </div></header>
}
