/* Textes propres à cette version. Les parcours sont dans programs.js ; stages, candidature et contact dans practical.js. */
import fs from 'node:fs';
import vm from 'node:vm';
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['programs.js', 'practical.js']) vm.runInContext(fs.readFileSync(new URL(f, import.meta.url), 'utf8'), ctx);
export const P = ctx.window.PROGRAMS;
export const R = ctx.window.PRACTICAL;

/* Pour remplacer le film photo de l'accueil par la vraie vidéo : déposer le fichier dans media/ et écrire son nom ici. */
export const FILM_VIDEO = '';

/* Orthographe confirmée le 1er janvier 2027. */
export const ECURIES = 'écuries de Flore Picasso';

export const PRE_INSCRIPTION = 'https://www.academiedelaveau.com/pre-inscription-2027-2028/';
export const NORMAN = { tel: '+33633006880', label: '+33 6 33 00 68 80' };

/* [fichier, description, cadrage, crédit] */
export const PHOTOS = {
  caen: ['Patrice Delaveau à l’obstacle devant les tribunes de Caen', '50% 30%', 'Jeux équestres mondiaux, Caen 2014. Auteur à confirmer'],
  patrice: ['Patrice Delaveau à cheval, salue le public avec sa bombe', '50% 12%', 'Fournie par l’Académie. Auteur à confirmer'],
  'film-cavalier': ['Patrice Delaveau à l’obstacle en concours', '40% 0%', 'Jump Inside, © HorseSystem'],
  consigne: ['Patrice Delaveau donne une consigne à une cavalière', '40% 40%', 'AL'],
  discussion: ['Patrice Delaveau échange avec un cavalier à côté d’un cheval', '70% 30%', 'Poeiti d’Arbigny'],
  'concours-fleurs': ['Cavalière à l’obstacle en concours à Deauville', '55% 35%', 'Pixels Events'],
  'concours-drapeaux': ['Cavalier à l’obstacle sous les drapeaux à Deauville', '50% 30%', 'Pixels Events'],
  'concours-vol': ['Cavalier de l’Académie au-dessus d’un oxer', '50% 40%', 'LG, auteur à confirmer'],
  'concours-or': ['Cavalière de l’Académie à l’obstacle à Deauville', '50% 40%', 'Pixels Events'],
  'concours-saint-lo': ['Cavalière à l’obstacle en concours à Saint-Lô', '55% 40%', 'Pixels Events'],
  'pole-ciel': ['Le Pôle International du Cheval Longines Deauville vu du ciel', '60% 60%', 'Auteur à confirmer'],
  'pole-accueil': ['L’entrée du Pôle International du Cheval Longines Deauville', '50% 50%', 'Auteur à confirmer'],
  paddock: ['Chevaux au paddock devant les bâtiments du Pôle', '60% 50%', 'Auteur à confirmer'],
  manege: ['Séance collective dans le manège couvert', '50% 55%', 'Auteur à confirmer'],
  maurois: ['Le collège et lycée André Maurois à Deauville', '45% 50%', 'Auteur à confirmer'],
  matin: ['Séance au lever du jour à Deauville', '50% 72%', 'Auteur à confirmer'],
  'bord-de-piste': ['Conseils au bord de la piste à Deauville', '55% 35%', 'Auteur à confirmer'],
  equipe: ['Les cavaliers et l’équipe de l’Académie', '50% 45%', 'Greg Lebrun'],
  galop: ['Cavalière au galop dans le manège', '50% 35%', 'Greg Lebrun'],
  regard: ['Un cheval et le casque d’un cavalier de l’Académie', '50% 50%', 'Auteur à confirmer'],
  valentine: ['Valentine Delaveau', '50% 22%', 'Auteur à confirmer'],
  bertrand: ['Bertrand Lebarbier à cheval', '50% 20%', 'Auteur à confirmer'],
  sabrine: ['Sabrine Delaveau', '48% 30%', 'Greg Lebrun'],
  zoe: ['Zoé Aernoult avec l’écharpe de championne de France', '40% 35%', 'Auteur à confirmer'],
  aristide: ['Aristide Huger en concours', '55% 30%', 'Pixels Events'],
  alexandre: ['Alexandre Gauvin au travail', '50% 40%', 'Auteur à confirmer'],
  esteban: ['Esteban Souchu lors d’une remise des prix', '50% 45%', 'Auteur à confirmer'],
  /* French Riviera : photos fournies par l'Académie le 1er janvier 2027 */
  'r-palmiers': ['Un coach explique un exercice à une cavalière à cheval, devant des palmiers', '60% 40%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-pins': ['Une cavalière de l’Académie de dos, à cheval face aux pins', '50% 62%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-ecoute': ['Une cavalière écoute les consignes sur la carrière', '40% 40%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-barre': ['Un coach montre le tracé à côté d’un obstacle', '55% 65%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-selle': ['Réglage de la selle avec une cavalière de l’Académie', '50% 35%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-trio': ['Deux coachs et une cavalière préparent un cheval sur la carrière', '45% 35%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-marche': ['Une cavalière et son coach marchent vers la carrière', '50% 45%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-sourire': ['Une cavalière se retourne en marchant avec son coach', '50% 68%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-sellerie': ['Deux coachs devant un cheval dans la sellerie', '45% 35%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-pret': ['Un cheval sellé à la sortie de l’écurie', '50% 60%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-sangle': ['Une cavalière de l’Académie selle son cheval', '45% 45%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-caresse': ['Un coach de l’Académie avec un cheval au box', '60% 55%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-fenetre': ['Un cheval passe la tête à la fenêtre de son box', '52% 60%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-table': ['Une élève de l’Académie au restaurant du campus', '50% 45%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-salle': ['La salle de musculation du campus', '60% 70%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-ecole': ['L’entrée de la Mouratoglou International School', '50% 50%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-classe': ['Une élève de l’Académie en cours avec une enseignante', '50% 45%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-tableau': ['« Académie Delaveau » écrit au tableau d’une salle de classe', '50% 60%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-entree': ['L’entrée de la Mouratoglou Academy', '35% 60%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-stade': ['Le court central de la Mouratoglou Academy, face aux pins', '60% 72%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-courts': ['Les courts de la Mouratoglou Academy sous le soleil', '50% 65%', 'Fournie par l’Académie. Auteur à confirmer'],
  'r-piscine': ['La piscine du campus', '50% 60%', 'Fournie par l’Académie. Auteur à confirmer'],
  antibes: ['Antibes et les Alpes vues de la mer', '20% 78%', 'Kyle Spencer, licence Unsplash'],
  golfe: ['Le golfe de Saint-Tropez', '50% 60%', 'bapt, licence Unsplash'],
  pin: ['Un pin au-dessus de la Méditerranée', '40% 50%', 'Anthony Salerno, licence Unsplash'],
  monaco: ['Le port de Monaco', '50% 60%', 'David Vives, licence Unsplash'],
};

export const PARCOURS = {
  excellence: { page: 'excellence.html', photo: 'concours-vol', situation: 'Au collège ou au lycée, avec mon cheval', pitch: 'Un sport-études intensif tourné vers la compétition nationale et internationale.', faits: [['Classes', '6e à Terminale'], ['Cheval', 'Le vôtre'], ['Concours', 'Plus de 25 par an']] },
  espoir: { page: 'espoir.html', photo: 'galop', situation: 'Au collège ou au lycée, sans cheval', pitch: 'Un sport-études progressif, avec chevaux et poneys du Pôle mis à disposition.', faits: [['Classes', '6e à Terminale'], ['Cheval', 'Mis à disposition'], ['Rythme', '5 séances par semaine']] },
  lab: { page: 'le-lab.html', photo: 'discussion', situation: 'J’ai 18 ans ou plus', pitch: 'Un programme sur mesure autour de votre cheval, à côté des études ou du travail.', faits: [['Âge', '18 ans et plus'], ['Effectif', '12 places'], ['Coach référent', 'Patrice Delaveau']] },
};

/* Accueil : on part de la situation du cavalier. [situation, nom, page, photo, une phrase] */
export const SITUATIONS = [
  [
    ['Collège ou lycée, avec mon cheval', 'Excellence', 'excellence.html', 'concours-vol', 'Entraînement quotidien et plus de 25 concours par an.'],
    ['Collège ou lycée, sans cheval', 'Espoir', 'espoir.html', 'galop', 'Chevaux et poneys fournis, 5 séances par semaine.'],
    ['J’ai 18 ans ou plus', 'Le Lab', 'le-lab.html', 'bord-de-piste', 'Un programme sur mesure, à côté des études ou du travail.'],
  ],
  [
    ['Quelques jours en vacances', 'Les stages', 'stages.html', 'manege', 'Dès 169 € par jour, avec votre cheval.'],
    ['Collège ou lycée, sur la Côte d’Azur', 'French Riviera', 'french-riviera.html', 'r-marche', 'Internat, cursus français ou américain, à Biot.'],
  ],
];

/* Le comparateur en images : un critère, une réponse courte par parcours. Le tableau complet reste dépliable. */
export const CRITERES = [
  ['Le cheval', 'Votre cheval', 'Un cheval du Pôle', 'Votre cheval, ou un à disposition'],
  ['Les études', '6e à Terminale', '6e à Terminale', 'Après le bac'],
  ['Le rythme', 'Chaque jour', '5 séances par semaine', 'À votre calendrier'],
  ['Les concours', 'Plus de 25 par an', 'Club et régional', 'Un planning sur mesure'],
  ['Les coachs', 'Patrice, Valentine, Bertrand', 'Les instructeurs du Pôle', 'Patrice Delaveau'],
  ['L’objectif', 'National et international', 'Des bases, puis Excellence', 'Amateur, Pro, jeunes chevaux'],
];

/* Pages de parcours : [onglet, photo, mots au survol, section de programs.js ouverte dans le volet].
   -1 ouvre la présentation générale. Chaque section de programs.js doit être citée, build.mjs le vérifie. */
export const SCENES = {
  excellence: [
    ['L’entraînement', 'bord-de-piste', ['Coaching quotidien', 'Analyse vidéo', 'Physique et mental', 'Masterclass', 'Suivi vétérinaire'], 0],
    ['La compétition', 'concours-drapeaux', ['Plus de 25 concours par an', 'Coaching en piste', 'As Jeunes et Pro', 'National et international'], 1],
    ['Les coachs', 'consigne', ['Patrice Delaveau', 'Valentine Delaveau', 'Bertrand Lebarbier'], 2],
    ['Les études', 'maurois', ['6e à Terminale', 'Horaires aménagés', 'Soutien scolaire', 'Études surveillées'], 3],
    ['La vie à Deauville', 'pole-ciel', ['Internat à André Maurois', 'Logements à Deauville', 'Carrières olympiques', 'Manèges couverts'], 4],
    ['L’esprit', 'regard', ['Précision', 'Autonomie', 'Respect du cheval'], -1],
  ],
  espoir: [
    ['Les chevaux', 'paddock', ['Chevaux et poneys', 'Tous les niveaux', 'Prêts pour le concours', 'Soins assurés'], 0],
    ['L’entraînement', 'manege', ['5 séances par semaine', 'Plat et obstacle', 'Soins et théorie', 'Concours club et régionaux', 'Passerelle Excellence'], 1],
    ['L’équipe', 'matin', ['Instructeurs BPJEPS', 'Présents chaque jour', 'Supervision de Patrice Delaveau'], 2],
    ['Les études', 'maurois', ['6e à Terminale', 'Horaires aménagés', 'Petits effectifs', 'Études surveillées'], 3],
    ['Grandir', 'regard', ['Confiance en soi', 'Gestion du stress', 'Préparation physique', 'Entraide'], 4],
    ['La vie d’académie', 'equipe', ['Internat à André Maurois', 'Mercredi après-midi', 'Sorties de groupe'], 5],
    ['Les installations', 'pole-ciel', ['Carrières olympiques', 'Manèges couverts', 'Boxes spacieux'], 6],
    ['L’esprit', 'bord-de-piste', ['Au rythme de chacun', 'Exigence', 'Bienveillance'], -1],
  ],
  lab: [
    ['L’entraînement', 'matin', ['Encadrement quotidien', 'Travail sur le plat', 'Gymnastique à l’obstacle'], 0],
    ['Le calendrier', 'pole-ciel', ['Intensité adaptée', 'Études ou travail', 'Renfort avant une échéance'], 1],
    ['Les concours', 'concours-drapeaux', ['Planning de saison', 'Reconnaissance', 'Coaching sur place', 'Débrief vidéo'], 2],
    ['L’encadrement', 'consigne', ['Patrice Delaveau, référent', 'Enseignants de l’Académie', 'Experts extérieurs'], 3],
    ['Votre cheval', 'regard', ['Propriétaire', 'Ou cheval à disposition', 'Accueil défini ensemble'], 4],
    ['L’esprit', 'concours-saint-lo', ['12 places', 'Sur mesure', 'Après le bac'], -1],
  ],
};
export const SCENES_ETUDES = [
  ['Les cours', 'maurois', ['Collège et lycée', 'Horaires aménagés', 'Soutien scolaire', 'Brevet et bac'], { title: 'La scolarité', paragraph: 'Les emplois du temps sont aménagés pour rendre les cours et l’entraînement compatibles.', items: ['Suivi pédagogique personnalisé', 'Soutien scolaire et études surveillées', 'Préparation au brevet et au baccalauréat', 'Orientation vers une filière lycée adaptée'] }],
  ['L’entraînement', 'manege', ['Plat et obstacle', 'Physique et mental', 'Analyse vidéo', 'Soins et théorie'], { title: 'L’entraînement', paragraph: 'Travail technique, préparation physique, préparation mentale et suivi du cheval forment un seul programme.', items: ['Travail sur le plat, mécanisation, obstacle et parcours', 'Analyse vidéo et masterclass avec des experts en section Excellence', 'Soins aux chevaux et théorie équestre en section Espoir', 'Gestion du stress et confiance en soi'] }],
  ['L’internat', 'pole-ciel', ['À André Maurois', 'Encadrement adapté', 'Ou un logement à Deauville'], { title: 'L’internat', paragraph: 'Des solutions d’internat sont proposées à André Maurois, avec un encadrement adapté au rythme des académiciens. Des logements à Deauville peuvent aussi être étudiés avec l’équipe.', items: [] }],
  ['La vie de groupe', 'equipe', ['Mercredi après-midi', 'Sorties', 'Entraide'], { title: 'La vie de groupe', paragraph: '', items: ['Activités le mercredi après-midi', 'Sorties et événements collectifs', 'Autonomie, entraide et esprit d’équipe'] }],
];

/* French Riviera : la promenade entre écuries et campus */
export const PROMENADE = [['r-pret', 'À la sortie du box'], ['r-pins', 'Vers la carrière'], ['r-ecoute', 'Les consignes'], ['r-sourire', 'Le retour'], ['r-caresse', 'Au box'], ['r-ecole', 'Mouratoglou International School'], ['r-tableau', 'En classe'], ['r-table', 'Le restaurant'], ['r-salle', 'La salle de musculation'], ['r-stade', 'Le court central']];

export const COMPARATIF = [
  ['Public', 'Cavaliers propriétaires visant la performance', 'Cavaliers en progression sans cheval', 'Cavaliers de 18 ans et plus'],
  ['Scolarité', 'De la 6e à la Terminale, à André Maurois', 'De la 6e à la Terminale, à André Maurois', 'Hors cursus, compatible avec des études supérieures'],
  ['Cheval', 'Votre propre cheval', 'Chevaux et poneys du Pôle', 'Propriétaire ou cheval de sport à disposition'],
  ['Rythme', 'Entraînement quotidien et préparation physique', '5 séances par semaine', 'Modulable sur l’année'],
  ['Compétition', 'Plus de 25 concours par an, coaching en piste', 'Concours club et régionaux', 'Planning construit avec l’équipe, coaching sur les terrains'],
  ['Encadrement', 'Patrice et Valentine Delaveau, Bertrand Lebarbier', 'Équipe pédagogique du Pôle, supervision de Patrice Delaveau', 'Patrice Delaveau, enseignants de l’Académie, experts extérieurs'],
  ['Objectif', 'As Jeunes et Pro, circuits nationaux et internationaux', 'Bases solides, passerelle vers Excellence', 'Amateur, Pro ou jeunes chevaux'],
];

export const ACADEMIES = [
  ['Lieu', 'Deauville', 'Biot, Côte d’Azur'],
  ['Ouverture', 'Depuis 2019', 'Rentrée de septembre 2027'],
  ['Public', 'Collège, lycée, après-bac et stagiaires', 'Collège et lycée, cavaliers français et internationaux'],
  ['Équitation', 'Pôle International du Cheval Longines', ECURIES[0].toUpperCase() + ECURIES.slice(1)],
  ['Scolarité', 'Collège et lycée André Maurois', 'Mouratoglou Academy, cursus français ou américain'],
  ['Internat', 'Solutions au sein d’André Maurois', 'Sur le campus, à Biot'],
];

export const COACHS = [
  { photo: 'patrice', nom: 'Patrice Delaveau', role: 'Coach et mentor, triple vice-champion du monde', mot: 'L’excellence n’est pas un don, c’est une exigence. Je transmets 40 ans de haut niveau à la nouvelle génération.', texte: 'Il intervient sur la technique, la lecture du parcours et la construction du projet sportif. Il est le coach référent du Lab et supervise le programme Espoir.', points: ['Technique', 'Vision du parcours', 'Expérience 5★'], sud: 'Saut d’obstacles' },
  { photo: 'valentine', nom: 'Valentine Delaveau', role: 'Cavalière internationale et coach', mot: 'La réussite naît de la confiance. Je suis là pour transformer le doute en force et la technique en instinct pur.', texte: 'Elle assure l’accompagnement et le suivi quotidien des cavaliers en saut d’obstacles.', points: ['Accompagnement', 'Suivi quotidien', 'Performance en CSO'], sud: 'Compétition' },
  { photo: 'bertrand', nom: 'Bertrand Lebarbier', role: 'Coach international de dressage', mot: 'Le dressage est la poésie du mouvement. La maîtrise de soi pour la maîtrise du cheval.', texte: 'Il dirige le dressage et le travail sur le plat, qui nourrissent la qualité de l’équitation à l’obstacle.', points: ['Travail sur le plat', 'Biomécanique', 'Harmonie'], sud: 'Dressage et travail sur le plat' },
];

export const ANCIENS = [
  { photo: 'zoe', nom: 'Zoé Aernoult', titre: 'Championne de France Junior', texte: 'Titrée à Canteleu avec Boumbalis, saison 2020-2021, puis étudiante en droit.', mot: 'Sport et études deviennent compatibles quand le cadre est clair et les horaires vraiment adaptés.' },
  { photo: 'aristide', nom: 'Aristide Huger', titre: 'De 1,10 m au Grand Prix 1,30 m', texte: 'Une progression réalisée en une saison, jusqu’au Grand Prix 1★.', mot: 'Passé de 1,10 m à 1,30 m en une saison. Le coaching en concours fait toute la différence.' },
  { photo: 'alexandre', nom: 'Alexandre Gauvin', titre: 'Jusqu’au niveau Ranking 1,45 m', texte: 'Une progression menée jusqu’aux épreuves Ranking.', mot: '' },
  { photo: 'esteban', nom: 'Esteban Souchu', titre: 'Cavalier professionnel', texte: 'Un parcours aux États-Unis, puis cavalier maison pour Simon Delestre.', mot: 'On t’accompagne, mais on t’exige : c’est ce qui m’a le plus fait progresser.' },
];
export const HAUTEURS = [['Stages', 110, 110, 'Expérience demandée à l’entrée'], ['Aristide Huger', 110, 130, 'En une saison'], ['Alexandre Gauvin', null, 145, 'Niveau Ranking atteint']];

export const FAQ_GENERALE = [
  { q: 'Quelle formation correspond à mon projet ?', a: 'Excellence si vous avez votre propre cheval et un niveau déjà acquis à l’obstacle. Espoir si vous n’avez pas de cheval. Les deux accueillent toutes les classes, de la 6e à la Terminale. Après le bac, c’est Le Lab.' },
  { q: 'Je n’ai pas de cheval, puis-je candidater ?', a: 'Oui. La section Espoir est conçue pour les cavaliers sans cheval : le Pôle International du Cheval met à disposition une cavalerie adaptée à tous les niveaux.' },
  { q: 'Comment s’organisent les études et l’hébergement ?', a: 'Le collège et le lycée André Maurois proposent des emplois du temps compatibles avec l’entraînement, avec des études surveillées. Des solutions d’internat existent dans l’établissement.' },
  { q: 'Comment rejoindre l’Académie ?', a: 'Remplissez la candidature 2027-2028 en présentant votre parcours équestre et scolaire. L’équipe vous recontacte.' },
  { q: 'Quand ont lieu les portes ouvertes ?', a: 'La date de l’édition 2027 sera annoncée prochainement. Écrivez-nous ou appelez-nous pour être prévenu.' },
  { q: 'Quelle différence entre Normandie et French Riviera ?', a: 'La Normandie, à Deauville, réunit trois parcours et les stages, avec la scolarité à André Maurois. French Riviera ouvre à Biot en septembre 2027, en cursus français ou américain, avec internat à la Mouratoglou Academy.' },
];
export const FAQ_STAGES = [
  { q: 'Quand ont lieu les prochains stages ?', a: 'Du 8 au 12 février 2027 (vacances de Paris) et du 22 au 26 février 2027 (vacances de Normandie). Le Stage Prestige se prolonge jusqu’au dimanche.' },
  { q: 'Quels sont les tarifs des stages ?', a: 'Immersion : 169 € par jour, à partir de 2 jours. Stage Intensif : 769 €. Stage Prestige : 789 €. L’hébergement du cavalier et les repas ne sont pas inclus.' },
  { q: 'Faut-il venir avec son cheval ?', a: 'Oui. Les stages s’adressent aux cavaliers propriétaires, avec une expérience de 1,10 m minimum. Le box sur paille est inclus.' },
  ...R.stages.practical.map(p => ({ q: p.title, a: p.text })),
];
export const FAQ_RIVIERA = [
  { q: 'Quand ouvre l’Académie French Riviera ?', a: 'À la rentrée de septembre 2027.' },
  { q: 'À qui s’adresse-t-elle ?', a: 'Aux jeunes cavaliers français et internationaux, du collège au lycée, qui portent un projet sportif ambitieux sans rien céder sur leurs études.' },
  { q: 'Où se passent les cours et l’internat ?', a: 'Sur le campus de la Mouratoglou Academy, à Biot, en cursus français ou américain.' },
  { q: 'Où montent les cavaliers ?', a: `Aux ${ECURIES} : saut d’obstacles, dressage et travail sur le plat. Une navette relie le campus et les écuries.` },
  { q: 'Comment connaître les tarifs et les conditions d’admission ?', a: 'L’équipe vous les précise lors de l’étude de votre projet. Écrivez-nous ou appelez Sabrine au +33 6 16 01 70 66.' },
];

const J = 'https://www.academiedelaveau.com/';
export const JOURNAL = [
  ['15 octobre 2024', 'Les stages', 'Les stages de l’Académie Delaveau sont de retour', '2024/10/15/des-stages-dimmersion-lors-des-vacances-scolaires-au-sein-de-lacademie-delaveau/'],
  ['27 mars 2024', 'L’Académie', 'Visite du député du Calvados', '2024/03/27/visite-du-depute-du-calvados/'],
  ['15 octobre 2023', 'L’Académie', 'Back on Track à nos côtés, pour préparer, performer, récupérer', '2023/10/15/back-on-track-a-nos-cotes-pour-preparer-performer-recuperer/'],
  ['18 juillet 2023', 'L’Académie', 'Francis Mas, nouvel entraîneur de l’Académie', '2023/07/18/francis-mas-nouvel-entraineur-de-lacademie-delaveau/'],
  ['25 avril 2023', 'L’Académie', 'L’Académie s’ouvre aux élèves sans cheval', '2023/04/25/lacademie-delaveau-souvre-aux-eleves-ne-possedant-pas-leur-propre-cheval/'],
  ['24 avril 2023', 'L’Académie', 'Création de l’Académie Espoirs', '2023/04/24/creation-de-lacademie-espoirs/'],
  ['24 avril 2023', 'Résultats', 'Année 2020-2021 : objectifs remplis, Zoé championne de France', '2023/04/24/annee-2020-2021-objectifs-remplis/'],
  ['26 septembre 2020', 'L’Académie', 'Tacante, le plaisir par nature', '2020/09/26/tacante-le-plaisir-par-nature/'],
  ['14 septembre 2020', 'Médias', 'L’Académie Delaveau diffusée sur Okoo', '2020/09/14/lacademie-delaveau-diffusee-sur-okoo/'],
  ['28 mars 2019', 'Entretiens', 'Cinq questions à Patrice Delaveau', '2019/03/28/cinq-questions-a-patrice-delaveau/'],
  ['14 février 2019', 'Entretiens', 'Trois questions à notre préparateur physique', '2019/02/14/trois-questions-a-notre-preparateur-physique/'],
  ['10 janvier 2019', 'Entretiens', 'Cinq questions à notre coach comportementaliste', '2019/01/10/cinq-questions-a-notre-coach-comportementaliste/'],
  ['2 octobre 2018', 'Soutiens', 'Le soutien de Sophie Dubourg, directrice technique nationale', '2018/10/02/soutien-de-sophie-dubourg-dtn/'],
  ['1er octobre 2018', 'Soutiens', 'Le soutien de Philippe Léoni', '2018/10/01/soutien-de-philippe-leoni/'],
  ['11 septembre 2018', 'Soutiens', 'Le soutien d’Hervé Morin, président de la Région Normandie', '2018/09/11/soutien-de-herve-morin-president-de-la-region-normandie/'],
].map(([d, t, h, u]) => [d, t, h, J + u]);
