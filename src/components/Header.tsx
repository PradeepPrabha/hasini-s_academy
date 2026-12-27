import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Menu } from 'lucide-react'
import { nav } from '../data'

export function Header() {
  const [open, set] = useState(false)
  return <header className="bg-navy text-white"><div className="wrap flex flex-wrap items-center justify-between py-3">
    <Link to="/" className="flex items-center gap-2"><img src="/logo.webp" alt="" className="w-20"/><span className="text-2xl font-bold leading-none">HASINI’S<span className="block text-sm font-medium tracking-[.45em]">ACADEMY</span></span></Link>
    <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => set(!open)}><Menu/></button>
    <nav onClick={() => set(false)} className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 py-3 text-sm font-medium lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-10`}>
      {nav.map(([to,l]) => <NavLink key={to} to={to} className={({isActive}) => `border-b-2 pb-1 ${isActive ? 'border-sky text-sky' : 'border-transparent'}`}>{l}</NavLink>)}
    </nav>
    <Link to="/admission" className="hidden items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-navy lg:flex">Admission <ArrowRight size={16}/></Link>
    {open && <Link to="/admission" onClick={() => set(false)} className="w-full font-semibold lg:hidden">Admission</Link>}
  </div></header>
}
