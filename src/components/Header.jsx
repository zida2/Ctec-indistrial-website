import React from 'react'
import AnimatedGears from './AnimatedGears'
import { Link, NavLink } from 'react-router-dom'

export default function Header(){
  const [isDark, setIsDark] = React.useState(() => typeof window !== 'undefined' && window.localStorage && window.localStorage.getItem('theme') === 'dark')

  function toggleTheme(){
    const body = document.body
    const nextDark = !body.classList.contains('dark')
    if(nextDark){
      body.classList.add('dark')
      try{ localStorage.setItem('theme','dark') }catch(e){}
      setIsDark(true)
    } else {
      body.classList.remove('dark')
      try{ localStorage.setItem('theme','light') }catch(e){}
      setIsDark(false)
    }
    // update header offset in case layout changed
    setTimeout(()=>{ const evt = new Event('resize'); window.dispatchEvent(evt) }, 120)
  }

  return (
    <header className="header">
      <div className="inner">
        <div className="brand-wrap">
          <AnimatedGears className="header-gears" />
          <div style={{display:'flex',flexDirection:'column'}}>
            <div className="brand"><Link to="/" style={{color:'inherit',textDecoration:'none'}}>CTEC</Link></div>
            <div className="brand-sub">Machines agricoles — Conception locale</div>
          </div>
          <div className="made-badge">Made in Burkina</div>
        </div>
        <nav className="nav mech-nav">
          <NavLink to="/" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Accueil <span className="nav-gear" aria-hidden>⚙️</span></NavLink>
          <NavLink to="/machines" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Machines <span className="nav-gear" aria-hidden>⚙️</span></NavLink>
          <NavLink to="/services" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Services</NavLink>
          <NavLink to="/gallery" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Galerie</NavLink>
          <NavLink to="/news" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Actualités</NavLink>
          <NavLink to="/chat" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Assistant</NavLink>
          <NavLink to="/contact" className={({isActive})=> isActive ? 'nav-link active btn-contact' : 'nav-link btn-contact'}>Contact</NavLink>
          <button onClick={toggleTheme} aria-label="Basculer le thème" title="Basculer le thème" style={{marginLeft:12,background:'transparent',border:0,color:'var(--muted)',cursor:'pointer',padding:6,borderRadius:8}}>
            {isDark ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M6.76 4.84l-1.8-1.79L3.17 4.84 4.97 6.63 6.76 4.84zM1 13h3v-2H1v2zm10 9h2v-3h-2v3zM17.24 4.84l1.79-1.79 1.79 1.79-1.79 1.79-1.79-1.79zM20 11v2h3v-2h-3zM6.76 19.16l-1.79 1.79-1.79-1.79 1.79-1.79 1.79 1.79zM17.24 19.16l1.79 1.79 1.79-1.79-1.79-1.79-1.79 1.79zM12 6a6 6 0 100 12 6 6 0 000-12z" fill="currentColor"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M21.64 13a9 9 0 11-10.6-10.6 7 7 0 1010.6 10.6z" fill="currentColor"/>
              </svg>
            )}
          </button>
        </nav>
      </div>
      <div style={{height:4}} className="mech-line" />
    </header>
  )
}
