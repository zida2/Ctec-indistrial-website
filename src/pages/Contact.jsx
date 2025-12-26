import React, {useState, useEffect} from 'react'
import { useLocation } from 'react-router-dom'

// Replace FORM_ID with your Formspree form id (example: https://formspree.io/f/{FORM_ID})
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/yourFormId'

export default function Contact(){
  const location = useLocation()
  const [form, setForm] = useState({name:'',email:'',phone:'',subject:'Demande',service:'',message:''})
  const [status, setStatus] = useState(null)
  const onChange = e => setForm({...form,[e.target.name]:e.target.value})

  const onSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try{
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if(res.ok){
        setStatus('success')
        setForm({name:'',email:'',phone:'',subject:'Demande',service:'',message:''})
      } else {
        setStatus('error')
      }
    }catch(err){
      setStatus('error')
    }
  }

  // Prefill from query params (e.g., ?machine=TP-100&prefill=devis&service=pieces)
  useEffect(()=>{
    const qs = new URLSearchParams(location.search)
    const machine = qs.get('machine')
    const prefill = qs.get('prefill')
    const svc = qs.get('service')
    if(machine || prefill || svc){
      setForm(prev => ({
        ...prev,
        subject: machine ? `Devis pour ${machine}` : (prefill ? `Demande: ${prefill}` : prev.subject),
        service: svc || (prefill === 'devis' ? 'pieces' : prev.service),
        message: machine ? `Bonjour, je souhaite un devis / des pièces pour la machine ${machine}. Précisez la référence si besoin.` : prev.message
      }))
    }
  },[location.search])

  const whatsapp = `https://wa.me/22670000000?text=${encodeURIComponent('Bonjour, je souhaite des informations')}`

  return (
    <section>
      <h2>Contact</h2>
      <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:16,alignItems:'start'}}>
        <form onSubmit={onSubmit} style={{flex:1,minWidth:280}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
            <div>
              <label>Nom</label>
              <input name="name" value={form.name} onChange={onChange} style={{width:'100%'}} required />
            </div>
            <div>
              <label>Téléphone</label>
              <input name="phone" value={form.phone} onChange={onChange} style={{width:'100%'}} />
            </div>
          </div>

          <label style={{marginTop:8}}>Email</label>
          <input name="email" type="email" value={form.email} onChange={onChange} style={{width:'100%'}} required />

          <label style={{marginTop:8}}>Service concerné</label>
          <select name="service" value={form.service} onChange={onChange} style={{width:'100%'}}>
            <option value="">— Choisir —</option>
            <option value="fabrication">Fabrication</option>
            <option value="maintenance">Maintenance</option>
            <option value="pieces">Pièces détachées</option>
            <option value="formation">Formation</option>
            <option value="sav">Service après-vente</option>
          </select>

          <label style={{marginTop:8}}>Sujet</label>
          <input name="subject" value={form.subject} onChange={onChange} style={{width:'100%'}} />

          <label style={{marginTop:8}}>Message</label>
          <textarea name="message" value={form.message} onChange={onChange} style={{width:'100%'}} required />

          <div style={{display:'flex',gap:10,marginTop:12}}>
            <button className="btn" type="submit" disabled={status==='sending'}>{status==='sending' ? 'Envoi...' : 'Envoyer'}</button>
            <a className="btn btn-primary" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>

          {status==='success' && <div style={{color:'green',marginTop:8}}>Merci — votre message a été envoyé.</div>}
          {status==='error' && <div style={{color:'red',marginTop:8}}>Erreur lors de l'envoi. Vérifiez la configuration.</div>}
          {status==='sending' && <div style={{marginTop:8}}>Envoi en cours…</div>}
          <div style={{marginTop:8,fontSize:12,color:'var(--text-secondary)'}}>Remarque: Remplacez <strong>yourFormId</strong> dans le fichier pour diriger les messages vers Formspree.</div>
        </form>

        <aside style={{minWidth:260}}>
          <div className="card" style={{padding:16}}>
            <h4 style={{marginTop:0}}>Coordonnées</h4>
            <p>CTEC — Ouagadougou, Burkina Faso</p>
            <p>Téléphone: +226 70 00 00 00</p>
            <p>Email: contact@ctec.example</p>
            <h4 style={{marginTop:12}}>Horaires</h4>
            <p>Lun - Ven: 8:00 - 17:00</p>
            <div style={{marginTop:12}}>
              <iframe title="map" src="https://maps.google.com/maps?q=Ouagadougou&t=&z=13&ie=UTF8&iwloc=&output=embed" style={{width:'100%',height:200,border:0}} />
            </div>
            <div style={{marginTop:12}}>
              <a href="/assets/brochure.pdf" className="btn btn-secondary" target="_blank" rel="noreferrer">Télécharger la brochure</a>
            </div>
            <div style={{marginTop:12}}>
              <a className="btn btn-primary" href={whatsapp} target="_blank" rel="noreferrer">Contact WhatsApp</a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
