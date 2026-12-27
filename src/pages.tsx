import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { courses, why, reviews, site } from './data'
import { Hero, Title, Tiles, Stats, MailForm } from './ui'
const tints = ['bg-amber-50','bg-sky-100','bg-orange-50','bg-green-50','bg-blue-100','bg-purple-50']
const Body = 'wrap space-y-12 py-10'
export function Home() {
  return <><Hero title="Hasini’s" accent="Academy" text="Established in 2016, Hasini’s Academy provides quality education and skill-based learning. Proudly trained and guided 1000+ students.">
    <Link to="/courses" className="btn !bg-white !text-navy">Explore Courses</Link><Link to="/contact" className="btn border border-white">Contact Us</Link></Hero>
  <div className={Body}>
    <section className="grid gap-6 md:grid-cols-3"><img src="/class.webp" alt="Teacher helping students" className="w-full rounded-xl"/>
      <div><h2 className="text-2xl font-bold text-navy">Building a Brighter Future Through <span className="text-royal">Education</span></h2><p className="mt-3 text-sm">We believe education goes beyond textbooks. We nurture confidence, creativity, communication and analytical thinking in young learners.</p></div>
      <div className="space-y-3">{[['Vision','To empower students with knowledge, skills, confidence and lifelong learning abilities.'],['Mission','Engaging, student-centred classes that build strong foundations with fun, interactive methods.']].map(([h,p]) => <div key={h} className="card bg-blue-50"><b className="text-navy">{h}</b><p className="text-sm">{p}</p></div>)}</div></section>
    <Stats items={[['1000+','Students Trained'],['2016','Since'],['Trusted','by Parents']]}/>
    <section><Title>Explore Our Courses</Title><div className="grid grid-cols-2 gap-4 md:grid-cols-6">{courses.map(([i,n],x) => <Link to="/courses" key={n} className={`rounded-xl p-4 text-center font-semibold text-navy ${tints[x]}`}><div className="text-4xl">{i}</div>{n}</Link>)}</div></section>
    <section className="grid items-center gap-6 md:grid-cols-3"><div><h2 className="text-2xl font-bold text-navy">Your Child’s Success Our Priority</h2><Link to="/why" className="btn mt-4">Know More</Link></div>
      <ul className="space-y-2 text-sm">{why.map(w => <li key={w} className="flex gap-2"><CheckCircle2 size={18} className="text-royal"/>{w}</li>)}</ul><img src="/trophy.webp" alt="World record holders" className="w-full"/></section>
    <section><Title>Our Happy Parents</Title><div className="flex snap-x gap-4 overflow-x-auto pb-3">{reviews.map(([n,t]) => <figure key={n} className="card w-72 shrink-0 snap-start"><b>{n}</b><div className="text-sun" aria-label="5 out of 5">★★★★★</div><blockquote className="text-sm">{t}</blockquote></figure>)}</div></section>
  </div></>
}
export function Courses() {
  const [tab, set] = useState('All Courses')
  return <><Hero title="Explore Our" accent="Courses" text="Expertly designed courses that inspire learning, build confidence and shape a brighter future for your child."/>
  <div className={Body}><section><Title>Find the Right Course for Your Child</Title>
    <div className="mb-6 flex flex-wrap justify-center gap-3">{['All Courses','Academic','Skill Development','Language','Enrichment','Online Classes'].map(t => <button key={t} aria-pressed={t===tab} onClick={() => set(t)} className={`rounded-md border px-4 py-2 text-sm ${t===tab ? 'bg-navy text-white' : ''}`}>{t}</button>)}</div>
    <div className="grid gap-5 md:grid-cols-3">{courses.filter(c => tab==='All Courses' || c[4]===tab).map(([i,n,d,g]) => <article key={n} className="card flex flex-col gap-3"><span className="text-4xl">{i}</span><h3 className="text-lg font-bold text-navy">{n}</h3><p className="text-sm">{d}</p><span className="text-xs font-medium">{g}</span><Link to="/admission" className="btn mt-auto">Enroll now</Link></article>)}</div></section>
    <Stats items={[['1000+','Students Enrolled'],['15+','Courses Offered'],['Expert','Trainers'],['Proven','Results']]}/></div></>
}
export function Why() {
  return <><Hero title="More Than Education, We" accent="Build Futures" text="We nurture confidence, build character and empower students with skills for life."/>
  <div className={Body}><section><Title>Why Parents Trust Us</Title><Tiles items={[['Experienced Educators','Passionate teachers who help every student discover their potential.'],['Holistic Development','Academics, life skills, confidence, creativity and values.'],['Innovative Learning','Interactive methods, modern tools and activity-based learning.'],['Personalized Attention','Small batches ensure individual care and focused guidance.'],['Proven Results','Students improve their skills, gain confidence and achieve results.'],['Safe & Supportive Environment','A friendly place where children feel encouraged to learn and grow.']]}/></section>
    <Stats items={[['1000+','Students Trained'],['15+','Courses Offered'],['8+','Years of Excellence'],['100%','Parent Satisfaction']]}/>
    <section><Title>The Hasini’s Academy Advantage</Title><Tiles items={[['Future-Ready Skills','Skills students need to succeed.'],['Values & Character','Strong values, discipline and respect.'],['Community Focus','Students, parents and educators together.'],['Continuous Improvement','Programs that keep evolving.'],['Trusted by Parents','Commitment and transparency.'],['Inspiring Excellence','Dream big and strive for more.']]}/></section></div></>
}
export function Record() {
  return <><Hero title="World" accent="Record" img="cup" text="A testament of excellence, dedication and impact."/>
  <div className={Body}><section><Title>A Global Achievement by Hasini’s Academy</Title><Tiles items={[['Record Title','Most Students Performing Abacus Calculations Simultaneously in Multiple Cities'],['Record Details','2,560 students across 12 cities performed abacus calculations for 30 minutes.'],['Achieved On','15th August 2023']]}/></section>
    <Stats items={[['2,560+','Students'],['12','Cities'],['30','Minutes'],['1','World Record']]}/>
    <section className="grid items-center gap-6 md:grid-cols-2"><img src="/award.webp" alt="Record certificate presentation" className="w-full rounded-xl"/><div><h2 className="text-2xl font-bold text-navy">Inspiring the World, One Milestone at a Time</h2><p className="mt-3">This achievement belongs to our students, teachers and parents.</p></div></section></div></>
}
export function Contact() {
  return <><Hero title="We’re Here to" accent="Help You!" text="Have questions or need more information? Our team is happy to assist you."><a href="tel:+918870633653" className="btn border border-white">Call {site.phone}</a><a href="https://wa.me/918870633653" className="btn border border-white">WhatsApp</a></Hero>
  <div className={Body}><Tiles items={[['Phone',site.phone],['Email',site.email],['Working Hours',site.hours]]}/>
    <section className="grid gap-6 md:grid-cols-2"><MailForm subject="Website enquiry" button="Send Message" fields={['Name','Phone','Email','Subject','Message']}/><iframe title="Map" className="min-h-80 h-full w-full rounded-xl" src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}/></section>
    <section><Title>Frequently Asked Questions</Title>{['What age groups do you offer courses for?','How can I enroll my child?','Do you offer online classes?','What is the class duration?','Can I visit the center?','Are demo classes available?'].map(q => <details key={q} className="card mb-2"><summary className="cursor-pointer">{q}</summary><p className="mt-2 text-sm">Call {site.phone} and our counselor will help you.</p></details>)}</section></div></>
}
export function Admission() {
  return <><Hero title="Enroll Your Child For a" accent="Brighter Future" img="abacus" text="Take the first step towards strong math skills, confidence and a successful tomorrow."/>
  <div className={Body}><section><Title>Simple Steps to Enroll</Title><Tiles items={[['1. Choose a Course','Select the right course.'],['2. Fill the Form','Child and parent details.'],['3. Submit & Verify','We review your details.'],['4. Confirmation Call','We confirm batch and schedule.'],['5. Start Learning','Begin the journey.']]}/></section>
    <MailForm subject="Enrolment" button="Submit Enrolment" fields={['Student name','Date of birth','Grade','Course','Parent name','Phone','Email','Address']}/></div></>
}
