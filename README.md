# gestireactifs-api

API REST de gestion des stocks de réactifs de laboratoire, développée avec Bun, Hono et TypeORM.

## Réalisation

Ce projet a été réalisé par Betul GOKSEN dans le cadre du Master Science des Données (IDMC), dans le cadre du cours de Programmation Web encadré par Alexandre Leroux.

## Prérequis

- [Bun](https://bun.com) v1.3.6+
- [Docker](https://www.docker.com)
- [Bruno](https://www.usebruno.com) pour tester les routes

## Installation

```bash
# Cloner le projet
git clone https://github.com/goksen1u/gestireactifs-api.git
cd gestireactifs-api

# Installer les dépendances
bun install

# Copier le fichier d'environnement
cp .env.example .env

# Démarrer la base de données
docker compose up -d

# Lancer le serveur
bun run dev
```

## Variables d'environnement

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=gestireactifs_user
DB_PASSWORD=gestireactifs_pass
DB_NAME=gestireactifs
PORT=3000
JWT_SECRET=ma_cle_secrete_gestireactifs_2025
```

## Routes

### Publiques

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/reactifs` | Liste tous les réactifs |
| GET | `/api/reactifs/:id` | Récupère un réactif par ID |
| GET | `/api/reactifs/search?libelle=xxx` | Recherche par libellé |
| GET | `/api/reactifs/search?order=ASC` | Tri par référence |
| GET | `/api/stocks` | Liste tous les stocks avec leurs relations |
| GET | `/api/stocks/:id` | Récupère un stock par ID |

### Privées (clé API requise)

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/api/reactifs` | Créer un réactif |
| PUT | `/api/reactifs/:id` | Modifier un réactif |
| DELETE | `/api/reactifs/:id` | Supprimer un réactif |

### Authentification JWT (bonus)

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/api/auth/register` | Créer un compte (mot de passe chiffré bcrypt) |
| POST | `/api/auth/login` | Se connecter, retourne un token JWT (60min) |
| POST | `/api/reactifs/jwt` | Créer un réactif via token JWT |
| PUT | `/api/reactifs/jwt/:id` | Modifier un réactif via token JWT |
| DELETE | `/api/reactifs/jwt/:id` | Supprimer un réactif via token JWT |
| GET | `/api/reactifs/jwt/me` | Lire les réactifs avec restriction selon le rôle |

## Authentification

### Clé API (routes privées)

```
Authorization: Bearer test-api-key-123456
```
ou
```
X-API-Key: test-api-key-123456
```

Clés disponibles en base pour les tests :
- `test-api-key-123456` (active)
- `admin-api-key-789012` (active)
- `inactive-key-000000` (désactivée)

### JWT (routes bonus)

Se connecter via POST /api/auth/login pour obtenir un token, puis :

```
Authorization: Bearer [token]
```

## Structure du projet

```
Gestireactifs-api/
├── src/
│   ├── config/
│   │   └── database.ts          # Connexion TypeORM + initializeDatabase ()
│   ├── entities/
│   │   ├── ApiKey.ts            # Table api_keys
│   │   ├── DimFournisseur.ts    # Table dim_fournisseur
│   │   ├── DimLieuStockage.ts   # Table dim_lieu_stockage
│   │   ├── DimLot.ts            # Table dim_lot
│   │   ├── DimReactif.ts        # Table dim_reactif
│   │   ├── DimTemps.ts          # Table dim_temps
│   │   ├── DimUtilisateur.ts    # Table dim_utilisateur
│   │   ├── FaitsStock.ts        # Table faits_stock (table centrale)
│   │   └── User.ts              # Table users (bonus JWT)
│   ├── handlers/
│   │   ├── AuthHandler.ts       # Gestion register/login (bonus)
│   │   ├── FaitsStockHandler.ts # Gestion des stocks
│   │   └── ReactifHandler.ts    # Gestion des reactifs
│   ├── middlewares/
│   │   ├── authMiddleware.ts    # Verification cle API
│   │   ├── errorHandler.ts      # Gestion globale des erreurs
│   │   ├── jwtMiddleware.ts     # Verification token JWT (bonus)
│   │   └── validators.ts        # Schemas Zod
│   ├── repositories/
│   │   ├── FaitsStockRepository.ts
│   │   ├── ReactifRepository.ts
│   │   └── UserRepository.ts    # (bonus)
│   ├── routes/
│   │   ├── authRoutes.ts        # (bonus)
│   │   ├── reactifRoutes.ts
│   │   └── stockRoutes.ts
│   ├── services/
│   │   ├── AuthService.ts       # (bonus)
│   │   ├── FaitsStockService.ts
│   │   └── ReactifService.ts
│   └── index.ts                 # Point d'entrée
├── bruno-collection/            # Tests Bruno
├── docker-compose.yml
├── export.sql                   # Export de la base de donnees
├── .env.example
└── README.md

```

## Commandes utiles

```bash
# Démarrer la base
docker compose up -d

# Arrêter la base
docker compose down

# Réinitialiser la base (supprime les données)
docker compose down -v && docker compose up -d

# Accéder à MariaDB
docker exec -it gestireactifs-db mariadb -u gestireactifs_user -pgestireactifs_pass gestireactifs
```
