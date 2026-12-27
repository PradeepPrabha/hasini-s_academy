import { TypeHeading } from '../components/TypeHeading'
import { HomeHero } from '../components/HomeHero'
import { useRef, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Eye, Target, Users, Trophy, Star } from 'lucide-react'
import { why, reviews } from '../data'

const tints = ['#fef4d3', '#e3effe', '#feeee9', '#fef4d7', '#e1f0fd', '#fef5d1']
const names = ['Abacus & Speed Math','Praveen Uttradh','Hindi Language','Brain Development','Vedic Maths','Online Classes']
const Label = ({children}:{children:ReactNode}) => <p className="text-sm font-semibold uppercase tracking-[.2em] text-royal">{children}</p>
const Head = ({label,title}:{label:string;title:string}) => <div className="mb-5 text-center"><div className="flex items-center justify-center gap-4 before:h-px before:w-24 before:bg-royal/40 after:h-px after:w-24 after:bg-royal/40"><Label>{label}</Label></div><TypeHeading as="h2" className="text-3xl font-bold text-navy">{title}</TypeHeading></div>

export function HomePage() {
  const row = useRef<HTMLDivElement>(null)
  const slide = (d:number) => row.current?.scrollBy({left: d * 340, behavior: 'smooth'})
  return <>
  <HomeHero/>

  <section className="wrap grid gap-6 py-6 lg:grid-cols-[1.1fr_1.2fr_.9fr]">
    <img src="/class.webp" alt="Teacher helping students" className="h-full w-full rounded-2xl object-cover"/>
    <div><Label>About Us</Label><TypeHeading as="h2" className="mt-2 text-3xl font-bold leading-tight text-navy">Building a Brighter Future Through <span className="text-royal">Education</span></TypeHeading>
      <p className="my-3 text-sm">At our academy, we believe that education goes beyond textbooks. We are dedicated to nurturing confidence, creativity, communication, and analytical thinking in young learners. By creating a supportive and vibrant learning environment, we motivate students to excel.</p>
      <div className="grid grid-cols-3 divide-x divide-blue-200 rounded-xl bg-blue-50 py-3 text-center text-sm text-navy">{([[Users,'1000+','Students Trained'],[Trophy,'Since','2016'],[Star,'Trusted','by Parents']] as const).map(([I,a,b]) => <div key={b}><I className="mx-auto text-royal"/><b className="block">{a}</b>{b}</div>)}</div></div>
    <div className="grid gap-3">{([[Eye,'VISION','To empower students with knowledge, skills, confidence, and lifelong learning abilities.'],[Target,'MISSION','We deliver engaging, student centred classes and building strong foundations with fun, interactive methods.']] as const).map(([I,h,p]) => <div key={h} className="flex gap-3 rounded-xl bg-blue-50 p-4"><I size={32} className="shrink-0 text-royal"/><div className="text-sm"><b className="text-navy">{h}</b><p>{p}</p></div></div>)}</div>
  </section>

  <section className="wrap py-2"><Head label="Our Courses" title="Explore Our Courses"/><div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">{names.map((n,i) => <Link key={n} to={i ? '/courses' : '/courses/abacus'} style={{background: tints[i]}} className="rounded-xl p-3 text-center transition motion-safe:hover:-translate-y-2 hover:shadow-lg text-sm font-semibold text-navy shadow-sm"><img src={`/c${i}.webp`} alt="" className="mx-auto mb-2 h-16"/>{n}</Link>)}</div></section>

  <section className="mt-6 bg-gradient-to-r from-white to-blue-100"><div className="wrap grid items-center gap-6 py-5 md:grid-cols-3">
    <div><Label>Why Hasini’s Academy</Label><TypeHeading as="h2" className="my-3 text-3xl font-bold text-navy">Your Child’s Success Our Priority</TypeHeading><p className="text-sm">Diverse & Result-Oriented Programs, Personalized Learning, Continuous Progress Tracking and a Supportive Environment make Hasini’s Academy a trusted choice for every family.</p><Link to="/why" className="btn mt-4">Know More <ArrowRight size={16}/></Link></div>
    <ul className="space-y-3 text-sm font-medium text-navy">{why.map(w => <li key={w} className="flex gap-2"><CheckCircle2 size={20} className="shrink-0 fill-royal text-white"/>{w}</li>)}</ul>
    <img src="/trophy.webp" alt="World record holders" className="w-full mix-blend-multiply"/></div></section>

  <section className="wrap py-6"><Head label="What Parents Say" title="Our Happy Parents"/><div className="flex items-center gap-3">
    <button onClick={() => slide(-1)} aria-label="Previous review" className="rounded-full bg-navy p-2 text-white"><ChevronLeft/></button>
    <div ref={row} className="flex flex-1 snap-x gap-4 overflow-x-auto py-2">{reviews.map(([n,t],i) => <figure key={n} className="card flex w-80 shrink-0 snap-start gap-3"><span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-xl text-white ${['bg-indigo-500','bg-teal-600','bg-green-600','bg-royal'][i]}`}>{n[0]}</span><div className="text-sm"><b className="text-navy">{n}</b><p><span className="text-sun">★★★★★</span> 5.0</p><blockquote>{t}</blockquote></div></figure>)}</div>
    <button onClick={() => slide(1)} aria-label="Next review" className="rounded-full bg-navy p-2 text-white"><ChevronRight/></button></div></section>
  </>
}
