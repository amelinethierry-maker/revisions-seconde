/* CHAPITRE : l'ADN (SVT, Seconde, trimestre 1). Format « cours vulgarisé ». */
{
const V = REVISION.verif;
/* Petit morceau d'ADN dessiné « à plat » : paires("ATTGC") dessine les deux brins face à face. */
const paires = (haut, bas, label) => {
  const pas = 40, W = 340, x0 = (W - haut.length * pas) / 2;
  const coul = { A: "var(--hl)", T: "color-mix(in srgb,var(--acc) 55%,#fff)", C: "color-mix(in srgb,var(--ok) 40%,#fff)", G: "color-mix(in srgb,var(--pen) 35%,#fff)" };
  let s = `<rect x="${x0 - 4}" y="10" width="${haut.length * pas + 8}" height="10" rx="5" fill="var(--pen)"/><rect x="${x0 - 4}" y="110" width="${haut.length * pas + 8}" height="10" rx="5" fill="var(--pen)"/>`;
  const base = (l, x, y) => l === "?" ? `<rect x="${x}" y="${y}" width="32" height="40" rx="6" fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="4 4"/><text x="${x + 16}" y="${y + 27}" font-size="18" font-weight="700" text-anchor="middle" fill="var(--ink)">?</text>`
    : `<rect x="${x}" y="${y}" width="32" height="40" rx="6" fill="${coul[l]}"/><text x="${x + 16}" y="${y + 27}" font-size="18" font-weight="700" text-anchor="middle" fill="#15172e">${l}</text>`;
  for (let i = 0; i < haut.length; i++) { const x = x0 + i * pas + 4; s += base(haut[i], x, 22) + base(bas[i], x, 68); }
  return `<svg class="droite" style="max-width:420px" viewBox="0 0 ${W} 130" role="img" aria-label="${label}">${s}</svg>`;
};

REVISION.ajouterChapitre({
  matiere: "svt",
  id: "adn",
  titre: "L'ADN, le livre de recettes",
  accroche: "Toutes tes cellules ont le même livre de recettes, mais chacune ne lit que les pages dont elle a besoin. Ce livre, c'est l'ADN.",
  trimestre: 1,
  duree: "40 min",

  sections: [
    {
      id: "enigme",
      titre: "L'énigme de départ",
      html: `
        <p>Au tout début, tu étais <b>une seule cellule</b> : la cellule-œuf, née de la rencontre d'un spermatozoïde et d'un ovule. Elle s'est divisée en 2, puis 4, puis 8…</p>
        <p>À chaque division, la cellule <b>copie tout son ADN</b> et en donne un exemplaire complet à chaque cellule fille. Résultat : tes cellules de peau, de muscle et de cerveau ont <b>la même information génétique</b>.</p>
        <p>Mais alors, comment peuvent-elles être aussi différentes ? C'est l'énigme du chapitre. Pour la résoudre, il faut d'abord savoir ce qu'est l'ADN.</p>
        ${V("Compare l'ADN d'un de tes neurones et celui d'une cellule de ta peau.", ["Il est différent, car les cellules sont différentes", "C'est la même information génétique", "Le neurone n'a pas d'ADN"], 1, "Les deux viennent de la même cellule-œuf, qui a copié son ADN à chaque division.")}`
    },
    {
      id: "ou",
      titre: "Étape 1 : où est l'ADN ?",
      html: `
        <p>Chez les animaux et les plantes, l'ADN est rangé dans le <b>noyau</b> de la cellule. Il y forme de très longs filaments appelés <b>chromosomes</b>.</p>
        <p>Chaque noyau humain contient environ 2 mètres d'ADN. Il tient dedans parce qu'il est extrêmement fin et bien enroulé, comme du fil sur une bobine.</p>
        <div class="astuce"><b>Le livre de recettes</b>
          Le noyau est la bibliothèque. Les chromosomes sont les livres. Les gènes sont les recettes. Et les lettres avec lesquelles tout est écrit, ce sont les nucléotides, qu'on voit juste après.</div>
        ${V("Dans une cellule animale, où se trouve presque tout l'ADN ?", ["Dans la membrane", "Dans la matrice extracellulaire", "Dans le noyau"], 2, "L'ADN est dans le noyau, sous forme de chromosomes.")}`
    },
    {
      id: "structure",
      titre: "Étape 2 : une échelle tordue",
      html: `
        <p>Imagine une échelle en corde. Tords-la : tu obtiens la forme de l'ADN. Deux longs <b>brins</b> enroulés l'un autour de l'autre : on parle de <b>double hélice</b>.</p>
        <p>Chaque brin est une chaîne de petites pièces, les <b>nucléotides</b>. Il en existe seulement quatre sortes :</p>
        <div class="formule">A (adénine) · T (thymine)<br>C (cytosine) · G (guanine)</div>
        <p>Voici un morceau d'ADN posé à plat, sans la torsion. Regarde bien quelles lettres se font face :</p>
        ${paires("ATTGCA", "TAACGT", "Morceau d'ADN : brin ATTGCA en face du brin TAACGT")}
        <p>As-tu vu la règle ? <b>A est toujours en face de T</b>, et <b>C est toujours en face de G</b>. On dit que ces nucléotides sont <b>complémentaires</b>.</p>
        <div class="astuce"><b>Pour ne pas les mélanger</b>
          Les lettres droites ensemble : <b>A</b> et <b>T</b>. Les lettres rondes ensemble : <b>C</b> et <b>G</b>.</div>
        ${V("Un brin d'ADN porte la séquence CGA. Que lit-on en face ?", ["CGA", "GCT", "AGC"], 1, "En face de C il y a G, en face de G il y a C, en face de A il y a T : GCT.")}`
    },
    {
      id: "proportions",
      titre: "Étape 3 : le calcul qui tombe en contrôle",
      html: `
        <p>Si chaque A a un T en face de lui, alors il y a <b>autant de A que de T</b> dans une molécule d'ADN. C'est comme dans une salle où tout le monde danse en couple : autant de danseurs d'un côté que de l'autre. Pareil pour C et G.</p>
        <div class="formule">A = T et C = G</div>
        <div class="exemple"><b>Exemple</b>
          Un ADN contient 30 % de A. Donc il contient 30 % de T. Ça fait 60 %. Il reste 100 − 60 = 40 % pour C et G, à partager en deux : 20 % de C et 20 % de G.</div>
        <div class="piege"><b>Erreur classique : « 30 % de A, donc 70 % de T »</b>
          Pourquoi on se trompe : on complète à 100 trop vite. Le complément à 100, c'est pour les trois autres lettres ensemble, pas pour T toute seule.</div>
        ${V("Un ADN contient 10 % de G. Combien contient-il de A ?", ["10 %", "90 %", "40 %"], 2, "C = G = 10 %, donc 20 % à eux deux. Il reste 80 % pour A et T, soit 40 % chacun.")}`
    },
    {
      id: "gene",
      titre: "Étape 4 : comment une molécule peut porter un message",
      html: `
        <p>Avec les 26 lettres de l'alphabet, on écrit tous les livres. Ce qui compte, c'est <b>l'ordre</b> des lettres : CHIEN et NICHE ont les mêmes lettres, mais pas le même sens.</p>
        <p>L'ADN fonctionne pareil, avec 4 lettres. L'ordre des nucléotides s'appelle la <b>séquence</b>. C'est elle qui porte l'<b>information génétique</b>.</p>
        <p>Un <b>gène</b> est un morceau d'ADN dont la séquence porte une information précise, en général la recette d'une <b>protéine</b>. Par exemple, certains gènes portent la recette de l'hémoglobine, la protéine des globules rouges.</p>
        <svg class="droite" viewBox="0 0 340 96" role="img" aria-label="Un chromosome avec deux gènes repérés dessus">
          <rect x="8" y="30" width="324" height="20" rx="10" fill="color-mix(in srgb,var(--pen) 25%,var(--bg))" stroke="var(--pen)" stroke-width="2"/>
          <rect x="70" y="30" width="56" height="20" fill="var(--hl)" stroke="var(--pen)" stroke-width="2"/><rect x="210" y="30" width="72" height="20" fill="var(--acc)" stroke="var(--pen)" stroke-width="2"/>
          <g font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)"><text x="98" y="72">gène 1</text><text x="246" y="72">gène 2</text><text x="170" y="20">chromosome (une très longue molécule d'ADN)</text></g>
        </svg>
        <div class="piege"><b>Erreur classique : confondre ADN, gène et chromosome</b>
          Pourquoi on se trompe : les trois sont « de l'ADN ». Retiens la taille. Le chromosome est le livre entier, le gène est une recette du livre, et l'ADN est la matière dont les deux sont faits.</div>
        ${V("Qu'est-ce qui porte l'information dans l'ADN ?", ["Sa longueur", "La couleur des nucléotides", "L'ordre des nucléotides"], 2, "C'est la séquence, comme l'ordre des lettres dans un mot. Les couleurs n'existent que sur nos schémas.")}`
    },
    {
      id: "universel",
      titre: "Étape 5 : le même langage pour tous les êtres vivants",
      html: `
        <p>Des chercheurs ont pris chez une méduse le gène d'une protéine qui brille en vert. Ils l'ont ajouté à l'ADN d'une souris. Résultat : sous une lumière spéciale, des cellules de la souris <b>brillent en vert</b>.</p>
        <p>Réfléchis à ce que ça prouve :</p>
        <ol class="etapes">
          <li>La souris a su « lire » un gène de méduse. L'ADN des deux espèces est donc écrit dans le <b>même langage</b> : on dit que l'ADN est <b>universel</b>.</li>
          <li>La souris a gagné un nouveau caractère en recevant seulement un morceau d'ADN. C'est donc bien <b>l'ADN qui porte l'information</b>.</li>
        </ol>
        <p>Cette expérience s'appelle une <b>transgenèse</b> : on transfère un gène d'un être vivant à un autre.</p>
        <p>Si toutes les espèces ont le même type d'ADN, c'est un indice fort qu'elles ont des <b>ancêtres communs</b>.</p>
        ${V("Que montre la réussite d'une transgenèse ?", ["Que la méduse et la souris ont exactement les mêmes gènes", "Que l'ADN est un langage commun aux êtres vivants", "Que la souris est devenue une méduse"], 1, "Le langage est commun, mais les textes sont différents : chaque espèce a ses propres séquences.")}`
    },
    {
      id: "expression",
      titre: "Étape 6 : la solution de l'énigme",
      html: `
        <p>On revient à la question du début : même ADN, mais des cellules différentes. Comment ?</p>
        <p>Imagine une cuisine de restaurant où chacun a <b>le même livre de recettes</b>. Le pâtissier n'ouvre que les pages desserts, le poissonnier que les pages poissons. Personne n'a déchiré de pages, mais chacun lit les siennes.</p>
        <p>Quand une cellule « lit » un gène et s'en sert, on dit qu'elle <b>exprime</b> ce gène. <b>Une cellule spécialisée n'exprime qu'une partie de ses gènes.</b></p>
        <table class="signes">
          <tr><th></th><th>Future cellule du sang</th><th>Cellule de peau</th></tr>
          <tr><td>Gène de l'hémoglobine</td><td>présent, <b>exprimé</b></td><td>présent, non exprimé</td></tr>
          <tr><td>Gène de la kératine</td><td>présent, non exprimé</td><td>présent, <b>exprimé</b></td></tr>
        </table>
        <div class="piege"><b>Erreur classique : « la cellule de peau n'a pas le gène de l'hémoglobine »</b>
          Pourquoi on se trompe : elle ne fabrique pas d'hémoglobine, donc on croit que le gène manque. En fait il est <b>présent mais pas exprimé</b>. C'est le point le plus important du chapitre.</div>
        ${V("Pourquoi un neurone ne fabrique-t-il pas de kératine ?", ["Il n'a pas le gène de la kératine", "Il a ce gène mais ne l'exprime pas", "Il a perdu son ADN"], 1, "Même livre de recettes, mais pages différentes : le gène est là, il n'est juste pas exprimé.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>Toutes les cellules d'un organisme viennent d'<b>une seule cellule</b> et ont la même information génétique.</li>
          <li>L'ADN est une <b>double hélice</b> : deux brins faits de <b>nucléotides</b> A, T, C, G.</li>
          <li><b>Complémentarité</b> : A face à T, C face à G. Donc A = T et C = G en quantité.</li>
          <li>L'ordre des nucléotides, la <b>séquence</b>, porte l'information génétique.</li>
          <li>Un <b>gène</b> est un morceau d'ADN qui porte une information précise.</li>
          <li>L'ADN est <b>universel</b> : la transgenèse le montre.</li>
          <li>Une cellule spécialisée <b>n'exprime qu'une partie de ses gènes</b>. Les autres sont présents, mais pas exprimés.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Compléter le brin manquant",
      enonce: `<p>Écris la séquence du brin complémentaire.</p>${paires("GATCCA", "??????", "Brin GATCCA, le brin d'en face est à compléter")}`,
      correction: `<p>On applique A avec T et C avec G, lettre par lettre : G donne C, A donne T, T donne A, C donne G, C donne G, A donne T.</p>${paires("GATCCA", "CTAGGT", "Brin GATCCA en face du brin CTAGGT")}<p>La réponse est <b>CTAGGT</b>.</p>`
    },
    {
      titre: "Les proportions de nucléotides",
      enonce: `<p>L'ADN d'un être vivant contient 22 % de cytosine (C). Calcule le pourcentage des trois autres nucléotides.</p>`,
      correction: `<p>C est en face de G, donc <b>G = 22 %</b>. À eux deux : 44 %.</p><p>Il reste 100 − 44 = 56 % pour A et T, qui sont en quantités égales : <b>A = 28 %</b> et <b>T = 28 %</b>.</p><p>Vérification : 22 + 22 + 28 + 28 = 100.</p>`
    },
    {
      titre: "Exploiter une expérience",
      enonce: `<p>On prend le noyau d'une cellule de peau d'une grenouille verte. On le place dans un ovule de grenouille blanche dont on a retiré le noyau. L'ovule se développe et donne une grenouille complète et verte. Que peut-on en déduire ?</p>`,
      correction: `<p><b>Je vois</b> : avec le noyau d'une simple cellule de peau, on obtient une grenouille entière, avec des muscles, des yeux, un cerveau. Et elle est verte, comme la grenouille qui a donné le noyau.</p>
        <p><b>Je sais</b> : le noyau contient l'ADN, qui porte l'information génétique.</p>
        <p><b>Donc</b> : le noyau de la cellule de peau contenait <b>toute</b> l'information nécessaire pour fabriquer un organisme complet, pas seulement celle de la peau. Une cellule spécialisée garde tous ses gènes, mais n'en exprime qu'une partie.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "En face d'un nucléotide A, on trouve toujours…", choix: ["A", "C", "T", "G"], bonne: 2,
      explication: "A est complémentaire de T, et C de G." },
    { type: "choix", enonce: "Quelle est la séquence complémentaire de TACG ?", choix: ["ATGC", "TACG", "GCAT", "AUGC"], bonne: 0,
      explication: "T donne A, A donne T, C donne G, G donne C : ATGC." },
    { type: "nombre", enonce: "Un ADN contient 35 % de A. Quel est son pourcentage de T ?", reponse: 35,
      explication: "Chaque A est en face d'un T : il y en a autant." },
    { type: "nombre", enonce: "Un ADN contient 35 % de A. Quel est son pourcentage de G ?", reponse: 15,
      explication: "A + T = 70 %. Il reste 30 % pour C et G, donc 15 % chacun." },
    { type: "choix", enonce: "La forme de la molécule d'ADN est…", choix: ["une sphère", "une double hélice", "un brin unique et droit"], bonne: 1,
      explication: "Deux brins enroulés l'un autour de l'autre, comme une échelle tordue." },
    { type: "choix", enonce: "Un gène est…", choix: ["une cellule", "un nucléotide", "un morceau d'ADN qui porte une information précise", "un ensemble de chromosomes"], bonne: 2,
      explication: "C'est une « recette » dans le grand livre de l'ADN." },
    { type: "choix", enonce: "Vrai ou faux : une cellule de peau ne possède que les gènes de la peau.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : elle possède tous les gènes de l'organisme, mais n'en exprime qu'une partie." },
    { type: "choix", enonce: "Qu'est-ce qui porte l'information génétique ?", choix: ["La séquence des nucléotides", "La taille du noyau", "Le nombre de cellules"], bonne: 0,
      explication: "C'est l'ordre des nucléotides, comme l'ordre des lettres dans un texte." },
    { type: "choix", enonce: "Une souris qui a reçu un gène de méduse brille en vert. Cela montre que…", choix: ["la souris descend de la méduse", "l'ADN est un langage universel", "l'ADN de la souris a disparu"], bonne: 1,
      explication: "La souris sait lire un gène de méduse, donc le langage est le même." },
    { type: "choix", enonce: "« Exprimer un gène » veut dire…", choix: ["le détruire", "le copier avant une division", "le donner à une autre cellule", "utiliser son information"], bonne: 3,
      explication: "La cellule lit la recette et s'en sert, par exemple pour fabriquer une protéine." }
  ],

  banque: [
    { type: "nombre", enonce: "Combien existe-t-il de sortes de nucléotides dans l'ADN ?", reponse: 4,
      explication: "A, T, C et G." },
    { type: "choix", enonce: "Range du plus grand au plus petit.", choix: ["Gène, chromosome, nucléotide", "Nucléotide, gène, chromosome", "Chromosome, gène, nucléotide"], bonne: 2,
      explication: "Un chromosome porte beaucoup de gènes, et un gène est fait de beaucoup de nucléotides." },
    { type: "choix", enonce: "Pourquoi les cellules d'un même organisme ont-elles la même information génétique ?", choix: ["Elles viennent toutes de la même cellule de départ", "Elles s'échangent leur ADN", "Elles ont toutes la même forme"], bonne: 0,
      explication: "La cellule-œuf copie son ADN à chaque division." },
    { type: "nombre", enonce: "Un morceau d'ADN contient 120 nucléotides A. Combien contient-il de T ?", reponse: 120,
      explication: "Chaque A est associé à un T : il y en a autant." },
    { type: "choix", enonce: "Dans une cellule de foie humaine, le gène de la kératine est…", choix: ["absent", "présent et non exprimé", "remplacé par un autre"], bonne: 1,
      explication: "Tous les gènes sont là, mais la cellule de foie n'utilise pas celui-ci." },
    { type: "choix", enonce: "Une transgenèse consiste à…", choix: ["compter les gènes", "transférer un gène d'un être vivant à un autre", "observer l'ADN au microscope"], bonne: 1,
      explication: "« Trans » évoque le passage d'un organisme à un autre." }
  ]
});
}
