import { TypeHeading } from '../components/TypeHeading'
import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { Title } from '../components/Title'
import { Tiles } from '../components/Tiles'
import { Stats } from '../components/Stats'

export function Abacus() {
  return <><Hero title="Abacus &" accent="Speed Math" img="boy" text="Calculate faster. Think smarter. Excel in life. Grade 1–8, 3–12 months, offline, batches of 10–15."><Link to="/admission" className="btn !bg-white !text-navy">Enroll Now</Link></Hero>
  <div className="wrap space-y-12 py-10">
    <Stats items={[['1000+','Students Enrolled'],['Expert','Trainers'],['Proven','Results'],['Loved','by Parents']]}/>
    <Tiles items={[['Course Overview','A structured program that builds arithmetic skill, memory, concentration and problem solving.'],['What Your Child Will Learn','Place value, four operations, square roots and cubes, mental math and speed drills.'],['Why Choose This Course?','Strong math foundation, better focus, self-confidence and competitive exam preparation.']]}/>
    <section><Title>Course Curriculum</Title><Tiles items={[['Level 1: Beginner','Introduction to abacus, basic operations, number sense.'],['Level 2: Intermediate','Two-digit calculations, combinations, speed.'],['Level 3: Advanced','Multi-digit multiplication and division.'],['Level 4: Expert','Square roots, cubes, faster mental math.'],['Level 5: Mastery','Speed drills, competitions, real-world use.']]}/></section>
    <Stats items={[['Regular','Assessments'],['Certificate','of Completion'],['Progress','Reports for Parents'],['Practice','Material']]}/>
    <section><Title>What Parents Say</Title><Tiles items={[['Kavitha R.','My son’s math speed and confidence have improved drastically. Thank you Hasini’s Academy!'],['Aravind S.','Excellent trainers and structured program. Highly recommended!'],['Priya M.','My daughter loves the classes and looks forward to practice every day.']]}/></section>
    <div className="rounded-xl bg-navy p-8 text-center text-white"><TypeHeading as="h2" className="text-2xl font-bold">Ready to Boost Your Child’s Math Skills?</TypeHeading><p className="my-3">Limited seats. A new batch starts every month.</p><Link to="/admission" className="btn !bg-white !text-navy">Enroll Now</Link></div>
  </div></>
}
