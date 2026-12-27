import { TypeHeading } from '../components/TypeHeading'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Users, GraduationCap, Trophy, Star, UserRound, BookOpen, Target, Laptop, TrendingUp } from 'lucide-react'
import { courses } from '../data'
import { Hero } from '../components/Hero'

const features = [['Personalized Learning','Interactive Sessions'],['Reading Skills','Better Comprehension'],['Writing Skills','Grammar Basics'],['Memory Boost','Focus & Concentration'],['Mental Math','Problem Solving'],['Live Classes','Recorded Sessions']]
const stats = [[Users,'1000+','Students Enrolled'],[GraduationCap,'15+','Courses Offered'],[Trophy,'Expert','Trainers'],[Star,'Proven','Results']] as const
const reasons = [[UserRound,'bg-royal','Expert Faculty','Learn from experienced and passionate educators.'],[BookOpen,'bg-green-600','Structured Curriculum','Well-designed courses aligned with modern learning needs.'],[Target,'bg-orange-500','Holistic Development','Focus on academics, skills, confidence and personality growth.'],[Laptop,'bg-purple-500','Flexible Learning','Options for offline and online learning to suit your needs.'],[TrendingUp,'bg-pink-500','Proven Results','Thousands of students achieving excellence every year.']] as const
const tabs = ['All Courses','Academic','Skill Development','Language','Enrichment','Online Classes']

export function Courses() {
  const [tab, set] = useState(tabs[0])
  return <>
  <Hero title="Explore Our" accent="Courses" text="Discover a wide range of expertly designed courses that inspire learning, build confidence, and shape a brighter future for your child." />
  <div className="wrap space-y-8 py-6">
    <section><TypeHeading as="h2" className="mb-5 text-center text-2xl font-bold text-navy">Find the Right Course for Your Child</TypeHeading>
      <div className="mb-6 flex flex-wrap justify-center gap-4">{tabs.map(t => <button key={t} aria-pressed={t === tab} onClick={() => set(t)} className={`rounded-lg border border-blue-100 px-5 py-2 text-sm font-medium ${t === tab ? 'bg-navy text-white' : 'text-navy'}`}>{t}</button>)}</div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{courses.map(([,name,text,level,group], i) => (tab === tabs[0] || group === tab) &&
        <article key={name} className="card flex flex-col transition hover:shadow-lg motion-safe:hover:-translate-y-1">
          <div className="flex gap-4"><img src={`/k${i}.webp`} alt="" className="h-20 w-20 rounded-lg" /><div><TypeHeading as="h3" className="text-xl font-bold leading-tight text-navy">{name}</TypeHeading><p className="mt-1 text-sm">{text}</p><span className="mt-2 inline-block rounded-md border border-blue-100 px-3 py-1 text-xs font-semibold text-navy">{level}</span></div></div>
          <ul className="my-3 mt-auto grid grid-cols-2 gap-2 border-t border-blue-100 pt-3 text-xs">{features[i].map(f => <li key={f} className="flex items-center gap-2"><BadgeCheck size={18} className="shrink-0 text-royal" />{f}</li>)}</ul>
          <Link to={i ? '/admission' : '/courses/abacus'} className="btn w-full !rounded-md">Explore Course <ArrowRight size={16} /></Link>
        </article>)}</div></section>
    <div className="grid grid-cols-2 gap-5 rounded-xl bg-blue-50 p-5 md:grid-cols-4">{stats.map(([I,a,b]) => <div key={b} className="flex items-center justify-center gap-3"><I size={36} className="text-royal" /><div className="text-sm"><b className="block text-lg text-navy">{a}</b>{b}</div></div>)}</div>
    <section className="text-center"><p className="text-sm font-semibold uppercase tracking-[.2em] text-navy">Why choose our courses?</p><TypeHeading as="h2" className="mb-4 text-2xl font-bold text-navy">Learning That Builds a Better Tomorrow</TypeHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{reasons.map(([I,color,h,p]) => <div key={h} className="card"><span className={`mx-auto grid h-14 w-14 place-items-center rounded-full text-white ${color}`}><I /></span><TypeHeading as="h3" className="mt-3 text-sm font-bold text-navy">{h}</TypeHeading><p className="mt-1 text-xs">{p}</p></div>)}</div></section>
  </div></>
}
