import { Hero } from '../components/Hero'
import { Title } from '../components/Title'
import { Tiles } from '../components/Tiles'
import { MailForm } from '../components/MailForm'

const Body = 'wrap space-y-12 py-10'
export function Admission() {
  return <><Hero title="Enroll Your Child For a" accent="Brighter Future" img="abacus" text="Take the first step towards strong math skills, confidence and a successful tomorrow."/>
  <div className={Body}><section><Title>Simple Steps to Enroll</Title><Tiles items={[['1. Choose a Course','Select the right course.'],['2. Fill the Form','Child and parent details.'],['3. Submit & Verify','We review your details.'],['4. Confirmation Call','We confirm batch and schedule.'],['5. Start Learning','Begin the journey.']]}/></section>
    <MailForm subject="Enrolment" button="Submit Enrolment" fields={['Student name','Date of birth','Grade','Course','Parent name','Phone','Email','Address']}/></div></>
}
