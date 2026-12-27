import { TypeHeading } from './TypeHeading'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export const HomeHero = () => <>
  <section className="relative overflow-hidden bg-navy bg-[url(/banner.webp)] bg-cover bg-[position:78%_center] text-white">
    <div className="absolute inset-0 bg-navy/60 md:bg-transparent" />
    <div className="wrap relative flex min-h-[560px] flex-col justify-center pb-24 pt-10">
      <TypeHeading as="h1" className="text-5xl font-bold leading-tight lg:text-7xl">Learn today,<br/><span className="text-sun">lead tomorrow</span></TypeHeading>
      <p className="rise mt-4 max-w-md text-lg [animation-delay:.15s]">Hasini’s Academy has offered skill-based learning since 2016, and has trained 1000+ students.</p>
      <div className="rise mt-7 flex flex-wrap gap-4 [animation-delay:.3s]">
        <Link to="/admission" className="btn !bg-sun !px-8 !text-navy motion-safe:hover:-translate-y-0.5">Apply for admission <ArrowRight size={16}/></Link>
        <Link to="/courses" className="btn border-2 border-white !bg-transparent">Explore courses</Link>
      </div>
    </div>
  </section>
  <div className="wrap relative -mt-14"><div className="grid grid-cols-3 divide-x rounded-2xl bg-white py-5 text-center shadow-xl">
    {[['1000+','Students trained'],['2016','Teaching since'],['6','Courses']].map(([n,l]) => <div key={l}><b className="block text-2xl text-navy md:text-4xl">{n}</b><span className="text-sm">{l}</span></div>)}
  </div></div>
</>
