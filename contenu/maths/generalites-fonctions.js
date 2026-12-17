/* CHAPITRE : Fonctions, les bases (maths, Seconde, trimestre 1). */
REVISION.ajouterChapitre({
  matiere: "maths",
  id: "generalites-fonctions",
  titre: "Fonctions : les bases",
  accroche: "Image, antécédent, courbe, variations : le vocabulaire qui sert toute l'année.",
  trimestre: 1,
  duree: "30 min",

  sections: [
    {
      id: "image-antecedent",
      titre: "Image et antécédent",
      html: `
        <p>Une <b>fonction</b> f, c'est une machine : on donne un nombre x, elle renvoie <b>un seul</b> nombre, noté f(x).</p>
        <ul>
          <li>f(x) est l'<b>image</b> de x.</li>
          <li>x est <b>un antécédent</b> de f(x).</li>
        </ul>
        <div class="exemple"><b>Exemple avec f(x) = x² − 1</b>
          L'image de 3 : f(3) = 9 − 1 = 8.<br>
          Les antécédents de 3 : on résout x² − 1 = 3, soit x² = 4, donc x = 2 ou x = −2. Le nombre 3 a <b>deux</b> antécédents.</div>
        <div class="astuce"><b>Comment ne plus confondre</b>
          Une image, c'est toujours une seule (on calcule). Un nombre peut avoir zéro, un ou plusieurs antécédents (on résout une équation).</div>
        <p><b>Ensemble de définition</b> : ce sont les x pour lesquels le calcul est possible. Deux interdits en Seconde : diviser par 0, et prendre la racine d'un négatif. Ainsi 1/(x − 2) est définie sur ℝ privé de 2, et √x sur [0 ; +∞[.</p>`
    },
    {
      id: "courbe",
      titre: "La courbe d'une fonction",
      html: `
        <p>La <b>courbe représentative</b> de f est l'ensemble des points de coordonnées (x ; f(x)). Son équation est y = f(x).</p>
        <div class="formule">M(a ; b) est sur la courbe ⟺ f(a) = b</div>
        <div class="exemple"><b>Exemple</b> Le point A(2 ; 5) est-il sur la courbe de f(x) = x² + 1 ? f(2) = 4 + 1 = 5 : oui.</div>
        <p><b>Lire sur un graphique</b> :</p>
        <ul>
          <li>l'<b>image</b> de a : on part de a sur l'axe horizontal, on monte jusqu'à la courbe, on lit la hauteur ;</li>
          <li>les <b>antécédents</b> de k : on trace la droite horizontale y = k et on lit les abscisses des points d'intersection ;</li>
          <li>les solutions de <b>f(x) &lt; k</b> : les x où la courbe est sous la droite y = k ;</li>
          <li>les solutions de <b>f(x) = g(x)</b> : les abscisses des points où les deux courbes se croisent.</li>
        </ul>`
    },
    {
      id: "variations",
      titre: "Variations, maximum et minimum",
      html: `
        <p>Sur un intervalle I :</p>
        <ul>
          <li>f est <b>croissante</b> si, quand x augmente, f(x) augmente (ou reste égal) : a ≤ b ⇒ f(a) ≤ f(b) ;</li>
          <li>f est <b>décroissante</b> si, quand x augmente, f(x) diminue : a ≤ b ⇒ f(a) ≥ f(b).</li>
        </ul>
        <p>On résume tout dans un <b>tableau de variations</b> : des flèches qui montent ou descendent, avec les valeurs aux extrémités.</p>
        <table class="signes">
          <tr><th>x</th><td>−2</td><td></td><td>1</td><td></td><td>4</td></tr>
          <tr><th>f(x)</th><td>3</td><td>↘</td><td>−1</td><td>↗</td><td>5</td></tr>
        </table>
        <p>Ici, sur [−2 ; 4], le <b>minimum</b> de f est −1, atteint en x = 1, et le <b>maximum</b> est 5, atteint en x = 4.</p>
        <div class="piege"><b>Piège</b>
          Le maximum, c'est une valeur de f(x) (ici 5), pas une valeur de x. On dit « 5 est le maximum, atteint en 4 ».</div>`
    },
    {
      id: "reference",
      titre: "Les fonctions de référence",
      html: `
        <p>Cinq fonctions à connaître par cœur, avec l'allure de leur courbe :</p>
        <ul>
          <li><b>Carré</b> x ↦ x², définie sur ℝ : décroissante sur ]−∞ ; 0], croissante sur [0 ; +∞[. Courbe en U (parabole), minimum 0 en 0.</li>
          <li><b>Inverse</b> x ↦ 1/x, définie pour x ≠ 0 : décroissante sur ]−∞ ; 0[ et sur ]0 ; +∞[. Deux branches (hyperbole).</li>
          <li><b>Racine carrée</b> x ↦ √x, définie sur [0 ; +∞[ : croissante.</li>
          <li><b>Cube</b> x ↦ x³, définie sur ℝ : croissante.</li>
          <li><b>Valeur absolue</b> x ↦ |x|, définie sur ℝ : décroissante sur ]−∞ ; 0], croissante sur [0 ; +∞[. Courbe en V.</li>
        </ul>
        <p><b>Parité</b> : f est <b>paire</b> si f(−x) = f(x) (courbe symétrique par rapport à l'axe vertical : carré, valeur absolue). f est <b>impaire</b> si f(−x) = −f(x) (courbe symétrique par rapport à l'origine : inverse, cube).</p>
        <div class="astuce"><b>Comparer sans calculer</b>
          Pour comparer (−3)² et (−2)² : la fonction carré est décroissante sur les négatifs, et −3 &lt; −2, donc (−3)² &gt; (−2)². Pour 1/2 et 1/5 : l'inverse est décroissante sur ]0 ; +∞[, et 2 &lt; 5, donc 1/2 &gt; 1/5.</div>`
    },
    {
      id: "a-retenir",
      titre: "À retenir en 30 secondes",
      html: `
        <ul>
          <li>Image = on calcule f(x), une seule réponse. Antécédent = on résout f(x) = k, 0, 1 ou plusieurs réponses.</li>
          <li>M(a ; b) est sur la courbe ⟺ f(a) = b.</li>
          <li>Croissante : f(x) suit l'ordre des x. Décroissante : elle l'inverse.</li>
          <li>Maximum et minimum sont des valeurs de f(x), atteintes en un certain x.</li>
          <li>Carré et valeur absolue : en U ou en V, paires. Inverse et cube : impaires. Racine et cube : croissantes.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Calculer pour comprendre",
      enonce: `<p>Soit f(x) = x² − 4x + 3. a) Calcule f(0), f(1) et f(3). b) Donne deux antécédents de 0. c) Le point A(4 ; 3) est-il sur la courbe de f ?</p>`,
      correction: `<p>a) f(0) = 3 ; f(1) = 1 − 4 + 3 = 0 ; f(3) = 9 − 12 + 3 = 0.</p><p>b) D'après a), 1 et 3 sont des antécédents de 0. (On peut vérifier : x² − 4x + 3 = (x − 1)(x − 3).)</p><p>c) f(4) = 16 − 16 + 3 = 3, qui est bien l'ordonnée de A : A est sur la courbe.</p>`
    },
    {
      titre: "Lire un tableau de variations",
      enonce: `<p>Une fonction f définie sur [−2 ; 4] a le tableau de variations du cours (3 ↘ −1 ↗ 5). a) Quel est son minimum ? son maximum ? b) Combien l'équation f(x) = 0 a-t-elle de solutions ? c) Compare f(2) et f(3).</p>`,
      correction: `<p>a) Minimum −1, atteint en x = 1. Maximum 5, atteint en x = 4.</p><p>b) Sur [−2 ; 1], f descend de 3 à −1 : elle passe une fois par 0. Sur [1 ; 4], f monte de −1 à 5 : elle repasse une fois par 0. Deux solutions.</p><p>c) f est croissante sur [1 ; 4] et 2 &lt; 3, donc f(2) ≤ f(3).</p>`
    }
  ],

  quiz: [
    { type: "nombre", enonce: "f(x) = x² − 1. Quelle est l'image de 3 ?", reponse: 8,
      explication: "f(3) = 3² − 1 = 9 − 1 = 8." },
    { type: "choix", enonce: "Avec f(x) = x² − 1, quels sont les antécédents de 3 ?", choix: ["8", "2 seulement", "2 et −2", "aucun"], bonne: 2,
      explication: "x² − 1 = 3 donne x² = 4, donc x = 2 ou x = −2." },
    { type: "choix", enonce: "Vrai ou faux : par une fonction, un nombre peut avoir deux images.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : une fonction donne toujours une seule image. Ce sont les antécédents qui peuvent être plusieurs." },
    { type: "choix", enonce: "L'ensemble de définition de x ↦ 1/(x − 2) est…", choix: ["ℝ", "ℝ privé de 2", "[2 ; +∞[", "]2 ; +∞["], bonne: 1,
      explication: "Seul x = 2 pose problème (division par 0)." },
    { type: "choix", enonce: "Le point A(2 ; 5) est-il sur la courbe de f(x) = x² + 1 ?", choix: ["Oui", "Non"], bonne: 0,
      explication: "f(2) = 4 + 1 = 5 : c'est bien l'ordonnée de A." },
    { type: "choix", enonce: "f est croissante sur [0 ; 5]. Que peut-on dire de f(1) et f(3) ?", choix: ["f(1) ≤ f(3)", "f(1) ≥ f(3)", "on ne peut pas savoir"], bonne: 0,
      explication: "Croissante : les images rangent les nombres dans le même ordre. 1 &lt; 3 donc f(1) ≤ f(3)." },
    { type: "choix", enonce: "La fonction carré est…", choix: ["croissante sur ℝ", "décroissante sur ]−∞ ; 0] puis croissante sur [0 ; +∞[", "croissante puis décroissante", "décroissante sur ℝ"], bonne: 1,
      explication: "Sa courbe est en U : elle descend jusqu'à 0, puis remonte." },
    { type: "nombre", enonce: "Quel est le minimum de la fonction carré sur ℝ ?", reponse: 0,
      explication: "x² ≥ 0 pour tout x, et 0² = 0 : le minimum est 0, atteint en 0." },
    { type: "choix", enonce: "La fonction inverse x ↦ 1/x est définie pour…", choix: ["tout réel", "x ≠ 0", "x &gt; 0", "x ≥ 0"], bonne: 1,
      explication: "On ne peut pas diviser par 0, et c'est le seul interdit." },
    { type: "choix", enonce: "La courbe d'une fonction paire est symétrique par rapport…", choix: ["à l'axe des ordonnées", "à l'origine", "à l'axe des abscisses"], bonne: 0,
      explication: "f(−x) = f(x) : les points d'abscisses x et −x sont à la même hauteur, symétriques par rapport à l'axe vertical." }
  ],

  banque: [
    { type: "nombre", enonce: "g(x) = √x. Calcule g(49).", reponse: 7,
      explication: "√49 = 7." },
    { type: "choix", enonce: "Sans calculer, compare (−3)² et (−2)².", choix: ["(−3)² &gt; (−2)²", "(−3)² &lt; (−2)²", "ils sont égaux"], bonne: 0,
      explication: "Le carré est décroissant sur les négatifs et −3 &lt; −2, donc l'ordre s'inverse : 9 &gt; 4." },
    { type: "choix", enonce: "Sans calculer, compare 1/2 et 1/5.", choix: ["1/2 &gt; 1/5", "1/2 &lt; 1/5", "ils sont égaux"], bonne: 0,
      explication: "L'inverse est décroissante sur ]0 ; +∞[ et 2 &lt; 5, donc 1/2 &gt; 1/5." },
    { type: "choix", enonce: "Vrai ou faux : la fonction cube est impaire.", choix: ["Vrai", "Faux"], bonne: 0,
      explication: "(−x)³ = −x³ : vrai, sa courbe est symétrique par rapport à l'origine." },
    { type: "nombre", enonce: "f(x) = 2x² − 3. Calcule f(−2).", reponse: 5,
      explication: "(−2)² = 4, donc f(−2) = 2 × 4 − 3 = 5." },
    { type: "choix", enonce: "Les solutions de x² &lt; 4 forment…", choix: ["]−2 ; 2[", "]−∞ ; 2[", "]2 ; +∞[", "]−∞ ; −2[ ∪ ]2 ; +∞["], bonne: 0,
      explication: "La parabole y = x² est sous la droite y = 4 entre −2 et 2 (exclus, car l'inégalité est stricte)." }
  ]
});
