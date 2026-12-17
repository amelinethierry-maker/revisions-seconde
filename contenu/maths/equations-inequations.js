/*
  CHAPITRE : Équations et inéquations (maths, Seconde, trimestre 1).
  Cours vulgarisé : du concret vers la règle, un petit pas à la fois (modèle : nombres-reels.js).
*/
{
const V = REVISION.verif, D = REVISION.droite;

REVISION.ajouterChapitre({
  matiere: "maths",
  id: "equations-inequations",
  titre: "Équations et inéquations",
  accroche: "Une équation, c'est une balance à garder en équilibre. Une inéquation, c'est presque pareil… avec un piège à connaître.",
  trimestre: 1,
  duree: "50 min",

  sections: [
    {
      id: "balance",
      titre: "Une équation, c'est une balance",
      html: `
        <p>Sur une balance à deux plateaux, à gauche : <b>3 sacs identiques et un poids de 2 kg</b>. À droite : <b>14 kg</b>. La balance est en équilibre. Combien pèse un sac ?</p>
        <ol class="etapes">
          <li>On enlève 2 kg de chaque côté : la balance reste équilibrée. Il reste 3 sacs = 12 kg.</li>
          <li>On partage chaque côté en 3 : 1 sac = 4 kg.</li>
        </ol>
        <p>En maths, on écrit la même chose avec x le poids d'un sac : <b>3x + 2 = 14</b>, donc 3x = 12, donc <b>x = 4</b>.</p>
        <div class="formule">La règle d'or : on fait la même opération des deux côtés</div>
        <p>On peut ajouter, soustraire, multiplier ou diviser (par un nombre qui n'est pas 0) : tant qu'on fait pareil à gauche et à droite, l'équilibre est conservé. <b>Résoudre</b>, c'est trouver toutes les valeurs de x qui rendent l'égalité vraie.</p>`
    },
    {
      id: "premier-degre",
      titre: "Étape 1 : résoudre une équation du premier degré",
      html: `
        <p><b>La méthode</b> :</p>
        <ol class="etapes">
          <li>Regroupe tous les x d'un côté (en ajoutant ou soustrayant).</li>
          <li>Regroupe tous les nombres de l'autre côté.</li>
          <li>Divise par le nombre devant x.</li>
          <li>Vérifie en remplaçant x dans l'équation de départ.</li>
        </ol>
        <div class="exemple"><b>Exemple : 3x − 7 = x + 5</b>
          On enlève x des deux côtés : 2x − 7 = 5.<br>
          On ajoute 7 des deux côtés : 2x = 12.<br>
          On divise par 2 : <b>x = 6</b>.<br>
          Vérification : 3 × 6 − 7 = 11 et 6 + 5 = 11. ✔</div>
        <div class="piege"><b>Erreur classique : 3x = 12, donc x = 12 − 3 = 9</b>
          Pourquoi on se trompe : on applique « ça passe de l'autre côté en changeant de signe » à tout. Mais 3x veut dire 3 <b>fois</b> x : l'opération contraire d'une multiplication est une <b>division</b>. x = 12 ÷ 3 = 4.</div>
        ${V("Résous 2x + 5 = 11.", ["x = 3", "x = 8", "x = 6"], 0, "On enlève 5 : 2x = 6. On divise par 2 : x = 3. Vérification : 2 × 3 + 5 = 11. ✔")}`
    },
    {
      id: "produit-nul",
      titre: "Étape 2 : les équations « produit nul »",
      html: `
        <p>Petite énigme : je multiplie deux nombres et je trouve 0. Que peux-tu dire ? Forcément, <b>l'un des deux vaut 0</b> (7 × 3 ne fait jamais 0, mais 7 × 0 oui).</p>
        <div class="formule">A × B = 0 ⟺ A = 0 ou B = 0</div>
        <div class="exemple"><b>Exemple : (2x − 4)(x + 3) = 0</b>
          Soit 2x − 4 = 0, donc x = 2. Soit x + 3 = 0, donc x = −3.<br>
          Il y a <b>deux solutions</b> : 2 et −3.</div>
        <p>C'est pour ça qu'on aime les formes <b>factorisées</b> : dès qu'on a un produit égal à 0, l'équation se casse en petites équations faciles.</p>
        <div class="piege"><b>Erreur classique : x² = 5x, « je divise par x, donc x = 5 »</b>
          Pourquoi on se trompe : diviser par x, c'est peut-être diviser par 0, ce qui est interdit. On perd une solution. La bonne méthode : tout passer à gauche, x² − 5x = 0, factoriser, x(x − 5) = 0, donc <b>x = 0 ou x = 5</b>.</div>
        <p>Même idée pour (x − 1)² = 9 : ce qui est au carré vaut 3 ou −3. Donc x − 1 = 3 (x = 4) ou x − 1 = −3 (x = −2).</p>
        ${V("Les solutions de (x − 1)(x + 7) = 0 sont…", ["1 et 7", "1 et −7", "−1 et 7"], 1, "x − 1 = 0 donne x = 1 ; x + 7 = 0 donne x = −7.")}`
    },
    {
      id: "inegalites",
      titre: "Étape 3 : manipuler des inégalités, et LE piège",
      html: `
        <p>Une inégalité, c'est comme une balance <b>penchée</b>. Si tu ajoutes 2 kg de chaque côté, elle reste penchée du même côté. Pareil si tu doubles tout. Donc :</p>
        <ul>
          <li>ajouter ou soustraire le même nombre : <b>le sens ne change pas</b> ;</li>
          <li>multiplier ou diviser par un nombre <b>positif</b> : le sens ne change pas.</li>
        </ul>
        <p>Mais avec un nombre <b>négatif</b>, surprise. On sait que 2 &lt; 5. Multiplions par −1 : on obtient −2 et −5. Sur la droite graduée, −5 est <b>à gauche</b> de −2, donc −2 &gt; −5 :</p>
        ${D({ min: -6, max: 6, points: [{ x: 2, txt: "2" }, { x: 5, txt: "5" }, { x: -2, txt: "−2" }, { x: -5, txt: "−5" }], label: "2 est avant 5, mais −5 est avant −2" })}
        <div class="formule">× ou ÷ par un nombre négatif ⇒ on retourne le signe</div>
        <p>En passant aux négatifs, l'ordre est inversé, comme dans un miroir.</p>
        <div class="astuce"><b>Comparer deux nombres A et B</b>
          Calcule A − B. Si c'est positif, A est le plus grand. Si c'est négatif, c'est B. Cette idée resservira souvent.</div>
        ${V("Si x &lt; 4, alors −x ___ −4.", ["&lt;", "&gt;"], 1, "On multiplie par −1 (négatif), donc le sens se retourne : −x &gt; −4.")}`
    },
    {
      id: "inequations",
      titre: "Étape 4 : résoudre une inéquation",
      html: `
        <p>Même méthode que pour une équation, avec une seule différence : <b>si tu divises ou multiplies par un négatif, tu retournes le signe</b>. La réponse n'est plus un nombre, mais un <b>intervalle</b> (tout un morceau de la droite).</p>
        <div class="exemple"><b>Exemple : −2x + 6 &gt; 0</b>
          On enlève 6 : −2x &gt; −6.<br>
          On divise par −2, qui est <b>négatif</b> : on retourne → x &lt; 3.<br>
          Solution : <b>]−∞ ; 3[</b> (3 exclu car l'inégalité est stricte).
          ${D({ min: -2, max: 6, intervalle: { infG: true, b: 3, fb: false }, label: "Intervalle ]−∞ ; 3[" })}</div>
        <div class="astuce"><b>Vérifie avec un nombre</b>
          Prends un nombre de la solution, par exemple 0 : −2 × 0 + 6 = 6 &gt; 0. ✔ Puis un nombre en dehors, par exemple 5 : −10 + 6 = −4, pas &gt; 0. ✔ Ta solution est cohérente.</div>
        ${V("Les solutions de 3x ≤ 12 sont…", ["]−∞ ; 4]", "[4 ; +∞[", "]−∞ ; 4["], 0, "On divise par 3 (positif), le sens ne change pas : x ≤ 4. 4 est inclus (≤), donc ]−∞ ; 4].")}`
    },
    {
      id: "signes",
      titre: "Étape 5 : le signe d'un produit avec un tableau",
      html: `
        <p>Rappel de la règle des signes : (+) × (+) = +, (−) × (−) = +, et (+) × (−) = −. Pour savoir quand (x − 2)(x + 1) est positif ou négatif, on range tout dans un <b>tableau de signes</b>.</p>
        <ol class="etapes">
          <li><b>Trouve où chaque facteur s'annule</b> : x − 2 = 0 pour x = 2 ; x + 1 = 0 pour x = −1. Range ces valeurs dans l'ordre sur la première ligne.</li>
          <li><b>Remplis une ligne par facteur</b> : x + 1 est négatif avant −1, positif après. x − 2 est négatif avant 2, positif après. (Astuce : après son zéro, mx + p a le signe de m.)</li>
          <li><b>Multiplie colonne par colonne</b> avec la règle des signes.</li>
        </ol>
        <table class="signes">
          <tr><th>x</th><td>−∞</td><td></td><td>−1</td><td></td><td>2</td><td></td><td>+∞</td></tr>
          <tr><th>x + 1</th><td></td><td>−</td><td>0</td><td>+</td><td></td><td>+</td><td></td></tr>
          <tr><th>x − 2</th><td></td><td>−</td><td></td><td>−</td><td>0</td><td>+</td><td></td></tr>
          <tr><th>produit</th><td></td><td>+</td><td>0</td><td>−</td><td>0</td><td>+</td><td></td></tr>
        </table>
        <p>On lit : (x − 2)(x + 1) ≤ 0 pour <b>x ∈ [−1 ; 2]</b>.</p>
        <div class="piege"><b>Pour un quotient comme (x + 3)/(x − 1)</b>
          Même tableau, mais quand le dénominateur vaut 0 (ici x = 1), la division est impossible : c'est une <b>valeur interdite</b>. On met une double barre dans le tableau et on l'exclut toujours de la solution.</div>
        ${V("Pour x = 0, le produit (x − 2)(x + 1) est…", ["positif", "négatif", "nul"], 1, "(0 − 2)(0 + 1) = −2 : négatif. Cohérent avec le tableau, car 0 est entre −1 et 2.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>Équation = balance : même opération des deux côtés. Toujours vérifier à la fin.</li>
          <li>3x = 12 → on divise : x = 4.</li>
          <li>A × B = 0 ⟺ A = 0 ou B = 0. Ne jamais diviser par x.</li>
          <li>× ou ÷ par un négatif : on retourne le sens de l'inégalité.</li>
          <li>Solution d'une inéquation = un intervalle.</li>
          <li>Tableau de signes : zéros de chaque facteur, une ligne par facteur, puis règle des signes. Valeur interdite toujours exclue.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Quelle location choisir ?",
      enonce: `<p>Une location de voiture coûte, au choix : formule A, 30 € puis 0,20 € par km ; formule B, 0,50 € par km sans forfait. À partir de combien de kilomètres la formule A est-elle moins chère ?</p>`,
      correction: `<p>Pour x km : A coûte 30 + 0,2x et B coûte 0,5x. On cherche quand A &lt; B : 30 + 0,2x &lt; 0,5x.</p><p>On enlève 0,2x des deux côtés : 30 &lt; 0,3x. On divise par 0,3 (positif, le sens ne change pas) : x &gt; 100.</p><p>Au-delà de 100 km, la formule A est moins chère. À 100 km pile, les deux coûtent 50 €.</p>`
    },
    {
      titre: "Un tableau de signes complet",
      enonce: `<p>Résous l'inéquation (2x − 1)(3 − x) &gt; 0.</p>`,
      correction: `<p>2x − 1 s'annule en 1/2 et est positif après (coefficient 2 &gt; 0). 3 − x s'annule en 3 et est positif avant (coefficient −1 &lt; 0).</p>
        <table class="signes">
          <tr><th>x</th><td>−∞</td><td></td><td>1/2</td><td></td><td>3</td><td></td><td>+∞</td></tr>
          <tr><th>2x − 1</th><td></td><td>−</td><td>0</td><td>+</td><td></td><td>+</td><td></td></tr>
          <tr><th>3 − x</th><td></td><td>+</td><td></td><td>+</td><td>0</td><td>−</td><td></td></tr>
          <tr><th>produit</th><td></td><td>−</td><td>0</td><td>+</td><td>0</td><td>−</td><td></td></tr>
        </table>
        <p>Le produit est strictement positif sur <b>]1/2 ; 3[</b>.</p>`
    }
  ],

  quiz: [
    { type: "nombre", enonce: "Résous 3x − 7 = 8.", reponse: 5,
      explication: "3x = 15, donc x = 5." },
    { type: "nombre", enonce: "Résous 5x + 2 = 2x − 7.", reponse: -3,
      explication: "5x − 2x = −7 − 2, soit 3x = −9, donc x = −3." },
    { type: "choix", enonce: "Les solutions de (x − 4)(2x + 6) = 0 sont…", choix: ["4 et 3", "−4 et 3", "4 et −3", "4 seulement"], bonne: 2,
      explication: "x − 4 = 0 donne 4 ; 2x + 6 = 0 donne x = −3." },
    { type: "choix", enonce: "Les solutions de x² = 5x sont…", choix: ["5 seulement", "0 et 5", "0 seulement", "−5 et 5"], bonne: 1,
      explication: "x² − 5x = 0, x(x − 5) = 0 : x = 0 ou x = 5. Diviser par x ferait perdre le 0." },
    { type: "choix", enonce: "−3x ≤ 12 équivaut à…", choix: ["x ≤ −4", "x ≥ −4", "x ≤ 4", "x ≥ 4"], bonne: 1,
      explication: "On divise par −3, négatif : on retourne le signe. x ≥ −4." },
    { type: "choix", enonce: "L'ensemble des solutions de 2x − 1 &gt; 5 est…", choix: ["]3 ; +∞[", "[3 ; +∞[", "]−∞ ; 3[", "]2 ; +∞["], bonne: 0,
      explication: "2x &gt; 6, donc x &gt; 3, strictement : 3 est exclu." },
    { type: "choix", enonce: "Si a &lt; b, alors −2a ___ −2b.", choix: ["&lt;", "&gt;", "=", "on ne peut pas savoir"], bonne: 1,
      explication: "Multiplier par −2 (négatif) retourne le sens : −2a &gt; −2b." },
    { type: "choix", enonce: "Pour x = 0, le nombre (x − 2)(x + 1) est…", choix: ["positif", "négatif", "nul"], bonne: 1,
      explication: "(0 − 2)(0 + 1) = −2 : négatif. Cohérent avec le tableau : 0 est entre −1 et 2." },
    { type: "choix", enonce: "Les solutions de (x − 2)(x + 1) ≤ 0 forment…", choix: ["[−1 ; 2]", "]−1 ; 2[", "]−∞ ; −1] ∪ [2 ; +∞[", "[−2 ; 1]"], bonne: 0,
      explication: "Le produit est négatif entre les deux racines, et nul en −1 et 2 (inclus car ≤)." },
    { type: "nombre", enonce: "Quelle est la valeur interdite du quotient (x + 3)/(x − 1) ?", reponse: 1,
      explication: "Le dénominateur x − 1 s'annule pour x = 1 : on ne peut pas diviser par 0." }
  ],

  banque: [
    { type: "nombre", enonce: "Résous x/3 + 1 = 5.", reponse: 12,
      explication: "x/3 = 4, donc x = 12." },
    { type: "choix", enonce: "Les solutions de (x + 1)² = 16 sont…", choix: ["3 et −5", "3 seulement", "15", "−3 et 5"], bonne: 0,
      explication: "x + 1 = 4 ou x + 1 = −4, donc x = 3 ou x = −5." },
    { type: "choix", enonce: "Pour comparer deux nombres A et B, on peut étudier…", choix: ["le signe de A − B", "le signe de A + B", "A × B", "A² + B²"], bonne: 0,
      explication: "A − B &gt; 0 ⟺ A &gt; B. C'est la comparaison par différence." },
    { type: "nombre", enonce: "Combien de solutions a l'équation x² = 0 ?", reponse: 1,
      explication: "Une seule : x = 0." },
    { type: "choix", enonce: "L'ensemble des solutions de 4 − x &lt; 1 est…", choix: ["]3 ; +∞[", "]−∞ ; 3[", "]−3 ; +∞[", "]5 ; +∞["], bonne: 0,
      explication: "−x &lt; −3, puis on multiplie par −1 en retournant : x &gt; 3." },
    { type: "choix", enonce: "Les solutions de (x + 3)/(x − 1) ≥ 0 forment…", choix: ["]−∞ ; −3] ∪ ]1 ; +∞[", "]−∞ ; −3] ∪ [1 ; +∞[", "[−3 ; 1[", "[−3 ; 1]"], bonne: 0,
      explication: "Quotient positif à l'extérieur des racines. −3 est inclus (le quotient y vaut 0), 1 est interdit donc exclu." }
  ]
});
}
