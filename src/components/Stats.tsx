

export const Stats = ({items}:{items:string[][]}) => <div className="flex flex-wrap justify-around gap-6 rounded-xl bg-blue-50 p-6 text-center">{items.map(([n,l]) => <div key={l}><b className="block text-2xl text-navy">{n}</b><span className="text-sm">{l}</span></div>)}</div>
