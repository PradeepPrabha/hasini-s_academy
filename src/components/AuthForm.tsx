import { TypeHeading } from './TypeHeading'
import { useState, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data'

/* Login and sign up need a backend; connect your auth service inside submit(). */
export function AuthForm({signup = false}:{signup?:boolean}) {
  const [msg, set] = useState(''); const [show, setShow] = useState(false)
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault()
    const f = new FormData(e.currentTarget)
    set(signup && f.get('Password') !== f.get('Confirm Password') ? 'Passwords do not match.' : `Online accounts are not active yet. Please call ${site.phone}.`) }
  const fields = signup ? ['Full Name','Email Address','Username','Password','Confirm Password'] : ['Username / Email','Password']
  return <div className="wrap grid items-center gap-8 py-10 md:grid-cols-2">
    <img src={signup ? '/signup.webp' : '/login.webp'} alt={signup ? 'Your future starts here' : 'Welcome back, students'} className="hidden w-full rounded-2xl md:block"/>
    <form key={String(signup)} onSubmit={submit} className="mx-auto w-full max-w-sm space-y-3">
      <TypeHeading as="h1" className="text-3xl font-bold text-navy">{signup ? 'Student Sign Up' : 'Student Login'}</TypeHeading>
      {fields.map(n => <input key={n} name={n} aria-label={n} placeholder={n} required className="field" minLength={n.includes('Password') ? 8 : undefined} type={n.includes('Password') ? (show ? 'text' : 'password') : n === 'Email Address' ? 'email' : 'text'}/>)}
      <label className="flex gap-2 text-sm"><input type="checkbox" onChange={e => setShow(e.target.checked)}/>Show password</label>
      {signup && <label className="flex gap-2 text-sm"><input type="checkbox" required/>I agree to the Terms and Privacy Policy</label>}
      <button className="btn w-full">{signup ? 'Sign Up' : 'Login'}</button>
      {['Google','Microsoft'].map(p => <button key={p} type="button" className="field" onClick={() => set(`${p} sign-in is not set up yet.`)}>Continue with {p}</button>)}
      <p role="status" className="text-sm font-medium text-royal">{msg}</p>
      <p className="text-sm">{signup ? 'Already have an account? ' : 'Don’t have an account? '}<Link to={signup ? '/login' : '/signup'} onClick={() => set('')} className="font-semibold text-royal">{signup ? 'Login' : 'Sign Up'}</Link></p>
    </form></div>
}
