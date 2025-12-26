import React, { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'

export default function Checkout(){
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const model = params.get('model') || 'Service CTEC'
  const [paid, setPaid] = useState(false)

  const doPay = () => {
    // simulate payment
    setPaid(true)
    setTimeout(()=>{
      navigate('/contact')
    }, 1400)
  }

  return (
    <section>
      <h2>Paiement — {model}</h2>
      {!paid ? (
        <div className="card" style={{padding:20}}>
          <p>Montant estimé: <strong>500 000 XOF</strong> (exemple)</p>
          <p>Procédez au paiement de façon sécurisée pour confirmer votre commande.</p>
          <div style={{display:'flex',gap:8}}>
            <button className="btn btn-primary" onClick={doPay}>Payer maintenant</button>
            <button className="btn btn-secondary" onClick={()=>navigate('/contact')}>Demander facture</button>
          </div>
        </div>
      ) : (
        <div className="card" style={{padding:20}}>
          <h3>Paiement reçu — merci !</h3>
          <p>Nous vous envoyons la confirmation et la facture par email.</p>
          <p>Un conseiller vous contactera sous 24h.</p>
        </div>
      )}
    </section>
  )
}
