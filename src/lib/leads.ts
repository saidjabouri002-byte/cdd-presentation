export type StageId =
  | "nouveau"
  | "contact"
  | "qualifie"
  | "rdv"
  | "proposition"
  | "negociation"
  | "gagne";

export const STAGES: { id: StageId; label: string; short: string }[] = [
  { id: "nouveau", label: "Nouveau lead", short: "Nouveau" },
  { id: "contact", label: "Contact établi", short: "Contact" },
  { id: "qualifie", label: "Prospect qualifié", short: "Qualifié" },
  { id: "rdv", label: "Rendez-vous planifié", short: "RDV" },
  { id: "proposition", label: "Proposition envoyée", short: "Proposition" },
  { id: "negociation", label: "Négociation", short: "Négociation" },
  { id: "gagne", label: "Client gagné", short: "Gagné" },
];

export type HistoryItem = {
  when: string;
  type: "whatsapp" | "appel" | "email" | "rdv" | "note" | "formulaire";
  text: string;
};

export type Task = { id: string; text: string; done: boolean };

export type Lead = {
  id: string;
  name: string;
  company: string;
  sector: string;
  phone: string;
  need: string;
  value: number;
  stage: StageId;
  status: "open" | "won" | "lost";
  source: string;
  lastContact: string;
  attention?: string;
  isNew?: boolean;
  history: HistoryItem[];
  tasks: Task[];
};

export const NEEDS = [
  "Attirer plus de clients",
  "Créer une landing page",
  "Structurer mon offre",
  "Lancer des publicités",
  "Mettre en place un CRM",
  "Organiser mon suivi commercial",
];

/** Données 100 % fictives, utilisées uniquement pour la démonstration. */
export const INITIAL_LEADS: Lead[] = [
  {
    id: "l1",
    name: "Dr Salma Bennani",
    company: "Cabinet dentaire Bennani",
    sector: "Cabinet dentaire",
    phone: "06 •• •• •• 12",
    need: "Attirer plus de clients",
    value: 18000,
    stage: "nouveau",
    status: "open",
    source: "Publicité Meta",
    lastContact: "Aujourd’hui",
    history: [{ when: "Aujourd’hui, 09:12", type: "formulaire", text: "Demande de diagnostic via la landing page." }],
    tasks: [{ id: "t1", text: "Appeler avant 12h", done: false }],
  },
  {
    id: "l2",
    name: "Mehdi Lahlou",
    company: "Lahlou Import-Export",
    sector: "Transitaire",
    phone: "06 •• •• •• 48",
    need: "Lancer des publicités",
    value: 15000,
    stage: "nouveau",
    status: "open",
    source: "Google Ads",
    lastContact: "Hier",
    attention: "Pas encore recontacté",
    history: [{ when: "Hier, 17:40", type: "formulaire", text: "Demande de devis envoyée depuis Google." }],
    tasks: [],
  },
  {
    id: "l3",
    name: "Karim Tazi",
    company: "Tazi Transit & Logistique",
    sector: "Transitaire",
    phone: "06 •• •• •• 27",
    need: "Créer une landing page",
    value: 35000,
    stage: "contact",
    status: "open",
    source: "Recommandation",
    lastContact: "Il y a 5 jours",
    attention: "Sans réponse depuis 5 jours",
    history: [
      { when: "Il y a 6 jours", type: "whatsapp", text: "Premier message : besoin d’une page pour son offre de dédouanement." },
      { when: "Il y a 5 jours", type: "appel", text: "Appel de découverte de 10 min, rappel convenu." },
    ],
    tasks: [{ id: "t2", text: "Relancer par WhatsApp", done: false }],
  },
  {
    id: "l4",
    name: "Nadia Alaoui",
    company: "Alaoui Architecture",
    sector: "Architecte",
    phone: "06 •• •• •• 03",
    need: "Structurer mon offre",
    value: 24000,
    stage: "qualifie",
    status: "open",
    source: "Contenu LinkedIn",
    lastContact: "Il y a 2 jours",
    history: [
      { when: "Il y a 4 jours", type: "formulaire", text: "A téléchargé le guide « 5 étapes pour structurer son offre »." },
      { when: "Il y a 2 jours", type: "appel", text: "Qualifiée : budget validé, décision sous 1 mois." },
    ],
    tasks: [],
  },
  {
    id: "l5",
    name: "Omar Chraibi",
    company: "Chraibi Expertise Comptable",
    sector: "Cabinet comptable",
    phone: "06 •• •• •• 91",
    need: "Attirer plus de clients",
    value: 42000,
    stage: "rdv",
    status: "open",
    source: "Recommandation",
    lastContact: "Hier",
    history: [
      { when: "Il y a 3 jours", type: "whatsapp", text: "Échange sur ses objectifs de croissance." },
      { when: "Hier", type: "rdv", text: "Rendez-vous diagnostic fixé jeudi à 10h." },
    ],
    tasks: [{ id: "t3", text: "Préparer l’audit avant le RDV", done: false }],
  },
  {
    id: "l6",
    name: "Leila Mansouri",
    company: "Mansouri Conseil RH",
    sector: "Cabinet de conseil",
    phone: "06 •• •• •• 66",
    need: "Organiser mon suivi commercial",
    value: 28000,
    stage: "proposition",
    status: "open",
    source: "Événement CDD",
    lastContact: "Il y a 7 jours",
    attention: "Relance prévue aujourd’hui",
    history: [
      { when: "Il y a 12 jours", type: "rdv", text: "Rendez-vous de découverte au cabinet." },
      { when: "Il y a 7 jours", type: "email", text: "Proposition commerciale envoyée." },
    ],
    tasks: [{ id: "t4", text: "Relancer sur la proposition", done: false }],
  },
  {
    id: "l7",
    name: "Hamza Idrissi",
    company: "Idrissi Services B2B",
    sector: "Services B2B",
    phone: "06 •• •• •• 35",
    need: "Mettre en place un CRM",
    value: 60000,
    stage: "negociation",
    status: "open",
    source: "Publicité Meta",
    lastContact: "Aujourd’hui",
    history: [
      { when: "Il y a 9 jours", type: "rdv", text: "Présentation de la solution à l’équipe de direction." },
      { when: "Aujourd’hui", type: "appel", text: "Discussion sur le calendrier de démarrage." },
    ],
    tasks: [],
  },
  {
    id: "l8",
    name: "Sofia Berrada",
    company: "Clinique dentaire du Détroit",
    sector: "Cabinet dentaire",
    phone: "06 •• •• •• 72",
    need: "Créer une landing page",
    value: 30000,
    stage: "gagne",
    status: "won",
    source: "Google Ads",
    lastContact: "Il y a 3 jours",
    history: [
      { when: "Il y a 3 semaines", type: "formulaire", text: "Réservation d’un diagnostic." },
      { when: "Il y a 3 jours", type: "email", text: "Contrat signé. Lancement prévu lundi." },
    ],
    tasks: [],
  },
];

export const formatNumber = (n: number) =>
  String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

export const formatDH = (n: number) => `${formatNumber(n)} DH`;
