import { TypeHeading } from '../components/TypeHeading'
import { GraduationCap, Target, BookOpen, HeartHandshake, TrendingUp, ShieldCheck, Users, Trophy, Star, Lightbulb, Heart, Rocket, Lock, Globe, Handshake } from 'lucide-react'
import { Hero } from '../components/Hero'

const trust = [[GraduationCap,'Experienced Educators','Our expert teachers are passionate about helping every student discover their potential and achieve excellence.'],[Target,'Holistic Development','We focus on academics, life skills, confidence, creativity, and values to shape well-rounded individuals.'],[BookOpen,'Innovative Learning','Interactive methods, modern tools, and activity-based learning make education joyful and effective.'],[HeartHandshake,'Personalized Attention','We understand every child is unique. Our small batch sizes ensure individual care and focused guidance.'],[TrendingUp,'Proven Results','Thousands of students have improved their skills, gained confidence, and achieved outstanding results.'],[ShieldCheck,'Safe & Supportive Environment','A secure, friendly, and motivating environment where children feel encouraged to learn, explore, and grow.']] as const
const stats = [[Users,'1000+','Students Trained'],[GraduationCap,'15+','Courses Offered'],[Trophy,'8+','Years of Excellence'],[Star,'100%','Parent Satisfaction']] as const
const edge = [[Lightbulb,'text-orange-400','Future-Ready Skills','Equipping students with skills they need to succeed in the future.'],[Heart,'text-red-500','Values & Character','We instill strong values, discipline, and respect in every learner.'],[Users,'text-navy','Community Focus','A supportive community of students, parents, and educators.'],[Rocket,'text-navy','Continuous Improvement','We constantly evolve our programs to deliver the best learning experience.'],[Lock,'text-navy','Trusted by Parents','Parents trust us for our commitment, transparency, and proven outcomes.'],[Globe,'text-navy','Inspiring Excellence','We inspire students to dream big and strive for excellence.']] as const
const Label = ({children}:{children:string}) => <p className="flex items-center justify-center gap-4 text-sm font-semibold uppercase tracking-[.2em] text-navy before:h-px before:w-16 before:bg-royal/40 after:h-px after:w-16 after:bg-royal/40">{children}</p>

export function Why() {
  return <>
  <Hero title="More Than Education, We" accent="Build Futures" text="At Hasini’s Academy, we go beyond textbooks. We nurture confidence, build character, and empower students with skills for life." />
  <div className="wrap space-y-7 py-6">
    <section><Label>Why parents trust us</Label><div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{trust.map(([I,h,p], i) =>
      <article key={h} className="card flex gap-4 transition hover:shadow-lg motion-safe:hover:-translate-y-1">
        <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-blue-50 text-royal"><I size={40} /></span>
        <div><TypeHeading as="h3" className="text-lg font-bold leading-tight text-navy"><span className="mr-2 inline-grid h-6 w-6 place-items-center rounded-full bg-navy text-xs text-white">{`0${i + 1}`}</span>{h}</TypeHeading><p className="mt-2 text-sm">{p}</p></div></article>)}</div></section>
    <div className="grid grid-cols-2 gap-5 rounded-xl bg-blue-50 p-6 md:grid-cols-4">{stats.map(([I,a,b]) => <div key={b} className="flex items-center justify-center gap-3"><I size={40} className="text-royal" /><div className="text-sm"><b className="block text-2xl text-navy">{a}</b>{b}</div></div>)}</div>
    <section className="text-center"><Label>What makes us different</Label><TypeHeading as="h2" className="my-3 text-2xl font-bold text-navy">The Hasini’s Academy Advantage</TypeHeading>
      <div className="grid grid-cols-2 gap-y-6 md:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-blue-100">{edge.map(([I,color,h,p]) => <div key={h} className="px-3"><span className={`mx-auto grid h-14 w-14 place-items-center rounded-full bg-blue-50 ${color}`}><I /></span><TypeHeading as="h3" className="my-2 text-sm font-bold text-navy">{h}</TypeHeading><p className="text-xs">{p}</p></div>)}</div></section>
    <section className="grid items-center overflow-hidden rounded-xl bg-navy text-white md:grid-cols-[1fr_1.2fr_1fr]">
      <img src="/class.webp" alt="Teacher helping students" className="h-44 w-full object-cover [mask-image:linear-gradient(to_left,transparent,black_30%)]" />
      <div className="p-5"><TypeHeading as="h2" className="text-2xl font-bold">Partnering with Parents, Inspiring <span className="text-sky">Success</span></TypeHeading><p className="mt-2 text-sm">We believe education is a partnership. Together with parents, we guide and support every child to reach their full potential.</p></div>
      <div className="flex items-center justify-center gap-4 p-5"><span className="grid h-20 w-20 place-items-center rounded-full bg-white text-navy"><Handshake size={40} /></span><p className="text-sm leading-7">Your Trust.<br />Our Commitment.<br />Their Bright Future.</p></div></section>
  </div></>
}
