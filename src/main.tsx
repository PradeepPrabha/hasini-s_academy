import ReactDOM from 'react-dom/client'
import { useEffect, useState, useCallback, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Splash } from './components/Splash'
import { Loader } from './components/Loader'
import './index.css'

const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })))
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })))
const Courses = lazy(() => import('./pages/Courses').then(m => ({ default: m.Courses })))
const Abacus = lazy(() => import('./pages/Abacus').then(m => ({ default: m.Abacus })))
const Why = lazy(() => import('./pages/Why').then(m => ({ default: m.Why })))
const WorldRecord = lazy(() => import('./pages/WorldRecord').then(m => ({ default: m.WorldRecord })))
const Contact = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })))
const Admission = lazy(() => import('./pages/Admission').then(m => ({ default: m.Admission })))
const Login = lazy(() => import('./pages/Login').then(m => ({ default: m.Login })))
const Signup = lazy(() => import('./pages/Signup').then(m => ({ default: m.Signup })))
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })))
const Top = () => { const { pathname } = useLocation(); useEffect(() => { window.scrollTo(0, 0) }, [pathname]); return null }
function App() {
  const [intro, setIntro] = useState(true)
  const done = useCallback(() => setIntro(false), [])
  if (intro) return <Splash onDone={done}/>
  return <BrowserRouter><Top/><Header/><main className="text-slate-700"><Suspense fallback={<Loader/>}><Routes>
  <Route path="/" element={<HomePage/>}/><Route path="/about" element={<About/>}/><Route path="/courses/abacus" element={<Abacus/>}/><Route path="/login" element={<Login/>}/><Route path="/signup" element={<Signup/>}/><Route path="/courses" element={<Courses/>}/><Route path="/why" element={<Why/>}/>
  <Route path="/world-record" element={<WorldRecord/>}/><Route path="/contact" element={<Contact/>}/><Route path="/admission" element={<Admission/>}/><Route path="*" element={<NotFound/>}/>
</Routes></Suspense></main><Footer/></BrowserRouter>
}

ReactDOM.createRoot(document.getElementById('root')!).render(<App/>)
