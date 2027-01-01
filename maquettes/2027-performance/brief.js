/* Les parcours en bref : un thème = une photo, un mot-clé, des étiquettes courtes.
   Les phrases complètes vivent dans les questions (programs.js, practical.js, riviera.js).
   [onglet, photo, mot-clé, précision, étiquettes]. Un thème « coachs » liste des personnes : [photo, nom, rôle]. */
const MAUROIS = 'Collège et lycée André Maurois, à Deauville';
window.BRIEF = {
  excellence: {
    intro: 'Le sport-études intensif, avec votre cheval. Cap sur la compétition et le haut niveau.',
    themes: [
      ['Entraînement', 'plat', 'Tous les jours', 'Au Pôle International du Cheval Longines', ['Technique et analyse vidéo', 'Préparation physique', 'Préparation mentale', 'Masterclass d’experts', 'Suivi vétérinaire et cavalier', 'Gestion de carrière']],
      ['Concours', 'portailNormandie', '25+ par an', 'Du national à l’international', ['Coaching en piste', 'Suivi en compétition', 'Circuit As Jeunes', 'Circuit Pro']],
      ['Coachs', 'coachs', [['patrice', 'Patrice Delaveau', 'Technique et haut niveau'], ['valentine', 'Valentine Delaveau', 'Suivi quotidien et CSO'], ['bertrand', 'Bertrand Lebarbier', 'Dressage et biomécanique']], 'Et les intervenants du Pôle International.'],
      ['Études', 'maurois', '6e à Terminale', MAUROIS, ['Horaires aménagés', 'Suivi personnalisé', 'Soutien scolaire', 'Études surveillées']],
      ['Vie à Deauville', 'pole', 'Internat', 'Possible à André Maurois, encadrement adapté', ['Ou logement de standing', 'Carrières olympiques', 'Manèges couverts', 'Boxes spacieux', 'Respect du cheval', 'Autonomie, esprit d’équipe']]
    ],
    steps: ['Dossier en ligne|Votre parcours équestre et scolaire. Places limitées.']
  },
  espoir: {
    intro: 'Le sport-études pour progresser à son rythme, sans avoir son propre cheval.',
    themes: [
      ['Chevaux', 'stages', 'Fournis', 'Chevaux et poneys du Pôle International', ['Adaptés à votre niveau', 'Habitués aux concours', 'Soins assurés chaque jour', 'Boxes spacieux']],
      ['Séances', 'plat', '5 par semaine', 'Carrières olympiques et manèges couverts', ['Plat et mécanisation', 'Obstacle et parcours', 'Soins et théorie', 'Concours club et régionaux', 'Passerelle vers Excellence']],
      ['Coachs', 'normandieHero', 'Chaque jour', 'Instructeurs diplômés d’État (BPJEPS)', ['Supervision de Patrice Delaveau', 'Corrections précises', 'Le rythme de chacun', 'Expérience du concours']],
      ['Études', 'maurois', '6e à Terminale', MAUROIS, ['Horaires aménagés', 'Petits effectifs', 'Suivi personnalisé', 'Études surveillées', 'Préparation au brevet', 'Orientation au lycée']],
      ['Vie d’académie', 'collectif', 'Internat', 'Possible à André Maurois, encadrement éducatif', ['Activités le mercredi', 'Sorties et événements', 'Préparation physique', 'Confiance, gestion du stress', 'Autonomie et respect', 'Ambiance familiale']]
    ],
    steps: ['Candidature|Dossier en ligne', 'Échange|Votre projet, vos envies', 'Décision|Un programme personnalisé, avec la famille', 'Intégration|Rencontre avant la rentrée']
  },
  lab: {
    intro: 'Continuer à progresser après le bac, à votre rythme, avec Patrice Delaveau comme coach référent.',
    themes: [
      ['Entraînement', 'normandieHero', 'Chaque jour', 'Votre cheval et vous, au Pôle International', ['Travail sur le plat', 'Gymnastique à l’obstacle', 'Objectif Amateur ou Pro', 'Jeunes chevaux']],
      ['Rythme', 'excellence', 'Sur mesure', 'Compatible avec vos études ou votre travail', ['Intensité adaptée', 'Périodes ajustables', 'Renfort avant une échéance', 'Durée fixée ensemble']],
      ['Concours', 'portailNormandie', 'Coaché', 'De la préparation au débrief', ['Planning de concours', 'Reconnaissance des parcours', 'Coaching sur place', 'Débrief vidéo']],
      ['Encadrement', 'patrice', 'Patrice Delaveau', 'Coach référent du Lab', ['Enseignants de l’Académie', 'Experts du sport', 'Experts de la santé', 'Experts de l’image']],
      ['Cheval', 'espoir', 'Le vôtre', 'Ou un cheval de sport à disposition', ['Pas encore propriétaire ? Étude au cas par cas', 'Accueil du cheval défini ensemble', 'Admission sélective']]
    ],
    steps: ['Contact|Le formulaire en ligne', 'Vidéos|Parcours, plat et projet sportif', 'Entretien|Votre niveau, vos objectifs', 'Organisation|Durée, saison, accueil du cheval']
  },
  vie: [
    ['Le Pôle', 'pole', 'Longines', 'Pôle International du Cheval, Deauville', ['Carrières et manèges', 'Plat et obstacle', 'Encadrement professionnel', 'Soins et théorie équestre', 'Cavalerie du Pôle']],
    ['L’école', 'maurois', 'André Maurois', 'De la 6e à la Terminale', ['Horaires aménagés', 'Suivi personnalisé', 'Études surveillées et soutien', 'Brevet et baccalauréat', 'Orientation']],
    ['L’internat', 'collectif', 'Ensemble', 'Solutions d’internat à André Maurois', ['Encadrement éducatif', 'Ambiance familiale', 'Sorties et événements', 'Autonomie et entraide', 'Ou logement de standing']],
    ['Le cavalier', 'plat', 'Corps et tête', 'Le développement personnel, avec le sport', ['Préparation physique', 'Accompagnement mental', 'Gestion du stress', 'Confiance en soi', 'Respect et engagement', 'Suivi du cheval']]
  ],
  biot: [
    ['Les études', 'biotEcole', '6e à Terminale', 'Grade 6 à Grade 12', ['Cursus français', 'Ou cursus américain', 'Cours sur le campus']],
    ['L’internat', 'rivieraLieu', 'Sur place', 'À côté des salles de cours', ['Mouratoglou Academy', 'À Biot', 'Collège et lycée']],
    ['Les trajets', 'rivieraParcours', 'En navette', 'Entre le campus et les écuries', ['Écuries de Flore Picasso', 'Coach permanent sur place']]
  ]
};
/* Le comparatif des trois parcours */
window.COMPARE = [
  ['Classe', '6e à Terminale', '6e à Terminale', '18 ans et plus'],
  ['Cheval', 'Le vôtre', 'Fourni par le Pôle', 'Le vôtre ou à disposition'],
  ['Niveau', 'Déjà acquis à l’obstacle', 'Débutant à confirmé', 'Étudié à l’admission'],
  ['Rythme', 'Tous les jours', '5 séances par semaine', 'Sur mesure'],
  ['Concours', '25+ par an', '15+ par an, club et région', 'Planning personnel'],
  ['Coachs', 'Patrice et Valentine Delaveau, Bertrand Lebarbier', 'Instructeurs du Pôle, supervisés par Patrice', 'Patrice, coach référent'],
  ['Objectif', 'As Jeunes, Pro, international', 'Les bases, puis Excellence', 'Amateur, Pro, jeunes chevaux'],
  ['Études', 'André Maurois, horaires aménagés', 'André Maurois, horaires aménagés', 'Études sup. ou travail']
];
