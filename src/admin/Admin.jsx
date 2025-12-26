import React, {useState, useEffect} from 'react'
import machinesData from '../data/machines'

const STORAGE_KEY = 'ctec_admin_machines'

function load(){
  const raw = localStorage.getItem(STORAGE_KEY)
  if(raw) return JSON.parse(raw)
  return machinesData
}

export default function Admin(){
  const [authOk, setAuthOk] = useState(false)
  const [pass, setPass] = useState('')
  const [items, setItems] = useState(load)
  const [editing, setEditing] = useState(null)

  useEffect(()=>{ localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) }, [items])

  const login = () => { if(pass==='admin') setAuthOk(true); else alert('Mot de passe incorrect (default: admin)') }

  const addItem = () => setEditing({id:Date.now().toString(),name:'Nouvelle machine',category:'',short:'',image:'',gallery:[],description:'',specs:{},advantages:[]})
  const saveItem = (it) => {
    setItems(prev => {
      const exists = prev.find(p=>p.id===it.id)
      if(exists) return prev.map(p=>p.id===it.id?it:p)
      return [it,...prev]
    })
    setEditing(null)
  }
  const remove = (id)=>{ if(confirm('Supprimer ?')) setItems(prev => prev.filter(p=>p.id!==id)) }

  if(!authOk) return (
    <section>
      <h2>Admin (MVP)</h2>
      <p>Entrez le mot de passe pour accéder (mot de passe par défaut: <strong>admin</strong>).</p>
      <input type="password" value={pass} onChange={e=>setPass(e.target.value)} />
      <button className="btn" onClick={login} style={{marginLeft:8}}>Connexion</button>
    </section>
  )

  return (
    <section>
      <h2>Admin - Machines (stockées en localStorage)</h2>
      <div style={{marginBottom:12}}>
        <button className="btn" onClick={addItem}>Ajouter machine</button>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr',gap:8}}>
        {items.map(it=> (
          <div key={it.id} className="card">
            <strong>{it.name}</strong> <small style={{marginLeft:8}}>{it.category}</small>
            <div style={{marginTop:8}}>
              <button className="btn" onClick={()=>setEditing(it)}>Éditer</button>
              <button className="btn" onClick={()=>remove(it.id)} style={{marginLeft:8}}>Supprimer</button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div style={{marginTop:12}}>
          <h3>Éditer</h3>
          <label>Nom</label>
          <input value={editing.name} onChange={e=>setEditing({...editing,name:e.target.value})} style={{width:'100%'}} />
          <label>Catégorie</label>
          <input value={editing.category} onChange={e=>setEditing({...editing,category:e.target.value})} style={{width:'100%'}} />
          <label>Short</label>
          <input value={editing.short} onChange={e=>setEditing({...editing,short:e.target.value})} style={{width:'100%'}} />
          <label>Image (URL)</label>
          <input value={editing.image} onChange={e=>setEditing({...editing,image:e.target.value})} style={{width:'100%'}} />
          <label>Description</label>
          <textarea value={editing.description} onChange={e=>setEditing({...editing,description:e.target.value})} style={{width:'100%'}} />
          <div style={{marginTop:8}}>
            <button className="btn" onClick={()=>saveItem(editing)}>Enregistrer</button>
            <button className="btn" onClick={()=>setEditing(null)} style={{marginLeft:8}}>Annuler</button>
          </div>
        </div>
      )}
    </section>
  )
}
