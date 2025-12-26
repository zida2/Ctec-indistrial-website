import React from 'react'
import { Link } from 'react-router-dom'

export default function MachineCard({machine, layout='grid'}){
  const local = `/assets/machines/${machine.id}.jpg`
  const [src, setSrc] = React.useState(local)
  const onError = () => { if(src !== machine.image) setSrc(machine.image) }

  if(layout === 'list'){
    return (
      <div className="card plate" style={{display:'flex',gap:12,alignItems:'flex-start'}}>
        <img src={src} onError={onError} alt={machine.name} className="machine-image" loading="lazy" style={{width:160,height:100,objectFit:'cover',flex:'0 0 auto'}} />
        <div style={{flex:1}}>
          <h3 style={{marginTop:0,marginBottom:6}}>{machine.name}</h3>
          <p style={{margin:0,fontSize:'0.95rem',color:'var(--muted)'}}>{machine.short}</p>
          <div style={{marginTop:8,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div style={{fontSize:12,color:'var(--muted)'}}>{machine.category}</div>
            <Link to={`/machines/${machine.id}`} className="btn">Voir la fiche</Link>
          </div>
        </div>
      </div>
    )
  }
  if(layout === 'row'){
    return (
      <div className="card plate" style={{display:'flex',gap:12,alignItems:'stretch'}}>
        <img src={src} onError={onError} alt={machine.name} className="machine-image" loading="lazy" style={{width:180,height:'100%',objectFit:'cover',flex:'0 0 180px',borderRadius:6}} />
        <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
          <div>
            <h3 style={{marginTop:0,marginBottom:6}}>{machine.name}</h3>
            <p style={{margin:0,fontSize:'0.95rem',color:'var(--muted)'}}>{machine.short}</p>
          </div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:12}}>
            <div style={{fontSize:12,color:'var(--muted)'}}>{machine.category}</div>
            <div>
              <Link to={`/machines/${machine.id}`} className="btn">Voir la fiche</Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if(layout === 'explorer'){
    return (
      <div className="explorer-tile card plate" role="listitem">
        <Link to={`/machines/${machine.id}`} className="explorer-thumb" aria-label={machine.name} style={{display:'block'}}>
          <img src={src} onError={onError} alt={machine.name} loading="lazy" />
        </Link>
        <div className="explorer-meta" style={{marginTop:8}}>
          <div className="explorer-name" title={machine.name}>{machine.name}</div>
          <div className="explorer-cat">{machine.category}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="card plate">
      <img src={src} onError={onError} alt={machine.name} className="machine-image" loading="lazy" />
      <h3 style={{marginTop:10}}>{machine.name} <svg className="gear-icon gear-spin" viewBox="0 0 24 24"><path fill="currentColor" d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7zM19.4 13.1l1.4-1.1-1.6-2.8-1.8.4c-.4-.3-.9-.6-1.5-.9l-.3-1.9H9.4l-.3 1.9c-.5.2-1 .5-1.5.9L5 8.2 3.2 12l1.4 1.1c-.1.5-.1 1.1 0 1.6L3.2 15l1.6 2.8 1.8-.4c.5.4 1 .7 1.5.9l.3 1.9h3.6l.3-1.9c.5-.2 1-.5 1.5-.9l1.8.4L20.8 15l-1.4-1.1c.1-.5.1-1.1 0-1.6z"/></svg></h3>
      <p style={{fontSize:'0.95rem',color:'var(--muted)'}}>{machine.short}</p>
      <div style={{marginTop:8}}>
        <div className="spec-bars" aria-hidden>
          {machine.specs && Object.entries(machine.specs).map(([k,v])=>{
            const num = parseFloat(String(v).replace(/[^\/0-9.]/g,'')) || 0
            const width = Math.min(90, 20 + Math.round(num))
            return (
              <div key={k} style={{display:'flex',alignItems:'center',gap:8,marginTop:6}}>
                <div style={{minWidth:80,fontSize:12,color:'var(--muted)'}}>{k}</div>
                <div style={{flex:1,background:'rgba(255,255,255,0.03)',height:8,borderRadius:6,overflow:'hidden'}}>
                  <div style={{width:`${width}%`,height:'100%',background:'linear-gradient(90deg,var(--made-start,#ffd166),var(--made-end,#ff9a3c) )'}} />
                </div>
                <div style={{minWidth:56,textAlign:'right',fontSize:12,color:'var(--muted)'}}>{v}</div>
              </div>
            )
          })}
        </div>
        <div className="card-actions">
          <Link to={`/machines/${machine.id}`} className="btn">Voir la fiche</Link>
        </div>
      </div>
    </div>
  )
}
