/* CHAPITRE : Puissances et racines carrées (maths, Seconde, trimestre 1). */
REVISION.ajouterChapitre({
  matiere: "maths",
  id: "puissances-racines",
  titre: "Puissances et racines carrées",
  accroche: "Quelques règles de calcul, et surtout les pièges à ne plus jamais faire.",
  trimestre: 1,
  duree: "25 min",

  sections: [
    {
      id: "puissances",
      titre: "Les puissances et leurs règles",
      html: `
        <p>a<sup>n</sup>, c'est a multiplié n fois par lui-même : 2⁴ = 2 × 2 × 2 × 2 = 16. Deux conventions à connaître :</p>
        <div class="formule">a<sup>0</sup> = 1  ·  a<sup>−n</sup> = 1 / a<sup>n</sup></div>
        <p>Par exemple 10⁻³ = 1/1000 = 0,001 et 2⁻¹ = 1/2. Pour a et b non nuls, et m, n entiers relatifs :</p>
        <ul>
          <li>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>  (on <b>ajoute</b> les exposants)</li>
          <li>a<sup>m</sup> / a<sup>n</sup> = a<sup>m−n</sup>  (on <b>soustrait</b>)</li>
          <li>(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup>  (on <b>multiplie</b>)</li>
          <li>(a × b)<sup>n</sup> = a<sup>n</sup> × b<sup>n</sup></li>
        </ul>
        <div class="piege"><b>Pièges</b>
          −3² = −9 (le carré ne s'applique qu'au 3), alors que (−3)² = 9. Et 2³ + 2⁴ ne fait <i>pas</i> 2⁷ : les règles marchent pour les produits, pas pour les sommes.</div>
        <p><b>Écriture scientifique</b> : a × 10ⁿ avec 1 ≤ a &lt; 10. Exemples : 45 000 = 4,5 × 10⁴ et 0,000 72 = 7,2 × 10⁻⁴.</p>`
    },
    {
      id: "racines",
      titre: "La racine carrée",
      html: `
        <p>Pour a ≥ 0, <b>√a</b> est le nombre <b>positif</b> dont le carré vaut a. Donc (√a)² = a, et √49 = 7 (pas −7).</p>
        <p>Attention, quand on part d'un carré, la racine « rend » une valeur absolue :</p>
        <div class="formule">√(a²) = |a|</div>
        <p>Exemple : √((−5)²) = √25 = 5 = |−5|.</p>
        <p>Pour a et b positifs : <b>√(a × b) = √a × √b</b> et <b>√(a / b) = √a / √b</b> (b ≠ 0).</p>
        <details class="demo"><summary>Démonstration : √(ab) = √a × √b</summary>
          <p>Le nombre √a × √b est positif, et son carré vaut (√a)² × (√b)² = a × b. C'est donc LE nombre positif dont le carré vaut ab : c'est √(ab).</p>
        </details>
        <div class="piege"><b>Le piège n°1 du chapitre</b>
          √(a + b) n'est PAS √a + √b. Exemple : √(9 + 16) = √25 = 5, alors que √9 + √16 = 3 + 4 = 7.</div>
        <details class="demo"><summary>Démonstration : √(a + b) &lt; √a + √b pour a, b &gt; 0</summary>
          <p>Ces deux nombres sont positifs, on compare leurs carrés. (√(a + b))² = a + b, et (√a + √b)² = a + 2√a√b + b.</p>
          <p>Comme 2√a√b &gt; 0, le second carré est plus grand, donc √(a + b) &lt; √a + √b.</p>
        </details>`
    },
    {
      id: "simplifier",
      titre: "Simplifier une racine",
      html: `
        <p>L'idée : faire sortir un carré parfait (4, 9, 16, 25, 36, 49…) de sous la racine.</p>
        <div class="exemple"><b>Exemples</b>
          √50 = √(25 × 2) = √25 × √2 = 5√2<br>
          √12 = √(4 × 3) = 2√3<br>
          √72 = √(36 × 2) = 6√2</div>
        <p>On peut alors additionner les racines « de la même famille » : 5√2 + 6√2 = 11√2, comme 5 pommes + 6 pommes.</p>`
    },
    {
      id: "x-carre",
      titre: "Résoudre x² = a",
      html: `
        <p>Tout dépend du signe de a :</p>
        <ul>
          <li>si <b>a &gt; 0</b> : deux solutions, <b>√a et −√a</b> (car (−3)² = 9 aussi !) ;</li>
          <li>si <b>a = 0</b> : une seule solution, 0 ;</li>
          <li>si <b>a &lt; 0</b> : <b>aucune</b> solution, un carré n'est jamais négatif.</li>
        </ul>
        <div class="exemple"><b>Exemple</b> x² = 16 a deux solutions : 4 et −4. x² = 7 a pour solutions √7 et −√7.</div>`
    },
    {
      id: "a-retenir",
      titre: "À retenir en 30 secondes",
      html: `
        <ul>
          <li>Produit : on ajoute les exposants. Quotient : on soustrait. Puissance de puissance : on multiplie.</li>
          <li>a⁰ = 1, a⁻ⁿ = 1/aⁿ, et (−3)² ≠ −3².</li>
          <li>√(a²) = |a| ; √(ab) = √a√b ; mais √(a + b) ≠ √a + √b.</li>
          <li>Simplifier : sortir un carré parfait, √50 = 5√2.</li>
          <li>x² = a : deux solutions si a &gt; 0, une si a = 0, aucune si a &lt; 0.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Un calcul de puissances",
      enonce: `<p>Écris A = (2⁵ × 2⁻³) / 2⁴ sous la forme d'une puissance de 2, puis sous forme de fraction.</p>`,
      correction: `<p>Au numérateur : 2⁵ × 2⁻³ = 2<sup>5+(−3)</sup> = 2².</p><p>Puis A = 2² / 2⁴ = 2<sup>2−4</sup> = 2⁻² = 1/2² = 1/4.</p>`
    },
    {
      titre: "Réduire une somme de racines",
      enonce: `<p>Écris B = √72 + √18 − √8 sous la forme a√2, avec a entier.</p>`,
      correction: `<p>√72 = √(36 × 2) = 6√2 ; √18 = √(9 × 2) = 3√2 ; √8 = √(4 × 2) = 2√2.</p><p>B = 6√2 + 3√2 − 2√2 = 7√2.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "2³ × 2⁴ = ?", choix: ["2¹²", "2⁷", "4⁷", "2¹"], bonne: 1,
      explication: "Même base, on ajoute les exposants : 3 + 4 = 7." },
    { type: "nombre", enonce: "Écris 10⁻² en écriture décimale.", reponse: 0.01,
      explication: "10⁻² = 1/10² = 1/100 = 0,01." },
    { type: "nombre", enonce: "Combien vaut 5⁰ ?", reponse: 1,
      explication: "Tout nombre non nul à la puissance 0 vaut 1." },
    { type: "choix", enonce: "Combien vaut −3² ?", choix: ["9", "−9", "6", "−6"], bonne: 1,
      explication: "Sans parenthèses, le carré s'applique seulement au 3 : −(3²) = −9." },
    { type: "choix", enonce: "L'écriture scientifique de 45 000 est…", choix: ["45 × 10³", "4,5 × 10⁴", "0,45 × 10⁵", "4,5 × 10³"], bonne: 1,
      explication: "Il faut un nombre entre 1 et 10 devant : 4,5, puis on décale la virgule de 4 rangs." },
    { type: "nombre", enonce: "Combien vaut √49 ?", reponse: 7,
      explication: "7² = 49, et une racine carrée est toujours positive." },
    { type: "choix", enonce: "Combien vaut √((−5)²) ?", choix: ["−5", "5", "±5", "ça n'existe pas"], bonne: 1,
      explication: "(−5)² = 25 et √25 = 5. C'est la règle √(a²) = |a|." },
    { type: "choix", enonce: "√50 simplifié donne…", choix: ["5√2", "25√2", "2√5", "10√5"], bonne: 0,
      explication: "√50 = √(25 × 2) = 5√2." },
    { type: "choix", enonce: "Vrai ou faux : √(9 + 16) = √9 + √16.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : √25 = 5 alors que 3 + 4 = 7." },
    { type: "choix", enonce: "Les solutions de x² = 16 sont…", choix: ["4 seulement", "−4 et 4", "8", "aucune"], bonne: 1,
      explication: "4² = 16 et (−4)² = 16 : deux solutions." }
  ],

  banque: [
    { type: "choix", enonce: "(2³)² = ?", choix: ["2⁶", "2⁵", "2⁹", "4⁵"], bonne: 0,
      explication: "Puissance de puissance : on multiplie les exposants, 3 × 2 = 6." },
    { type: "choix", enonce: "3⁻² = ?", choix: ["1/9", "−9", "−6", "1/6"], bonne: 0,
      explication: "3⁻² = 1/3² = 1/9. Un exposant négatif ne rend pas le nombre négatif." },
    { type: "nombre", enonce: "Calcule √12 × √3.", reponse: 6,
      explication: "√12 × √3 = √36 = 6." },
    { type: "choix", enonce: "L'équation x² = −4 a…", choix: ["deux solutions, 2 et −2", "une solution, −2", "aucune solution"], bonne: 2,
      explication: "Un carré est toujours positif ou nul : il ne peut pas valoir −4." },
    { type: "choix", enonce: "L'écriture scientifique de 0,000 72 est…", choix: ["7,2 × 10⁻⁴", "72 × 10⁻⁵", "7,2 × 10⁴", "0,72 × 10⁻³"], bonne: 0,
      explication: "On décale la virgule de 4 rangs vers la droite pour obtenir 7,2 : exposant −4." },
    { type: "nombre", enonce: "Combien vaut (√7)² ?", reponse: 7,
      explication: "Par définition, (√a)² = a pour a positif." }
  ]
});
