import React from 'react'
import services from './servicesData'

export default function Services(){
  return (
    <section>
      <div style={{display:'flex',gap:20,alignItems:'flex-start'}}>
        <div style={{flex:1}}>
          <h2>Services</h2>
          <p style={{color:'var(--muted)',maxWidth:760}}>Nous offrons un ensemble complet de services pour accompagner l’achat, l’installation et la maintenance de vos machines agricoles. Tous nos services sont pensés pour être accessibles localement et adaptés aux réalités du Burkina Faso.</p>

          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:18,marginTop:18,alignItems:'stretch'}}>
            {services.map(s => (
              <article className="card service-card" key={s.id} style={{display:'flex',flexDirection:'column',padding:0,overflow:'hidden'}}>
                <div
                  className="card-image"
                  style={{
                    height: 140,
                    background: s.image ? `url(${s.image}) center/cover no-repeat` : undefined,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: s.image ? undefined : 'rgba(255,255,255,0.02)'
                  }}
                  aria-hidden
                >
                  {!s.image && (
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{color:'var(--muted)'}}>
                      <path fill="currentColor" d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7zM19.4 13.1l1.4-1.1-1.6-2.8-1.8.4c-.4-.3-.9-.6-1.5-.9l-.3-1.9H9.4l-.3 1.9c-.5.2-1 .5-1.5.9L5 8.2 3.2 12l1.4 1.1c-.1.5-.1 1.1 0 1.6L3.2 15l1.6 2.8 1.8-.4c.5.4 1 .7 1.5.9l.3 1.9h3.6l.3-1.9c.5-.2 1-.5 1.5-.9l1.8.4L20.8 15l-1.4-1.1c.1-.5.1-1.1 0-1.6z" />
                    </svg>
                  )}
                </div>
                <div style={{padding:16,display:'flex',flexDirection:'column',flex:1}}>
                  <div style={{display:'flex',alignItems:'flex-start',gap:12}}>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:800,fontSize:16}}>{s.title}</div>
                      <div style={{color:'var(--muted)',fontSize:13,marginTop:6}}>{s.desc}</div>
                    </div>
                    <div style={{marginLeft:12}} aria-hidden>
                      <span style={{display:'inline-block',width:36,height:36,borderRadius:8,background:'rgba(255,255,255,0.02)',display:'flex',alignItems:'center',justifyContent:'center'}}>{/* icon placeholder */}⚙️</span>
                    </div>
                  </div>

                  <div style={{marginTop:12,display:'flex',flexWrap:'wrap',gap:8}}>
                    {s.features.slice(0,3).map((f,idx)=>(<span key={idx} style={{fontSize:12,color:'var(--muted)',padding:'6px 8px',background:'rgba(255,255,255,0.01)',borderRadius:6}}>{f}</span>))}
                  </div>

                  <div style={{marginTop:'auto'}} className="card-actions">
                    <a href={`/services/${s.id}`} className="btn">Voir le service</a>
                    <a href={`https://wa.me/22670000000?text=${encodeURIComponent('Bonjour, je souhaite des informations sur le service: ' + s.title)}`} target="_blank" rel="noreferrer" className="btn">WhatsApp</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside style={{width:320}}>
          <div className="card" style={{padding:16}}>
            <h4 style={{marginTop:0}}>Assistance rapide</h4>
            <p style={{color:'var(--muted)'}}>Appelez notre ligne technique ou envoyez une demande via le formulaire pour une réponse sous 48h.</p>
            <div style={{marginTop:8}}><a href="tel:+22670000000" className="btn">Appeler +226 70 00 00 00</a></div>
            <hr style={{margin:'12px 0',borderColor:'rgba(255,255,255,0.03)'}} />
            <div style={{fontSize:13,color:'var(--muted)'}}>
              <strong>Visite atelier</strong>
              <p style={{marginTop:6}}>Visitez notre atelier pour voir les machines en cours de fabrication et rencontrer notre équipe technique.</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
