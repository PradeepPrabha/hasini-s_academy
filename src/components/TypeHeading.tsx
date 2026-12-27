import { ReactNode, Children, isValidElement, cloneElement, useEffect, useRef, useState } from 'react'

const SPEED = 40 // milliseconds per letter
const plain = (node: ReactNode): string => Children.toArray(node).map(c =>
  isValidElement<{children?:ReactNode}>(c) ? (c.type === 'br' ? ' ' : plain(c.props.children)) : String(c)).join('')

/* A heading that types itself when it scrolls into view. */
export function TypeHeading({ as: Tag, className, children }: { as:'h1'|'h2'|'h3'; className?:string; children:ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); seen.disconnect() } })
    if (ref.current) seen.observe(ref.current)
    return () => seen.disconnect()
  }, [])
  let i = 0
  const type = (node: ReactNode): ReactNode => Children.map(node, c => {
    if (typeof c === 'string' || typeof c === 'number') return String(c).split(/(\s+)/).map((word, w) => /^\s*$/.test(word) ? word :
      <span key={w} className="inline-block">{[...word].map((ch, k) => <span key={k} className="tw" style={{ animationDelay: `${i++ * SPEED}ms` }}>{ch}</span>)}</span>)
    return isValidElement<{children?:ReactNode}>(c) && c.props.children !== undefined ? cloneElement(c, {}, type(c.props.children)) : c
  })
  return <Tag ref={ref} className={`${className ?? ''} ${on ? 'tw-on' : ''}`}><span className="sr-only">{plain(children)}</span><span aria-hidden>{type(children)}</span></Tag>
}
