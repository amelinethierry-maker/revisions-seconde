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

/*
  OUTILS POUR ÉCRIRE LES COURS (utilisables dans n'importe quel chapitre)

  REVISION.verif(question, [choix...], numéroBonneRéponse, explication)
    → une petite question « Vérifie que tu suis » au milieu du cours,
      corrigée dès qu'on clique (elle ne compte pas dans la note).

  REVISION.droite({ min, max, intervalle, points, distance })
    → une droite graduée dessinée, par exemple :
      intervalle: { a: 2, b: 5, fa: true, fb: false }   // [2 ; 5[ (fa/fb : borne incluse ?)
      intervalle: { a: 2, infD: true, fa: true }        // [2 ; +∞[ (infG pour −∞)
      points: [{ x: -3, txt: "A" }]
      distance: { a: -3, b: 4, txt: "7" }               // accolade au-dessus avec la distance
*/
REVISION.verif = function (q, choix, bonne, explication) {
  return `<div class="check"><b>Vérifie que tu suis</b><p>${q}</p><div class="choix">${choix.map((c, i) => `<button type="button" data-ok="${i === bonne ? 1 : 0}">${c}</button>`).join("")}</div><p class="rep" hidden>${explication}</p></div>`;
};
REVISION.droite = function (o) {
  const W = 340, g = 22, y = 52, min = o.min, max = o.max;
  const X = v => g + (v - min) * (W - 2 * g) / (max - min);
  const f = n => String(n).replace(".", ",").replace("-", "−");
  let s = `<line x1="6" y1="${y}" x2="${W - 6}" y2="${y}" stroke="var(--soft)" stroke-width="2"/><path d="M${W - 12} ${y - 5} L${W - 4} ${y} L${W - 12} ${y + 5}" fill="none" stroke="var(--soft)" stroke-width="2"/>`;
  for (let v = Math.ceil(min); v <= max; v++) s += `<line x1="${X(v)}" y1="${y - 5}" x2="${X(v)}" y2="${y + 5}" stroke="var(--soft)" stroke-width="1.5"/><text x="${X(v)}" y="${y + 22}" text-anchor="middle" font-size="13" fill="var(--ink)">${f(v)}</text>`;
  const I = o.intervalle;
  if (I) {
    const xa = I.infG ? 8 : X(I.a), xb = I.infD ? W - 8 : X(I.b);
    s += `<line x1="${xa}" y1="${y}" x2="${xb}" y2="${y}" stroke="var(--acc)" stroke-width="7" stroke-linecap="${I.infG || I.infD ? "butt" : "round"}"/>`;
    const bout = (x, plein) => `<circle cx="${x}" cy="${y}" r="7" fill="${plein ? "var(--acc)" : "var(--bg)"}" stroke="var(--acc)" stroke-width="3"/>`;
    if (!I.infG) s += bout(X(I.a), I.fa);
    if (!I.infD) s += bout(X(I.b), I.fb);
  }
  (o.points || []).forEach(p => { s += `<circle cx="${X(p.x)}" cy="${y}" r="6" fill="var(--pen)"/>` + (p.txt ? `<text x="${X(p.x)}" y="${y - 12}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--pen)">${p.txt}</text>` : ""); });
  const D = o.distance;
  if (D) s += `<path d="M${X(D.a)} ${y - 14} V${y - 24} H${X(D.b)} V${y - 14}" fill="none" stroke="var(--pen)" stroke-width="2"/><text x="${(X(D.a) + X(D.b)) / 2}" y="${y - 30}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--pen)">${D.txt}</text>`;
  return `<svg class="droite" viewBox="0 0 ${W} 84" role="img" aria-label="${o.label || "Droite graduée"}">${s}</svg>`;
};
