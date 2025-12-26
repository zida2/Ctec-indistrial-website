import React from 'react'

export default function About(){
  return (
    <section>
      <h2>À propos de CTEC</h2>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <p style={{flex:1}}>CTEC Développement & Production d’Équipements est une entreprise burkinabè spécialisée dans la conception et la fabrication de machines agricoles adaptées aux réalités locales.</p>
        <div><span className="made-badge">Made in Burkina Faso</span></div>
      </div>

      <h3>Historique</h3>
      <p>Depuis sa création, CTEC se concentre sur la fabrication locale d'équipements robustes, pensés pour les conditions du terrain et les besoins des agriculteurs burkinabè.</p>

      <h3>Mission</h3>
      <p>Fournir des équipements robustes et accessibles pour améliorer la productivité agricole locale et soutenir l'autonomie technique des exploitations.</p>

      <h3>Vision</h3>
      <p>Devenir un acteur régional de référence pour les équipements agricoles adaptés aux réalités ouest-africaines.</p>

      <h3>Valeurs et engagements</h3>
      <ul>
        <li>Qualité et durabilité</li>
        <li>Soutien à l'économie locale</li>
        <li>Formation et transfert de compétences</li>
        <li>Innovation adaptée aux agriculteurs</li>
      </ul>

      <h3>Engagement pour l'agriculture burkinabè</h3>
      <p>CTEC s'engage à concevoir des solutions qui réduisent les coûts de production, facilitent la maintenance locale et améliorent la productivité, tout en employant des talents locaux.</p>
    </section>
  )
}
