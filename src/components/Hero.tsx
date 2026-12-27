import { ReactNode } from 'react'
import { TypeHeading } from './TypeHeading'

export const Hero = ({title, accent, text, img, children}:{title:string;accent:string;text:string;img?:string;children?:ReactNode}) =>
  <section className="bg-gradient-to-r from-navy to-royal text-white"><div className={`wrap grid items-center gap-6 ${img ? 'md:grid-cols-[1.4fr_1fr]' : ''}`}>
    <div className="py-8"><TypeHeading as="h1" className="text-3xl font-bold leading-tight md:text-4xl">{title} <span className="text-sky">{accent}</span></TypeHeading><p className="mt-2 max-w-xl text-sm">{text}</p>{children && <div className="mt-4 flex flex-wrap gap-3">{children}</div>}</div>
    {img && <img src={`/${img}.webp`} alt="" className="max-h-56 justify-self-end self-end [mask-image:linear-gradient(to_right,transparent,black_20%)]"/>}
  </div></section>
