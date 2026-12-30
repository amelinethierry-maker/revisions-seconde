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
    { id: "maths", nom: "Maths", resume: "Fonctions, nombres, géométrie, stats.", chapitres: ["nombres-reels", "arithmetique", "puissances-racines", "calcul-litteral", "equations-inequations", "generalites-fonctions", "fonctions-affines", "vecteurs"] },
    { id: "francais", nom: "Français", resume: "Poésie, roman, théâtre, méthode du commentaire.", chapitres: [] },
    { id: "histoire-geo", nom: "Histoire-géo", resume: "Méditerranée antique, Renaissance, Révolution…", chapitres: [] },
    { id: "physique-chimie", nom: "Physique-chimie", resume: "Corps purs, mélanges, mouvements, signaux.", chapitres: [] },
    { id: "svt", nom: "SVT", resume: "Cellule, ADN, SIDA, biodiversité, évolution.", chapitres: ["cellules", "cellule-vegetale", "adn", "sida", "metabolisme", "biodiversite", "evolution", "communication"] },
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

/*
  REVISION.courbe({ xmin, xmax, ymin, ymax, f, morceaux, points, horiz, zone, label })
    → un repère avec la courbe d'une fonction.
      f: x => x * x - 1                         // la fonction à tracer
      morceaux: [{ f, a, b }]                   // à la place de f, pour tracer par morceaux (ex. inverse)
      points: [{ x: 2, y: 3, txt: "A" }]        // points à marquer
      horiz: { y: 3, txt: "y = 3" }             // droite horizontale
      zone: { a: -2, b: 2 }                     // morceau de l'axe des x à surligner
*/
REVISION.courbe = function (o) {
  const W = 320, H = 240, m = 14;
  const X = x => m + (x - o.xmin) * (W - 2 * m) / (o.xmax - o.xmin);
  const Y = y => H - m - (y - o.ymin) * (H - 2 * m) / (o.ymax - o.ymin);
  const f = n => String(Math.round(n * 100) / 100).replace(".", ",").replace("-", "−");
  let s = "";
  for (let x = Math.ceil(o.xmin); x <= o.xmax; x++) s += `<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="var(--grid)"/>`;
  for (let y = Math.ceil(o.ymin); y <= o.ymax; y++) s += `<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="var(--grid)"/>`;
  s += `<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="var(--soft)" stroke-width="1.5"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}" stroke="var(--soft)" stroke-width="1.5"/>`;
  s += `<text x="${X(1)}" y="${Y(0) + 15}" font-size="11" text-anchor="middle" fill="var(--soft)">1</text><text x="${X(0) - 6}" y="${Y(1) + 4}" font-size="11" text-anchor="end" fill="var(--soft)">1</text>`;
  if (o.zone) s += `<line x1="${X(o.zone.a)}" y1="${Y(0)}" x2="${X(o.zone.b)}" y2="${Y(0)}" stroke="var(--acc)" stroke-width="7"/>`;
  const pieces = o.morceaux || [{ f: o.f, a: o.xmin, b: o.xmax }];
  pieces.forEach(p => {
    let d = "", on = false;
    for (let i = 0; i <= 240; i++) {
      const x = p.a + (p.b - p.a) * i / 240, y = p.f(x);
      if (!isFinite(y) || y > o.ymax + 3 || y < o.ymin - 3) { on = false; continue; }
      d += (on ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); on = true;
    }
    s += `<path d="${d}" fill="none" stroke="var(--pen)" stroke-width="3.5" stroke-linejoin="round"/>`;
  });
  if (o.horiz) s += `<line x1="0" y1="${Y(o.horiz.y)}" x2="${W}" y2="${Y(o.horiz.y)}" stroke="var(--acc)" stroke-width="2.5" stroke-dasharray="7 5"/>` + (o.horiz.txt ? `<text x="${W - 6}" y="${Y(o.horiz.y) - 6}" font-size="13" font-weight="700" text-anchor="end" fill="var(--acc)">${o.horiz.txt}</text>` : "");
  (o.points || []).forEach(p => {
    if (p.guide) s += `<path d="M${X(p.x)} ${Y(0)} V${Y(p.y)} H${X(0)}" fill="none" stroke="var(--acc)" stroke-width="2" stroke-dasharray="4 4"/>`;
    s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5.5" fill="var(--hl)" stroke="var(--ink)" stroke-width="2"/>` + (p.txt ? `<text x="${X(p.x) + 8}" y="${Y(p.y) - 8}" font-size="13" font-weight="700" fill="var(--ink)">${p.txt}</text>` : "");
  });
  return `<svg class="droite" style="max-width:420px;background:var(--bg);border:1px solid var(--line);border-radius:12px" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label || "Courbe d'une fonction"}">${s}</svg>`;
};

/*
  REVISION.vecteurs({ xmin, xmax, ymin, ymax, axes, fleches, points, label })
    → un quadrillage avec des flèches (vecteurs).
      fleches: [{ a: [0, 0], b: [3, 2], txt: "u", c: "pen" }]   // c : pen, acc, ok ou soft
      points:  [{ x: 1, y: 2, txt: "A" }]
      axes: true                                                // dessine les axes du repère
*/
REVISION.vecteurs = function (o) {
  const W = 320, m = 16, u = (W - 2 * m) / (o.xmax - o.xmin), H = Math.round(u * (o.ymax - o.ymin) + 2 * m);
  const X = x => m + (x - o.xmin) * u, Y = y => H - m - (y - o.ymin) * u;
  let s = "";
  for (let x = Math.ceil(o.xmin); x <= o.xmax; x++) s += `<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="var(--grid)"/>`;
  for (let y = Math.ceil(o.ymin); y <= o.ymax; y++) s += `<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="var(--grid)"/>`;
  if (o.axes) s += `<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="var(--soft)" stroke-width="1.5"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}" stroke="var(--soft)" stroke-width="1.5"/><text x="${X(1)}" y="${Y(0) + 14}" font-size="11" text-anchor="middle" fill="var(--soft)">1</text><text x="${X(0) - 5}" y="${Y(1) + 4}" font-size="11" text-anchor="end" fill="var(--soft)">1</text>`;
  (o.fleches || []).forEach(f => {
    const c = `var(--${f.c || "pen"})`, x1 = X(f.a[0]), y1 = Y(f.a[1]), x2 = X(f.b[0]), y2 = Y(f.b[1]);
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, dx = (x2 - x1) / L, dy = (y2 - y1) / L, h = 12, w = 6;
    const bx = x2 - dx * h, by = y2 - dy * h;
    s += `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"${f.pointille ? ' stroke-dasharray="6 5"' : ""}/>`;
    s += `<polygon points="${x2},${y2} ${bx - dy * w},${by + dx * w} ${bx + dy * w},${by - dx * w}" fill="${c}"/>`;
    if (f.txt) s += `<text x="${(x1 + x2) / 2 - dy * 14}" y="${(y1 + y2) / 2 + dx * 14 + 5}" font-size="15" font-weight="700" text-anchor="middle" fill="${c}">${f.txt}</text>`;
  });
  (o.points || []).forEach(p => { s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="4.5" fill="var(--ink)"/>` + (p.txt ? `<text x="${X(p.x) + (p.dx || -8)}" y="${Y(p.y) + (p.dy || -8)}" font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)">${p.txt}</text>` : ""); });
  return `<svg class="droite" style="max-width:420px;background:var(--bg);border:1px solid var(--line);border-radius:12px" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label || "Vecteurs dans un quadrillage"}">${s}</svg>`;
};
