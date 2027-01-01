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
  golfe: ['Le golfe de Saint-Tropez', '50% 60%', 'bapt, licence Unsplash'],
  monaco: ['Le port de Monaco', '50% 60%', 'David Vives, licence Unsplash'],
};

/* Textes repris du site officiel (relus le 1er janvier 2027). French Riviera n'y figure pas encore :
   ses textes ont été validés et corrigés par l'Académie le 1er janvier 2027. Ne rien ajouter sans source. */
export const PARCOURS = {
  excellence: { page: 'excellence.html', photo: 'concours-vol', situation: 'Pendant ma scolarité, avec mon cheval', pitch: 'Un encadrement de haut niveau au Pôle International du Cheval. Coaching quotidien, suivi en compétition et gestion de carrière.', faits: [['Classes', '6e à Terminale'], ['Cheval', 'Le vôtre'], ['Concours', '25+ par an']] },
  espoir: { page: 'espoir.html', photo: 'galop', situation: 'Pendant ma scolarité, sans cheval', pitch: 'Un parcours sport-études équilibré pour les jeunes cavaliers passionnés, alliant réussite scolaire et progression équestre.', faits: [['Classes', '6e à Terminale'], ['Cheval', 'Mis à disposition'], ['Rythme', '5 séances par semaine']] },
  lab: { page: 'le-lab.html', photo: 'discussion', situation: 'Après le bac', pitch: 'L’incubateur du haut niveau. Après le bac, pour cavaliers propriétaires ambitieux.', faits: [['Âge', '18 ans et plus'], ['Promotion', '12 places'], ['Coach référent', 'Patrice Delaveau']] },
};

/* Accueil : on part de la situation du cavalier. [situation, nom, page, photo, une phrase] */
export const SITUATIONS = [
  [
    ['Pendant votre scolarité, avec votre cheval', 'Excellence', 'excellence.html', 'concours-vol', 'Coaching quotidien, suivi en compétition et gestion de carrière.'],
    ['Pendant votre scolarité, sans cheval', 'Espoir', 'espoir.html', 'galop', 'Un parcours sport-études équilibré pour les jeunes cavaliers passionnés.'],
    ['Après le bac', 'Le Lab', 'le-lab.html', 'bord-de-piste', 'L’incubateur du haut niveau, pour cavaliers propriétaires ambitieux.'],
  ],
  [
    ['Le temps d’un stage', 'Les stages', 'stages.html', 'manege', 'Une immersion à Deauville, dès 169 € par jour.'],
    ['Sur la Côte d’Azur', 'French Riviera', 'french-riviera.html', 'r-marche', 'Du collège au lycée, à la rentrée de septembre 2027.'],
  ],
];

/* Le comparateur en images : un critère, une réponse courte par parcours. Le tableau complet reste dépliable. */
export const CRITERES = [
  ['Le cheval', 'Votre propre cheval', 'Chevaux du Pôle mis à disposition', 'Propriétaire, ou cheval à disposition'],
  ['Les classes', 'De la 6e à la Terminale', 'De la 6e à la Terminale', 'Après le bac'],
  ['Le rythme', 'Entraînement quotidien', '5 séances par semaine', 'Modulable sur l’année'],
  ['Les concours', '25+ par an', 'Club et régionaux', 'Un planning construit avec l’équipe'],
  ['L’encadrement', 'Patrice, Valentine, Bertrand', 'L’équipe pédagogique du Pôle', 'Patrice Delaveau, coach référent'],
  ['L’objectif', 'As Jeunes / Pro', 'Bases solides', 'Amateur, Pro, jeunes chevaux'],
];

/* Pages de parcours : [onglet, photo, mots au survol, section de programs.js ouverte dans le volet].
   -1 ouvre la présentation générale. Chaque section de programs.js doit être citée, build.mjs le vérifie. */
export const SCENES = {
  excellence: [
    ['L’entraînement', 'bord-de-piste', ['Coaching quotidien', 'Analyse vidéo', 'Masterclass experts'], 0],
    ['La compétition', 'concours-drapeaux', ['25+ concours par an', 'Coaching en piste', 'As Jeunes / Pro'], 1],
    ['L’encadrement', 'consigne', ['Patrice Delaveau', 'Valentine Delaveau', 'Bertrand Lebarbier'], 2],
    ['Les études', 'maurois', ['De la 6e à la Terminale', 'Horaires aménagés', 'Soutien scolaire'], 3],
    ['Le cadre de vie', 'pole-ciel', ['Entre plages, planches et écuries', 'Solutions d’internat', 'Logements à Deauville'], 4],
    ['Notre vision', 'regard', ['Rigueur académique', 'Perfectionnement équestre'], -1],
  ],
  espoir: [
    ['La cavalerie', 'paddock', ['Adaptée à tous niveaux', 'Prête pour la compétition', 'Soins professionnels'], 0],
    ['L’entraînement', 'manege', ['5 séances par semaine', 'Plat, mécanisation, parcours', 'Passerelles vers Excellence'], 1],
    ['L’équipe', 'matin', ['Instructeurs BPJEPS', 'Encadrement quotidien', 'Supervision de Patrice Delaveau'], 2],
    ['Les études', 'maurois', ['De la 6e à la Terminale', 'Horaires aménagés', 'Petits effectifs'], 3],
    ['L’épanouissement', 'regard', ['Confiance en soi', 'Gestion du stress', 'Entraide'], 4],
    ['La vie au centre', 'equipe', ['Internat', 'Activités du mercredi', 'Sorties et événements'], 5],
    ['Les installations', 'pole-ciel', ['Carrières olympiques', 'Manèges couverts', 'Boxes spacieux'], 6],
    ['La philosophie', 'bord-de-piste', ['Travail', 'Respect', 'Excellence'], -1],
  ],
  lab: [
    ['L’entraînement', 'matin', ['Encadrement quotidien', 'Travail sur le plat', 'Gymnastique à l’obstacle'], 0],
    ['Le sur-mesure', 'pole-ciel', ['Modulable sur l’année', 'Études, travail, saison', 'Coup de boost'], 1],
    ['Les concours', 'concours-drapeaux', ['Planning de concours', 'Coaching sur les terrains', 'Débrief vidéo'], 2],
    ['L’encadrement', 'consigne', ['Patrice Delaveau, référent', 'Enseignants de l’Académie', 'Intervenants externes'], 3],
    ['Votre cheval', 'regard', ['Au cœur du projet sportif'], 4],
    ['Le manifeste', 'concours-saint-lo', ['12 places par promo', 'Après le bac'], -1],
  ],
};
const PX = P.excellence.sections, PE = P.espoir.sections;
export const SCENES_ETUDES = [
  ['Les cours', 'maurois', ['Horaires aménagés', 'Suivi personnalisé', 'Soutien scolaire'], PX[3]],
  ['L’entraînement', 'manege', ['Entraînement technique', 'Préparation mentale', 'Suivi vétérinaire'], { title: 'Excellence sportive', paragraph: PX[2].paragraph, items: ['Entraînement technique', 'Préparation mentale', 'Suivi vétérinaire'] }],
  ['L’internat', 'pole-ciel', ['À André Maurois', 'Encadrement adapté'], { title: 'Les solutions d’internat', paragraph: 'Des solutions d’internat sont proposées au sein de l’établissement scolaire André Maurois, avec un encadrement adapté aux rythmes des académiciens.', items: [] }],
  ['La vie au centre', 'equipe', ['Activités du mercredi', 'Sorties', 'Ambiance familiale'], { title: 'En section Espoir', paragraph: PE[5].paragraph, items: PE[5].items.slice(1) }],
];

/* French Riviera : la promenade entre écuries et campus */
export const PROMENADE = [['r-pret', 'À la sortie du box'], ['r-pins', 'Vers la carrière'], ['r-ecoute', 'Les consignes'], ['r-sourire', 'Le retour'], ['r-caresse', 'Au box'], ['r-ecole', 'Mouratoglou International School'], ['r-tableau', 'En classe'], ['r-table', 'Le restaurant'], ['r-salle', 'La salle de musculation'], ['r-stade', 'Le court central']];

export const COMPARATIF = [
  ['Public', 'Cavaliers propriétaires visant la performance', 'Cavaliers en progression sans cheval', 'Cavaliers de 18 ans et plus'],
  ['Classes accueillies', 'De la 6e à la Terminale', 'De la 6e à la Terminale', 'Après le bac ou en parallèle d’études supérieures'],
  ['Cavalerie', 'Cheval propriétaire', 'Chevaux du Pôle mis à disposition', 'Propriétaire ou cheval de sport à disposition'],
  ['Rythme', 'Entraînement quotidien et préparation physique', '5 séances par semaine', 'Programme modulable sur l’année'],
  ['Compétitions', '25+ sorties par an, coaching en piste', 'Concours club et régionaux', 'Planning construit avec l’équipe, coaching sur les terrains'],
  ['Encadrement', 'Patrice et Valentine Delaveau, Bertrand Lebarbier', 'Équipe pédagogique du Pôle International du Cheval, supervision de Patrice Delaveau', 'Patrice Delaveau, enseignants de l’Académie, intervenants externes'],
  ['Objectif', 'As Jeunes / Pro, circuits nationaux et internationaux', 'Bases solides, passerelles vers la Section Excellence', 'Amateur, Pro, jeunes chevaux'],
];

export const ACADEMIES = [
  ['Lieu', 'Deauville', 'Biot, Côte d’Azur'],
  ['Ouverture', 'Depuis 2019', 'Rentrée de septembre 2027'],
  ['Public', 'De la 6e à la Terminale, après le bac, et stages', 'Collège et lycée'],
  ['Équitation', 'Pôle International du Cheval Longines', ECURIES[0].toUpperCase() + ECURIES.slice(1)],
  ['Scolarité', 'Cité scolaire André Maurois', 'Mouratoglou Academy, cursus français ou américain'],
  ['Internat', 'Solutions au sein d’André Maurois', 'Sur le campus de la Mouratoglou Academy'],
];

export const COACHS = [
  { photo: 'patrice', nom: 'Patrice Delaveau', role: 'Coach et mentor, triple vice-champion du monde', mot: 'L’excellence n’est pas un don, c’est une exigence. Je transmets 40 ans de haut niveau à la nouvelle génération.', texte: 'Il supervise l’ensemble du programme Espoir et est le coach référent du Lab.', points: ['Technique élite', 'Vision du parcours', 'Expérience 5★'], sud: 'Triple vice-champion du monde, en individuel et par équipe', presence: 'Présent très régulièrement, tout au long de l’année' },
  { photo: 'valentine', nom: 'Valentine Delaveau', role: 'Coach', mot: 'La réussite naît de la confiance. Je suis là pour transformer le doute en force et la technique en instinct pur.', texte: '', points: ['Accompagnement', 'Suivi quotidien', 'Performance CSO'], sud: 'Cavalière internationale et coach' },
  { photo: 'bertrand', nom: 'Bertrand Lebarbier', role: 'Coach international de dressage', mot: 'Le dressage est la poésie du mouvement. La maîtrise de soi pour la maîtrise du cheval.', texte: '', points: ['Travail sur le plat', 'Biomécanique', 'Harmonie'], sud: 'Cavalier et coach international de dressage' },
];

export const ANCIENS = [
  { photo: 'zoe', nom: 'Zoé Aernoult', titre: 'Championne de France Junior', texte: 'Double projet : étudiante en droit.', mot: 'Sport et études deviennent compatibles quand le cadre est clair et les horaires vraiment adaptés.' },
  { photo: 'aristide', nom: 'Aristide Huger', titre: '1,10 m → 1,30 m', texte: 'Du niveau 110 au Grand Prix 130 1★.', mot: 'Passé de 1,10 m à 1,30 m en une saison. Le coaching en concours fait toute la différence.' },
  { photo: 'alexandre', nom: 'Alexandre Gauvin', titre: 'Jusqu’au niveau Ranking 145', texte: '', mot: '' },
  { photo: 'esteban', nom: 'Esteban Souchu', titre: 'Cavalier pro aux USA', texte: 'Aujourd’hui cavalier maison pour Simon Delestre.', mot: 'On t’accompagne, mais on t’exige : c’est ce qui m’a le plus fait progresser.' },
];
export const HAUTEURS = [['Stages', 110, 110, 'Expérience 1,10 m minimum'], ['Aristide Huger', 110, 130, 'En une saison'], ['Alexandre Gauvin', null, 145, 'Niveau Ranking']];

export const FAQ_GENERALE = [
  { q: 'Quelle formation correspond à mon projet ?', a: 'Section Excellence pour le haut niveau ou Section Espoir pour construire vos fondations. Les deux académies accueillent toutes les classes, de la 6e à la Terminale. L’Académie Delaveau demande votre propre cheval et un niveau déjà acquis à l’obstacle. Pour Espoir, il n’est pas nécessaire d’avoir votre propre cheval.' },
  P.espoir.faqs[0],
  { q: 'Comment s’organisent les études et l’hébergement ?', a: P.excellence.faqs[1].a + ' Des solutions d’internat sont proposées au sein de l’établissement scolaire André Maurois, avec un encadrement adapté aux rythmes des académiciens.' },
  { q: 'Comment rejoindre l’Académie ?', a: 'Remplissez le dossier de candidature en ligne avec la présentation de votre parcours équestre et scolaire.' },
  { q: 'Quand ont lieu les portes ouvertes ?', a: 'La date de la journée portes ouvertes 2027 sera annoncée très prochainement. Les inscriptions ouvriront à ce moment-là.' },
];
export const FAQ_STAGES = [
  { q: 'Quand ont lieu les prochains stages ?', a: 'Deux sessions pendant les vacances d’hiver : du 8 au 12 février 2027 (vacances de Paris) et du 22 au 26 février 2027 (vacances de Normandie). Prestige jusqu’au dimanche.' },
  { q: 'Quels sont les tarifs des stages ?', a: 'Immersion : 169 € par jour, à partir de 2 jours. Stage Intensif : 769 €. Stage Prestige : 789 €. Pour Immersion, l’hébergement du cavalier et les repas ne sont pas inclus.' },
  { q: 'À qui s’adressent les stages ?', a: 'Aux cavaliers propriétaires, avec une expérience de 1,10 m minimum.' },
  ...R.stages.practical.map(p => ({ q: p.title, a: p.text })),
];
export const FAQ_RIVIERA = [
  { q: 'Quand ouvre l’Académie French Riviera ?', a: 'À la rentrée de septembre 2027.' },
  { q: 'À qui s’adresse-t-elle ?', a: 'Aux jeunes cavaliers, français et internationaux, qui portent un projet sportif ambitieux, tourné vers la compétition et le haut niveau, sans rien céder sur leurs études. L’académie reste à taille humaine et l’accompagnement est individualisé.' },
  { q: 'Où se passent les cours et l’internat ?', a: 'Les cavaliers suivent leur scolarité et vivent en internat sur le campus de la Mouratoglou Academy, à Biot. Deux cursus sont proposés : français ou américain.' },
  { q: 'Où montent les cavaliers ?', a: `Le travail à cheval se déroule aux ${ECURIES} : saut d’obstacles, dressage et travail sur le plat, avec Emmanuel Girodon, coach permanent, présent sur place au quotidien.` },
  { q: 'Quel niveau faut-il, et faut-il un cheval ?', a: 'Il faut avoir son cheval et tourner sur des épreuves à 1,10 m minimum.' },
  { q: 'Comment se passe la semaine ?', a: 'Les cours à cheval ont lieu du lundi au vendredi. Le week-end est réservé aux concours quand il y en a, environ deux par mois.' },
  { q: 'Comment candidater, et jusqu’à quand ?', a: 'Directement sur le site, jusqu’à fin juillet 2027. Pour toute question, contactez Sabrine ou Norman.' },
];

const J = 'https://www.academiedelaveau.com/';
export const JOURNAL = [
  ['15 octobre 2024', 'Les stages', 'Les stages de l’Académie Delaveau sont de retour !', '2024/10/15/des-stages-dimmersion-lors-des-vacances-scolaires-au-sein-de-lacademie-delaveau/'],
  ['27 mars 2024', 'L’Académie', 'Visite du député du Calvados', '2024/03/27/visite-du-depute-du-calvados/'],
  ['15 octobre 2023', 'L’Académie', 'Back on Track® à nos côtés, pour préparer, performer, récupérer', '2023/10/15/back-on-track-a-nos-cotes-pour-preparer-performer-recuperer/'],
  ['18 juillet 2023', 'L’Académie', 'Francis Mas nouvel entraîneur de l’Académie Delaveau', '2023/07/18/francis-mas-nouvel-entraineur-de-lacademie-delaveau/'],
  ['25 avril 2023', 'L’Académie', 'L’Académie Delaveau s’ouvre aux élèves ne possédant pas leur propre cheval !', '2023/04/25/lacademie-delaveau-souvre-aux-eleves-ne-possedant-pas-leur-propre-cheval/'],
  ['24 avril 2023', 'L’Académie', 'Création de l’Académie Espoirs !', '2023/04/24/creation-de-lacademie-espoirs/'],
  ['24 avril 2023', 'Résultats', 'Année 2020 / 2021 : objectifs remplis !', '2023/04/24/annee-2020-2021-objectifs-remplis/'],
  ['26 septembre 2020', 'L’Académie', 'Tacante, le plaisir par nature', '2020/09/26/tacante-le-plaisir-par-nature/'],
  ['14 septembre 2020', 'Médias', 'L’Académie Delaveau diffusée sur Okoo', '2020/09/14/lacademie-delaveau-diffusee-sur-okoo/'],
  ['28 mars 2019', 'Entretiens', 'Cinq questions à… Patrice Delaveau', '2019/03/28/cinq-questions-a-patrice-delaveau/'],
  ['14 février 2019', 'Entretiens', 'Trois questions à… notre préparateur physique', '2019/02/14/trois-questions-a-notre-preparateur-physique/'],
  ['10 janvier 2019', 'Entretiens', 'Cinq questions à… notre coach comportementaliste', '2019/01/10/cinq-questions-a-notre-coach-comportementaliste/'],
  ['2 octobre 2018', 'Soutiens', 'Soutien de Sophie Dubourg, DTN', '2018/10/02/soutien-de-sophie-dubourg-dtn/'],
  ['1er octobre 2018', 'Soutiens', 'Soutien de Philippe Léoni', '2018/10/01/soutien-de-philippe-leoni/'],
  ['11 septembre 2018', 'Soutiens', 'Soutien de Hervé Morin, Président de la région Normandie', '2018/09/11/soutien-de-herve-morin-president-de-la-region-normandie/'],
].map(([d, t, h, u]) => [d, t, h, J + u]);
