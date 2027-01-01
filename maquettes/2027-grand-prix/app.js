{
const P = window.PROGRAMS, R = window.PRACTICAL, S = window.RIVIERA, PH = window.PHOTOS;
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SITE = "https://www.academiedelaveau.com/";
const C = R.contact, NORMAN = ["+33633006880", "+33 6 33 00 68 80"];

/* ---------- Briques ---------- */
const photo = (k, c = "ph") => `<img class="${c}" src="media/${PH[k][0]}" alt="${esc(PH[k][1])}" style="object-position:${PH[k][2]}" loading="lazy">`;
const btn = (u, t, c = "") => `<a class="btn ${c}" href="${u}">${t}</a>`;
const lien = (u, t) => `<a class="lien" href="${u}">${t}</a>`;
const ul = a => `<ul class="liste">${a.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
const tete = (t, p = "", h = "h2") => `<div class="tete"><${h}>${t}</${h}>${p ? `<p>${p}</p>` : ""}</div>`;
const bande = (html, c = "", id = "") => `<section class="b ${c}"${id ? ` id="${id}"` : ""}><div class="in">${html}</div></section>`;
const une = (k, t, p, a = "") => `<section class="une"><div><h1>${t}</h1><p>${p}</p>${a ? `<div class="act">${a}</div>` : ""}</div>${photo(k)}</section>`;
const faits = a => `<dl class="faits">${a.map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
const faq = a => a.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
const questions = (a, t = "Vos questions", c = "") => bande(`<div class="qr"><div><h2>${t}</h2><div class="act">${btn("#questions", "Toutes les questions", "vide")}</div></div><div>${faq(a)}</div></div>`, c, "faq");
const etapes = a => `<ol class="etapes">${a.map(s => `<li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("")}</ol>`;
const table = (t, rows, c = "") => `<table class="${c}"><thead><tr>${t.map(x => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((v, i) => `<td data-l="${t[i + 1]}">${v}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const cote = (k, t, html, inv) => `<div class="cote ${inv ? "inv" : ""}">${photo(k)}<div><h2>${t}</h2>${html}</div></div>`;

/* ---------- Contenus communs ---------- */
const STAGES_FAQ = [
  { q: "Quand ont lieu les prochains stages ?", a: "Deux sessions pendant les vacances d’hiver : du 8 au 12 février 2027 (vacances de Paris) et du 22 au 26 février 2027 (vacances de Normandie). Le Stage Prestige se prolonge jusqu’au dimanche." },
  { q: "Quels sont les tarifs des stages ?", a: "Immersion : 169 € par jour, à partir de 2 jours. Stage Intensif : 769 €. Stage Prestige : 789 €. L’hébergement du cavalier et les repas ne sont pas inclus." },
  { q: "Faut-il venir avec son cheval ?", a: "Oui. Les stages s’adressent aux cavaliers propriétaires, avec une expérience de 1,10 m minimum. Le box sur paille est inclus." },
  ...R.stages.practical.map(p => ({ q: p.title, a: p.text }))
];
const GENERAL_FAQ = [
  { q: "Quelle formation correspond à mon projet ?", a: "Excellence si vous avez votre propre cheval et un niveau déjà acquis à l’obstacle. Espoir si vous n’avez pas de cheval. Les deux accueillent toutes les classes, de la 6e à la Terminale. Après le bac, c’est Le Lab." },
  { q: "Je n’ai pas de cheval, puis-je candidater ?", a: "Oui. La section Espoir est conçue pour les cavaliers sans cheval propriétaire : le Pôle International du Cheval met à disposition une cavalerie adaptée à tous les niveaux." },
  { q: "Comment s’organisent les études et l’hébergement ?", a: "Le collège et le lycée André Maurois proposent des emplois du temps compatibles avec l’entraînement, avec des études surveillées. Des solutions d’internat existent dans l’établissement." },
  { q: "Quelle différence entre Normandie et French Riviera ?", a: "La Normandie, à Deauville, réunit trois parcours et les stages, avec la scolarité à André Maurois. French Riviera ouvre à Biot en septembre 2027 : un projet sportif tourné vers la compétition, en cursus français ou américain, avec internat à la Mouratoglou Academy." },
  { q: "Comment rejoindre l’Académie ?", a: "Remplissez la pré-inscription 2027-2028 en présentant votre parcours équestre et scolaire. L’équipe vous recontacte." },
  { q: "Quand ont lieu les portes ouvertes ?", a: "La date de l’édition 2027 sera annoncée prochainement. Écrivez-nous ou appelez-nous pour être prévenu." }
];
const COACHS = [
  ["patrice", "Patrice Delaveau", "Triple vice-champion du monde, coach et mentor", "Technique, vision du parcours, expérience 5★. Il est le coach référent du Lab et supervise le programme Espoir.", "L’excellence n’est pas un don, c’est une exigence. Je transmets 40 ans de haut niveau à la nouvelle génération."],
  ["valentine", "Valentine Delaveau", "Cavalière internationale et coach", "Accompagnement, suivi quotidien et performance en saut d’obstacles.", "La réussite naît de la confiance. Je suis là pour transformer le doute en force et la technique en instinct pur."],
  ["bertrand", "Bertrand Lebarbier", "Coach international de dressage", "Travail sur le plat, biomécanique et harmonie du couple.", "Le dressage est la poésie du mouvement. La maîtrise de soi pour la maîtrise du cheval."]
];
const equipe = () => `<div class="g3 equipe">${COACHS.map(([k, n, r, t, q]) => `<article>${photo(k)}<h3>${n}</h3><p class="role">${r}</p><p>${t}</p><q>${q}</q></article>`).join("")}</div>`;
const resultats = () => `<div class="g3 res">${[["zoe", "Championne de France Junior", "Zoé Aernoult, aussi étudiante en droit."], ["aristide", "De 1,10 m à 1,30 m", "Aristide Huger, jusqu’au Grand Prix 1,30 m 1★."], ["esteban", "Cavalier pro aux USA", "Esteban Souchu, puis cavalier maison pour Simon Delestre."]].map(([k, t, p]) => `<article>${photo(k)}<strong>${t}</strong><p>${p}</p></article>`).join("")}</div>`;
const nombres = a => `<div class="g4 nb">${a.map(n => `<div><strong>${esc(n.value)}</strong>${esc(n.label)}</div>`).join("")}</div>`;
const contactBande = () => bande(`<div class="g2"><div><h2>Parlons de votre projet</h2><p style="margin-top:16px">Une question sur un parcours, un stage ou une candidature ? Nous répondons sous 24 h.</p><div class="act">${btn("#contact", "Nous écrire")}</div></div>${coord()}</div>`, "plein");
const coord = () => `<dl class="coord"><dt>Sabrine</dt><dd><a href="tel:${C.phone}">${C.phoneLabel}</a></dd><dt>Norman</dt><dd><a href="tel:${NORMAN[0]}">${NORMAN[1]}</a></dd><dt>Email</dt><dd><a href="mailto:${C.email}">${C.email}</a></dd><dt>Adresse</dt><dd>Pôle International du Cheval Longines Deauville<br>14 avenue Ox and Bucks, 14800 Saint-Arnoult</dd></dl>`;
const parcours = () => `<div class="g3 parcours">${[
  ["excellence", "Excellence", "Un sport-études intensif tourné vers la performance, jusqu’au haut niveau national et international.", [["Classes", "6e à Terminale"], ["Cheval", "Votre propre cheval"], ["Rythme", "Entraînement quotidien"], ["Concours", "Plus de 25 par an"]]],
  ["espoir", "Espoir", "Un sport-études équilibré pour construire des bases solides, sans posséder de cheval.", [["Classes", "6e à Terminale"], ["Cheval", "Fourni par le Pôle"], ["Rythme", "5 séances par semaine"], ["Concours", "Plus de 15 par an"]]],
  ["lab", "Le Lab", "Un projet sportif sur mesure après le bac, compatible avec des études ou un emploi.", [["Âge", "18 ans et plus"], ["Cheval", "Le vôtre, ou à disposition"], ["Rythme", "Modulable sur l’année"], ["Places", "12 par promotion"]]]
].map(([k, n, t, d]) => `<article>${photo(k)}<h3>${n}</h3><p>${t}</p><dl>${d.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>${btn("#" + k, "Voir " + n)}</article>`).join("")}</div>`;
const prix = complet => `<div class="g3 prix">${R.stages.formats.map(f => `<article><h3>${f.name}</h3><p>${f.duration}</p><p class="note" data-date="${f.key}"></p><strong>${f.key === "intensif" ? "<del>789 €</del> " : ""}${f.price} € <small>${f.unit}</small></strong>${ul(complet ? f.items : f.items.slice(0, 3))}${complet ? `<button class="btn" type="button" data-formule="${f.key}">Calculer mon prix</button>` : btn("#stages", "Voir ce stage")}</article>`).join("")}</div>`;

/* ---------- Pages ---------- */
const pages = {
  accueil: () => `<section class="duo"><h1>Deux académies, une même exigence</h1>${photo("saut", "")}
    <div class="porte n"><h2>Normandie</h2><p>Deauville, depuis 2019. Sport-études de la 6e à la Terminale, après-bac et stages.</p>${btn("#normandie", "Entrer en Normandie")}</div>
    <div class="porte r"><h2>French Riviera</h2><p>Biot, septembre 2027. Sport-études international avec internat, du collège au lycée.</p>${btn("#riviera", "Entrer en French Riviera")}</div></section>`
    + bande(tete("Trouvez votre parcours", "Partez de votre situation : chaque ligne mène directement à la bonne page.") + `<ul class="choix">${[
      ["excellence", "excellence", "Je suis au collège ou au lycée, j’ai mon cheval", "Entraînement quotidien et concours, scolarité aménagée à Deauville.", "Excellence", 0],
      ["espoir", "espoir", "Je suis au collège ou au lycée, sans cheval", "Chevaux et poneys fournis, 5 séances par semaine, à Deauville.", "Espoir", 0],
      ["lab", "lab", "J’ai 18 ans ou plus et je veux continuer", "Un programme sur mesure, avec votre cheval ou un cheval à disposition, à côté des études ou du travail.", "Le Lab", 0],
      ["stages", "stages", "Je cherche un stage pendant les vacances", "Dès 169 € par jour, avec votre cheval. Deux sessions en février 2027.", "Les stages", 0],
      ["riviera", "mer", "Je vise la compétition, dans le Sud", "Internat et cursus français ou américain à Biot, dès septembre 2027.", "French Riviera", 1]
    ].map(([u, k, b, p, e, s]) => `<li><a href="#${u}" style="--k:var(--${s ? "corail" : "bleu"})">${photo(k)}<b>${b}</b><p>${p}</p><em>${e}</em></a></li>`).join("")}</ul>`, "", "parcours")
    + bande(`<div class="g3 dates"><div><h3>Pré-inscriptions</h3><strong>Ouvertes pour <span class=i>2027-2028</span></strong><p>Quatre étapes, places limitées.</p>${lien("#pre-inscription", "Déposer ma candidature")}</div><div><h3>Stages d’hiver</h3><strong>8 au 12 et 22 au 26 février</strong><p>Immersion, Intensif ou Prestige.</p>${lien("#stages", "Voir les formules et les prix")}</div><div><h3>Portes ouvertes 2027</h3><strong>Date annoncée bientôt</strong><p>Les inscriptions ouvriront à ce moment-là.</p>${lien("#portes-ouvertes", "Être prévenu")}</div></div>`, "plein")
    + bande(tete("Normandie ou French Riviera ?", "La même équipe et la même exigence, dans deux cadres différents.") + table(["", "Normandie", "French Riviera"], [
      ["Le lieu", "Deauville", "Biot, Côte d’Azur"], ["Ouverture", "Depuis 2019", "Rentrée de septembre 2027"],
      ["Pour qui", "Collège, lycée, après-bac et stagiaires", "Collège et lycée, cavaliers français et internationaux"],
      ["Le cheval", "Avec le vôtre (Excellence, Le Lab, stages) ou sans (Espoir)", "À étudier avec l’équipe selon votre projet"],
      ["Équitation", "Pôle International du Cheval Longines", "Écuries de Fleur Picasso, navette depuis le campus"],
      ["Scolarité", "Collège et lycée André Maurois, horaires aménagés", "Mouratoglou Academy, cursus français ou américain"],
      ["Internat", "Solutions au sein d’André Maurois", "Sur le campus de la Mouratoglou Academy"]
    ], "sites") + `<div class="act">${btn("#normandie", "Entrer en Normandie")}<a class="btn" style="--c:var(--corail)" href="#riviera">Entrer en French Riviera</a></div>`)
    + bande(tete("Patrice Delaveau et son équipe", "Fondée par Sabrine Delaveau, l’Académie porte la philosophie de Patrice Delaveau : le travail, la précision et le respect du cheval.") + equipe(), "teinte")
    + bande(tete("Ils sont passés par l’Académie", "Chaque jour, nous formons des athlètes complets, sur les plans sportif et scolaire.") + resultats())
    + bande(nombres([{ value: "95 %", label: "de réussite au bac" }, { value: "100+", label: "cavaliers formés" }, { value: "25+", label: "concours par an en Excellence" }, { value: "12", label: "places par promotion au Lab" }]), "plein")
    + questions([...GENERAL_FAQ.slice(0, 5), ...STAGES_FAQ.slice(0, 2)], "Les questions qu’on nous pose", "teinte") + contactBande(),

  normandie: () => une("normandie", "Le <span class=i>sport-études</span> à Deauville", "L’équitation au Pôle International du Cheval Longines, les études au collège et au lycée André Maurois, avec des horaires aménagés.", btn("#pre-inscription", "Pré-inscription 2027-2028") + lien("#stages", "Voir les stages"))
    + faits([["Classes", "De la 6e à la Terminale, et après le bac"], ["Équitation", "Pôle International du Cheval Longines"], ["Scolarité", "Cité scolaire André Maurois"], ["Internat", "Solutions au sein d’André Maurois"]])
    + bande(tete("Trois parcours", "Avec ou sans cheval, pendant la scolarité ou après le bac.") + parcours(), "", "parcours")
    + bande(tete("Excellence et Espoir, point par point") + table(["", "Excellence", "Espoir"], [["Pour qui", "Cavaliers propriétaires visant la performance", "Cavaliers en progression, sans cheval"], ["Classes", "De la 6e à la Terminale", "De la 6e à la Terminale"], ["Rythme", "Entraînement quotidien, analyse vidéo, préparation physique", "5 séances par semaine"], ["Chevaux", "Votre propre cheval", "Chevaux et poneys du Pôle mis à disposition"], ["Compétitions", "Plus de 25 sorties par an, coaching en piste", "Concours club et régionaux"], ["Encadrement", "Patrice et Valentine Delaveau, Bertrand Lebarbier", "Équipe pédagogique du Pôle, supervision de Patrice Delaveau"], ["Objectif", "As Jeunes et Pro, circuits nationaux et internationaux", "Bases solides, passerelle vers Excellence"], ["Scolarité", "Horaires aménagés à André Maurois", "Horaires aménagés à André Maurois"]]), "teinte")
    + bande(campus(), "", "campus-apercu")
    + bande(tete("Les stages de février 2027", "Du 8 au 12 février (vacances de Paris) ou du 22 au 26 février (vacances de Normandie). Venez avec votre cheval, expérience 1,10 m minimum.") + prix(false), "teinte")
    + bande(tete("Ils sont passés par l’Académie") + resultats())
    + questions([...GENERAL_FAQ.slice(0, 3), P.excellence.faqs[3], ...STAGES_FAQ.slice(0, 2)], "Vos questions sur la Normandie", "teinte") + contactBande(),

  campus: () => une("pole", "Le campus et les études", "Plus qu’une école, un lieu de vie, entre plages, planches et écuries.", btn("#portes-ouvertes", "Venir nous rencontrer"))
    + bande(campus()) + bande(tete("La vie à l’Académie", "Un cadre sécurisant et convivial, pensé pour la cohésion du groupe.") + `<div class="g3">${[["Au quotidien", ["Encadrement éducatif présent", "Activités le mercredi après-midi", "Sorties et événements collectifs", "Ambiance familiale et conviviale"]], ["Dans la tête et le corps", ["Préparation physique adaptée", "Accompagnement mental", "Gestion du stress et confiance en soi", "Suivi du cavalier"]], ["Ce qu’on apprend", ["Respect et engagement", "Autonomie et responsabilité", "Esprit d’équipe et entraide", "Soins aux chevaux et théorie équestre"]]].map(([t, l]) => `<div><h3>${t}</h3>${ul(l)}</div>`).join("")}</div>`, "teinte")
    + questions([GENERAL_FAQ[2], P.espoir.faqs[4], P.excellence.faqs[1]]) + contactBande(),

  excellence: () => programme("excellence"), espoir: () => programme("espoir"), lab: () => programme("lab"),

  stages: () => une("stages", "Les stages à Deauville", "Deux séances par jour pendant les vacances, au Pôle International du Cheval Longines, encadrées par des coachs internationaux.", btn("#formules", "Choisir mon stage") + lien("#journee", "La journée type"))
    + faits([["Prochaines dates", "8 au 12 et 22 au 26 février 2027"], ["Pour qui", "Cavaliers propriétaires"], ["Expérience", "1,10 m minimum"], ["Prix", "Dès 169 € par jour"]])
    + bande(tete("Trois formules", "Le box sur paille de votre cheval est inclus. Votre hébergement et vos repas ne le sont pas.") + `<div class="sess" role="group" aria-label="Choisir la session">${R.stages.sessions.map((s, i) => `<button type="button" data-session="${i}"><small>${esc(s.label)}</small>${esc(s.dates)}</button>`).join("")}</div>` + prix(true), "teinte", "formules")
    + bande(`<div class="calc" id="calcul"><div><h2 style="margin-bottom:24px">Calculez votre prix</h2><label>Formule<select id="s-formule">${R.stages.formats.map(f => `<option value="${f.key}">${f.name}</option>`).join("")}</select></label><label id="l-jours">Durée<select id="s-jours"><option value="2">2 jours</option><option value="3">3 jours</option><option value="4">4 jours</option></select></label></div><div aria-live="polite"><dl><div><dt>Dates</dt><dd id="c-dates"></dd></div><div><dt>Réservation (15 %)</dt><dd id="c-acompte"></dd></div><div class="tot"><dt>Prix du stage</dt><dd id="c-prix"></dd></div></dl><div class="act">${btn(R.stages.registrationUrl, "S’inscrire au stage")}${lien(R.stages.cgvUrl, "Conditions des stages (PDF)")}</div></div></div>`, "plein")
    + bande(`<div class="cote">${photo("seance")}<div><h2>Une journée type</h2><ol class="jour">${R.stages.day.map(d => `<li><b>${d.time}</b><div><h3>${d.title}</h3><p>${d.text}</p></div></li>`).join("")}</ol></div></div>`, "", "journee")
    + questions(STAGES_FAQ, "Tout savoir avant de venir", "teinte") + contactBande(),

  riviera: () => une("riviera", "French Riviera ouvre en septembre 2027", "Une seconde académie à Biot, pour les jeunes cavaliers français et internationaux qui visent la compétition sans rien céder sur leurs études.", btn("#riviera-demande", "Demander des informations") + lien("#equitation", "Découvrir l’Académie"))
    + faits(S.facts)
    + bande(cote("vitesse", "L’équitation", `<p>Le travail à cheval se déroule aux <strong>écuries de Fleur Picasso</strong>.</p>${ul(["Saut d’obstacles, dressage et travail sur le plat", "Un coach permanent présent sur place au quotidien", "Un accompagnement sportif individualisé", "Un projet tourné vers la compétition et le haut niveau"])}`), "", "equitation")
    + bande(cote("mer", "Les études et l’internat", `<p>Les cavaliers étudient et vivent sur le campus de la <strong>Mouratoglou Academy</strong>, à Biot.</p>${ul(["Collège et lycée", "Cursus français ou américain, au choix", "Internat sur le campus", "Navette entre le campus et les écuries"])}`, 1), "teinte", "etudes")
    + bande(tete("L’encadrement", "Trois cavaliers et entraîneurs de haut niveau, et un coach permanent qui suit les cavaliers chaque jour.") + equipe(), "", "encadrement")
    + bande(tete("Ce qui ne change pas") + `<div class="g4">${S.values.map(([t, p]) => `<div><h3>${t}</h3><p>${p}</p></div>`).join("")}</div>`, "plein")
    + questions(S.faqs, "Vos questions sur French Riviera", "teinte")
    + bande(`<div class="g2"><div><h2><span class=i>Présentez-nous</span> le cavalier</h2><p style="margin:16px 0 28px">Prénom, nom et email suffisent. Nous vous répondrons personnellement.</p>${coord()}</div>${form("riviera")}</div>`, "", "riviera-demande"),

  equipe: () => bande(tete("L’équipe", "Fondée par Sabrine Delaveau, l’Académie porte les couleurs et la philosophie de Patrice Delaveau.", "h1") + equipe())
    + bande(cote("collectif", "Autour d’eux, chaque jour", ul(["Des instructeurs diplômés d’État (BPJEPS) du Pôle International du Cheval Longines, présents au quotidien pour la section Espoir", "Les enseignants du collège et du lycée André Maurois", "Des experts invités : sport, santé, image", "À French Riviera, un coach permanent sur place"])), "teinte") + contactBande(),

  questions: () => bande(tete("Toutes les questions", "Cherchez un mot, ou parcourez les thèmes.", "h1") + `<label class="cherche" for="q">Votre recherche<input id="q" type="search" placeholder="Internat, tarif, cheval…"></label><p class="note" id="q-n" role="status"></p><div id="q-l">${[["Bien choisir", GENERAL_FAQ], ["Excellence", P.excellence.faqs], ["Espoir", P.espoir.faqs], ["Le Lab", P.lab.faqs], ["Les stages", STAGES_FAQ], ["French Riviera", S.faqs]].map(([t, a]) => `<div class="grp"><h2>${t}</h2>${faq(a)}</div>`).join("")}</div>`) + contactBande(),

  "portes-ouvertes": () => une("collectif", "Portes ouvertes 2027", "Une journée au cœur du double projet sport-études, au Pôle International de Deauville. La date sera annoncée très bientôt.", btn("#contact", "Être prévenu de la date"))
    + bande(tete("Comment ça se passe") + etapes([{ title: "Annonce de la date", text: "Nous prévenons tous ceux qui nous ont écrit ou appelés." }, { title: "Ouverture des inscriptions", text: "Elles ouvrent en même temps que l’annonce." }, { title: "Visite à Deauville", text: "Vous découvrez les lieux, l’équipe et le quotidien." }]) + `<p style="margin-top:36px">Vous pouvez aussi candidater dès maintenant pour 2027-2028.</p><div class="act">${btn("#pre-inscription", "Pré-inscription", "vide")}</div>`) + contactBande(),

  contact: () => bande(`<div class="g2"><div><h1 style="margin-bottom:20px">Contact</h1><p style="margin-bottom:28px">Nous répondons sous 24 h.</p>${coord()}<div class="act" style="margin-top:6px">${btn("https://www.google.com/maps/search/?api=1&query=P%C3%B4le+International+du+Cheval+Longines+Deauville", "Ouvrir l’itinéraire", "vide")}${lien(C.instagram, "Instagram")}${lien(C.facebook, "Facebook")}</div></div>${form("contact")}</div>`),

  "pre-inscription": () => bande(`<div class="qr"><div><h1><span class=i>Pré-inscription</span> <span class=i>2027-2028</span></h1><p style="margin:20px 0">Quatre étapes pour la Normandie : votre parcours, le cavalier, l’expérience, vos motivations.</p><p>Pour French Riviera, ${`<a href="#riviera-demande">présentez votre projet ici</a>`}.</p></div><form id="dossier" novalidate></form></div>`, "teinte")
};

function campus() {
  return cote("pole", "Le Pôle International du Cheval", `<p>Le lieu d’entraînement, aux portes de Deauville.</p>${ul(["Carrières olympiques", "Manèges couverts", "Boxes spacieux", "Soins quotidiens et suivi vétérinaire"])}`)
    + cote("maurois", "Collège et lycée André Maurois", `<p>De la 6e à la Terminale, avec des horaires compatibles avec l’entraînement. 95 % de réussite au bac.</p>${ul(["Suivi pédagogique personnalisé et petits effectifs", "Études surveillées et soutien scolaire", "Préparation au brevet et au bac", "Internat possible dans l’établissement, logements de standing à Deauville"])}`, 1);
}
function programme(k) {
  const p = P[k], plus = { excellence: "plat", espoir: "seance", lab: "normandie" }[k];
  return une(k, k === "lab" ? "Le Lab, après le bac" : "<span class=i>Sport-études</span> " + p.label, esc(p.intro), btn("#pre-inscription", "Pré-inscription 2027-2028") + lien("#questions-parcours", "Vos questions"))
    + faits(p.eligibility.map(e => [e.label, e.value]))
    + `<nav class="ancres" aria-label="Dans cette page">${p.sections.map((s, i) => `<a href="#partie-${i + 1}">${esc(s.title)}</a>`).join("")}<a href="#admission">Admission</a></nav>`
    + bande(`<div class="cote" style="margin-bottom:clamp(40px,5vw,72px)"><div><h2>${esc(p.title)}</h2>${p.overview.map(t => `<p>${esc(t)}</p>`).join("")}</div>${photo(plus)}</div>` + p.sections.map((s, i) => `<section class="volet" id="partie-${i + 1}"><div><h3>${esc(s.title)}</h3><p style="margin-top:12px">${esc(s.paragraph)}</p></div>${ul(s.items)}</section>`).join(""))
    + bande(nombres(p.numbers) + (p.testimonials.length ? `<div class="g3" style="margin-top:64px">${p.testimonials.map(t => `<blockquote><p>« ${esc(t.quote)} »</p><footer>${esc(t.author)}, ${esc(t.role)}</footer></blockquote>`).join("")}</div>` : ""), "plein")
    + bande(tete("L’admission", "Pré-inscriptions ouvertes pour 2027-2028. Les places sont limitées.") + etapes(p.admissionSteps.length > 1 ? p.admissionSteps : R.admissions.steps) + `<div class="act">${btn("#pre-inscription", "Commencer ma pré-inscription")}</div>`, "", "admission")
    + bande(`<div class="qr"><h2>Vos questions</h2><div>${faq(p.faqs)}</div></div>`, "teinte", "questions-parcours") + contactBande();
}

/* ---------- Formulaires : rien n'est envoyé depuis la maquette ---------- */
function champ(f, pre) {
  const id = pre + f.name, r = f.required ? " required" : "", v = dossier.v[f.name] || "";
  const l = `<label for="${id}" class="${f.type === "textarea" || f.name === "adresse" || f.name === "lien_video" ? "l" : ""}">${esc(f.label)}${f.required ? "" : f.label.includes("facultatif") ? "" : " (facultatif)"}`;
  if (f.type === "select") return `${l}<select id="${id}" name="${f.name}"${r}><option value="">Choisir</option>${f.options.map(o => `<option${o.value === v ? " selected" : ""}>${esc(o.value)}</option>`).join("")}</select></label>`;
  if (f.type === "textarea") return `${l}<textarea id="${id}" name="${f.name}"${r}>${esc(v)}</textarea></label>`;
  return `${l}<input id="${id}" name="${f.name}" type="${f.type}" value="${esc(v)}"${r}></label>`;
}
function form(t) {
  const ch = (name, label, type = "text", required = false, o) => ({ name, label, type, required, options: o && o.map(value => ({ value })) });
  const c = t === "riviera" ? [ch("prenom", "Prénom du cavalier", "text", true), ch("nom", "Nom du cavalier", "text", true), ch("mail", "Email", "email", true), ch("tel", "Téléphone", "tel"), ch("classe", "Classe à la rentrée 2027", "select", false, ["6e", "5e", "4e", "3e", "Seconde", "Première", "Terminale"]), ch("cursus", "Cursus souhaité", "select", false, ["Français", "Américain", "À définir ensemble"]), ch("niveau", "Niveau en compétition"), ch("cheval", "A-t-il son propre cheval ?", "select", false, ["Oui", "Non"]), ch("projet", "Le projet du cavalier, vos questions", "textarea")]
    : [ch("nom", "Votre nom", "text", true), ch("mail", "Votre email", "email", true), ch("tel", "Téléphone", "tel"), ch("sujet", "Votre demande concerne", "select", false, ["Excellence", "Espoir", "Le Lab", "Un stage", "French Riviera", "Les portes ouvertes", "Autre"]), ch("message", "Votre message", "textarea", true)];
  return `<form class="simple"><div class="champs">${c.map(f => champ(f, t + "-")).join("")}</div><div class="act"><button class="btn">Envoyer ma demande</button></div><p class="note" role="status" style="margin-top:14px"></p></form>`;
}
const dossier = { e: 1, p: "excellence", v: {} };
function etape() {
  const d = dossier, f = $("#dossier"); if (!f) return;
  const s = R.admissions.steps[d.e - 1];
  f.innerHTML = d.e > 4 ? `<h2>Dossier complet</h2><p style="margin:16px 0 24px">Ceci est une maquette : rien n’a été envoyé. Pour candidater réellement, utilisez le formulaire du site actuel.</p>${btn(R.admissions.registrationUrl, "Ouvrir le formulaire officiel")}`
    : `<div class="prog">${[1, 2, 3, 4].map(i => `<i class="${i <= d.e ? "on" : ""}"></i>`).join("")}</div><p class="note">Étape ${d.e} sur 4</p><h2 style="margin:4px 0 10px" tabindex="-1">${esc(s.title)}</h2><p style="margin-bottom:24px">${esc(d.e === 1 ? "Choisissez Excellence, Espoir ou Le Lab." : s.text)}</p>`
    + (d.e === 1 ? [["excellence", "Excellence", "Collège ou lycée, avec votre cheval"], ["espoir", "Espoir", "Collège ou lycée, sans cheval"], ["lab", "Le Lab", "18 ans et plus, avec votre cheval ou un cheval à disposition"]].map(([k, n, t]) => `<label class="radio" for="f-${k}"><input type="radio" id="f-${k}" name="formation" value="${k}"${d.p === k ? " checked" : ""}><div>${n}<span>${t}</span></div></label>`).join("")
      : `<div class="champs">${R.admissions.fields.filter(x => x.step === d.e && (!x.programs || x.programs.includes(d.p))).map(x => champ(x, "d-")).join("")}</div>`)
    + `<div class="act">${d.e > 1 ? `<button class="btn vide" type="button" data-retour>Retour</button>` : ""}<button class="btn">${d.e < 4 ? "Continuer" : "Terminer"}</button></div>`;
}
const garder = () => { const f = $("#dossier"); if (!f || dossier.e > 4) return; for (const [k, v] of new FormData(f)) k === "formation" ? dossier.p = v : dossier.v[k] = v; };

/* ---------- Stages ---------- */
let session = 0;
const euro = n => n.toLocaleString("fr-FR", { minimumFractionDigits: n % 1 ? 2 : 0 }) + " €";
function majStages() {
  const s = R.stages.sessions[session], fin = k => k === "prestige" ? s.prestigeDates : s.dates;
  document.querySelectorAll("[data-date]").forEach(e => e.textContent = $("#s-formule") ? fin(e.dataset.date) : "");
  document.querySelectorAll("[data-session]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.session === session));
  const sel = $("#s-formule"); if (!sel) return;
  const f = R.stages.formats.find(x => x.key === sel.value), im = f.key === "immersion", j = +$("#s-jours").value, t = im ? f.price * j : f.price;
  $("#l-jours").hidden = !im;
  $("#c-dates").textContent = im ? (j === 2 ? s.twoDays : j + " jours, " + s.dates.toLowerCase()) : fin(f.key);
  $("#c-prix").textContent = euro(t); $("#c-acompte").textContent = euro(Math.round(t * 15) / 100);
}

/* ---------- En-tête, pied, navigation ---------- */
const MENUS = {
  portail: [["parcours", "Trouver mon parcours"], ["stages", "Les stages"], ["equipe", "L’équipe"], ["questions", "Questions"], ["contact", "Contact"]],
  normandie: [["excellence", "Excellence"], ["espoir", "Espoir"], ["lab", "Le Lab"], ["stages", "Stages"], ["campus", "Campus et études"], ["equipe", "L’équipe"], ["questions", "Questions"], ["contact", "Contact"]],
  riviera: [["equitation", "Équitation"], ["etudes", "Études et internat"], ["encadrement", "L’encadrement"], ["faq", "Questions"], ["contact", "Contact"]]
};
const DANS = { equitation: "riviera", etudes: "riviera", encadrement: "riviera", "riviera-demande": "riviera", formules: "stages", journee: "stages" };
const NEUTRES = ["equipe", "questions", "contact"];
let page = "", site = "portail";

function entete() {
  const r = site === "riviera";
  $("#haut").innerHTML = `<nav class="campus" aria-label="Choisir l’académie"><a href="#normandie"${site === "normandie" ? ' aria-current="true"' : ""}><b>Normandie</b><span>Deauville, depuis 2019</span></a><a href="#riviera"${r ? ' aria-current="true"' : ""}><b>French Riviera</b><span>Biot, septembre 2027</span></a></nav>
  <div class="menu"><a href="#accueil" aria-label="Académie Delaveau, accueil"><img src="media/logo-bleu.png" alt="Académie Delaveau" width="620" height="274"></a><nav id="nav" aria-label="Menu principal">${MENUS[site].map(([u, t]) => `<a href="#${u}"${u === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>${btn(r ? "#riviera-demande" : "#pre-inscription", r ? "Être informé" : "Pré-inscription")}<button class="ouvrir" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div>`;
}
function pied() {
  const r = site === "riviera", l = a => `<ul>${a.map(([u, t]) => `<li><a href="${u}">${t}</a></li>`).join("")}</ul>`;
  $("#bas").innerHTML = (site === "portail" ? "" : `<div class="autre" style="--o:var(--${r ? "bleu" : "corail"})"><p>${r ? "Vous êtes sur French Riviera. L’Académie est aussi à Deauville, avec trois parcours et des stages." : "Vous êtes sur la Normandie. L’Académie ouvre aussi à Biot en septembre 2027."}</p>${btn(r ? "#normandie" : "#riviera", r ? "Passer en Normandie" : "Passer en French Riviera")}</div>`)
  + `<footer><div class="g4"><div><img src="media/logo-blanc.png" alt="Académie Delaveau" width="620" height="274"><p>Former les champions de demain, sur les plans sportif et scolaire.</p></div><div><h3>Normandie</h3>${l([["#excellence", "Excellence"], ["#espoir", "Espoir"], ["#lab", "Le Lab"], ["#stages", "Les stages"], ["#campus", "Campus et études"], ["#portes-ouvertes", "Portes ouvertes"]])}</div><div><h3>French Riviera</h3>${l([["#equitation", "Équitation"], ["#etudes", "Études et internat"], ["#encadrement", "L’encadrement"], ["#riviera-demande", "Demander des informations"]])}</div><div><h3>L’Académie</h3>${l([["#pre-inscription", "Pré-inscription 2027-2028"], ["#equipe", "L’équipe"], ["#questions", "Toutes les questions"], ["#contact", "Contact"], ["tel:" + C.phone, C.phoneLabel], ["mailto:" + C.email, C.email]])}</div></div>
  <div class="fin"><span>© 2027 Académie Delaveau</span><a href="${R.legal.mentionsUrl}">Mentions légales</a><a href="${R.legal.privacyUrl}">Confidentialité</a><a href="${C.instagram}">Instagram</a><a href="${C.facebook}">Facebook</a><span>Maquette : photos provisoires, aucun formulaire n’envoie de message.</span></div></footer>`;
}
const barres = $(".barres"), attendre = ms => new Promise(r => setTimeout(r, ms));
let tour = 0;
async function aller() {
  const h = decodeURIComponent(location.hash.slice(1)), moi = ++tour;
  if (h === "contenu") return;
  let p = pages[h] ? h : DANS[h] || (h && page && document.getElementById(h) ? page : "accueil");
  const ancre = pages[h] ? "" : h;
  if (p !== page) {
    const s = p === "accueil" ? "portail" : p === "riviera" ? "riviera" : NEUTRES.includes(p) ? site : "normandie";
    const balaye = page && s !== site && s !== "portail" && !calme;
    if (balaye) {
      barres.style.setProperty("--k", `var(--${s === "riviera" ? "corail" : "bleu"})`);
      barres.className = "barres on"; barres.offsetWidth; barres.classList.add("plein");
      await attendre(560); if (moi !== tour) return;
    }
    const premier = !page; page = p; site = s;
    document.body.className = site;
    entete(); pied(); $("#contenu").innerHTML = pages[p]().replace(/ (?=[?!:;»])/g, "\u00a0").replace(/« /g, "«\u00a0"); etape(); majStages();
    document.title = p === "accueil" ? "Maquette Grand Prix" : $("h1").textContent + " · Académie Delaveau";
    scrollTo({ top: 0, behavior: "instant" });
    if (!premier) $("#contenu").focus({ preventScroll: true });
    if (balaye) { barres.classList.add("sort"); barres.classList.remove("plein"); setTimeout(() => { if (moi === tour) barres.className = "barres"; }, 600); }
    else barres.className = "barres";
  } else if (!ancre) scrollTo({ top: 0 });
  fermer();
  if (ancre) document.getElementById(ancre)?.scrollIntoView();
}
function fermer() { $("#nav")?.classList.remove("on"); $(".ouvrir")?.setAttribute("aria-expanded", "false"); }

addEventListener("hashchange", aller);
addEventListener("keydown", e => { if (e.key === "Escape") fermer(); });
document.addEventListener("click", e => {
  const t = e.target.closest("button,a"); if (!t) return;
  if (t.matches(".ouvrir")) t.setAttribute("aria-expanded", $("#nav").classList.toggle("on"));
  else if (t.dataset.session) { session = +t.dataset.session; majStages(); }
  else if (t.dataset.formule) { $("#s-formule").value = t.dataset.formule; majStages(); $("#calcul").scrollIntoView(); }
  else if ("retour" in t.dataset) { garder(); dossier.e--; etape(); }
  else if (t.hash && t.hash === location.hash && t.getAttribute("href")[0] === "#") { e.preventDefault(); aller(); }
});
document.addEventListener("change", e => { if (/^s-/.test(e.target.id)) majStages(); });
document.addEventListener("input", e => {
  if (e.target.id !== "q") return;
  const net = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), m = net(e.target.value.trim()); let n = 0;
  document.querySelectorAll("#q-l details").forEach(d => { d.hidden = !net(d.textContent).includes(m); n += !d.hidden; });
  document.querySelectorAll("#q-l .grp").forEach(g => g.hidden = !g.querySelector("details:not([hidden])"));
  $("#q-n").textContent = m ? (n ? n + (n > 1 ? " réponses" : " réponse") : "Aucune réponse. Appelez-nous ou écrivez-nous, nous répondons sous 24 h.") : "";
});
document.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target;
  if (!f.reportValidity()) return;
  if (f.id === "dossier") { garder(); dossier.e++; etape(); f.scrollIntoView({ block: "center" }); $("h2", f)?.focus({ preventScroll: true }); }
  else $("[role=status]", f).textContent = "Maquette : le formulaire fonctionne, mais rien n’a été envoyé.";
});
/* L'état du dossier survit à une mise à jour de la maquette. */
const hot = window.claude?.hot;
hot?.snapshot?.(() => { garder(); return { ...dossier, session }; });
const lancer = d => { if (d?.v) { Object.assign(dossier, { e: d.e, p: d.p, v: d.v }); session = d.session || 0; } aller(); };
hot?.ready ? hot.ready(lancer) : lancer(hot?.data);
}
