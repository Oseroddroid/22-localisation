# Fiches de révision — Projet 22 : Service de localisation

## Fiche 1 — Architecture

```mermaid
flowchart LR
  N[Navigateur] -->|fetch JSON| E[Express port 6022]
  E --> R[itemRoutes.js]
  R --> C[itemController.js]
  C --> D[(data/items.json)]
```

## Fiche 2 — Vocabulaire

| Terme | Définition courte |
|---|---|
| Middleware | Fonction qui traite la requête avant le contrôleur (cors, express.json, erreurs). |
| Contrôleur | Fonction qui applique la logique métier et renvoie une réponse. |
| Route | Association URL + méthode HTTP + contrôleur. |
| Seed | Jeu de données de démonstration créé au premier lancement. |
| CRUD | Create, Read, Update, Delete : les 4 opérations de base. |

## Fiche 3 — Les 4 routes

| Méthode | URL | Rôle | Réponse |
|---|---|---|---|
| GET | `/api/localisation` | Lister / rechercher | 200 + JSON |
| POST | `/api/localisation` | Créer | 201 + JSON |
| PUT | `/api/localisation/:id` | Modifier | 200 + JSON |
| DELETE | `/api/localisation/:id` | Supprimer | 204 |

## Fiche 4 — Champs

`nom`, `adresse`, `latitude`, `longitude`

## Fiche 5 — Erreurs

| Code | Signification |
|---|---|
| 400 | Champ manquant ou invalide (`ValidationError`). |
| 404 | Identifiant introuvable. |
| 500 | Erreur serveur inattendue (affichée dans la console). |
