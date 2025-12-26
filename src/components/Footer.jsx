import React from 'react'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="inner">
        <div>© {new Date().getFullYear()} CTEC — Tous droits réservés</div>
        <div style={{marginTop:6,fontSize:12}}>Contact: +226 70 00 00 00 · Email: contact@ctec.example</div>
        <div style={{marginTop:6,fontSize:13,fontWeight:700}}>Fabrication à Koubri</div>
      </div>
    </footer>
  )
}
