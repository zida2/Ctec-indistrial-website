import React, { Suspense } from 'react'
import { useParams, Link } from 'react-router-dom'
import machines from '../data/machines'
import Lightbox from '../components/Lightbox'
const ThreeViewer = React.lazy(() => import('../components/ThreeViewer'))

export default function MachineDetail(){
  const { id } = useParams()
  const m = machines.find(x => x.id === id)
  const [lightboxIndex, setLightboxIndex] = React.useState(null)
  const [animate, setAnimate] = React.useState(false)
  if(!m) return <div>Machine non trouvée</div>

  React.useEffect(()=>{ setAnimate(true); return ()=>setAnimate(false) }, [id])

  return (
    <section>
      <h2>{m.name}</h2>
      <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
        <div style={{flex:1,minWidth:280}}>
          <img src={m.image} alt={m.name} style={{width:'100%',borderRadius:6,marginBottom:8}} loading="lazy" />
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            {(m.gallery || []).map((g,idx) => (
              <img key={g} src={g} alt={`${m.name}-${idx}`} style={{width:100,height:70,objectFit:'cover',cursor:'pointer',borderRadius:4}} onClick={()=>setLightboxIndex(idx)} loading="lazy" />
            ))}
          </div>
          <div style={{marginTop:12}}>
            <details>
              <summary style={{cursor:'pointer',color:'var(--muted)'}}>Voir la vue 3D (aperçu)</summary>
              <div style={{marginTop:8}}>
                <Suspense fallback={<div>Chargement 3D…</div>}>
                  <ThreeViewer />
                </Suspense>
              </div>
            </details>
          </div>
        </div>
        <div style={{flex:1,minWidth:280}}>
          <p>{m.description}</p>
          <h4>Caractéristiques techniques</h4>
          <div>
            {Object.keys(m.specs || {}).length === 0 ? (
              <p style={{color:'var(--muted)'}}>Aucune caractéristique technique renseignée pour le moment.</p>
            ) : (
              Object.entries(m.specs).map(([k,v]) => {
                // try to extract numeric value for bar
                const n = parseInt(String(v).replace(/[^0-9]/g,'')) || 0
                const max = k.toLowerCase().includes('puissance') ? 20 : 500
                const pct = Math.min(100, Math.round((n / max) * 100))
                return (
                  <div key={k} style={{marginBottom:8}}>
                    <div style={{display:'flex',justifyContent:'space-between'}}><strong>{k}</strong><small>{v}</small></div>
                    <div style={{background:'rgba(255,255,255,0.03)',height:10,borderRadius:6,overflow:'hidden'}}>
                      <div style={{height:10,background:'linear-gradient(90deg,var(--orange),var(--green-dark))',width: animate? `${pct}%` : '2%', transition:'width 1000ms ease'}} />
                    </div>
                  </div>
                )
              })
            )}
          </div>
          <h4>Avantages</h4>
          {(!m.advantages || m.advantages.length === 0) ? (
            <p style={{color:'var(--muted)'}}>Aucun avantage listé pour l'instant.</p>
          ) : (
            <ul>
              {m.advantages.map(a => <li key={a}>{a}</li>)}
            </ul>
          )}
          <div style={{marginTop:12}}>
              {/* Prefill contact form for an existing machine -- clearer CTA for built machines */}
              <Link to={`/contact?machine=${encodeURIComponent(m.name)}&prefill=devis&source=machine`} className="btn">Demande: devis / pièces</Link>
              <a href={`https://wa.me/22670000000?text=${encodeURIComponent(`Bonjour, je souhaite un devis ou des pièces pour la machine ${m.name}.`)}`} target="_blank" rel="noreferrer" className="btn" style={{marginLeft:8}}>WhatsApp</a>
          </div>
        </div>
      </div>
      {lightboxIndex!==null && <Lightbox images={m.gallery} startIndex={lightboxIndex} onClose={()=>setLightboxIndex(null)} />}
    </section>
  )
}
