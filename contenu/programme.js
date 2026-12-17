/*
  PROGRAMME DU SITE : la liste des matières et de leurs chapitres.

  Pour ajouter un chapitre :
    1. copier contenu/maths/fonctions-affines.js sous un nouveau nom,
       changer son "id" et son contenu ;
    2. ajouter son id dans la liste "chapitres" de sa matière ci-dessous ;
    3. ajouter une ligne <script src="contenu/...?v=N"></script> dans index.html
       (et augmenter le ?v= de toutes les lignes à chaque mise à jour, pour que
       les navigateurs des élèves rechargent bien les nouveaux fichiers).

  Pour ajouter une matière : ajouter un bloc dans "matieres"
  (tant que "chapitres" est vide, la matière s'affiche « bientôt »).

  "trimestre" (1, 2 ou 3) dans chaque chapitre dit dans quelle évaluation
  trimestrielle ses questions tombent.
*/
window.REVISION = {
  matieres: [
    { id: "maths", nom: "Maths", resume: "Fonctions, nombres, géométrie, stats.", chapitres: ["nombres-reels", "arithmetique", "puissances-racines", "calcul-litteral", "equations-inequations", "generalites-fonctions", "fonctions-affines"] },
    { id: "francais", nom: "Français", resume: "Poésie, roman, théâtre, méthode du commentaire.", chapitres: [] },
    { id: "histoire-geo", nom: "Histoire-géo", resume: "Méditerranée antique, Renaissance, Révolution…", chapitres: [] },
    { id: "physique-chimie", nom: "Physique-chimie", resume: "Corps purs, mélanges, mouvements, signaux.", chapitres: [] },
    { id: "svt", nom: "SVT", resume: "Cellule, ADN, biodiversité, sols.", chapitres: [] },
    { id: "ses", nom: "SES", resume: "Production, marchés, socialisation.", chapitres: [] },
    { id: "anglais", nom: "Anglais", resume: "Grammaire utile et vocabulaire par thème.", chapitres: [] }
  ],
  chapitres: {},
  ajouterChapitre: function (c) { this.chapitres[c.matiere + "-" + c.id] = c; }
};
