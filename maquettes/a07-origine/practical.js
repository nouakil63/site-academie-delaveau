/* Informations du site actuel, vérifiées le 3 décembre 2026. Module de données uniquement. */
window.PRACTICAL = {
  "stages": {
    "intro": "Des stages intensifs pendant les vacances scolaires, au cœur du Pôle International du Cheval Longines de Deauville. Deux séances par jour, un travail technique approfondi et des échanges avec l’équipe de l’Académie.",
    "audience": "Cavaliers propriétaires",
    "prerequisites": [
      "Venir avec son cheval",
      "Expérience 1,10 m minimum"
    ],
    "formats": [
      {
        "key": "immersion",
        "name": "Immersion",
        "price": 169,
        "unit": "/ jour",
        "duration": "2 à 4 jours",
        "items": [
          "Deux cours par jour",
          "Accompagnement complet par l’Académie",
          "Hébergement du cheval en box sur paille",
          "Deux jours : 338 € · Trois jours : 507 € · Quatre jours : 676 €",
          "Hébergement du cavalier et repas non inclus"
        ]
      },
      {
        "key": "intensif",
        "name": "Stage Intensif",
        "price": 769,
        "unit": "/ stage",
        "duration": "Du lundi au vendredi · 5 jours",
        "items": [
          "Deux séances quotidiennes",
          "Cours avec Patrice Delaveau, visionnage vidéo et débriefing",
          "Suivi personnalisé du cheval et du cavalier : soins et conseils",
          "Masterclass avec les partenaires professionnels",
          "Hébergement du cheval en box sur paille inclus"
        ]
      },
      {
        "key": "prestige",
        "name": "Stage Prestige",
        "price": 789,
        "unit": "/ stage",
        "duration": "Du lundi au dimanche · 7 jours",
        "items": [
          "Le programme complet du Stage Intensif",
          "Deux séances quotidiennes en semaine",
          "Cours avec Patrice Delaveau",
          "Masterclass avec les partenaires",
          "Deux jours supplémentaires d’accès au Pôle International le week-end"
        ]
      }
    ],
    "sessions": [
      {
        "key": "session-1",
        "label": "Session 1 · Vacances de Paris",
        "dates": "Du 8 au 12 février 2027",
        "prestigeDates": "Du 8 au 14 février 2027",
        "twoDays": "Les 8 et 9 février 2027"
      },
      {
        "key": "session-2",
        "label": "Session 2 · Vacances de Normandie",
        "dates": "Du 22 au 26 février 2027",
        "prestigeDates": "Du 22 au 28 février 2027",
        "twoDays": "Les 22 et 23 février 2027"
      }
    ],
    "day": [
      {
        "time": "Matin",
        "title": "Travail sur le plat",
        "text": "Dressage approfondi pour travailler la connexion et la fluidité."
      },
      {
        "time": "Midi",
        "title": "Déjeuner & repos",
        "text": "Un moment de convivialité au club house du Pôle International."
      },
      {
        "time": "Après-midi",
        "title": "Saut & mécanisation",
        "text": "Travail sur les barres, les abords et les parcours en conditions réelles."
      },
      {
        "time": "Soir",
        "title": "Soins & masterclass",
        "text": "Récupération des chevaux et intervention des experts et partenaires."
      }
    ],
    "practical": [
      {
        "title": "Immersion de deux jours",
        "text": "La formule de deux jours se déroule uniquement le lundi et le mardi de la session choisie : les 8 et 9 février ou les 22 et 23 février 2027."
      },
      {
        "title": "Cours avec Patrice Delaveau",
        "text": "Les conditions des stages précisent une durée minimale de trois jours pour bénéficier d’un cours avec Patrice Delaveau."
      },
      {
        "title": "Hébergement du cheval",
        "text": "Le box sur paille est inclus. Les copeaux sont en supplément, à régler sur place : 30 € pour deux jours et 55 € pour la semaine. Pour une durée de trois ou quatre jours, les modalités sont à confirmer avec l’Académie."
      },
      {
        "title": "Hébergement du cavalier & repas",
        "text": "Les repas et l’hébergement du cavalier ne sont pas inclus. Des propositions d’accueil peuvent être faites pour les mineurs : contactez l’équipe."
      },
      {
        "title": "Réservation",
        "text": "Un versement de réservation de 15 % est demandé. Les conditions prévoient le règlement du solde une semaine avant le début du stage."
      },
      {
        "title": "Programme & encadrement",
        "text": "Les places sont limitées pour préserver la qualité de l’encadrement. Le programme peut être adapté aux conditions climatiques ou à d’autres circonstances indépendantes de l’Académie."
      }
    ],
    "cgvUrl": "https://academiedelaveau.com/wp-content/uploads/2025/09/CGV_Stage_Academie.pdf",
    "sourceUrl": "https://www.academiedelaveau.com/les-stages/",
    "registrationUrl": "https://www.academiedelaveau.com/inscription-aux-stages/"
  },
  "admissions": {
    "season": "2027–2028",
    "steps": [
      {
        "title": "Votre parcours",
        "text": "Choisissez l’Académie Delaveau, l’Académie Espoir ou Le Lab."
      },
      {
        "title": "Le cavalier",
        "text": "Renseignez votre situation, vos coordonnées et, selon le parcours, celles de votre responsable légal."
      },
      {
        "title": "Votre expérience",
        "text": "Présentez votre pratique, votre niveau et votre cheval selon le parcours choisi."
      },
      {
        "title": "Votre projet",
        "text": "Partagez vos objectifs, vos motivations et, si vous le souhaitez, un lien vers vos vidéos."
      }
    ],
    "fields": [
      {
        "name": "formation",
        "label": "Votre parcours",
        "type": "select",
        "required": true,
        "step": 1,
        "options": [
          {
            "value": "excellence",
            "label": "Académie Delaveau — Élite"
          },
          {
            "value": "espoir",
            "label": "Académie Espoir"
          },
          {
            "value": "lab",
            "label": "Le Lab"
          }
        ]
      },
      {
        "name": "prenom",
        "label": "Prénom",
        "type": "text",
        "required": true,
        "step": 2
      },
      {
        "name": "nom",
        "label": "Nom",
        "type": "text",
        "required": true,
        "step": 2
      },
      {
        "name": "date_naissance",
        "label": "Date de naissance",
        "type": "date",
        "required": true,
        "step": 2
      },
      {
        "name": "niveau_actuel_excellence",
        "label": "Niveau scolaire / situation",
        "type": "select",
        "required": true,
        "step": 2,
        "options": [
          {
            "value": "6ème",
            "label": "6ème"
          },
          {
            "value": "5ème",
            "label": "5ème"
          },
          {
            "value": "4ème",
            "label": "4ème"
          },
          {
            "value": "3ème",
            "label": "3ème"
          },
          {
            "value": "Seconde",
            "label": "Seconde"
          },
          {
            "value": "Première",
            "label": "Première"
          },
          {
            "value": "Terminale",
            "label": "Terminale"
          },
          {
            "value": "Après le bac",
            "label": "Après le bac"
          }
        ],
        "programs": [
          "excellence"
        ]
      },
      {
        "name": "niveau_actuel_espoir",
        "label": "Niveau scolaire / situation",
        "type": "select",
        "required": true,
        "step": 2,
        "options": [
          {
            "value": "6ème",
            "label": "6ème"
          },
          {
            "value": "5ème",
            "label": "5ème"
          },
          {
            "value": "4ème",
            "label": "4ème"
          },
          {
            "value": "3ème",
            "label": "3ème"
          },
          {
            "value": "Seconde",
            "label": "Seconde"
          },
          {
            "value": "Première",
            "label": "Première"
          },
          {
            "value": "Terminale",
            "label": "Terminale"
          }
        ],
        "programs": [
          "espoir"
        ]
      },
      {
        "name": "niveau_actuel_lab",
        "label": "Niveau scolaire / situation",
        "type": "select",
        "required": true,
        "step": 2,
        "options": [
          {
            "value": "Bac obtenu",
            "label": "Bac obtenu"
          },
          {
            "value": "Bac +1",
            "label": "Bac +1"
          },
          {
            "value": "Bac +2",
            "label": "Bac +2"
          },
          {
            "value": "Études supérieures",
            "label": "Études supérieures"
          },
          {
            "value": "En activité professionnelle",
            "label": "En activité professionnelle"
          },
          {
            "value": "Autre situation",
            "label": "Autre situation"
          }
        ],
        "programs": [
          "lab"
        ]
      },
      {
        "name": "adresse",
        "label": "Adresse complète",
        "type": "text",
        "required": true,
        "step": 2
      },
      {
        "name": "email",
        "label": "Adresse e-mail",
        "type": "email",
        "required": true,
        "step": 2
      },
      {
        "name": "telephone",
        "label": "Téléphone",
        "type": "tel",
        "required": true,
        "step": 2
      },
      {
        "name": "responsable_nom",
        "label": "Nom complet du responsable légal",
        "type": "text",
        "required": true,
        "step": 2,
        "programs": [
          "excellence",
          "espoir"
        ]
      },
      {
        "name": "responsable_tel",
        "label": "Téléphone du responsable légal",
        "type": "tel",
        "required": true,
        "step": 2,
        "programs": [
          "excellence",
          "espoir"
        ]
      },
      {
        "name": "responsable_email",
        "label": "E-mail du responsable légal",
        "type": "email",
        "required": true,
        "step": 2,
        "programs": [
          "excellence",
          "espoir"
        ]
      },
      {
        "name": "niveau_competition_excellence",
        "label": "Niveau de compétition",
        "type": "select",
        "required": true,
        "step": 3,
        "options": [
          {
            "value": "Club",
            "label": "Club"
          },
          {
            "value": "Amateur",
            "label": "Amateur"
          }
        ],
        "programs": [
          "excellence"
        ]
      },
      {
        "name": "chevaux_excellence",
        "label": "Vos chevaux : nom, âge et niveau",
        "type": "textarea",
        "required": true,
        "step": 3,
        "programs": [
          "excellence"
        ]
      },
      {
        "name": "meilleurs_resultats",
        "label": "Meilleurs résultats récents",
        "type": "textarea",
        "required": true,
        "step": 3,
        "programs": [
          "excellence"
        ]
      },
      {
        "name": "niveau_galop",
        "label": "Niveau Galop",
        "type": "select",
        "required": true,
        "step": 3,
        "options": [
          {
            "value": "Galop 1",
            "label": "Galop 1"
          },
          {
            "value": "Galop 2",
            "label": "Galop 2"
          },
          {
            "value": "Galop 3",
            "label": "Galop 3"
          },
          {
            "value": "Galop 4",
            "label": "Galop 4"
          },
          {
            "value": "Galop 5",
            "label": "Galop 5"
          },
          {
            "value": "Galop 6",
            "label": "Galop 6"
          },
          {
            "value": "Galop 7",
            "label": "Galop 7"
          }
        ],
        "programs": [
          "espoir"
        ]
      },
      {
        "name": "experience_equestre",
        "label": "Votre expérience globale",
        "type": "textarea",
        "required": false,
        "step": 3,
        "programs": [
          "espoir"
        ]
      },
      {
        "name": "niveau_competition_lab",
        "label": "Niveau de compétition actuel",
        "type": "select",
        "required": true,
        "step": 3,
        "options": [
          {
            "value": "Club",
            "label": "Club"
          },
          {
            "value": "Amateur",
            "label": "Amateur"
          }
        ],
        "programs": [
          "lab"
        ]
      },
      {
        "name": "chevaux_lab",
        "label": "Votre cheval : nom, âge, niveau et objectifs",
        "type": "textarea",
        "required": true,
        "step": 3,
        "programs": [
          "lab"
        ]
      },
      {
        "name": "disponibilites",
        "label": "Vos disponibilités : études, travail, saison sportive",
        "type": "textarea",
        "required": true,
        "step": 3,
        "programs": [
          "lab"
        ]
      },
      {
        "name": "club_actuel",
        "label": "Club / structure actuelle",
        "type": "text",
        "required": true,
        "step": 3
      },
      {
        "name": "objectifs",
        "label": "Vos objectifs sportifs",
        "type": "textarea",
        "required": true,
        "step": 4
      },
      {
        "name": "motivations",
        "label": "Pourquoi l’Académie Delaveau / Le Lab ?",
        "type": "textarea",
        "required": true,
        "step": 4
      },
      {
        "name": "lien_video",
        "label": "Lien de vos vidéos — facultatif : WeTransfer, Google Drive, YouTube…",
        "type": "url",
        "required": false,
        "step": 4
      }
    ],
    "registrationUrl": "https://www.academiedelaveau.com/pre-inscription-2027-2028/"
  },
  "openDay": {
    "edition": "2027",
    "status": "Date à venir · Inscriptions prochainement",
    "description": "Une journée d’immersion au cœur du double projet sport-études à Deauville. La date sera annoncée prochainement et les inscriptions ouvriront à ce moment-là. Écrivez ou appelez l’Académie pour être prévenu.",
    "steps": [
      "Annonce de la date",
      "Ouverture des inscriptions",
      "Visite au Pôle International du Cheval Longines de Deauville"
    ],
    "sourceUrl": "https://www.academiedelaveau.com/portes-ouvertes/"
  },
  "contact": {
    "email": "contact@academiedelaveau.com",
    "phone": "+33616017066",
    "phoneLabel": "+33 6 16 01 70 66",
    "normanPhone": "",
    "normanPhoneLabel": "",
    "address": "Pôle International du Cheval Longines Deauville — 14 avenue Ox and Bucks, 14800 Saint-Arnoult, France",
    "instagram": "https://www.instagram.com/academie_delaveau/",
    "facebook": "https://www.facebook.com/AcademieDelaveau"
  },
  "legal": {
    "mentionsUrl": "https://www.academiedelaveau.com/mentions-legales/",
    "privacyUrl": "https://www.academiedelaveau.com/politique-de-confidentialite/",
    "cgvUrl": "https://academiedelaveau.com/wp-content/uploads/2025/09/CGV_Stage_Academie.pdf"
  }
};
