// Données de démonstration : 5 éléments créés au premier lancement.
import { writeItems } from '../config/db.js';

const donnees = [
  {
    nom: "Point A",
    adresse: "12 rue des Écoles",
    latitude: 48.8566,
    longitude: 2.3522
  },
  {
    nom: "Point B",
    adresse: "8 avenue Victor",
    latitude: 48.8606,
    longitude: 2.3376
  },
  {
    nom: "Point C",
    adresse: "3 boulevard Nord",
    latitude: 48.8632,
    longitude: 2.3481
  },
  {
    nom: "Point D",
    adresse: "21 rue du Parc",
    latitude: 48.8505,
    longitude: 2.3591
  },
  {
    nom: "Point E",
    adresse: "5 place Centrale",
    latitude: 48.8584,
    longitude: 2.3445
  }
];

export function seed() {
  const items = donnees.map((d, i) => ({
    _id: 'seed' + String(i + 1).padStart(21, '0'),
    creeLe: new Date().toISOString(),
    ...d
  }));
  writeItems(items);
  console.log('Seed terminé : ' + items.length + ' éléments.');
}

if (process.argv[1] && process.argv[1].endsWith('seed.js')) seed();
