import React from 'react'

export default function AboutEnhanced(){
  return (
    <section>
      <h2>À propos de CTEC</h2>
      <div style={{display:'flex',alignItems:'center',gap:12,flexWrap:'wrap'}}>
        <div style={{flex:1,minWidth:280}}>
          <p style={{marginTop:0}}>CTEC — Développement & Production d’Équipements conçoit et fabrique des machines agricoles adaptées aux réalités du Burkina Faso et de la sous-région. Nos produits sont pensés pour la robustesse, la maintenabilité locale et le coût maîtrisé.</p>
          <div style={{display:'flex',gap:12,marginTop:12}}>
            <div style={{background:'var(--bg-card)',padding:12,borderRadius:8,minWidth:120}}>
              <div style={{fontSize:20,fontWeight:700}}>10+</div>
              <div style={{fontSize:12,color:'var(--muted)'}}>Années d'expérience</div>
            </div>
            <div style={{background:'var(--bg-card)',padding:12,borderRadius:8,minWidth:120}}>
              <div style={{fontSize:20,fontWeight:700}}>200+</div>
              <div style={{fontSize:12,color:'var(--muted)'}}>Machines déployées</div>
            </div>
            <div style={{background:'var(--bg-card)',padding:12,borderRadius:8,minWidth:120}}>
              <div style={{fontSize:16,fontWeight:700}}>Made in BF</div>
              <div style={{fontSize:12,color:'var(--muted)'}}>Conçu et fabriqué localement</div>
            </div>
          </div>
        </div>
        <div style={{minWidth:180}}><span className="made-badge">Made in Burkina Faso</span></div>
      </div>

      <h3 style={{marginTop:20}}>Historique & étapes clés</h3>
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-year">2014</div>
          <div className="timeline-body"><strong>Fondation</strong> — Premiers prototypes développés avec les agriculteurs locaux.</div>
        </div>
        <div className="timeline-item">
          <div className="timeline-year">2017</div>
          <div className="timeline-body"><strong>Lancement</strong> — Mise en production du TP-100.</div>
        </div>
        <div className="timeline-item">
          <div className="timeline-year">2021</div>
          <div className="timeline-body"><strong>Montée en capacité</strong> — Nouvelle ligne d'assemblage et partenariats.</div>
        </div>
        <div className="timeline-item">
          <div className="timeline-year">2024</div>
          <div className="timeline-body"><strong>Expansion régionale</strong> — Participation à des foires et premières exportations.</div>
        </div>
      </div>

      <h3 style={{marginTop:20}}>Mission & Vision</h3>
      <p><strong>Mission :</strong> Fournir des équipements robustes, réparables localement, et adaptés aux exploitations africaines.</p>
      <p><strong>Vision :</strong> Être la référence régionale pour l'équipement agricole adapté.</p>

      <h3 style={{marginTop:20}}>Valeurs</h3>
      <ul>
        <li>Qualité et durabilité</li>
        <li>Transfert de compétences</li>
        <li>Proximité client</li>
        <li>Innovation centrée utilisateur</li>
      </ul>

      <h3 style={{marginTop:20}}>Certifications & Partenariats</h3>
      <p>Nous travaillons avec des organismes locaux pour la validation technique, la formation et l'accès aux financements. Contactez-nous pour obtenir nos certificats.</p>

      <h3 style={{marginTop:20}}>Notre équipe</h3>
      <div className="team-grid">
        <div className="card">
          <div style={{fontWeight:700}}>Oumar K.</div>
          <div style={{fontSize:12,color:'var(--muted)'}}>Directeur technique</div>
        </div>
        <div className="card">
          <div style={{fontWeight:700}}>Awa S.</div>
          <div style={{fontSize:12,color:'var(--muted)'}}>Responsable production</div>
        </div>
        <div className="card">
          <div style={{fontWeight:700}}>Issa B.</div>
          <div style={{fontSize:12,color:'var(--muted)'}}>R&D</div>
        </div>
      </div>

      <h3 style={{marginTop:20}}>Brochure & fiches techniques</h3>
      <p>Des fiches techniques PDF seront bientôt disponibles. <a href="#" style={{color:'var(--orange)'}}>Demandez la brochure</a>.</p>

      <div style={{marginTop:20}}>
        <a className="btn" href="/contact">Demander un devis</a>
        <a className="btn" href="/contact" style={{marginLeft:12}}>Contact WhatsApp</a>
      </div>
    </section>
  )
}
