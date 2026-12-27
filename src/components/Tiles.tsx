import { TypeHeading } from './TypeHeading'


export const Tiles = ({items}:{items:string[][]}) => <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(([h,p]) => <div key={h} className="card"><TypeHeading as="h3" className="font-semibold text-navy">{h}</TypeHeading><p className="mt-1 text-sm">{p}</p></div>)}</div>
