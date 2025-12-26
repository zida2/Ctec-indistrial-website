import React from 'react'
import { useParams, Link } from 'react-router-dom'
import services from './servicesData'

export default function ServiceDetail(){
  const { id } = useParams()
  const svc = services.find(s=>s.id === id)
  if(!svc) return (
    <section>
      <h2>Service introuvable</h2>
      <p>Le service demandé est introuvable. <Link to="/services">Retour aux services</Link></p>
    </section>
  )

  const whatsappNumber = '+22670000000'
  const waText = encodeURIComponent(`Bonjour, je souhaite des informations sur le service: ${svc.title}`)
  const [failedGallery, setFailedGallery] = React.useState(() => new Set())
  const [heroFailed, setHeroFailed] = React.useState(false)

  return (
    <section className="service-detail">
      <div className="breadcrumb" style={{marginBottom:12}}>
        <Link to="/">Accueil</Link> / <Link to="/services">Services</Link> / <span>{svc.title}</span>
      </div>

      <div className="service-hero">
        <div className="service-hero-left">
          <h1 className="service-title">{svc.title}</h1>
          <p className="service-lead">{svc.long || svc.desc}</p>
        </div>
        <div className="service-hero-right" aria-hidden>
          <div className="service-hero-image">
            {svc.image && !heroFailed ? (
              <img
                src={svc.image}
                alt={svc.title}
                style={{width:220,height:140,objectFit:'cover',borderRadius:8,display:'block'}}
                onError={()=> setHeroFailed(true) }
              />
            ) : (
              <svg width="220" height="140" viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Image du service indisponible"><rect width="220" height="140" rx="8" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.04)"/><g fill="currentColor" opacity="0.6"><path d="M60 80h100v8H60z"/><path d="M78 56a18 18 0 1 1 36 0 18 18 0 0 1-36 0z"/></g></svg>
            )}
          </div>
        </div>
      </div>

      <div className="service-body" style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:20,alignItems:'start',marginTop:18}}>
        <div>
          {svc.details && svc.details.map((p,i)=> <p key={i} style={{marginTop:10}}>{p}</p>)}

          {svc.gallery && svc.gallery.length>0 && (
            <div style={{marginTop:12}}>
              <h4>Galerie</h4>
              <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:8}}>
                {svc.gallery.map((img,ii)=> (
                  <button key={ii} onClick={()=>{ const ev = new CustomEvent('openLightbox',{detail:{images:svc.gallery,index:ii}}); window.dispatchEvent(ev)}} style={{border:0,padding:0,background:'transparent',cursor:'pointer'}}>
                    {failedGallery.has(ii) ? (
                      <svg width={140} height={84} viewBox="0 0 140 84" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Image indisponible" style={{borderRadius:6,border:'1px solid rgba(255,255,255,0.03)'}}>
                        <rect width="140" height="84" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.03)"/>
                        <g fill="currentColor" opacity="0.6"><rect x="12" y="56" width="116" height="8" rx="4"/><circle cx="44" cy="38" r="14"/></g>
                      </svg>
                    ) : (
                      <img
                        src={img}
                        alt={`${svc.title} ${ii+1}`}
                        style={{width:140,height:84,objectFit:'cover',borderRadius:6,border:'1px solid rgba(255,255,255,0.03)'}}
                        onError={()=> setFailedGallery(prev => new Set(prev).add(ii)) }
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {svc.features && (
            <div style={{marginTop:12}}>
              <h4>Points clés</h4>
              <ul className="service-features">
                {svc.features.map((f,i)=>(<li key={i}>{f}</li>))}
              </ul>
            </div>
          )}

          {svc.faq && svc.faq.length>0 && (
            <div style={{marginTop:18}}>
              <h4>Questions fréquentes</h4>
              <div className="faq-list" style={{marginTop:8}}>
                {svc.faq.map((q,i)=> (
                  <details key={i} style={{marginBottom:8,background:'rgba(255,255,255,0.01)',padding:10,borderRadius:6}}>
                    <summary style={{cursor:'pointer',fontWeight:700}}>{q.q}</summary>
                    <div style={{marginTop:8,color:'var(--muted)'}}>{q.a}</div>
                  </details>
                ))}
              </div>
            </div>
          )}

          <div className="card-actions" style={{marginTop:22}}>
            <a className="btn btn-primary" href={`https://wa.me/${whatsappNumber.replace('+','') }?text=${waText}`} target="_blank" rel="noreferrer">Contacter sur WhatsApp</a>
            <Link to="/contact" className="btn btn-secondary">Formulaire</Link>
          </div>
        </div>

        <aside>
          <div className="card card-contact" style={{position:'sticky',top:96}}>
            <h4 style={{marginTop:0}}>Besoin d'une offre?</h4>
            <p style={{color:'var(--muted)'}}>Demandez un devis personnalisé en précisant vos besoins.</p>
            <div className="card-actions" style={{marginTop:12}}>
              <a href={`https://wa.me/${whatsappNumber.replace('+','') }?text=${waText}`} className="btn btn-primary">WhatsApp</a>
              <a href="tel:+22670000000" className="btn btn-secondary">Appeler</a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
