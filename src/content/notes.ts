export type SlideNote = {
  duration: string;
  points: string[];
  question?: string;
  transition: string;
};

/** Notes des 20 slides d’origine, dans leur ordre d’origine (voir BASE_KEYS). */
const BASE_NOTES: SlideNote[] = [
  {
    duration: "≈ 3 min · Bloc Introduction & problèmes (10 min)",
    points: [
      "Remercier le Club des Dirigeants et le Cercle d’Affaires CDD Tanger Victoire.",
      "Se présenter en une phrase : j’aide les entreprises de services à structurer leur acquisition client (ClickNow Agency, ClickNow Academy).",
      "Promesse de la session : repartir avec la carte complète d’un système d’acquisition — du client idéal jusqu’à la vente.",
      "Idée clé à poser : l’acquisition client doit devenir un système structuré, mesurable et reproductible.",
    ],
    question: "Levez la main : qui a trouvé la majorité de ses clients cette année grâce aux recommandations ?",
    transition: "Si autant d’entre vous dépendent des recommandations… regardons pourquoi l’acquisition reste si difficile.",
  },
  {
    duration: "≈ 4 min",
    points: [
      "Présenter les 6 difficultés une par une (mode révélation progressive conseillé).",
      "Insister : le problème n’est pas l’expertise, c’est l’absence de système pour la rendre visible et désirable.",
      "Les indicateurs rouges représentent des opportunités perdues : des prospects intéressés qui ne deviennent jamais clients.",
      "Révéler la question au public et laisser 10 à 15 secondes de silence.",
    ],
    question: "Si vos recommandations s’arrêtaient demain, votre entreprise saurait-elle encore générer de nouveaux clients ?",
    transition: "La solution n’est pas de faire « plus de marketing », mais de passer du hasard à un système.",
  },
  {
    duration: "≈ 3 min",
    points: [
      "Comparer les deux courbes : pics et creux d’un côté, progression maîtrisée de l’autre.",
      "Préciser qu’il s’agit de scénarios illustratifs, pas de données réelles.",
      "Présenter la feuille de route : c’est le plan de toute la masterclass.",
      "Chaque étape de la feuille de route correspond à une partie de la session.",
    ],
    transition: "Tout commence par la première brique : votre client idéal.",
  },
  {
    duration: "≈ 8 min · Bloc Client idéal (15 min)",
    points: [
      "Cliquer sur chaque branche pour montrer l’exemple concret.",
      "Basculer entre l’exemple cabinet comptable et l’exemple transitaire.",
      "Message : si votre cible est « tout le monde », votre message ne parle à personne.",
      "Exercice flash : demander à chacun de décrire son client idéal en une phrase.",
    ],
    question: "Pouvez-vous décrire votre meilleur client en une seule phrase ?",
    transition: "Connaître son client, c’est surtout comprendre la transformation qu’il recherche.",
  },
  {
    duration: "≈ 7 min",
    points: [
      "Le client n’achète pas votre service : il achète le résultat et la transformation.",
      "Utiliser le sélecteur de secteur pour montrer que la logique est universelle.",
      "Demander à un participant de donner la situation actuelle / désirée de son propre client.",
    ],
    question: "Quelle est la situation désirée de votre client, avec ses propres mots ?",
    transition: "Une fois la transformation comprise, il faut la transformer en offre attractive.",
  },
  {
    duration: "≈ 10 min · Bloc Offre & packaging (25 min)",
    points: [
      "Présenter l’équation de valeur (inspirée d’Alex Hormozi) : augmenter la valeur perçue sans baisser le prix.",
      "Numérateur : résultat désiré et probabilité perçue de réussite → à augmenter.",
      "Dénominateur : délai et effort → à réduire.",
      "Faire bouger les curseurs en direct : montrer que réduire le délai ou l’effort augmente fortement la valeur perçue.",
      "Rappeler que le score est un modèle pédagogique, pas une mesure scientifique.",
    ],
    question: "Sur quel levier votre offre est-elle la plus faible aujourd’hui ?",
    transition: "Voyons concrètement comment la même expertise peut être présentée de façon beaucoup plus attractive.",
  },
  {
    duration: "≈ 8 min",
    points: [
      "Comparer « service classique » et « offre attractive » pour le cabinet comptable puis le transitaire.",
      "Cliquer sur les 4 leviers pour surligner les passages correspondants.",
      "Même expertise, même prix potentiel : seule la présentation de la valeur change.",
    ],
    transition: "Une offre attractive doit ensuite être emballée : c’est le packaging.",
  },
  {
    duration: "≈ 7 min",
    points: [
      "Le packaging transforme un service classique en offre structurée, différenciante et facile à acheter.",
      "Montrer les 6 éléments qui entrent dans la boîte, puis l’offre finale « Finance 360° ».",
      "Insister sur la réassurance : périmètre défini, interlocuteur dédié, calendrier.",
      "Bouton « Rejouer l’emballage » pour refaire l’animation.",
    ],
    question: "Quel nom pourriez-vous donner à votre offre principale ?",
    transition: "Une offre bien packagée a besoin d’un endroit où être présentée : la landing page.",
  },
  {
    duration: "≈ 4 min · Bloc Landing page (10 min)",
    points: [
      "Le site internet n’est pas inutile : il présente l’entreprise et rassure.",
      "La landing page a un seul objectif : transformer un visiteur en prospect.",
      "Observer le parcours du visiteur : dispersé à gauche, guidé à droite.",
    ],
    transition: "Regardons la structure d’une landing page qui convertit.",
  },
  {
    duration: "≈ 6 min",
    points: [
      "Cliquer sur chaque section : elle répond à une question que le prospect se pose.",
      "Activer la VSL : une courte vidéo de vente présente l’offre et crée la confiance.",
      "Exemples à citer : Digital Now (landing page avec VSL) et la communauté Skool ClickNow.",
      "Appel à l’action unique : « Réserver un rendez-vous de diagnostic ».",
    ],
    transition: "Une landing page sans visiteurs ne sert à rien. Parlons d’attention.",
  },
  {
    duration: "≈ 3 min · Bloc Attention & canaux (20 min)",
    points: [
      "Même la meilleure offre ne vend pas si personne ne la découvre.",
      "Parcours : visibilité → notoriété → crédibilité → confiance → opportunité.",
      "Une attention qualifiée (les bonnes personnes) vaut plus qu’une grande visibilité non ciblée.",
    ],
    question: "Aujourd’hui, où vos clients idéaux vous découvrent-ils ?",
    transition: "Mais toutes les vues n’ont pas la même valeur…",
  },
  {
    duration: "≈ 8 min",
    points: [
      "Présenter les 4 piliers : éducatif, autorité, preuve, conversion.",
      "Chaque type de contenu fait avancer le prospect d’une étape de confiance.",
      "Les publications affichées sont des maquettes fictives pour l’exemple.",
    ],
    transition: "Le contenu construit dans la durée ; la publicité permet d’accélérer.",
  },
  {
    duration: "≈ 7 min",
    points: [
      "Meta Ads crée la demande : on va chercher une audience ciblée.",
      "Google Ads capte une demande existante : le prospect cherche déjà une solution.",
      "Les deux chemins mènent à la même landing page.",
      "Le comparatif est qualitatif : pas de statistiques universelles.",
    ],
    question: "Vos clients cherchent-ils activement votre service sur Google ?",
    transition: "Attirer l’attention ne suffit pas : tous ces prospects ne sont pas au même stade.",
  },
  {
    duration: "≈ 4 min",
    points: [
      "Un tunnel de vente accompagne le prospect de la découverte jusqu’à la décision d’achat.",
      "Montrer le filtrage : tous les visiteurs ne deviennent pas clients, et c’est normal.",
      "La confiance se construit avec contenus, landing pages, études de cas, témoignages, vidéos et échanges.",
    ],
    transition: "Il n’existe pas un seul tunnel : voici trois modèles adaptés aux services.",
  },
  {
    duration: "≈ 5 min",
    points: [
      "Basculer entre les 3 tunnels : rendez-vous, WhatsApp, diagnostic / ressource gratuite.",
      "Le choix dépend du type de service et de la maturité du prospect.",
      "WhatsApp est particulièrement adapté au marché marocain pour des cycles courts.",
    ],
    question: "Lequel de ces 3 tunnels correspond le mieux à votre activité ?",
    transition: "Dans tous ces tunnels, une étape est essentielle : la collecte du lead.",
  },
  {
    duration: "≈ 5 min",
    points: [
      "Définir un lead : intérêt manifesté + coordonnées pour poursuivre la relation.",
      "Démonstration : remplir le formulaire en direct (données fictives) et l’envoyer.",
      "Le lead créé apparaît automatiquement dans le CRM de la slide suivante.",
      "Rappeler la transparence et le respect des règles de protection des données (loi 09-08 au Maroc).",
    ],
    transition: "Un lead collecté doit être géré. C’est le rôle du CRM.",
  },
  {
    duration: "≈ 7 min",
    points: [
      "Montrer le lead créé à la slide précédente dans la colonne « Nouveau lead ».",
      "Glisser-déposer une carte, ouvrir une fiche, ajouter une tâche, marquer gagné ou perdu.",
      "Différence clé : un contact = un nom et un téléphone ; une opportunité = une étape, une valeur, un historique et une prochaine action.",
      "Les pastilles rouges signalent les leads qui demandent une action.",
    ],
    question: "Combien d’opportunités avez-vous perdues simplement par oubli de relance ?",
    transition: "Le CRM organise ; le suivi commercial convertit.",
  },
  {
    duration: "≈ 7 min",
    points: [
      "Séquence illustrative J0 → J14, à adapter au prospect et au cycle de vente.",
      "Comparer les deux leads fictifs : le suivi organisé augmente les chances, sans garantir la vente.",
      "Principes : rapidité, écoute, personnalisation, objections, respect des préférences.",
    ],
    transition: "Avant de chercher plus de prospects, regardons où le système perd ses clients.",
  },
  {
    duration: "≈ 5 min",
    points: [
      "Scénario par défaut : 1 000 visiteurs → 100 leads → 50 qualifiés → 10 clients → 50 000 DH.",
      "Bouger un curseur à la fois pour montrer où se trouve le levier le plus fort.",
      "Estimations fictives : hors autres coûts d’acquisition et charges opérationnelles.",
      "Basculer sur « Le système complet » pour conclure sur la machine d’acquisition.",
    ],
    question: "Quel indicateur de votre propre tunnel connaissez-vous réellement aujourd’hui ?",
    transition: "Maintenant, à vous de construire votre propre système.",
  },
  {
    duration: "≈ 4 min + questions",
    points: [
      "Faire cocher la checklist en direct avec la salle.",
      "Lire la phrase de conclusion lentement.",
      "Ouvrir les questions-réponses.",
      "Ne pas oublier : distribuer les ebooks aux participants.",
      "Remercier le CDD Tanger Victoire et l’Hôtel El Minzah.",
    ],
    transition: "Dernière slide : le QR code pour récupérer les ebooks gratuits.",
  },
];

const BASE_KEYS = [
  "intro", "difficulte", "systeme", "client-ideal", "transformation", "offre", "application", "packaging",
  "ou-presenter", "landing", "attention", "contenu", "publicite", "tunnel", "tunnels", "leads", "crm",
  "suivi", "simulation", "conclusion",
];

const NEW_NOTES: Record<string, SlideNote> = {
  "feuille-de-route": {
    duration: "≈ 3 min · Avant la masterclass",
    points: [
      "Présenter la feuille de route du Cercle d’Affaires CDD Tanger Victoire pour décembre 2026 – janvier 2027.",
      "Programme prévisionnel : les intervenants sont pressentis, les dates restent à confirmer. Garder le suspense sur l’invité surprise.",
      "Les événements nationaux et internationaux sont des opportunités pour les membres, pas des participations confirmées.",
      "Dates vérifiées sur les sites officiels (nov. 2026) ; MOTTEX : dates à confirmer.",
    ],
    transition: "Place maintenant à la masterclass du jour : construire un système d’acquisition client durable.",
  },
  "attention-qualifiee": {
    duration: "≈ 3 min",
    points: [
      "Comparer les deux foules : beaucoup de vues hors cible à gauche, moins de vues mais des prospects pertinents à droite.",
      "Les chiffres sont fictifs : l’idée est la proportion de personnes réellement concernées par l’offre.",
      "Un dirigeant n’a pas besoin d’être célèbre : il a besoin d’être connu de son marché.",
    ],
    question: "Préférez-vous 100 000 vues ou 50 dirigeants de votre cible qui vous connaissent vraiment ?",
    transition: "Pour toucher ces bonnes personnes, plusieurs canaux existent.",
  },
  canaux: {
    duration: "≈ 4 min",
    points: [
      "Présenter les 6 canaux : contenu organique, publicité, SEO & Google Maps, networking, prospection directe, recommandations.",
      "Le risque : dépendre d’un seul canal (souvent les recommandations).",
      "Quel que soit le canal, les opportunités arrivent au même endroit : le tunnel puis le CRM.",
      "Le CDD lui-même est un excellent canal de networking.",
    ],
    question: "Combien de canaux utilisez-vous réellement aujourd’hui ?",
    transition: "Zoom sur les deux premiers canaux : le contenu organique, puis la publicité.",
  },
  maturite: {
    duration: "≈ 3 min · Bloc Conversion (30 min)",
    points: [
      "Froid : il ne vous connaît pas → éduquer. Tiède : il s’intéresse → rassurer. Chaud : il cherche → convertir.",
      "Erreur fréquente : proposer un rendez-vous à un prospect froid.",
      "Les couleurs bleu / orange / rouge représentent uniquement la température d’achat.",
    ],
    question: "Quelle proportion de votre audience est froide, tiède ou chaude ?",
    transition: "Pour faire passer un prospect de froid à chaud, il faut construire la confiance.",
  },
  confiance: {
    duration: "≈ 4 min",
    points: [
      "Le pont se construit pilier par pilier : expertise, preuve sociale, études de cas, transparence, réassurance.",
      "Les témoignages doivent être authentiques et utilisés avec l’accord des clients.",
      "Plus le ticket est élevé, plus le client a besoin de garanties avant de décider.",
      "Bouton « Reconstruire » pour rejouer l’animation du pont.",
    ],
    question: "Quel pilier de confiance manque le plus dans votre communication ?",
    transition: "Le tunnel de vente organise ce passage de la confiance vers la décision.",
  },
  ebooks: {
    duration: "≈ 2 min · fin de session",
    points: [
      "Inviter la salle à sortir son téléphone et à scanner le QR code.",
      "Le lien mène directement à la Classroom ClickNow Academy sur Skool, où se trouvent les ebooks gratuits.",
      "Laisser la slide affichée pendant les échanges informels de fin de session.",
    ],
    transition: "Merci à tous — bonne continuation !",
  },
  blocages: {
    duration: "≈ 4 min · Bloc Diagnostic, simulation & Q/R (12 min)",
    points: [
      "Exemple fictif : 1 000 visiteurs → 100 leads → 50 qualifiés → 25 rendez-vous → 5 clients.",
      "Cliquer sur chaque étape pour montrer les causes possibles et les actions.",
      "Message clé : ne pas augmenter le budget publicitaire tant qu’une étape fuit fortement.",
      "Ce n’est pas une simulation financière : c’est un outil de diagnostic.",
    ],
    question: "À quelle étape votre propre système perd-il le plus de prospects ?",
    transition: "Une fois les blocages identifiés, on peut mesurer et piloter l’ensemble du système.",
  },
};

export const NOTES_BY_KEY: Record<string, SlideNote> = {
  ...Object.fromEntries(BASE_KEYS.map((k, i) => [k, BASE_NOTES[i]])),
  ...NEW_NOTES,
};
