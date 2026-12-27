import ReactDOM from 'react-dom/client'
import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { HomePage } from './pages/HomePage'
import { About } from './pages/About'
import { Courses } from './pages/Courses'
import { Abacus } from './pages/Abacus'
import { Why } from './pages/Why'
import { WorldRecord } from './pages/WorldRecord'
import { Contact } from './pages/Contact'
import { Admission } from './pages/Admission'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import './index.css'
const Top = () => { const { pathname } = useLocation(); useEffect(() => { window.scrollTo(0, 0) }, [pathname]); return null }
ReactDOM.createRoot(document.getElementById('root')!).render(<BrowserRouter><Top/><Header/><main className="text-slate-700"><Routes>
  <Route path="/" element={<HomePage/>}/><Route path="/about" element={<About/>}/><Route path="/courses/abacus" element={<Abacus/>}/><Route path="/login" element={<Login/>}/><Route path="/signup" element={<Signup/>}/><Route path="/courses" element={<Courses/>}/><Route path="/why" element={<Why/>}/>
  <Route path="/world-record" element={<WorldRecord/>}/><Route path="/contact" element={<Contact/>}/><Route path="/admission" element={<Admission/>}/><Route path="*" element={<HomePage/>}/>
</Routes></main><Footer/></BrowserRouter>)
