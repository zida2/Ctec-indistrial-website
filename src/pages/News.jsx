import React from 'react'
import newsData from '../data/news'

export default function News(){
  const [query, setQuery] = React.useState('')
  const [category, setCategory] = React.useState('All')
  const categories = ['All', ...Array.from(new Set(newsData.map(n=>n.category)))]

  const filtered = newsData.filter(n=>{
    if(category !== 'All' && n.category !== category) return false
    if(query && !(`${n.title} ${n.excerpt} ${n.content}`).toLowerCase().includes(query.toLowerCase())) return false
    return true
  })

  return (
    <section>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
        <h2>Actualités</h2>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <input placeholder="Rechercher" value={query} onChange={e=>setQuery(e.target.value)} style={{padding:8,borderRadius:8,border:'1px solid rgba(255,255,255,0.04)'}} />
          <select value={category} onChange={e=>setCategory(e.target.value)} style={{padding:8,borderRadius:8,border:'1px solid rgba(255,255,255,0.04)'}}>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:16,marginTop:12}}>
        {filtered.map(item => (
          <article className="card" key={item.id}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <h3 style={{margin:0}}>{item.title}</h3>
              <div style={{fontSize:12,color:'var(--muted)'}}>{item.date}</div>
            </div>
            <div style={{color:'var(--muted)',marginTop:8}}>{item.excerpt}</div>
            <div style={{marginTop:12}}>
              <details>
                <summary className="btn" style={{display:'inline-block',cursor:'pointer'}}>Lire la suite</summary>
                <div style={{marginTop:8,color:'var(--muted)'}}>{item.content}</div>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
