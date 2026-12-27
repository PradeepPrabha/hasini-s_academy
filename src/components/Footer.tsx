import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react'
import { site } from '../data'

export const Footer = () => <footer className="bg-navy text-sm text-white">
  <div className="wrap grid gap-8 py-8 md:grid-cols-[1fr_.7fr_1.3fr_1.3fr_1fr] md:divide-x md:divide-white/30 [&>div]:md:pl-6">
    <div className="text-center"><img src="/logo.webp" alt="" className="mx-auto w-28"/><b className="text-2xl">HASINI’S</b><p className="tracking-[.4em]">ACADEMY</p></div>
    <div className="flex flex-col gap-2"><b>Menu</b>{[['/about','About'],['/courses','Courses'],['/contact','Contact'],['/admission','Admission']].map(([to,l]) => <Link key={to} to={to}>{l}</Link>)}</div>
    <div className="space-y-3"><b>Contacts</b><a href={`mailto:${site.email}`} className="flex gap-2 break-all"><Mail size={18} className="shrink-0"/>{site.email}</a><a href="tel:+918870633653" className="flex gap-2"><Phone size={18}/>{site.phone}</a>
      <div className="flex gap-4">{[Facebook,Instagram,Youtube].map((I,i) => <span key={i} className="rounded-full bg-white p-2 text-navy"><I size={18}/></span>)}</div></div>
    <div className="space-y-3"><b>Address</b><p className="flex gap-2 leading-relaxed"><MapPin size={18} className="shrink-0"/>{site.address}</p></div>
    <p className="-rotate-6 self-center font-hand text-3xl">Learn Today…<br/>Lead Tomorrow…<span className="mt-1 block h-1 w-24 rounded bg-sun"/></p>
  </div><p className="bg-royal/50 py-3 text-center">© 2026 Hasini’s Academy. All rights reserved.</p></footer>
