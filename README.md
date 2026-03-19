# 🔐 Securit — Vue.js

> Portage du projet Securit vers une architecture fullstack · Backend Express + Frontend Vue.js

---

## 📖 Présentation

**Securit — Vue.js** est le portage du projet [Securit](https://github.com/cbo31/Securit) vers une architecture **fullstack découplée**. L'application backend purement rendue côté serveur (EJS) a été migrée vers une séparation claire :

- **Backend** : API REST en Node.js / Express (reprise de Securit)
- **Frontend** : Interface utilisateur en Vue.js, communiquant avec l'API

Langages : Vue 51.6% · JavaScript 40.2% · CSS 4.7% · TypeScript 1.8% · HTML 1.7%

---

## 🗂️ Structure du projet

```
Securit---Vue.js/
├── backend/        # API Express — authentification, BDD, emails
├── frontend/       # Application Vue.js — interface utilisateur
└── .gitignore
```

---

## 🛠️ Stack technique

| Couche | Technologie |
|--------|-------------|
| **Frontend** | Vue.js 3, CSS, HTML |
| **Backend** | Node.js / Express |
| **Auth** | JWT + bcryptjs |
| **BDD** | Prisma + PostgreSQL |
| **Emails** | Nodemailer |
| **Variables d'env** | dotenv |

> Le backend reprend la stack du projet [Securit](https://github.com/cbo31/Securit) — voir ce repo pour le détail des dépendances.

---

## 🚀 Installation & lancement

### Prérequis

- Node.js ≥ 14
- npm ≥ 6
- PostgreSQL (base de données configurée)

### Backend

```bash
cd backend
npm install
```

Créer un fichier `.env` dans `backend/` :

```env
DATABASE_URL="postgresql://user:password@localhost:5432/securit"
JWT_SECRET="votre_secret_jwt"
MAIL_USER="votre@email.com"
MAIL_PASS="votre_mot_de_passe"
```

Initialiser la base de données :

```bash
npx prisma migrate dev
```

Démarrer le serveur :

```bash
node app.js
```

Le serveur démarre sur `http://localhost:3000` (ou le port configuré).

### Frontend

```bash
cd frontend
npm install
npm run dev
```

L'application Vue.js est accessible sur `http://localhost:5173`.

---

## ⚙️ Fonctionnalités

Héritées du projet Securit et exposées via API REST :

- **Inscription / Connexion** sécurisée avec JWT
- **Hachage des mots de passe** (bcryptjs)
- **Vérification des utilisateurs** en base de données
- **Envoi d'e-mails** transactionnels (Nodemailer)
- **Génération de codes** de vérification (OTP)
- **Interface Vue.js** découplée du backend

---

## 🔗 Projet parent

Ce repo est la suite directe de **[Securit](https://github.com/cbo31/Securit)**, le projet backend original avec rendu EJS côté serveur. La migration vers Vue.js constitue l'étape d'apprentissage de l'architecture fullstack découplée.

---

## 📝 Notes

- Projet réalisé dans le cadre de la formation **DU Fullstack à l'ENSEEIHT**.
- Le frontend communique avec le backend via des appels API REST (fetch / axios).
