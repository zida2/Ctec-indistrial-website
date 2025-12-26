import React from 'react'
import HeroCinema from '../components/HeroCinema'
import machines from '../data/machines'
import MachineCard from '../components/MachineCard'

export default function Home(){
  const featured = machines.slice(0,3)
  return (
    <section>
      <HeroCinema />
      <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:24,alignItems:'start',marginTop:24}}>
        <div>
          <h2>Machines phares</h2>
          <div className="grid">
            {featured.map(m => <MachineCard key={m.id} machine={m} />)}
          </div>
          <section style={{marginTop:20}}>
            <h3>Nos atouts</h3>
            <ul style={{textAlign:'left',maxWidth:740,margin:'8px 0 0 0',paddingLeft:18}}>
              <li><strong>Fabrication locale</strong> : conception adaptée aux réalités du Burkina.</li>
              <li><strong>Maintenance simple</strong> : pièces standardisées et documentation claire.</li>
              <li><strong>Économie de carburant</strong> : machines optimisées pour faible consommation.</li>
              <li><strong>Garantie & support</strong> : assistance technique et pièces détachées.</li>
            </ul>
          </section>
        </div>

        <aside>
          <div className="card" style={{padding:16}}>
            <h4 style={{marginTop:0}}>Chiffres clés</h4>
            <div style={{display:'flex',gap:12,marginTop:12}}>
              <div style={{flex:1}}>
                <div style={{fontSize:28,fontWeight:800}}>120+</div>
                <div style={{fontSize:12,color:'var(--muted)'}}>Machines produites</div>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:28,fontWeight:800}}>15</div>
                <div style={{fontSize:12,color:'var(--muted)'}}>Années d'expérience</div>
              </div>
            </div>
            <div style={{marginTop:12,fontSize:13,color:'var(--muted)'}}>
              <strong>Contact rapide</strong>
              <p style={{marginTop:6}}>Demandez un devis en ligne ou venez visiter notre atelier à Ouagadougou.</p>
              <div style={{marginTop:8}}><a href="/contact" className="btn cta-pulse">Demander un devis</a></div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
