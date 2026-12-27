import { ReactNode, useState, FormEvent } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowRight, Menu } from 'lucide-react'
import { nav, site } from './data'
export function Header() {
  const [open, set] = useState(false)
  return <header className="bg-navy text-white"><div className="wrap flex flex-wrap items-center justify-between py-3">
    <Link to="/" className="flex items-center gap-2 font-bold"><img src="/logo.webp" alt="" className="h-16 w-16"/>HASINI’S<br/>ACADEMY</Link>
    <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => set(!open)}><Menu/></button>
    <nav onClick={() => set(false)} className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 py-3 text-sm lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-8`}>
      {nav.map(([to,l]) => <NavLink key={to} to={to} className={({isActive}) => `border-b-2 pb-1 ${isActive ? 'border-sky' : 'border-transparent'}`}>{l}</NavLink>)}
      <Link to="/admission" className="btn !bg-white !text-navy">Admission <ArrowRight size={16}/></Link>
    </nav></div></header>
}
export const Hero = ({title, accent, text, img='girl', children}:{title:string;accent:string;text:string;img?:string;children?:ReactNode}) =>
  <section className="bg-navy text-white"><div className="wrap grid items-end gap-6 md:grid-cols-2">
    <div className="self-center py-10"><h1 className="text-4xl font-bold leading-tight md:text-6xl">{title} <span className="text-sky">{accent}</span></h1><p className="mt-4 max-w-md">{text}</p><div className="mt-6 flex flex-wrap gap-3">{children}</div></div>
    <img src={`/${img}.webp`} alt="" className="w-full max-w-md justify-self-end [mask-image:linear-gradient(to_right,transparent,black_20%)]"/>
  </div></section>
export const Title = ({children}:{children:ReactNode}) => <h2 className="mb-6 text-center text-2xl font-bold text-navy md:text-3xl">{children}</h2>
export const Tiles = ({items}:{items:string[][]}) => <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(([h,p]) => <div key={h} className="card"><h3 className="font-semibold text-navy">{h}</h3><p className="mt-1 text-sm">{p}</p></div>)}</div>
export const Stats = ({items}:{items:string[][]}) => <div className="flex flex-wrap justify-around gap-6 rounded-xl bg-blue-50 p-6 text-center">{items.map(([n,l]) => <div key={l}><b className="block text-2xl text-navy">{n}</b><span className="text-sm">{l}</span></div>)}</div>
/* Opens the visitor's email app; connect a backend or form service to receive directly. */
export function MailForm({subject, fields, button}:{subject:string;fields:string[];button:string}) {
  const send = (e: FormEvent<HTMLFormElement>) => { e.preventDefault()
    const body = [...new FormData(e.currentTarget)].map(([k,v]) => `${k}: ${v}`).join('\n')
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` }
  return <form onSubmit={send} className="card grid gap-3 sm:grid-cols-2">{fields.map(f => <label key={f} className="text-sm font-medium">{f}
    {f === 'Message' || f === 'Address' ? <textarea name={f} required className="field" rows={3}/> : <input name={f} required className="field" type={f === 'Date of birth' ? 'date' : f === 'Email' ? 'email' : f === 'Phone' ? 'tel' : 'text'}/>}</label>)}
    <button className="btn sm:col-span-2">{button}</button></form>
}
export const Footer = () => <footer className="mt-12 bg-navy text-sm text-white"><div className="wrap grid gap-8 py-10 md:grid-cols-4">
  <img src="/logo.webp" alt="Hasini’s Academy" className="w-28"/>
  <div className="flex flex-col gap-1"><b>Menu</b>{[...nav,['/admission','Admission']].map(([to,l]) => <Link key={to} to={to}>{l}</Link>)}</div>
  <div><b>Contacts</b><p><a href={`mailto:${site.email}`}>{site.email}</a></p><p><a href="tel:+918870633653">{site.phone}</a></p><p>{site.hours}</p></div>
  <div><b>Address</b><p>{site.address}</p><p className="mt-3 font-hand text-3xl">Learn Today… Lead Tomorrow…</p></div>
</div><p className="border-t border-white/20 py-3 text-center">© 2026 Hasini’s Academy. All rights reserved.</p></footer>
