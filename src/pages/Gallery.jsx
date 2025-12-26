import React from 'react'
import machines from '../data/machines'
import Lightbox from '../components/Lightbox'

export default function Gallery(){
  const [open, setOpen] = React.useState(false)
  const [images, setImages] = React.useState([])
  const [startIndex, setStartIndex] = React.useState(0)

  // build thumbs with caption using machine name and short description
  const thumbs = machines.flatMap(m => m.gallery.map((img, idx) => ({ img, title: m.name, caption: m.short || `${m.name} — photo ${idx+1}`})))

  function openAt(i){ setStartIndex(i); setImages(thumbs.map(t=> ({ src: t.img, caption: t.caption, title: t.title }))); setOpen(true) }

  return (
    <section>
      <h2>Galerie</h2>
      <p style={{color:'var(--muted)'}}>Images d'atelier, prototypes et machines en action.</p>

      <div className="masonry" style={{marginTop:12}}>
        {thumbs.map((t, i) => (
          <button key={i} onClick={()=>openAt(i)} className="card" style={{padding:0,borderRadius:8,overflow:'hidden',cursor:'pointer',display:'flex',flexDirection:'column'}} aria-label={`Voir ${t.title}`}>
            <img src={t.img} alt={t.title} style={{width:'100%',height:160,objectFit:'cover',display:'block'}} />
            <div style={{padding:8,textAlign:'left'}}>
              <div style={{fontWeight:700,color:'var(--text-main)',marginBottom:4,fontSize:14}}>{t.title}</div>
              <div style={{color:'var(--muted)',fontSize:13}}>{t.caption}</div>
            </div>
          </button>
        ))}
      </div>

      {open && <Lightbox images={images} startIndex={startIndex} onClose={()=>setOpen(false)} />}
    </section>
  )
}
