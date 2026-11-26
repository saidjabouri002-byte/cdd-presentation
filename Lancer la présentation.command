#!/bin/bash
# Double-cliquez sur ce fichier pour lancer la présentation (mode production, fluide).
cd "$(dirname "$0")"
if [ ! -d node_modules ]; then
  echo "Installation des dépendances (première fois uniquement)…"
  npm install
fi
echo "Préparation de la présentation…"
npm run build && (sleep 2; open "http://localhost:3200") &
npm run start -- -p 3200
