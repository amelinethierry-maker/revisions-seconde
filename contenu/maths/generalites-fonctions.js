/*
  CHAPITRE : Fonctions, les bases (maths, Seconde, trimestre 1).
  Cours vulgarisé : du concret vers la règle, un petit pas à la fois (modèle : nombres-reels.js).
*/
{
const V = REVISION.verif, C = REVISION.courbe;
const f = x => x * x - 1;

REVISION.ajouterChapitre({
  matiere: "maths",
  id: "generalites-fonctions",
  titre: "Fonctions : les bases",
  accroche: "Une fonction, c'est une machine à transformer les nombres. Image, antécédent, courbe, variations : on démonte la machine pièce par pièce.",
  trimestre: 1,
  duree: "50 min",

  sections: [
    {
      id: "machine",
      titre: "Une fonction, c'est une machine",
      html: `
        <p>Un taxi te fait payer <b>4 € de prise en charge, plus 2 € par kilomètre</b>. Tu donnes un nombre de kilomètres, et on te répond un prix :</p>
        <table class="signes">
          <tr><th>Kilomètres</th><td>0</td><td>1</td><td>5</td><td>10</td></tr>
          <tr><th>Prix (€)</th><td>4</td><td>6</td><td>14</td><td>24</td></tr>
        </table>
        <p>C'est ça, une <b>fonction</b> : une machine qui reçoit un nombre (l'<b>entrée</b>) et renvoie <b>un seul</b> nombre (la <b>sortie</b>). Ici, la machine fait « × 2 puis + 4 ».</p>
        <p>On donne un nom à la machine, souvent <b>f</b>. Si on met le nombre x dedans, ce qui sort s'écrit <b>f(x)</b> (on lit « f de x »). Pour le taxi : f(x) = 2x + 4, et f(5) = 14.</p>
        <div class="astuce"><b>Un seul résultat, toujours</b>
          Imagine un distributeur qui, pour le même bouton, te donnerait parfois un soda, parfois un jus : il serait cassé. Une fonction, c'est pareil : <b>pour une entrée, une seule sortie</b>.</div>`
    },
    {
      id: "image",
      titre: "Étape 1 : l'image, ce qui sort de la machine",
      html: `
        <p>Le nombre qui sort, f(x), s'appelle l'<b>image</b> de x. Pour le calculer, on <b>remplace x par le nombre partout</b> dans la formule.</p>
        <div class="exemple"><b>Avec f(x) = x² − 1</b>
          Image de 3 : f(3) = 3² − 1 = 9 − 1 = <b>8</b>.<br>
          Image de −2 : f(−2) = (−2)² − 1 = 4 − 1 = <b>3</b>.</div>
        <div class="piege"><b>Erreur classique : f(−2) = −2² − 1 = −5</b>
          Pourquoi on se trompe : on remplace x par −2 sans parenthèses. Or −2² veut dire −(2²) = −4. Quand tu remplaces x par un nombre négatif, <b>mets-le toujours entre parenthèses</b> : (−2)² = 4.</div>
        ${V("Avec f(x) = x² − 1, que vaut f(0) ?", ["0", "−1", "1"], 1, "f(0) = 0² − 1 = 0 − 1 = −1.")}`
    },
    {
      id: "antecedent",
      titre: "Étape 2 : l'antécédent, la question à l'envers",
      html: `
        <p>Maintenant, on pose la question dans l'autre sens : « <b>quel nombre faut-il mettre dans la machine pour obtenir 3 ?</b> » Ce nombre s'appelle un <b>antécédent</b> de 3.</p>
        <p>Pour le trouver, on résout une équation : on cherche x tel que f(x) = 3.</p>
        <div class="exemple"><b>Avec f(x) = x² − 1, les antécédents de 3</b>
          x² − 1 = 3, donc x² = 4, donc x = 2 ou x = −2.<br>
          Le nombre 3 a <b>deux</b> antécédents : 2 et −2. (On a vu à l'étape 1 que f(−2) = 3.)</div>
        <p>Et les antécédents de −5 ? x² − 1 = −5 donne x² = −4 : impossible. −5 n'a <b>aucun</b> antécédent.</p>
        <table class="signes">
          <tr><th></th><th>Image</th><th>Antécédent</th></tr>
          <tr><th>Question</th><td>qu'est-ce qui sort ?</td><td>qu'est-ce qu'on a mis ?</td></tr>
          <tr><th>Comment</th><td>on calcule f(x)</td><td>on résout f(x) = k</td></tr>
          <tr><th>Combien</th><td>toujours une seule</td><td>0, 1 ou plusieurs</td></tr>
        </table>
        ${V("Avec f(x) = x² − 1, combien le nombre 8 a-t-il d'antécédents ?", ["Un seul : 3", "Deux : 3 et −3", "Aucun"], 1, "x² − 1 = 8 donne x² = 9, donc x = 3 ou x = −3.")}`
    },
    {
      id: "definition",
      titre: "Étape 3 : les nombres interdits (ensemble de définition)",
      html: `
        <p>Certaines machines « plantent » pour certains nombres. En Seconde, il y a deux interdits :</p>
        <ul>
          <li><b>diviser par 0</b> : la fonction x ↦ 1/(x − 2) plante pour x = 2 ;</li>
          <li><b>prendre la racine d'un nombre négatif</b> : la fonction x ↦ √x plante pour x &lt; 0.</li>
        </ul>
        <p>L'<b>ensemble de définition</b>, c'est l'ensemble des nombres qu'on a le droit de mettre dans la machine. Pour 1/(x − 2), c'est tous les réels sauf 2 ; pour √x, c'est [0 ; +∞[.</p>
        ${V("Quel nombre est interdit pour la fonction x ↦ 1/(x + 5) ?", ["5", "−5", "0"], 1, "Il faut x + 5 ≠ 0, donc x ≠ −5.")}`
    },
    {
      id: "courbe",
      titre: "Étape 4 : dessiner la machine, la courbe",
      html: `
        <p>Pour « voir » une fonction, on calcule plusieurs images et on place les points (x ; f(x)) dans un repère :</p>
        <table class="signes">
          <tr><th>x</th><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td></tr>
          <tr><th>f(x) = x² − 1</th><td>3</td><td>0</td><td>−1</td><td>0</td><td>3</td></tr>
        </table>
        <p>En reliant ces points (et tous ceux entre eux), on obtient la <b>courbe représentative</b> de f :</p>
        ${C({ xmin: -3, xmax: 3, ymin: -2, ymax: 5, f, points: [{ x: -2, y: 3 }, { x: -1, y: 0 }, { x: 0, y: -1 }, { x: 1, y: 0 }, { x: 2, y: 3 }], label: "Courbe de f(x) = x² − 1 avec cinq points placés" })}
        <div class="formule">M(a ; b) est sur la courbe ⟺ f(a) = b</div>
        <div class="exemple"><b>Le point A(2 ; 5) est-il sur la courbe de f ?</b> On calcule f(2) = 3. Ce n'est pas 5 : A n'est pas sur la courbe.</div>
        <p><b>Lire une image sur le graphique</b> : on part de x sur l'axe horizontal, on monte jusqu'à la courbe, puis on va lire la hauteur sur l'axe vertical. Ci-dessous, l'image de 2 est 3 :</p>
        ${C({ xmin: -3, xmax: 3, ymin: -2, ymax: 5, f, points: [{ x: 2, y: 3, txt: "(2 ; 3)", guide: true }], label: "Lecture de l'image de 2 : on monte jusqu'à la courbe et on lit 3" })}
        ${V("Avec f(x) = x² − 1, le point B(3 ; 8) est-il sur la courbe ?", ["Oui", "Non"], 0, "f(3) = 9 − 1 = 8, qui est bien l'ordonnée de B.")}`
    },
    {
      id: "graphique",
      titre: "Étape 5 : résoudre en regardant le graphique",
      html: `
        <p><b>Trouver les antécédents de 3</b> sur le graphique : on trace la droite horizontale y = 3, et on regarde où elle coupe la courbe. Ici, en x = −2 et x = 2.</p>
        ${C({ xmin: -3, xmax: 3, ymin: -2, ymax: 5, f, horiz: { y: 3, txt: "y = 3" }, points: [{ x: -2, y: 3 }, { x: 2, y: 3 }], label: "La droite y = 3 coupe la courbe en x = −2 et x = 2" })}
        <p><b>Résoudre f(x) &lt; 3</b> : on cherche les x pour lesquels la courbe est <b>en dessous</b> de la droite y = 3. C'est entre −2 et 2 (exclus) : la solution est <b>]−2 ; 2[</b>.</p>
        ${C({ xmin: -3, xmax: 3, ymin: -2, ymax: 5, f, horiz: { y: 3 }, zone: { a: -2, b: 2 }, label: "La courbe est sous la droite y = 3 pour x entre −2 et 2" })}
        <p>Même idée pour <b>f(x) = g(x)</b> avec deux courbes : on lit les abscisses des points où elles se croisent.</p>
        <div class="piege"><b>Erreur classique : répondre avec des y</b>
          Pourquoi on se trompe : on lit la hauteur de la droite. Mais la question porte sur x (les nombres qu'on met dans la machine) : les solutions se lisent sur l'axe <b>horizontal</b>.</div>
        ${V("Sur le graphique, pour quels x a-t-on f(x) &gt; 3 ?", ["x &lt; −2 ou x &gt; 2", "−2 &lt; x &lt; 2", "x &gt; 3"], 0, "La courbe passe au-dessus de la droite y = 3 avant −2 et après 2.")}`
    },
    {
      id: "variations",
      titre: "Étape 6 : quand ça monte, quand ça descend",
      html: `
        <p>Pense au profil d'une randonnée : des montées, des descentes, un sommet, un creux. Pour une fonction, quand on se déplace vers la droite (x augmente) :</p>
        <ul>
          <li>si la courbe <b>monte</b>, f est <b>croissante</b> : a ≤ b ⇒ f(a) ≤ f(b) ;</li>
          <li>si la courbe <b>descend</b>, f est <b>décroissante</b> : a ≤ b ⇒ f(a) ≥ f(b).</li>
        </ul>
        <p>On résume dans un <b>tableau de variations</b> : des flèches qui montent ou descendent, et les valeurs aux bouts.</p>
        <table class="signes">
          <tr><th>x</th><td>−2</td><td></td><td>1</td><td></td><td>4</td></tr>
          <tr><th>f(x)</th><td>3</td><td>↘</td><td>−1</td><td>↗</td><td>5</td></tr>
        </table>
        <p>Lecture : de −2 à 1, la fonction descend de 3 à −1 ; de 1 à 4, elle remonte de −1 à 5. Sur [−2 ; 4], le point le plus bas (le <b>minimum</b>) vaut −1, atteint en x = 1 ; le point le plus haut (le <b>maximum</b>) vaut 5, atteint en x = 4.</p>
        <div class="piege"><b>Erreur classique : « le maximum est 4 »</b>
          Pourquoi on se trompe : on confond l'endroit et la hauteur. Le maximum est une valeur de f(x), une hauteur : <b>5</b>. Le 4 est l'endroit où il est atteint. On dit « le maximum est 5, atteint en x = 4 ».</div>
        ${V("Dans ce tableau, quel est le minimum de f ?", ["1", "−1", "−2"], 1, "La valeur la plus basse de f(x) est −1 (atteinte en x = 1).")}`
    },
    {
      id: "reference",
      titre: "Étape 7 : les fonctions de référence",
      html: `
        <p>Cinq fonctions reviennent tout le temps. Il faut reconnaître leur courbe d'un coup d'œil.</p>
        <p><b>Carré</b> : x ↦ x², définie sur ℝ. Courbe en U (une parabole). Descend jusqu'à 0, puis remonte. Minimum 0 en x = 0.</p>
        ${C({ xmin: -3, xmax: 3, ymin: -1, ymax: 6, f: x => x * x, label: "Courbe de la fonction carré" })}
        <p><b>Inverse</b> : x ↦ 1/x, définie pour x ≠ 0. Deux morceaux séparés (une hyperbole), décroissante sur chacun.</p>
        ${C({ xmin: -4, xmax: 4, ymin: -4, ymax: 4, morceaux: [{ f: x => 1 / x, a: -4, b: -0.05 }, { f: x => 1 / x, a: 0.05, b: 4 }], label: "Courbe de la fonction inverse, en deux branches" })}
        <p><b>Racine carrée</b> : x ↦ √x, définie sur [0 ; +∞[. Croissante, elle monte de moins en moins vite.</p>
        ${C({ xmin: -1, xmax: 9, ymin: -1, ymax: 4, morceaux: [{ f: Math.sqrt, a: 0, b: 9 }], label: "Courbe de la fonction racine carrée" })}
        <p><b>Cube</b> : x ↦ x³, définie sur ℝ, croissante. <b>Valeur absolue</b> : x ↦ |x|, en forme de V, décroissante puis croissante.</p>
        <p><b>Parité</b> : la courbe du carré est symétrique par rapport à l'axe vertical, car f(−x) = f(x) (exemple : (−3)² = 3²). On dit que la fonction est <b>paire</b>. Celle de l'inverse ou du cube est symétrique par rapport à l'origine, car f(−x) = −f(x) : la fonction est <b>impaire</b>.</p>
        <div class="astuce"><b>Comparer sans calculer</b>
          Pour comparer 1/2 et 1/5 : la fonction inverse est décroissante sur ]0 ; +∞[ et 2 &lt; 5, donc l'ordre s'inverse : 1/2 &gt; 1/5.</div>
        ${V("Quelle fonction a une courbe en forme de U ?", ["x ↦ x²", "x ↦ 1/x", "x ↦ √x"], 0, "La fonction carré a une courbe en U, appelée parabole.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>Fonction = machine : une entrée x, une seule sortie f(x).</li>
          <li><b>Image</b> : on calcule f(x), une seule réponse. Nombres négatifs entre parenthèses !</li>
          <li><b>Antécédent</b> : on résout f(x) = k, 0, 1 ou plusieurs réponses.</li>
          <li>Interdits : diviser par 0, racine d'un négatif.</li>
          <li>M(a ; b) est sur la courbe ⟺ f(a) = b.</li>
          <li>Graphiquement : f(x) = k → intersection avec y = k ; les solutions se lisent sur l'axe horizontal.</li>
          <li>Croissante = la courbe monte. Maximum et minimum = des hauteurs, atteintes en un certain x.</li>
          <li>Carré : U, paire. Inverse : deux branches, impaire. Racine et cube : croissantes.</li>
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
}
