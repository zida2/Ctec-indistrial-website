import React, {useEffect, useRef} from 'react'
import gsap from 'gsap'
import { Link } from 'react-router-dom'

export default function HeroCinema(){
  const gearRef = useRef(null)
  const pistonRef = useRef(null)
  const textRef = useRef(null)
  const [hasVideo, setHasVideo] = React.useState(false)

  useEffect(()=>{
    // check if hero.mp4 exists on the server; if so we'll render the video
    fetch('/assets/hero.mp4', { method: 'HEAD' }).then(r => {
      if(r.ok) setHasVideo(true)
    }).catch(()=>{
      setHasVideo(false)
    })

    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let registered = false
    let st
    // load ScrollTrigger dynamically to avoid bundle errors if not installed yet
    import('gsap/ScrollTrigger').then(module => {
      st = module.ScrollTrigger || module.default
      if(st){
        gsap.registerPlugin(st)
        registered = true
      }

      // continuous slow rotation for gears
      gsap.to(gearRef.current, { rotation:360, duration: 40, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
      // gentle piston movement
      gsap.to(pistonRef.current, { y:6, duration: 2.8, yoyo:true, repeat:-1, ease:'sine.inOut' })

      // text reveal on load
      gsap.fromTo(textRef.current, { y:30, autoAlpha:0 }, { y:0, autoAlpha:1, duration:1.2, ease:'power3.out' })

      // ScrollTrigger example: subtle parallax for hero (only if plugin available)
      if(registered){
        gsap.to('.hero', { backgroundPosition: 'right 30%', ease:'none', scrollTrigger: { trigger: '.hero', start: 'top top', scrub: true } })
      }
    }).catch(()=>{
      // fallback animations without ScrollTrigger
      gsap.to(gearRef.current, { rotation:360, duration: 40, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
      gsap.to(pistonRef.current, { y:6, duration: 2.8, yoyo:true, repeat:-1, ease:'sine.inOut' })
      gsap.fromTo(textRef.current, { y:30, autoAlpha:0 }, { y:0, autoAlpha:1, duration:1.2, ease:'power3.out' })
    })

    return ()=>{
      try{ if(st && st.getAll) st.getAll().forEach(t=>t.kill()) }catch(e){}
      gsap.killTweensOf(gearRef.current)
      gsap.killTweensOf(pistonRef.current)
    }
  },[])

  const heroStyle = hasVideo ? {} : { backgroundImage: 'url(/assets/hero.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', position:'relative' }

  return (
    <section className="hero hero-cinema" style={heroStyle}>
      {hasVideo && (
        <video className="hero-video" src="/assets/hero.mp4" autoPlay muted loop playsInline poster="/assets/hero.jpg" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}} />
      )}
      <div className="hero-overlay" style={{position:'relative',zIndex:2,display:'flex',alignItems:'center',gap:24}}>
        <div className="text" ref={textRef} style={{maxWidth:720}}>
          <h1 style={{fontSize:'clamp(28px,5vw,52px)',lineHeight:1.02}}>CTEC — Machines agricoles adaptées au Burkina</h1>
          <div style={{marginTop:12}}><span className="made-badge made-anim">Made in Burkina Faso</span></div>
          <p style={{marginTop:16,color:'var(--muted)'}}>Conception et fabrication locale de machines agricoles robustes et économiques — la mécanique au service de l'agriculture.</p>
          <div className="cta" style={{marginTop:18}}>
            <Link to="/machines" className="btn">Voir les machines</Link>
            <Link to="/contact" className="btn" style={{marginLeft:12}}>Demander un devis</Link>
          </div>
        </div>

        <div style={{flex:1,display:'flex',justifyContent:'flex-end',alignItems:'center'}} aria-hidden>
          <svg width="260" height="160" viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g ref={gearRef} className="gear-rotate gear-glow" style={{transformOrigin:'50% 50%'}}>
              <circle cx="40" cy="40" r="28" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
              <path d="M40 12 L44 22 L54 24 L48 32 L50 40 L40 36 L30 40 L32 32 L26 24 L36 22 Z" fill="rgba(255,255,255,0.04)" />
            </g>
            <g ref={pistonRef} className="piston" transform="translate(140,20)">
              <rect x="0" y="10" width="100" height="26" rx="4" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.04)" />
              <rect x="36" y="2" width="28" height="10" rx="2" fill="rgba(255,255,255,0.05)" />
            </g>
          </svg>
        </div>
      </div>
      <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg, rgba(0,0,0,0.45), rgba(0,0,0,0.55))',zIndex:1}} />
    </section>
  )
}
