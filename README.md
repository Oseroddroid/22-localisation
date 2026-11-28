# Service de localisation — Projet 22

Application complète écrite en français, inspirée du dépôt [adrianhajdin/project_travel_companion](https://github.com/adrianhajdin/project_travel_companion) mais avec un code original.

## Démarrage

```powershell
cd "C:\Users\hp Zbook 15 G5\Documents\99projet\22-localisation"
node server.js
```

Ouvre `http://localhost:6022`. Les données sont créées automatiquement dans `data/items.json` avec 5 exemples.

## Structure

```text
22-localisation/
├── README.md
├── start.ps1 / status.ps1
├── server.js
├── src/
│   ├── app.js
│   ├── config/db.js
│   ├── models/Item.js
│   ├── controllers/itemController.js
│   ├── routes/itemRoutes.js
│   ├── middleware/errorMiddleware.js
│   └── utils/seed.js
├── public/ (index.html, style.css, app.js)
└── docs/ (GUIDE, FICHES, RECONSTRUCTION, EXAMEN, CORRIGE, ORAL)
```

## API

| Méthode | URL | Action |
|---|---|---|
| GET | `/api/localisation` | Lister (et `?q=` pour chercher) |
| POST | `/api/localisation` | Créer |
| PUT | `/api/localisation/:id` | Modifier |
| DELETE | `/api/localisation/:id` | Supprimer |
| GET | `/api/sante` | Vérification |

## Documentation

Commence par `docs/FICHES.md`, puis `docs/GUIDE.md`. Passe `docs/EXAMEN.md` (noté /40) avant d'ouvrir `docs/CORRIGE.md`.
