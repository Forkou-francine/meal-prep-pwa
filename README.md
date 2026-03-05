# 🌸 Meal Prep Tracker — PWA

Application de suivi meal prep hebdomadaire avec macros, liste de courses et programme alimentaire.

## 🚀 Déploiement rapide (10 min)

### Prérequis

1. **Installer Node.js** : Télécharge et installe depuis [nodejs.org](https://nodejs.org/) (version LTS recommandée)
2. **Créer un compte Vercel** : Inscris-toi gratuitement sur [vercel.com](https://vercel.com) avec ton compte GitHub

### Étape 1 — Préparer le projet

Ouvre un terminal (PowerShell ou cmd) et navigue vers le dossier du projet :

```bash
cd chemin/vers/meal-prep-pwa
npm install
```

### Étape 2 — Tester en local

```bash
npm run dev
```

Ouvre http://localhost:5173 dans ton navigateur pour vérifier que tout fonctionne.

### Étape 3 — Déployer sur Vercel (Option A : CLI)

```bash
npm install -g vercel
vercel login
vercel
```

Suis les instructions, Vercel détectera automatiquement Vite et configurera le build.
Tu obtiendras une URL du type : `https://meal-prep-pwa-xxx.vercel.app`

### Étape 3 — Déployer sur Vercel (Option B : GitHub)

1. Crée un repository GitHub et pousse le code :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TON-USERNAME/meal-prep-pwa.git
   git push -u origin main
   ```

2. Va sur [vercel.com/new](https://vercel.com/new)
3. Importe ton repository GitHub
4. Clique **Deploy** — c'est tout !

### Étape 4 — Installer sur iPhone

1. Ouvre **Safari** sur ton iPhone (ça ne marche qu'avec Safari !)
2. Va sur l'URL Vercel de ton app
3. Tape l'icône **Partager** (↑) en bas de l'écran
4. Choisis **Sur l'écran d'accueil**
5. Donne un nom (ex: "Meal Prep") et tape **Ajouter**

✨ L'app apparaît sur ton écran d'accueil avec son icône, s'ouvre en plein écran, et fonctionne même hors connexion !

## 📱 Fonctionnalités

- **Programme** : 7 jours de repas avec macros détaillées, coche tes repas au fur et à mesure
- **Macros** : Cercles de progression, détail par jour, objectifs vs réel
- **Courses** : Liste de courses interactive avec checkboxes par catégorie
- **Persistance** : Tes données sont sauvegardées localement sur ton téléphone
- **Reset auto** : Les données se réinitialisent automatiquement chaque lundi
- **Hors-ligne** : Fonctionne sans connexion internet grâce au Service Worker

## 🎨 Personnalisation

Pour modifier les repas, ouvre `src/App.jsx` et édite l'objet `MEALS`. Chaque jour contient :
- `color` : couleur d'accent du jour
- `bg` : couleur de fond
- `repas1` / `repas2` : détails de chaque repas (nom, description, macros, prep tips)

## 📂 Structure

```
meal-prep-pwa/
├── index.html          ← Point d'entrée HTML
├── package.json        ← Dépendances
├── vite.config.js      ← Config Vite + PWA
├── public/
│   ├── favicon.svg     ← Favicon
│   ├── icon-192.png    ← Icône PWA 192x192
│   ├── icon-512.png    ← Icône PWA 512x512
│   └── apple-touch-icon.png ← Icône iOS
└── src/
    ├── main.jsx        ← Point d'entrée React
    ├── index.css       ← Styles globaux
    └── App.jsx         ← Application complète
```
