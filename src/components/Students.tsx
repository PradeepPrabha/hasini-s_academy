import { Title } from './Title'

export const Students = () => <section><Title>Our Record Holder Students</Title><div className="grid grid-cols-2 gap-4 md:grid-cols-5">{[['Ananya R.','Coimbatore'],['Vikram S.','Chennai'],['Diya S.','Madurai'],['Adithya K.','Trichy'],['Nithya M.','Salem']].map(([n,city],i) => <figure key={n} className="card text-center"><img src={`/s${i}.webp`} alt={n} className="mx-auto w-full"/><figcaption className="mt-2 text-sm"><b>{n}</b><br/>{city} Center</figcaption></figure>)}</div>
  <p className="mt-5 text-center"><a href="/certificate.webp" target="_blank" rel="noreferrer" className="btn">View Certificate</a></p></section>
