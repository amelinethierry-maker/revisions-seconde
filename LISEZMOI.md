# Révisions Seconde : mode d'emploi

Un site 100 % statique (HTML, CSS, JavaScript), sans base de données ni serveur.
La progression de chaque élève est enregistrée dans son propre navigateur.
Aucune donnée personnelle n'est collectée.

## Tester sur ton ordinateur

Double-clique sur `index.html` : le site s'ouvre dans le navigateur, rien à installer.

## Mettre le site en ligne gratuitement

### Option 1 : Netlify Drop (le plus simple, 2 minutes)

1. Va sur https://app.netlify.com/drop
2. Crée un compte gratuit (avec ton e-mail ou un compte GitHub) pour que le site reste en ligne.
3. Glisse-dépose **le dossier `site`** (celui qui contient `index.html`) dans la zone indiquée.
4. Netlify te donne une adresse du type `quelque-chose.netlify.app`. Tu peux la renommer dans
   *Site configuration > Change site name* (ex. `revisions-seconde.netlify.app`).
5. Pour une mise à jour : onglet *Deploys*, puis glisser-déposer à nouveau le dossier.

### Option 2 : GitHub Pages (idéal si le projet grandit)

1. Crée un compte sur https://github.com puis un dépôt **public** (ex. `revisions-seconde`).
2. Dans le dépôt : *Add file > Upload files*, glisse le **contenu** du dossier `site`
   (index.html doit être à la racine), puis *Commit changes*.
3. *Settings > Pages* : dans *Source*, choisis *Deploy from a branch*, branche `main`, dossier `/ (root)`, *Save*.
4. Une à deux minutes plus tard, le site est sur `https://ton-pseudo.github.io/revisions-seconde/`.
5. Pour une mise à jour : re-téléverse les fichiers modifiés, le site se met à jour tout seul.

### Option 3 : Cloudflare Pages

1. Compte gratuit sur https://dash.cloudflare.com
2. *Workers & Pages > Create > Pages > Upload assets*, donne un nom au projet, glisse le dossier `site`.
3. Adresse obtenue : `nom-du-projet.pages.dev`.

Un nom de domaine à toi (ex. `revisions-seconde.fr`, environ 10 €/an) peut être relié plus tard à n'importe laquelle de ces trois options.

## Ajouter du contenu

- **Un chapitre** : copie `contenu/maths/fonctions-affines.js`, change `id`, `titre`, `trimestre`,
  les sections et les questions. Ajoute son id dans `contenu/programme.js` (liste `chapitres`
  de la matière), puis une ligne `<script src="contenu/…"></script>` dans `index.html`.
- **Une matière** : elle existe déjà dans `contenu/programme.js` ; elle passe de « Bientôt » à
  active dès qu'un chapitre lui est rattaché (créer un dossier `contenu/francais/`, etc.).
- **Évaluations trimestrielles** : automatiques. Chaque chapitre indique son trimestre (1, 2 ou 3).
  L'évaluation tire 10 questions au hasard dans les quiz et la « banque » des chapitres de ce trimestre,
  et donne une note sur 20 avec corrigé.

## Limites à connaître

- La progression est liée à l'appareil et au navigateur (téléphone et ordinateur ne se synchronisent pas).
  Pour des comptes élèves, on pourra plus tard brancher un service gratuit comme Supabase ou Firebase.
- Vider les données du navigateur efface la progression.
