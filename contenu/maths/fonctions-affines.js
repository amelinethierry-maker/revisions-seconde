/*
  CHAPITRE : Fonctions affines (maths, Seconde, programme en vigueur à la rentrée 2026).
  Ce fichier sert de modèle pour tous les autres chapitres.

  sections : la fiche de cours, découpée en petits blocs (du HTML simple).
             "labo: true" ajoute le graphique interactif sous le bloc.
  quiz     : le mini-contrôle (10 questions environ).
  banque   : questions en plus, qui ne servent que pour l'évaluation trimestrielle.

  Deux types de questions :
    { type: "choix",  enonce, choix: [...], bonne: numéro de la bonne réponse (0 = la première), explication }
    { type: "nombre", enonce, reponse: nombre attendu, explication }
*/
REVISION.ajouterChapitre({
  matiere: "maths",
  id: "fonctions-affines",
  titre: "Fonctions affines",
  accroche: "Des droites, deux nombres m et p, et tout s'explique.",
  trimestre: 1,
  duree: "20 min",

  sections: [
    {
      id: "definition",
      titre: "C'est quoi, une fonction affine ?",
      html: `
        <p>Une fonction affine, c'est une fonction qui s'écrit :</p>
        <div class="formule">f(x) = m x + p</div>
        <p>où <b>m</b> et <b>p</b> sont deux nombres fixes. C'est tout. Pas de x², pas de x au dénominateur, juste « un nombre fois x, plus un nombre ».</p>
        <div class="exemple"><b>Exemple de la vraie vie</b>
          Ton forfait coûte 10 € par mois, plus 2 € par Go de data en plus. Pour x Go, tu paies f(x) = 2x + 10. C'est affine, avec m = 2 et p = 10.</div>
        <p>Deux cas particuliers à connaître :</p>
        <ul>
          <li>si <b>p = 0</b>, on a f(x) = m x : c'est une fonction <b>linéaire</b> (une situation de proportionnalité) ;</li>
          <li>si <b>m = 0</b>, on a f(x) = p : la fonction est <b>constante</b>.</li>
        </ul>
        <div class="piege"><b>Piège</b>
          f(x) = 5 − 3x est bien affine, mais l'ordre est inversé : ici m = −3 et p = 5. Le m, c'est toujours le nombre <i>collé au x</i>, avec son signe.</div>`
    },
    {
      id: "droite",
      titre: "Sa courbe : toujours une droite",
      labo: true,
      html: `
        <p>Quand tu traces une fonction affine dans un repère, tu obtiens <mark>toujours une droite</mark>. Et chacun des deux nombres a un rôle visible :</p>
        <ul>
          <li><b>p</b> est l'<b>ordonnée à l'origine</b> : la droite coupe l'axe vertical au point (0 ; p). Logique : f(0) = m × 0 + p = p.</li>
          <li><b>m</b> est le <b>coefficient directeur</b> (on dit aussi la pente) : quand x augmente de 1, f(x) augmente de m.</li>
        </ul>
        <div class="astuce"><b>Astuce pour tracer vite</b>
          Place le point (0 ; p). Ensuite, « avance de 1, monte de m » (ou descends si m est négatif). Tu as deux points, tu relies : c'est fini.</div>
        <p>Teste en bougeant les curseurs : regarde ce qui change quand m devient négatif, ou quand p change.</p>`
    },
    {
      id: "deux-points",
      titre: "Retrouver m et p avec deux points",
      html: `
        <p>Souvent l'énoncé te donne deux valeurs, par exemple f(1) = 5 et f(3) = 11, et te demande l'expression de f. Deux étapes :</p>
        <p><b>1. On calcule m</b> avec le taux d'accroissement (« combien ça monte » divisé par « combien on avance ») :</p>
        <div class="formule">m = (f(b) − f(a)) / (b − a)</div>
        <p>Ici : m = (11 − 5) / (3 − 1) = 6 / 2 = <b>3</b>.</p>
        <p><b>2. On trouve p</b> en remplaçant avec un des deux points : f(1) = 3 × 1 + p = 5, donc p = 5 − 3 = <b>2</b>.</p>
        <p>Conclusion : f(x) = 3x + 2. Vérifie avec l'autre point : f(3) = 9 + 2 = 11. ✔</p>
        <div class="piege"><b>Piège</b>
          Garde le même ordre en haut et en bas : si tu commences par f(3) en haut, commence par 3 en bas. Sinon le signe de m est faux.</div>`
    },
    {
      id: "variations",
      titre: "Croissante ou décroissante ?",
      html: `
        <p>Tout dépend du <b>signe de m</b> :</p>
        <ul>
          <li><b>m &gt; 0</b> : la fonction est <b>croissante</b>, la droite monte de gauche à droite ;</li>
          <li><b>m &lt; 0</b> : la fonction est <b>décroissante</b>, la droite descend ;</li>
          <li><b>m = 0</b> : la fonction est <b>constante</b>, la droite est horizontale.</li>
        </ul>
        <p>Le p n'a <i>aucune</i> influence sur le sens de variation : il fait juste glisser la droite vers le haut ou vers le bas.</p>
        <details class="demo"><summary>La démonstration (elle est au programme, à savoir refaire)</summary>
          <p>Prends deux nombres a &lt; b. Alors f(b) − f(a) = (mb + p) − (ma + p) = m(b − a).</p>
          <p>Comme a &lt; b, le nombre b − a est positif. Donc f(b) − f(a) a le même signe que m :</p>
          <p>si m &gt; 0, f(b) &gt; f(a) : les images rangent les nombres dans le même ordre, f est croissante. Si m &lt; 0, f(b) &lt; f(a) : l'ordre est inversé, f est décroissante.</p>
        </details>`
    },
    {
      id: "signe",
      titre: "Le signe de f(x) et son tableau",
      html: `
        <p>Une fonction affine (avec m ≠ 0) s'annule une seule fois. On trouve où en résolvant f(x) = 0 :</p>
        <div class="formule">m x + p = 0 ⟺ x = −p / m</div>
        <div class="exemple"><b>Exemple : f(x) = 2x − 6</b>
          2x − 6 = 0 donne x = 3. Comme m = 2 est positif, la droite monte : f(x) est négatif avant 3, positif après.
          <table class="signes"><tr><th>x</th><td>−∞</td><td>3</td><td>+∞</td></tr><tr><th>f(x)</th><td>−</td><td>0</td><td>+</td></tr></table>
        </div>
        <div class="astuce"><b>Moyen mnémo</b>
          Après le zéro, f(x) a <b>le signe de m</b>. Avant le zéro, le signe contraire. Si m est négatif, c'est donc « + puis − ».</div>
        <p>Ce tableau te servira aussi plus tard pour étudier le signe d'un produit comme (2x − 6)(x + 1) : on fait une ligne par facteur.</p>`
    },
    {
      id: "a-retenir",
      titre: "À retenir en 30 secondes",
      html: `
        <ul>
          <li>Affine = <b>f(x) = mx + p</b>, et sa courbe est une <b>droite</b>.</li>
          <li><b>p</b> : où la droite coupe l'axe vertical. <b>m</b> : de combien elle monte quand x avance de 1.</li>
          <li>Avec deux points : <b>m = (f(b) − f(a)) / (b − a)</b>, puis on trouve p en remplaçant.</li>
          <li><b>m &gt; 0</b> croissante, <b>m &lt; 0</b> décroissante, <b>m = 0</b> constante.</li>
          <li>Zéro en <b>x = −p/m</b>, et après ce zéro f(x) a le signe de m.</li>
        </ul>
        <p>Tu te sens prêt·e ? Le mini-contrôle t'attend juste en dessous.</p>`
    }
  ],

  exercices: [
    {
      titre: "Location de vélos",
      enonce: `<p>Un loueur propose : tarif A, 2 € de l'heure ; tarif B, 5 € de caution non remboursée puis 1 € de l'heure. a) Écris le prix de chaque tarif pour x heures. b) À partir de combien d'heures le tarif B est-il plus intéressant ?</p>`,
      correction: `<p>a) A : f(x) = 2x (linéaire). B : g(x) = x + 5 (affine).</p><p>b) On cherche g(x) &lt; f(x) : x + 5 &lt; 2x, soit 5 &lt; x. Au-delà de 5 heures, B est moins cher. À 5 h pile, les deux coûtent 10 €.</p><p>Graphiquement : les deux droites se croisent au point (5 ; 10), et après ce point la droite de B est en dessous.</p>`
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
