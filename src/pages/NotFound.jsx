import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <section style={{textAlign:'center',padding:40}}>
      <h2>Page non trouvée</h2>
      <p>Le lien que vous avez suivi n'existe pas ou a été déplacé.</p>
      <div style={{marginTop:16}}>
        <Link to="/" className="btn">Retour à l'accueil</Link>
        <Link to="/contact" className="btn btn-secondary" style={{marginLeft:8}}>Nous contacter</Link>
      </div>
    </section>
  )
}
