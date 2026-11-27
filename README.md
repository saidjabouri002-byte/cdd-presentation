# Masterclass — Système d’acquisition client durable (CDD Tanger Victoire)

Présentation web interactive de 27 slides (slide 1 : feuille de route du Cercle d’Affaires) (Next.js 15, TypeScript, Tailwind CSS 4, Motion, Recharts, Lucide).

## Lancer
- **Double-clic** sur `Lancer la présentation.command` → ouvre http://localhost:3200 (version optimisée).
- Ou en ligne de commande : `npm run dev` (développement) / `npm run build && npm start` (production).
- Déploiement : importer le dossier dans Vercel (aucune configuration nécessaire).

## Raccourcis
| Touche | Action |
|---|---|
| → ↓ Espace / molette / swipe | Suivant (ou étape suivante en mode révélation) |
| ← ↑ | Précédent |
| Début / Fin | Première / dernière slide |
| F / Échap | Plein écran / quitter |
| O | Vue d’ensemble |
| R | Rejouer l’animation |
| P | Révélation progressive on/off |
| N | Notes du présentateur |

La barre présentateur apparaît en bas au mouvement de la souris (chronomètre : clic = pause, double-clic = remise à zéro).
Chaque slide a une adresse directe : `/#07`, `/#17`…

## Contenu
- Slides : `src/slides/SlideXX.tsx` — liste et nombre d’étapes : `src/slides/index.ts`
- Notes présentateur : `src/content/notes.ts`
- Démos interactives : `src/components/demos/` (CRM, simulateurs, formulaire de lead…)
- Données fictives du CRM : `src/lib/leads.ts`

Toutes les données des démonstrations sont fictives et restent dans la page (aucun envoi).
