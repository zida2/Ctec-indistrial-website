import React, { useState, useEffect, useRef } from 'react'
import kb from '../data/mechanicsKB'
import { Link, useNavigate } from 'react-router-dom'

function BotReply(userText){
  const t = String(userText || '').toLowerCase()
  // simple keyword matching
  const matches = kb.filter(item => item.keywords.some(k => t.includes(k)))
  if(matches.length>0){
    return matches[0].answer
  }
  // fallback heuristics
  if(t.includes('bonjour') || t.includes('salut')) return 'Bonjour ! Comment puis-je vous aider aujourd\'hui ? Indiquez le modèle ou posez votre question.'
  if(t.includes('devis') || t.includes('prix')) return 'Pour un devis précis, cliquez sur "Demander un devis" ci-dessous ou donnez le modèle concerné.'
  return "Je n'ai pas compris parfaitement — voulez-vous demander un devis ou envoyer une photo du problème (WhatsApp) ?"
}

export default function Chatbot(){
  const [messages, setMessages] = useState([
    {from:'bot', text: "Bonjour — je suis l\'assistant CTEC. Posez votre question sur une machine, l\'entretien ou les pièces."}
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(()=>{ inputRef.current?.focus() }, [])

  const send = (text) => {
    if(!text) return
    const userMsg = {from:'user', text}
    setMessages(m => [...m, userMsg])
    setInput('')
    // bot processing
    setTyping(true)
    setTimeout(()=>{
      const reply = BotReply(text)
      setMessages(m => [...m, {from:'bot', text: reply}])
      setTyping(false)
    }, 700)
  }

  const handleSubmit = (e) => { e.preventDefault(); send(input) }

  return (
    <section>
      <h2>Assistant & Devis</h2>
      <div style={{display:'flex',gap:16}}>
        <div style={{flex:1,minHeight:420,display:'flex',flexDirection:'column'}}>
          <div style={{flex:1,overflow:'auto',padding:12,border:'1px solid rgba(255,255,255,0.04)',borderRadius:8,background:'linear-gradient(180deg,rgba(0,0,0,0.12),transparent)'}}>
            {messages.map((m,idx)=> (
              <div key={idx} style={{marginBottom:10,display:'flex',justifyContent: m.from==='bot' ? 'flex-start' : 'flex-end'}}>
                <div style={{maxWidth:'78%',padding:10,borderRadius:8,background: m.from==='bot' ? 'rgba(var(--bg-card-rgb),0.03)' : 'linear-gradient(180deg,var(--accent), rgba(var(--accent-rgb),0.85))',color:m.from==='bot' ? 'var(--steel)' : 'var(--bg-card)'}}>
                  <div style={{fontSize:14}}>{m.text}</div>
                </div>
              </div>
            ))}
            {typing && <div style={{color:'var(--muted)'}}>PT: en train d'écrire...</div>}
          </div>

          <form onSubmit={handleSubmit} style={{display:'flex',gap:8,marginTop:8}}>
            <input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} placeholder="Tapez votre question..." style={{flex:1,padding:10,borderRadius:8,border:'1px solid rgba(255,255,255,0.04)'}} />
            <button className="btn" type="submit">Envoyer</button>
            <button type="button" className="btn btn-secondary" onClick={()=>{ setInput(''); setMessages([{from:'bot', text:"Bonjour — je suis l\'assistant CTEC. Posez votre question sur une machine, l\'entretien ou les pièces."}]) }}>Réinitialiser</button>
          </form>

          <div style={{marginTop:12,display:'flex',gap:8}}>
            <button className="btn btn-primary" onClick={()=>navigate('/contact')}>Demander un devis</button>
            <button className="btn btn-secondary" onClick={()=>navigate('/checkout')}>Payer maintenant</button>
            <a className="btn" href={`https://wa.me/22670000000?text=${encodeURIComponent('Bonjour, je souhaite de l\'aide pour une machine')}`} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>

        <aside style={{width:320}}>
          <div className="card">
            <h4 style={{marginTop:0}}>Conseils rapides</h4>
            <ul style={{textAlign:'left'}}>
              <li>Donnez le modèle (ex: TP-100) pour un devis précis</li>
              <li>Envoyez une photo via WhatsApp pour identification</li>
              <li>Demandez la brochure technique depuis la page Contact</li>
            </ul>
            <hr />
            <h5>FAQ</h5>
            {kb.slice(0,4).map(k => (
              <div key={k.id} style={{marginBottom:8}}>
                <strong>{k.title}</strong>
                <div style={{color:'var(--muted)',fontSize:13}}>{k.answer.slice(0,120)}...</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}
