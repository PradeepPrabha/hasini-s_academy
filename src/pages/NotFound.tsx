import { Link } from 'react-router-dom'
import { TypeHeading } from '../components/TypeHeading'

export const NotFound = () => <div className="wrap grid min-h-[70vh] place-items-center py-10 text-center">
  <div>
    <p className="text-8xl font-bold text-navy md:text-9xl">4<img src="/c3.webp" alt="0" className="mx-2 inline-block h-24 rounded-full motion-safe:animate-bounce md:h-32" />4</p>
    <TypeHeading as="h1" className="mt-4 text-2xl font-bold text-navy">Page not found</TypeHeading>
    <p className="mt-2">The address may be mistyped, or the page has moved.</p>
    <div className="mt-6 flex flex-wrap justify-center gap-3"><Link to="/" className="btn">Go to Home</Link><Link to="/courses" className="btn !bg-sun !text-navy">See courses</Link></div>
  </div>
</div>
