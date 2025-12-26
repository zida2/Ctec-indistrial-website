
const services = [
  { 
    id: 'fabrication', 
    title: 'Fabrication sur mesure', 
    desc: 'Conception et fabrication d’outils et machines adaptées.', 
    long: 'Nous concevons des machines selon vos besoins : capacité, consommation, taille. Prototypage, essais terrain et optimisation inclus.', 
    features: ['Conception locale','Prototype','Tests terrain'],
    image: '/assets/services/fabrication.svg',
    gallery: ['/assets/services/fab1.svg','/assets/services/fab2.svg'],
    details: [
      'Étude technique et chiffrage selon cahier des charges.',
      'Prototype livré pour essais et ajustements.',
      'Fabrication en série après validation.'
    ],
    faq: [
      {q:'Quel délai pour un prototype?', a:'En moyenne 4 à 8 semaines selon complexité.'},
      {q:'Fournissez-vous la formation?', a:'Oui, formation des opérateurs disponible en option.'}
    ]
  },
  { 
    id: 'maintenance', 
    title: 'Maintenance & Réparation', 
    desc: 'Réparations sur site et diagnostic.', 
    long: 'Interventions rapides, pièces de rechange et diagnostic complet. Contrats de maintenance disponibles.', 
    features: ['Intervention sous 48h','Pièces disponibles','Contrats sur demande'],
    image: '/assets/services/maintenance.svg',
    gallery: ['/assets/services/maint1.svg'],
    details: ['Diagnostic complet sur site.', 'Remplacement de pièces et ajustements mécaniques.'],
    faq: [{q:'Intervenez-vous en zone rurale?', a:'Oui, nous couvrons la plupart des provinces.'}]
  },
  { 
    id: 'pieces', 
    title: 'Pièces détachées', 
    desc: 'Stock de pièces standard et personnalisées.', 
    long: 'Large stock de pièces critiques, expédition locale et conseils pour entretien préventif.', 
    features: ['Stock local','Expédition rapide'],
    image: '/assets/services/pieces.svg',
    gallery: ['/assets/services/pieces1.svg'],
    details: ['Catalogue pièces standard.', 'Fabrication de pièces sur demande.'],
    faq: []
  },
  { 
    id: 'formation', 
    title: 'Formation & Support', 
    desc: 'Formations pratiques pour opérateurs.', 
    long: 'Sessions pratiques en atelier ou sur site, documentation et support technique post-formation.', 
    features: ['Sessions pratiques','Documentation fournie'],
    image: '/assets/services/formation.svg',
    gallery: ['/assets/services/form1.svg'],
    details: ['Modules pratiques et théoriques.', 'Sessions sur site ou en atelier.'],
    faq: [{q:'Quelle durée?', a:'Généralement 2 à 5 jours selon le module.'}]
  },
  { 
    id: 'sav', 
    title: 'Service après-vente', 
    desc: 'Support client et garantie.', 
    long: 'Assistance post-vente, gestion des garanties et support à l’installation.', 
    features: ['Garantie','Assistance à l’installation'],
    image: '/assets/services/sav.svg',
    gallery: ['/assets/services/sav1.svg'],
    details: ['Assistance à la mise en service.', 'Gestion des réparations sous garantie.'],
    faq: []
  }
]


export default services
