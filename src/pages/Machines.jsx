import React from 'react'
import machines from '../data/machines'
import MachineCard from '../components/MachineCard'

export default function Machines(){
  const [category, setCategory] = React.useState('All')
  const [view, setView] = React.useState('grid') // 'grid' | 'list'
  const categories = ['All', ...Array.from(new Set(machines.map(m=>m.category).filter(Boolean)))]
  const list = category==='All' ? machines : machines.filter(m=>m.category===category)

  return (
    <section>
      <h2>Catalogue des machines</h2>

      {/* Toolbar: filters + view toggle */}
      <div style={{display:'flex',gap:12,alignItems:'center',marginTop:12,flexWrap:'wrap'}}>
        <div className="card" style={{padding:10,display:'flex',alignItems:'center',gap:12}}>
          <label style={{display:'block',fontSize:13,marginBottom:0}}>Catégorie</label>
          <select value={category} onChange={e=>setCategory(e.target.value)} style={{minWidth:160}}>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div style={{marginLeft:'auto',display:'flex',gap:8}}>
          <button className={view==='grid' ? 'btn' : 'btn btn-secondary'} onClick={()=>setView('grid')} aria-pressed={view==='grid'} title="Vue grille">Grille</button>
          <button className={view==='list' ? 'btn' : 'btn btn-secondary'} onClick={()=>setView('list')} aria-pressed={view==='list'} title="Vue liste">Liste</button>
        </div>
      </div>

      <div style={{marginTop:12}}>
        {view === 'grid' ? (
          <div className="explorer-grid" style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(140px,1fr))',gap:12}}>
            {list.map(m => (
              <MachineCard key={m.id} machine={m} layout="explorer" />
            ))}
          </div>
        ) : (
          <div className="machine-list" style={{display:'flex',flexDirection:'column',gap:12}}>
            {list.map(m => (
              <MachineCard key={m.id} machine={m} layout="list" />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
