import { site } from '../data'
import { Hero } from '../components/Hero'
import { Title } from '../components/Title'
import { Tiles } from '../components/Tiles'
import { MailForm } from '../components/MailForm'

const Body = 'wrap space-y-12 py-10'
export function Contact() {
  return <><Hero title="We’re Here to" accent="Help You!" text="Have questions or need more information? Our team is happy to assist you."><a href="tel:+918870633653" className="btn border border-white">Call {site.phone}</a><a href="https://wa.me/918870633653" className="btn border border-white">WhatsApp</a></Hero>
  <div className={Body}><Tiles items={[['Phone',site.phone],['Email',site.email],['Working Hours',site.hours]]}/>
    <section className="grid gap-6 md:grid-cols-2"><MailForm subject="Website enquiry" button="Send Message" fields={['Name','Phone','Email','Subject','Message']}/><iframe title="Map" className="min-h-80 h-full w-full rounded-xl" src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}/></section>
    <section><Title>Frequently Asked Questions</Title>{['What age groups do you offer courses for?','How can I enroll my child?','Do you offer online classes?','What is the class duration?','Can I visit the center?','Are demo classes available?'].map(q => <details key={q} className="card mb-2"><summary className="cursor-pointer">{q}</summary><p className="mt-2 text-sm">Call {site.phone} and our counselor will help you.</p></details>)}</section></div></>
}
