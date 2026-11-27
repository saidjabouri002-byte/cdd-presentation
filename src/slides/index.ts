import type { ComponentType } from "react";
import Slide01 from "./Slide01";
import Slide02 from "./Slide02";
import Slide03 from "./Slide03";
import Slide04 from "./Slide04";
import Slide05 from "./Slide05";
import Slide06 from "./Slide06";
import Slide07 from "./Slide07";
import Slide08 from "./Slide08";
import Slide09 from "./Slide09";
import Slide10 from "./Slide10";
import Slide11 from "./Slide11";
import Slide12 from "./Slide12";
import Slide13 from "./Slide13";
import Slide14 from "./Slide14";
import Slide15 from "./Slide15";
import Slide16 from "./Slide16";
import Slide17 from "./Slide17";
import Slide18 from "./Slide18";
import Slide19 from "./Slide19";
import Slide20 from "./Slide20";
import SlideQualifiedAttention from "./SlideQualifiedAttention";
import SlideChannels from "./SlideChannels";
import SlideMaturity from "./SlideMaturity";
import SlideTrust from "./SlideTrust";
import SlideLeaks from "./SlideLeaks";
import SlideEbooks from "./SlideEbooks";
import SlideRoadmap from "./SlideRoadmap";

export type SlideDef = {
  /** stable identifier — the displayed number is the slide's position in this list */
  key: string;
  id: number;
  title: string;
  /** number of progressive-reveal steps (0 = everything visible at once) */
  steps: number;
  Component: ComponentType;
};

export const SLIDES: SlideDef[] = [
  { key: "feuille-de-route", id: 27, title: "Feuille de route — Décembre 2026 – Janvier 2027", steps: 0, Component: SlideRoadmap },
  { key: "intro", id: 1, title: "Comment construire un système d’acquisition client durable ?", steps: 0, Component: Slide01 },
  { key: "difficulte", id: 2, title: "Pourquoi l’acquisition client est-elle si difficile ?", steps: 3, Component: Slide02 },
  { key: "systeme", id: 3, title: "Passer du hasard à un système", steps: 3, Component: Slide03 },
  { key: "client-ideal", id: 4, title: "Les fondations : votre client idéal", steps: 5, Component: Slide04 },
  { key: "transformation", id: 5, title: "Comprendre le problème et la transformation", steps: 3, Component: Slide05 },
  { key: "offre", id: 6, title: "Construire une offre attractive", steps: 2, Component: Slide06 },
  { key: "application", id: 7, title: "Application : transformer un service en offre", steps: 2, Component: Slide07 },
  { key: "packaging", id: 8, title: "Le packaging de l’offre", steps: 6, Component: Slide08 },
  { key: "ou-presenter", id: 9, title: "Où présenter votre offre ?", steps: 3, Component: Slide09 },
  { key: "landing", id: 10, title: "L’anatomie d’une landing page qui convertit", steps: 0, Component: Slide10 },
  { key: "attention", id: 11, title: "L’attention : le point de départ de toute acquisition", steps: 6, Component: Slide11 },
  { key: "attention-qualifiee", id: 21, title: "L’attention qualifiée : la qualité avant la quantité", steps: 3, Component: SlideQualifiedAttention },
  { key: "canaux", id: 22, title: "Les 6 canaux d’acquisition client", steps: 4, Component: SlideChannels },
  { key: "contenu", id: 12, title: "Attirer des clients grâce au contenu organique", steps: 5, Component: Slide12 },
  { key: "publicite", id: 13, title: "Accélérer l’acquisition avec la publicité", steps: 4, Component: Slide13 },
  { key: "maturite", id: 23, title: "Tous vos prospects ne sont pas prêts à acheter", steps: 4, Component: SlideMaturity },
  { key: "confiance", id: 24, title: "Construire la confiance avant de vendre", steps: 6, Component: SlideTrust },
  { key: "tunnel", id: 14, title: "Le tunnel de vente", steps: 4, Component: Slide14 },
  { key: "tunnels", id: 15, title: "Trois tunnels adaptés aux entreprises de services", steps: 3, Component: Slide15 },
  { key: "leads", id: 16, title: "La collecte de leads", steps: 3, Component: Slide16 },
  { key: "crm", id: 17, title: "CRM : centraliser vos opportunités commerciales", steps: 0, Component: Slide17 },
  { key: "suivi", id: 18, title: "Le suivi commercial et la conversion", steps: 4, Component: Slide18 },
  { key: "blocages", id: 25, title: "Où perdez-vous vos clients ?", steps: 3, Component: SlideLeaks },
  { key: "simulation", id: 19, title: "Mesurer et construire son système complet", steps: 2, Component: Slide19 },
  { key: "conclusion", id: 20, title: "Questions, réponses & plan d’action", steps: 2, Component: Slide20 },
  { key: "ebooks", id: 26, title: "Vos ebooks gratuits sur Skool", steps: 2, Component: SlideEbooks },
];
