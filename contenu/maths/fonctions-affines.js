/*
  CHAPITRE : Fonctions affines (maths, Seconde, trimestre 1).
  Cours vulgarisé : du concret vers la règle, un petit pas à la fois (modèle : nombres-reels.js).
  "labo: true" ajoute le graphique interactif (curseurs m et p) sous le bloc.
*/
{
const V = REVISION.verif, C = REVISION.courbe;

REVISION.ajouterChapitre({
  matiere: "maths",
  id: "fonctions-affines",
  titre: "Fonctions affines",
  accroche: "Un forfait de téléphone, un taxi, une salle de sport : tous suivent la même règle. Deux nombres, m et p, et une droite.",
  trimestre: 1,
  duree: "45 min",

  sections: [
    {
      id: "forfait",
      titre: "Le forfait qui augmente toujours pareil",
      html: `
        <p>Ton forfait téléphone coûte <b>10 € par mois</b>, plus <b>2 € pour chaque Go</b> de data en plus. Regardons le prix selon le nombre de Go :</p>
        <table class="signes">
          <tr><th>Go en plus</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
          <tr><th>Prix (€)</th><td>10</td><td>12</td><td>14</td><td>16</td><td>18</td></tr>
        </table>
        <p>Deux choses à remarquer :</p>
        <ul>
          <li>au départ (0 Go), on paie déjà <b>10 €</b> : c'est le point de départ ;</li>
          <li>chaque Go en plus ajoute <b>toujours 2 €</b> : c'est le « pas », il ne change jamais.</li>
        </ul>
        <p>Si on place ces points dans un repère, surprise : <b>ils sont parfaitement alignés</b>.</p>
        ${C({ xmin: -1, xmax: 6, ymin: -2, ymax: 20, morceaux: [{ f: x => 2 * x + 10, a: 0, b: 6 }], points: [0, 1, 2, 3, 4].map(x => ({ x, y: 2 * x + 10, txt: x === 0 ? "(0 ; 10)" : x === 4 ? "(4 ; 18)" : "" })), label: "Les points du forfait sont alignés sur une droite" })}
        <p>Une situation avec un point de départ et un pas constant, c'est une <b>fonction affine</b>. Le prix pour x Go s'écrit f(x) = 2x + 10.</p>`
    },
    {
      id: "definition",
      titre: "Étape 1 : reconnaître une fonction affine",
      html: `
        <p>Une fonction affine s'écrit toujours :</p>
        <div class="formule">f(x) = m x + p</div>
        <ul>
          <li><b>m</b> est le « pas » : ce qu'on ajoute quand x augmente de 1 (le 2 € par Go) ;</li>
          <li><b>p</b> est le point de départ : la valeur quand x = 0 (les 10 €).</li>
        </ul>
        <div class="exemple"><b>Trouver m et p</b>
          f(x) = 3x + 1 : m = 3, p = 1.<br>
          g(x) = −x + 4 : m = −1, p = 4 (−x, c'est −1 × x).<br>
          h(x) = 5x : m = 5, p = 0.<br>
          k(x) = 7 : m = 0, p = 7.</div>
        <p>Deux cas particuliers ont un nom : si <b>p = 0</b> (h(x) = 5x), la fonction est <b>linéaire</b>, c'est de la proportionnalité (le prix des baguettes). Si <b>m = 0</b> (k(x) = 7), la fonction est <b>constante</b>.</p>
        <div class="piege"><b>Erreur classique : pour f(x) = 5 − 3x, dire m = 5</b>
          Pourquoi on se trompe : on prend le premier nombre écrit. Mais m est le nombre <b>collé au x</b>, avec son signe : m = −3, et p = 5. L'ordre d'écriture ne compte pas.</div>
        <div class="piege"><b>Erreur classique : croire que x² + 1 est affine</b>
          Dans une fonction affine, x apparaît seul, sans carré, sans racine, pas au dénominateur. x² + 1 n'est pas affine.</div>
        ${V("Pour f(x) = 4 − 2x, que valent m et p ?", ["m = 4 et p = −2", "m = −2 et p = 4", "m = 2 et p = 4"], 1, "Le nombre collé au x est −2 : m = −2. Le nombre seul est 4 : p = 4.")}`
    },
    {
      id: "droite",
      titre: "Étape 2 : la droite, et ce que disent m et p",
      labo: true,
      html: `
        <p>La courbe d'une fonction affine est <mark>toujours une droite</mark>. Et on peut lire m et p directement dessus :</p>
        <ul>
          <li><b>p</b> est l'<b>ordonnée à l'origine</b> : la droite coupe l'axe vertical au point (0 ; p). Logique : f(0) = m × 0 + p = p.</li>
          <li><b>m</b> est le <b>coefficient directeur</b>, ou la <b>pente</b> : quand on avance de 1 vers la droite, la droite monte de m (ou descend, si m est négatif).</li>
        </ul>
        <div class="astuce"><b>Tracer une droite en 3 gestes</b>
          1. Place le point (0 ; p) sur l'axe vertical. 2. Depuis ce point, « avance de 1, monte de m ». 3. Relie les deux points et prolonge.</div>
        <p>Essaie ci-dessous : bouge les curseurs, regarde ce qui se passe quand m devient négatif, ou quand p change. Le petit escalier orange montre le « avance de 1, monte de m ».</p>`
    },
    {
      id: "deux-points",
      titre: "Étape 3 : retrouver m et p avec deux points",
      html: `
        <p>Souvent, l'énoncé ne donne pas la formule, mais deux valeurs. Exemple : une salle de sport coûte <b>23 € pour 1 séance</b> et <b>29 € pour 3 séances</b> (avec une inscription fixe). Quelle est la formule ?</p>
        <p><b>1. Le pas m.</b> En passant de 1 à 3 séances (2 séances de plus), le prix augmente de 29 − 23 = 6 €. Pour 1 séance de plus, ça fait 6 ÷ 2 = <b>3 €</b>. Donc m = 3. C'est la formule du <b>taux d'accroissement</b> :</p>
        <div class="formule">m = (f(b) − f(a)) / (b − a)</div>
        <p>« Combien ça monte » divisé par « combien on avance » : m = (29 − 23) / (3 − 1) = 6 / 2 = 3.</p>
        <p><b>2. Le départ p.</b> On remplace avec un des points : f(1) = 3 × 1 + p = 23, donc p = 23 − 3 = <b>20</b> (l'inscription).</p>
        <p>Conclusion : <b>f(x) = 3x + 20</b>. Vérification avec l'autre point : f(3) = 9 + 20 = 29. ✔</p>
        <div class="piege"><b>Erreur classique : se tromper de signe sur m</b>
          Pourquoi on se trompe : on mélange l'ordre, par exemple (29 − 23) en haut et (1 − 3) en bas. Garde le même ordre : si tu commences par le point de 3 séances en haut, commence aussi par 3 en bas.</div>
        ${V("f est affine, f(0) = 1 et f(2) = 7. Que vaut m ?", ["3", "6", "7"], 0, "m = (7 − 1) / (2 − 0) = 6 / 2 = 3. Et comme f(0) = 1, p = 1 : f(x) = 3x + 1.")}`
    },
    {
      id: "variations",
      titre: "Étape 4 : croissante ou décroissante ?",
      html: `
        <p>Tout dépend du <b>signe de m</b>, le pas :</p>
        <ul>
          <li><b>m &gt; 0</b> : chaque pas fait monter, la fonction est <b>croissante</b> (la droite monte) ;</li>
          <li><b>m &lt; 0</b> : chaque pas fait descendre, la fonction est <b>décroissante</b> ;</li>
          <li><b>m = 0</b> : on reste à la même hauteur, la fonction est <b>constante</b> (droite horizontale).</li>
        </ul>
        <p>Le p ne change rien au sens : il fait seulement glisser la droite vers le haut ou vers le bas.</p>
        <div class="exemple"><b>Exemple concret</b>
          Une batterie de téléphone à 80 % perd 5 % par heure : f(x) = −5x + 80. m = −5 est négatif : le niveau baisse, la fonction est décroissante.</div>
        <details class="demo"><summary>La démonstration (elle est au programme, à savoir refaire)</summary>
          <p>Prends deux nombres a &lt; b. Alors f(b) − f(a) = (mb + p) − (ma + p) = m(b − a).</p>
          <p>Comme a &lt; b, le nombre b − a est positif. Donc f(b) − f(a) a le même signe que m.</p>
          <p>Si m &gt; 0, f(b) &gt; f(a) : f est croissante. Si m &lt; 0, f(b) &lt; f(a) : f est décroissante.</p>
        </details>
        ${V("La fonction f(x) = −2x + 100 est…", ["croissante", "décroissante", "constante"], 1, "m = −2 est négatif : décroissante. Le +100 ne change pas le sens.")}`
    },
    {
      id: "signe",
      titre: "Étape 5 : où la fonction est positive ou négative",
      html: `
        <p>Reprenons la batterie : f(x) = −5x + 80. Au bout de combien d'heures est-elle vide ? On cherche quand f(x) = 0 : −5x + 80 = 0, donc x = 16. Avant 16 h, il reste de la batterie (f(x) &gt; 0) ; après, ce serait négatif.</p>
        <p>En général, une fonction affine (avec m ≠ 0) s'annule <b>une seule fois</b>, en :</p>
        <div class="formule">m x + p = 0 ⟺ x = −p / m</div>
        <p>Ensuite, on résume dans un <b>tableau de signes</b>. Exemple avec f(x) = 2x − 6 : elle s'annule en x = 3, et comme m = 2 &gt; 0, la droite monte. Donc négative avant 3, positive après :</p>
        <table class="signes"><tr><th>x</th><td>−∞</td><td>3</td><td>+∞</td></tr><tr><th>f(x)</th><td>−</td><td>0</td><td>+</td></tr></table>
        ${C({ xmin: -1, xmax: 6, ymin: -7, ymax: 5, f: x => 2 * x - 6, points: [{ x: 3, y: 0, txt: "zéro en 3" }], label: "La droite y = 2x − 6 est sous l'axe avant 3 et au-dessus après" })}
        <div class="astuce"><b>Moyen mnémotechnique</b>
          Après le zéro, f(x) a <b>le signe de m</b>. Avant, le signe contraire. Si m est négatif, c'est donc « + puis − ».</div>
        <p>Ce tableau servira aussi pour le signe d'un produit comme (2x − 6)(x + 1), avec une ligne par facteur (voir le chapitre Équations et inéquations).</p>
        ${V("Pour f(x) = −x + 3, quel est le signe de f(x) quand x &gt; 3 ?", ["positif", "négatif"], 1, "f s'annule en 3, et m = −1 est négatif. Après le zéro, f(x) a le signe de m : négatif. (Exemple : f(5) = −2.)")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>Affine = un départ p et un pas constant m : <b>f(x) = mx + p</b>. Sa courbe est une <b>droite</b>.</li>
          <li>m est le nombre collé au x, avec son signe. p = f(0), là où la droite coupe l'axe vertical.</li>
          <li>Tracer : point (0 ; p), puis « avance de 1, monte de m ».</li>
          <li>Avec deux points : <b>m = (f(b) − f(a)) / (b − a)</b>, puis on trouve p en remplaçant.</li>
          <li><b>m &gt; 0</b> croissante, <b>m &lt; 0</b> décroissante, <b>m = 0</b> constante.</li>
          <li>Zéro en <b>x = −p/m</b>. Après ce zéro, f(x) a le signe de m.</li>
        </ul>
        <p>Tu te sens prêt·e ? Les exercices corrigés et le mini-contrôle t'attendent juste en dessous.</p>`
    }
  ],

  exercices: [
    {
      titre: "Location de vélos",
      enonce: `<p>Un loueur propose : tarif A, 2 € de l'heure ; tarif B, 5 € de caution non remboursée puis 1 € de l'heure. a) Écris le prix de chaque tarif pour x heures. b) À partir de combien d'heures le tarif B est-il plus intéressant ?</p>`,
      correction: `<p>a) A : f(x) = 2x (linéaire). B : g(x) = x + 5 (affine).</p><p>b) On cherche g(x) &lt; f(x) : x + 5 &lt; 2x, soit 5 &lt; x. Au-delà de 5 heures, B est moins cher. À 5 h pile, les deux coûtent 10 €.</p>
        ${C({ xmin: -1, xmax: 9, ymin: -1, ymax: 16, morceaux: [{ f: x => 2 * x, a: 0, b: 9 }, { f: x => x + 5, a: 0, b: 9 }], points: [{ x: 5, y: 10, txt: "(5 ; 10)" }], label: "Les droites des tarifs A et B se croisent au point (5 ; 10)" })}
        <p>Graphiquement : les deux droites se croisent au point (5 ; 10). Après ce point, la droite de B (la moins pentue) est en dessous.</p>`
    },
    {
      titre: "Retrouver une fonction affine et étudier son signe",
      enonce: `<p>f est affine, f(−1) = 5 et f(2) = −1. a) Détermine f(x). b) Dresse son tableau de signes.</p>`,
      correction: `<p>a) m = (f(2) − f(−1)) / (2 − (−1)) = (−1 − 5) / 3 = −2. Puis f(−1) = −2 × (−1) + p = 2 + p = 5, donc p = 3. Ainsi f(x) = −2x + 3.</p>
        <p>b) −2x + 3 = 0 donne x = 1,5. Comme m = −2 &lt; 0, f est positive avant 1,5 et négative après.</p>
        <table class="signes"><tr><th>x</th><td>−∞</td><td>1,5</td><td>+∞</td></tr><tr><th>f(x)</th><td>+</td><td>0</td><td>−</td></tr></table>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "Pour f(x) = 5 − 3x, que vaut m ?", choix: ["5", "−3", "3", "−5"], bonne: 1,
      explication: "m est le nombre devant x, avec son signe : −3. Le 5, c'est p." },
    { type: "choix", enonce: "Laquelle de ces fonctions n'est PAS affine ?", choix: ["f(x) = 3x + 1", "g(x) = x²", "h(x) = −x", "k(x) = 7"], bonne: 1,
      explication: "x² n'est pas de la forme mx + p. Attention : k(x) = 7 est affine (constante, m = 0) et h(x) = −x aussi (m = −1, p = 0)." },
    { type: "choix", enonce: "Une droite passe par le point (0 ; 4) et a pour coefficient directeur 2. Quelle est sa fonction ?", choix: ["f(x) = 4x + 2", "f(x) = 2x + 4", "f(x) = 2x − 4", "f(x) = x + 4"], bonne: 1,
      explication: "Le point (0 ; 4) donne p = 4, et la pente donne m = 2 : f(x) = 2x + 4." },
    { type: "nombre", enonce: "On sait que f est affine, que f(2) = 7 et f(5) = 16. Combien vaut m ?", reponse: 3,
      explication: "m = (16 − 7) / (5 − 2) = 9 / 3 = 3." },
    { type: "nombre", enonce: "Toujours avec f(2) = 7 et m = 3 : combien vaut p ?", reponse: 1,
      explication: "f(2) = 3 × 2 + p = 7, donc p = 7 − 6 = 1." },
    { type: "choix", enonce: "La fonction f(x) = −2x + 8 est…", choix: ["croissante", "décroissante", "constante"], bonne: 1,
      explication: "m = −2 est négatif, donc f est décroissante. Le +8 ne change rien au sens de variation." },
    { type: "nombre", enonce: "Pour quelle valeur de x a-t-on 4x − 10 = 0 ?", reponse: 2.5,
      explication: "4x = 10 donc x = 10 / 4 = 2,5. (Tu peux écrire 2,5 ou 5/2.)" },
    { type: "choix", enonce: "Avec f(x) = −x + 3, le nombre f(5) est…", choix: ["positif", "négatif", "nul"], bonne: 1,
      explication: "f(5) = −5 + 3 = −2, négatif. Avec le tableau : f s'annule en 3 et m < 0, donc après 3 c'est négatif." },
    { type: "choix", enonce: "Vrai ou faux : une fonction linéaire est une fonction affine.", choix: ["Vrai", "Faux"], bonne: 0,
      explication: "Vrai : linéaire, c'est le cas p = 0 d'une fonction affine." },
    { type: "choix", enonce: "Le point A(2 ; 5) est-il sur la droite d'équation y = 3x − 1 ?", choix: ["Oui", "Non"], bonne: 0,
      explication: "On remplace x par 2 : 3 × 2 − 1 = 5. On retombe sur l'ordonnée de A, donc A est sur la droite." }
  ],

  banque: [
    { type: "nombre", enonce: "f(x) = 0,5x + 2. Calcule f(4).", reponse: 4,
      explication: "0,5 × 4 + 2 = 2 + 2 = 4." },
    { type: "choix", enonce: "Quelle est l'équation de la droite passant par A(1 ; 2) et B(3 ; 8) ?", choix: ["y = 3x − 1", "y = 2x", "y = 3x + 2", "y = 6x − 4"], bonne: 0,
      explication: "m = (8 − 2) / (3 − 1) = 3, puis 2 = 3 × 1 + p donne p = −1." },
    { type: "choix", enonce: "Pour f(x) = −2x + 4, on a f(x) > 0 quand…", choix: ["x < 2", "x > 2", "x < −2", "x > 4"], bonne: 0,
      explication: "f s'annule en x = 2. m est négatif, donc f est positive avant 2 et négative après." },
    { type: "nombre", enonce: "Une salle de sport coûte 15 € d'inscription puis 3 € par séance. Combien paie-t-on pour 8 séances ?", reponse: 39,
      explication: "f(x) = 3x + 15, et f(8) = 24 + 15 = 39 €." },
    { type: "nombre", enonce: "f(x) = −4x + 6. Quel nombre x a pour image −2 ?", reponse: 2,
      explication: "−4x + 6 = −2 donne −4x = −8, donc x = 2." },
    { type: "nombre", enonce: "Quel est le coefficient directeur de la droite passant par (−1 ; 4) et (3 ; −4) ?", reponse: -2,
      explication: "m = (−4 − 4) / (3 − (−1)) = −8 / 4 = −2." },
    { type: "choix", enonce: "Les droites y = 2x + 1 et y = 2x − 5 sont…", choix: ["parallèles", "sécantes", "confondues"], bonne: 0,
      explication: "Même coefficient directeur (2) mais ordonnées à l'origine différentes : elles sont parallèles." },
    { type: "choix", enonce: "La fonction g(x) = 7 est…", choix: ["affine et constante", "linéaire", "pas une fonction affine"], bonne: 0,
      explication: "g(x) = 0 × x + 7 : affine avec m = 0, donc constante. Elle n'est pas linéaire car p = 7 ≠ 0." }
  ]
});
}
