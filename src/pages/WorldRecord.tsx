import { TypeHeading } from '../components/TypeHeading'
import { Hero } from '../components/Hero'
import { Title } from '../components/Title'
import { Tiles } from '../components/Tiles'
import { Stats } from '../components/Stats'
import { Students } from '../components/Students'

const Body = 'wrap space-y-12 py-10'
export function WorldRecord() {
  return <><Hero title="World" accent="Record" text="A testament of excellence, dedication and impact."/>
  <div className={Body}><section><Title>A Global Achievement by Hasini’s Academy</Title><Tiles items={[['Record Title','Most Students Performing Abacus Calculations Simultaneously in Multiple Cities'],['Record Details','2,560 students across 12 cities performed abacus calculations for 30 minutes.'],['Achieved On','15th August 2023']]}/></section>
    <Stats items={[['2,560+','Students'],['12','Cities'],['30','Minutes'],['1','World Record']]}/><Students/>
    <section className="grid items-center gap-6 md:grid-cols-2"><img src="/award.webp" alt="Record certificate presentation" className="w-full rounded-xl"/><div><TypeHeading as="h2" className="text-2xl font-bold text-navy">Inspiring the World, One Milestone at a Time</TypeHeading><p className="mt-3">This achievement belongs to our students, teachers and parents.</p></div></section></div></>
}
