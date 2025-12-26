// Simple domain knowledge base for mechanical FAQs
const kb = [
  {
    id: 'kb1',
    title: 'Entretien périodique',
    keywords: ['entretien','maintenance','révision','service'],
    answer: 'Pour l\'entretien périodique, nous recommandons une révision tous les 6 mois ou 200 heures d\'utilisation. Nous proposons des contrats de maintenance avec visite technique et pièces.'
  },
  {
    id: 'kb2',
    title: 'Pièces détachées',
    keywords: ['pièce','pièces','détachée','réparation'],
    answer: 'Nous tenons en stock les pièces d\'usure pour la plupart des modèles. Indiquez la référence ou envoyez une photo via WhatsApp pour une identification rapide.'
  },
  {
    id: 'kb3',
    title: 'Capacité et puissance',
    keywords: ['capacité','puissance','kg','hp','performance'],
    answer: 'Les capacités et puissances varient selon le modèle. Consultez la fiche technique du modèle ou demandez-nous un devis précis en indiquant le modèle.'
  },
  {
    id: 'kb4',
    title: 'Garantie',
    keywords: ['garantie','warranty'],
    answer: 'Toutes nos machines bénéficient d\'une garantie commerciale de 6 mois sur les pièces et la main d\'oeuvre. Des extensions sont possibles via contrat.'
  },
  {
    id: 'kb5',
    title: 'Prix et devis',
    keywords: ['prix','devis','coût','combien','payer'],
    answer: 'Pour un prix précis, demandez un devis en indiquant le modèle et vos besoins. Vous pouvez demander un devis depuis la page machine ou via ce chat (bouton "Demander un devis").'
  }
]

export default kb
