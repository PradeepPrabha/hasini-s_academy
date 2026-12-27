import { FormEvent } from 'react'
import { site } from '../data'

/* Opens the visitor's email app; connect a backend or form service to receive directly. */
export function MailForm({subject, fields, button}:{subject:string;fields:string[];button:string}) {
  const send = (e: FormEvent<HTMLFormElement>) => { e.preventDefault()
    const body = [...new FormData(e.currentTarget)].map(([k,v]) => `${k}: ${v}`).join('\n')
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` }
  return <form onSubmit={send} className="card grid gap-3 sm:grid-cols-2">{fields.map(f => <label key={f} className="text-sm font-medium">{f}
    {f === 'Message' || f === 'Address' ? <textarea name={f} required className="field" rows={3}/> : <input name={f} required className="field" type={f === 'Date of birth' ? 'date' : f === 'Email' ? 'email' : f === 'Phone' ? 'tel' : 'text'}/>}</label>)}
    <button className="btn sm:col-span-2">{button}</button></form>
}
