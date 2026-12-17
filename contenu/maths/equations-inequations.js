/* CHAPITRE : Équations et inéquations (maths, Seconde, trimestre 1). */
REVISION.ajouterChapitre({
  matiere: "maths",
  id: "equations-inequations",
  titre: "Équations et inéquations",
  accroche: "Trouver x, et ne plus jamais oublier de retourner le signe.",
  trimestre: 1,
  duree: "30 min",

  sections: [
    {
      id: "premier-degre",
      titre: "Les équations du premier degré",
      html: `
        <p>Résoudre une équation, c'est trouver <b>toutes</b> les valeurs de x qui rendent l'égalité vraie. La règle d'or : on peut faire la même opération des deux côtés (ajouter, soustraire, multiplier ou diviser par un nombre non nul).</p>
        <div class="exemple"><b>Exemple : 3x − 7 = x + 5</b>
          On regroupe les x à gauche : 3x − x = 5 + 7, soit 2x = 12, donc x = 6.<br>
          Vérification : 3 × 6 − 7 = 11 et 6 + 5 = 11. ✔</div>
        <p>Une équation du type ax + b = 0 (avec a ≠ 0) a une seule solution : <b>x = −b / a</b>.</p>`
    },
    {
      id: "produit-nul",
      titre: "Les équations produit nul",
      html: `
        <p>Un produit est nul si et seulement si l'un de ses facteurs est nul :</p>
        <div class="formule">A × B = 0 ⟺ A = 0 ou B = 0</div>
        <div class="exemple"><b>Exemple : (2x − 4)(x + 3) = 0</b>
          2x − 4 = 0 donne x = 2 ; x + 3 = 0 donne x = −3. Deux solutions : 2 et −3.</div>
        <div class="piege"><b>Le piège qui coûte des points</b>
          Pour résoudre x² = 5x, ne divise pas par x (tu perdrais la solution 0). On passe tout à gauche et on factorise : x² − 5x = 0, x(x − 5) = 0, donc x = 0 ou x = 5.</div>
        <p>Même idée pour (x − 1)² = 9 : x − 1 = 3 ou x − 1 = −3, donc x = 4 ou x = −2.</p>`
    },
    {
      id: "inegalites",
      titre: "Manipuler des inégalités",
      html: `
        <ul>
          <li>Ajouter ou soustraire le même nombre des deux côtés : <b>le sens ne change pas</b>.</li>
          <li>Multiplier ou diviser par un nombre <b>positif</b> : le sens ne change pas.</li>
          <li>Multiplier ou diviser par un nombre <b>négatif</b> : <mark>on retourne le signe</mark>.</li>
        </ul>
        <div class="exemple"><b>Pourquoi ?</b> 2 &lt; 5, mais en multipliant par −1 : −2 &gt; −5. Les négatifs rangent les nombres « à l'envers ».</div>
        <p>On peut aussi additionner deux inégalités de même sens : si a &lt; b et c &lt; d, alors a + c &lt; b + d.</p>
        <div class="astuce"><b>Comparer deux nombres</b>
          Pour savoir si A &gt; B, étudie le signe de A − B. Si A − B &gt; 0, alors A &gt; B. Pour deux nombres positifs, on peut aussi regarder si A / B est plus grand ou plus petit que 1.</div>`
    },
    {
      id: "inequations",
      titre: "Résoudre une inéquation",
      html: `
        <p>Même méthode que pour une équation, en surveillant le signe quand on divise. La réponse est un <b>intervalle</b>.</p>
        <div class="exemple"><b>Exemple : −2x + 6 &gt; 0</b>
          −2x &gt; −6. On divise par −2, qui est négatif, donc on retourne : x &lt; 3.<br>
          Solution : ]−∞ ; 3[.</div>
        <p><b>Le signe d'un produit</b> se lit dans un tableau de signes, une ligne par facteur. Exemple pour (x − 2)(x + 1) :</p>
        <table class="signes">
          <tr><th>x</th><td>−∞</td><td></td><td>−1</td><td></td><td>2</td><td></td><td>+∞</td></tr>
          <tr><th>x + 1</th><td></td><td>−</td><td>0</td><td>+</td><td></td><td>+</td><td></td></tr>
          <tr><th>x − 2</th><td></td><td>−</td><td></td><td>−</td><td>0</td><td>+</td><td></td></tr>
          <tr><th>produit</th><td></td><td>+</td><td>0</td><td>−</td><td>0</td><td>+</td><td></td></tr>
        </table>
        <p>Donc (x − 2)(x + 1) ≤ 0 pour x ∈ [−1 ; 2].</p>
        <div class="piege"><b>Pour un quotient</b>
          Même tableau, mais la valeur qui annule le dénominateur est <b>interdite</b> : on met une double barre et on l'exclut toujours de la solution (crochet ouvert).</div>`
    },
    {
      id: "a-retenir",
      titre: "À retenir en 30 secondes",
      html: `
        <ul>
          <li>Même opération des deux côtés. ax + b = 0 ⟺ x = −b/a.</li>
          <li>A × B = 0 ⟺ A = 0 ou B = 0. Ne jamais diviser par x.</li>
          <li>Multiplier ou diviser par un négatif retourne le sens de l'inégalité.</li>
          <li>Signe d'un produit ou d'un quotient : tableau de signes. Valeur interdite toujours exclue.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Quelle location choisir ?",
      enonce: `<p>Une location de voiture coûte, au choix : formule A, 30 € puis 0,20 € par km ; formule B, 0,50 € par km sans forfait. À partir de combien de kilomètres la formule A est-elle moins chère ?</p>`,
      correction: `<p>Pour x km : A coûte 30 + 0,2x et B coûte 0,5x. On cherche 30 + 0,2x &lt; 0,5x.</p><p>30 &lt; 0,5x − 0,2x, soit 30 &lt; 0,3x, donc x &gt; 100 (on divise par 0,3, positif, le sens ne change pas).</p><p>Au-delà de 100 km, la formule A est moins chère. À 100 km pile, les deux coûtent 50 €.</p>`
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
        <p>Le produit est strictement positif sur ]1/2 ; 3[.</p>`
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
