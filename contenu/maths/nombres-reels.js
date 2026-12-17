/* CHAPITRE : Nombres réels, intervalles et valeur absolue (maths, Seconde, trimestre 1). */
REVISION.ajouterChapitre({
  matiere: "maths",
  id: "nombres-reels",
  titre: "Nombres réels et intervalles",
  accroche: "Ranger tous les nombres dans les bonnes boîtes, et parler de distances.",
  trimestre: 1,
  duree: "25 min",

  sections: [
    {
      id: "ensembles",
      titre: "Les familles de nombres",
      html: `
        <p>Les nombres sont rangés en boîtes, et chaque boîte est contenue dans la suivante, comme des poupées russes :</p>
        <div class="formule">ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ</div>
        <ul>
          <li><b>ℕ</b>, les <b>entiers naturels</b> : 0, 1, 2, 3…</li>
          <li><b>ℤ</b>, les <b>entiers relatifs</b> : on ajoute les négatifs (−3, −2, −1…).</li>
          <li><b>𝔻</b>, les <b>décimaux</b> : ceux qui s'écrivent avec un nombre <i>fini</i> de chiffres après la virgule, comme 2,75 ou −0,1.</li>
          <li><b>ℚ</b>, les <b>rationnels</b> : tous les quotients a/b d'entiers (b ≠ 0), comme 1/3 ou −7/4.</li>
          <li><b>ℝ</b>, les <b>réels</b> : tous les nombres de la droite graduée, y compris ceux qui ne sont pas des fractions.</li>
        </ul>
        <p>Un réel qui n'est pas rationnel est dit <b>irrationnel</b>. Les stars : <b>√2</b> et <b>π</b>. Leur écriture décimale ne s'arrête jamais et ne se répète jamais.</p>
        <div class="piege"><b>Piège</b>
          1/3 = 0,333… est rationnel (c'est une fraction) mais <i>pas</i> décimal : les 3 ne s'arrêtent jamais.</div>
        <details class="demo"><summary>Démonstration : 1/3 n'est pas décimal</summary>
          <p>Si 1/3 était décimal, on pourrait l'écrire a/10ⁿ avec a entier. Alors 10ⁿ = 3a, donc 10ⁿ serait un multiple de 3.</p>
          <p>Mais la somme des chiffres de 10ⁿ (un 1 suivi de zéros) vaut 1, qui n'est pas un multiple de 3. Contradiction : 1/3 n'est pas décimal.</p>
        </details>
        <details class="demo"><summary>Démonstration : √2 est irrationnel</summary>
          <p>Supposons √2 = p/q, fraction irréductible. En élevant au carré : p² = 2q². Donc p² est pair, donc p est pair (le carré d'un impair est impair). On écrit p = 2k.</p>
          <p>Alors 4k² = 2q², soit q² = 2k² : q² est pair, donc q aussi. p et q sont tous les deux pairs, alors que la fraction était irréductible. Contradiction : √2 n'est pas rationnel.</p>
        </details>`
    },
    {
      id: "intervalles",
      titre: "Les intervalles",
      html: `
        <p>Un intervalle, c'est un « morceau » de la droite des réels, sans trou. On l'écrit avec deux bornes et des crochets.</p>
        <table class="signes">
          <tr><th>Les x tels que…</th><th>Intervalle</th></tr>
          <tr><td>2 ≤ x ≤ 5</td><td>[2 ; 5]</td></tr>
          <tr><td>2 &lt; x &lt; 5</td><td>]2 ; 5[</td></tr>
          <tr><td>2 ≤ x &lt; 5</td><td>[2 ; 5[</td></tr>
          <tr><td>x ≥ 2</td><td>[2 ; +∞[</td></tr>
          <tr><td>x &lt; 5</td><td>]−∞ ; 5[</td></tr>
        </table>
        <div class="astuce"><b>Comment s'en souvenir</b>
          Crochet tourné <b>vers le nombre</b> : il est dedans. Crochet qui <b>lui tourne le dos</b> : il est exclu. Et du côté de ∞, le crochet est toujours ouvert, car l'infini n'est pas un nombre qu'on atteint.</div>
        <p>ℝ tout entier s'écrit ]−∞ ; +∞[.</p>`
    },
    {
      id: "valeur-absolue",
      titre: "La valeur absolue, une histoire de distance",
      html: `
        <p>La <b>valeur absolue</b> d'un nombre a, notée <b>|a|</b>, c'est sa <b>distance à 0</b> sur la droite graduée. Une distance n'est jamais négative :</p>
        <div class="formule">|7| = 7  ·  |−7| = 7  ·  |0| = 0</div>
        <p>Plus utile encore : <b>|a − b|</b> est la <b>distance entre a et b</b>. Par exemple, la distance entre −3 et 4 est |4 − (−3)| = 7.</p>
        <p>Du coup, « |x − 3| ≤ 2 » se lit : « x est à une distance au plus 2 de 3 ». Ça donne tous les x entre 1 et 5 :</p>
        <div class="formule">|x − a| ≤ r ⟺ x ∈ [a − r ; a + r]</div>
        <div class="piege"><b>Piège</b>
          Avec |x + 1|, le centre est −1 (car x + 1 = x − (−1)). Donc |x + 1| ≤ 3 donne [−4 ; 2].</div>`
    },
    {
      id: "encadrement",
      titre: "Encadrer et arrondir",
      html: `
        <p>On ne peut pas écrire √2 en entier, mais on peut le coincer entre deux décimaux :</p>
        <div class="formule">1,41 &lt; √2 &lt; 1,42</div>
        <p>C'est un <b>encadrement d'amplitude 10⁻²</b> (l'écart entre les deux bornes vaut 0,01). Plus l'amplitude est petite, plus c'est précis.</p>
        <p><b>Arrondir</b> au centième, c'est garder 2 chiffres après la virgule en regardant le 3ᵉ : π = 3,14159… s'arrondit à 3,14 ; 2,678 s'arrondit à 2,68.</p>
        <div class="astuce"><b>Chiffres significatifs</b>
          On compte à partir du premier chiffre non nul. 0,004 52 a 3 chiffres significatifs. Dans un résultat de physique ou de maths appliquées, on garde à peu près autant de chiffres significatifs que dans les données.</div>`
    },
    {
      id: "a-retenir",
      titre: "À retenir en 30 secondes",
      html: `
        <ul>
          <li>ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ. √2 et π sont irrationnels, 1/3 est rationnel mais pas décimal.</li>
          <li>Crochet tourné vers le nombre = inclus. Côté ∞ : toujours ouvert.</li>
          <li>|a| = distance de a à 0 ; |a − b| = distance entre a et b.</li>
          <li>|x − a| ≤ r ⟺ x ∈ [a − r ; a + r].</li>
          <li>Encadrement d'amplitude 10⁻ⁿ : deux décimaux à n chiffres après la virgule qui coincent le nombre.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Traduire en intervalles",
      enonce: `<p>Écris avec un intervalle l'ensemble des réels x tels que : a) −1 ≤ x &lt; 4 ; b) x &gt; 2 ; c) |x − 1| ≤ 0,5.</p>`,
      correction: `<p>a) [−1 ; 4[ (−1 inclus, 4 exclu).</p><p>b) ]2 ; +∞[ (2 exclu).</p><p>c) Les x à distance au plus 0,5 de 1 : [0,5 ; 1,5].</p>`
    },
    {
      titre: "22/7, une bonne approximation de π ?",
      enonce: `<p>a) Donne un encadrement de 22/7 d'amplitude 10⁻². b) Sachant que π = 3,14159…, compare 22/7 et π.</p>`,
      correction: `<p>a) À la calculatrice, 22/7 = 3,142857… donc 3,14 &lt; 22/7 &lt; 3,15.</p><p>b) 22/7 = 3,1428… et π = 3,1415… : les deux nombres ont les mêmes 2 premières décimales, mais au millième 22/7 est plus grand. Donc 22/7 &gt; π, avec un écart d'environ 0,001 : une approximation correcte, mais pas égale à π.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "Le nombre −7 appartient à…", choix: ["ℕ", "ℤ mais pas ℕ", "ℚ mais pas ℤ", "aucun de ces ensembles"], bonne: 1,
      explication: "−7 est un entier négatif : il est dans ℤ, mais pas dans ℕ (qui ne contient que les entiers positifs ou nuls)." },
    { type: "choix", enonce: "Le nombre 1/3 est…", choix: ["décimal", "rationnel mais pas décimal", "irrationnel"], bonne: 1,
      explication: "C'est une fraction, donc rationnel. Mais 0,333… ne s'arrête jamais, donc il n'est pas décimal." },
    { type: "choix", enonce: "Lequel de ces nombres est irrationnel ?", choix: ["√9", "0,25", "√2", "22/7"], bonne: 2,
      explication: "√9 = 3, 0,25 = 1/4 et 22/7 sont rationnels. √2 est le classique irrationnel." },
    { type: "choix", enonce: "L'ensemble des réels x tels que −2 &lt; x ≤ 5 s'écrit…", choix: ["]−2 ; 5]", "[−2 ; 5[", "]−2 ; 5[", "[−2 ; 5]"], bonne: 0,
      explication: "−2 est exclu (crochet ouvert ]) et 5 est inclus (crochet fermé ])." },
    { type: "choix", enonce: "« x ≥ 3 » s'écrit…", choix: ["[3 ; +∞[", "]3 ; +∞[", "]−∞ ; 3]", "[3 ; +∞]"], bonne: 0,
      explication: "3 est inclus, et côté +∞ le crochet est toujours ouvert." },
    { type: "choix", enonce: "Vrai ou faux : 5 ∈ [2 ; 5[.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : le crochet [ après le 5 lui tourne le dos, donc 5 est exclu." },
    { type: "nombre", enonce: "Combien vaut |−8| ?", reponse: 8,
      explication: "La distance entre −8 et 0 est 8." },
    { type: "nombre", enonce: "Quelle est la distance entre −3 et 4 sur la droite graduée ?", reponse: 7,
      explication: "|4 − (−3)| = |7| = 7." },
    { type: "choix", enonce: "|x − 3| ≤ 2 équivaut à…", choix: ["x ∈ [1 ; 5]", "x ∈ [−2 ; 2]", "x ∈ [3 ; 5]", "x ≤ 5"], bonne: 0,
      explication: "x est à distance au plus 2 de 3 : entre 3 − 2 = 1 et 3 + 2 = 5." },
    { type: "nombre", enonce: "Arrondis π = 3,14159… au centième.", reponse: 3.14,
      explication: "On garde 2 décimales en regardant la 3ᵉ (1, donc on ne monte pas) : 3,14." }
  ],

  banque: [
    { type: "choix", enonce: "|x + 1| ≤ 3 équivaut à…", choix: ["x ∈ [−4 ; 2]", "x ∈ [−2 ; 4]", "x ∈ [1 ; 3]", "x ∈ [−3 ; 3]"], bonne: 0,
      explication: "|x + 1| = |x − (−1)| : centre −1, rayon 3, donc de −4 à 2." },
    { type: "choix", enonce: "Un encadrement de √2 d'amplitude 10⁻¹ est…", choix: ["1,4 &lt; √2 &lt; 1,5", "1 &lt; √2 &lt; 2", "1,41 &lt; √2 &lt; 1,42", "1,3 &lt; √2 &lt; 1,5"], bonne: 0,
      explication: "√2 ≈ 1,414 et l'amplitude 10⁻¹ = 0,1 : entre 1,4 et 1,5." },
    { type: "nombre", enonce: "Combien vaut |2 − 7| ?", reponse: 5,
      explication: "|2 − 7| = |−5| = 5." },
    { type: "nombre", enonce: "Combien d'entiers relatifs appartiennent à l'intervalle [−2 ; 3[ ?", reponse: 5,
      explication: "−2, −1, 0, 1, 2 : cinq entiers (3 est exclu)." },
    { type: "choix", enonce: "Vrai ou faux : π est un nombre rationnel.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : π est irrationnel, ce n'est pas une fraction (22/7 n'en est qu'une approximation)." },
    { type: "choix", enonce: "Combien de chiffres significatifs a 0,004 52 ?", choix: ["3", "5", "6", "2"], bonne: 0,
      explication: "On compte à partir du premier chiffre non nul : 4, 5 et 2, soit 3 chiffres." }
  ]
});
