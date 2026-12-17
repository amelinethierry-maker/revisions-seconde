/* CHAPITRE : Calcul littéral et identités remarquables (maths, Seconde, trimestre 1). */
REVISION.ajouterChapitre({
  matiere: "maths",
  id: "calcul-litteral",
  titre: "Calcul littéral et identités remarquables",
  accroche: "Développer, factoriser, et savoir quelle forme choisir selon la question.",
  trimestre: 1,
  duree: "30 min",

  sections: [
    {
      id: "developper",
      titre: "Développer",
      html: `
        <p><b>Développer</b>, c'est transformer un produit en somme. Deux règles de base (la distributivité) :</p>
        <div class="formule">k(a + b) = ka + kb</div>
        <div class="formule">(a + b)(c + d) = ac + ad + bc + bd</div>
        <div class="exemple"><b>Exemple</b>
          (x + 2)(3x − 5) = 3x² − 5x + 6x − 10 = 3x² + x − 10.</div>
        <div class="piege"><b>Piège</b>
          Un signe moins devant une parenthèse change <i>tous</i> les signes à l'intérieur : 4 − (x − 3) = 4 − x + 3 = 7 − x.</div>`
    },
    {
      id: "identites",
      titre: "Les trois identités remarquables",
      html: `
        <p>Trois développements reviennent tellement souvent qu'on les apprend par cœur :</p>
        <div class="formule">(a + b)² = a² + 2ab + b²</div>
        <div class="formule">(a − b)² = a² − 2ab + b²</div>
        <div class="formule">(a + b)(a − b) = a² − b²</div>
        <div class="labo">
          <svg viewBox="0 0 220 220" role="img" aria-label="Carré de côté a + b découpé en un carré a², un carré b² et deux rectangles ab">
            <rect x="10" y="10" width="130" height="130" fill="var(--pen)" opacity=".85"/>
            <rect x="140" y="10" width="70" height="130" fill="var(--hl)"/>
            <rect x="10" y="140" width="130" height="70" fill="var(--hl)"/>
            <rect x="140" y="140" width="70" height="70" fill="var(--acc)"/>
            <rect x="10" y="10" width="200" height="200" fill="none" stroke="var(--ink)" stroke-width="2"/>
            <text x="75" y="80" fill="#fff" font-size="20" font-weight="700" text-anchor="middle">a²</text>
            <text x="175" y="80" fill="#15172e" font-size="18" font-weight="700" text-anchor="middle">ab</text>
            <text x="75" y="180" fill="#15172e" font-size="18" font-weight="700" text-anchor="middle">ab</text>
            <text x="175" y="181" fill="#fff" font-size="20" font-weight="700" text-anchor="middle">b²</text>
          </svg>
          <div><p><b>Pourquoi (a + b)² = a² + 2ab + b² ?</b> Prends un carré de côté a + b. Son aire est (a + b)². Découpe-le : un carré de côté a (aire a²), un carré de côté b (aire b²), et deux rectangles a × b. Total : a² + 2ab + b².</p>
          <p>Le « 2ab » que tout le monde oublie, ce sont les deux rectangles jaunes.</p></div>
        </div>
        <div class="piege"><b>Le piège classique</b>
          (x + 3)² ≠ x² + 9. Il manque le double produit : (x + 3)² = x² + 6x + 9.</div>`
    },
    {
      id: "factoriser",
      titre: "Factoriser",
      html: `
        <p><b>Factoriser</b>, c'est l'inverse : transformer une somme en produit. Deux outils :</p>
        <p><b>1. Le facteur commun</b>, qu'on « met devant » :</p>
        <div class="exemple">3x² + 6x = 3x × x + 3x × 2 = 3x(x + 2)<br>
          (x + 1)(2x − 3) + (x + 1)(x + 5) = (x + 1)[(2x − 3) + (x + 5)] = (x + 1)(3x + 2)</div>
        <p><b>2. Les identités remarquables lues de droite à gauche</b> :</p>
        <div class="exemple">x² − 49 = x² − 7² = (x − 7)(x + 7)<br>
          x² − 10x + 25 = x² − 2 × x × 5 + 5² = (x − 5)²<br>
          (x + 2)² − 16 = (x + 2 − 4)(x + 2 + 4) = (x − 2)(x + 6)</div>
        <div class="astuce"><b>Réflexe</b>
          Une différence de deux carrés (« truc² − machin² ») ? C'est a² − b², ça se factorise toujours en (a − b)(a + b).</div>`
    },
    {
      id: "bonne-forme",
      titre: "Choisir la bonne forme",
      html: `
        <p>Une même expression a plusieurs écritures, et chacune sert à quelque chose. Prenons f(x) = (x − 1)² − 4 :</p>
        <ul>
          <li>forme <b>développée</b> : f(x) = x² − 2x − 3 → idéale pour calculer f(0) = −3 ;</li>
          <li>forme <b>factorisée</b> : f(x) = (x − 3)(x + 1) → idéale pour résoudre f(x) = 0 (x = 3 ou x = −1) ;</li>
          <li>forme de départ : (x − 1)² − 4 → montre que f(x) ≥ −4 pour tout x, car un carré est positif.</li>
        </ul>
        <p><b>Isoler une variable</b> dans une formule, c'est aussi du calcul littéral. Si U = R × I, alors R = U / I. Si V = πr²h, alors h = V / (πr²).</p>`
    },
    {
      id: "a-retenir",
      titre: "À retenir en 30 secondes",
      html: `
        <ul>
          <li>(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².</li>
          <li>Développer = produit → somme. Factoriser = somme → produit.</li>
          <li>Factoriser : d'abord chercher un facteur commun, sinon une identité remarquable.</li>
          <li>Pour f(x) = 0 : forme factorisée. Pour f(0) : forme développée.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Trois formes pour une fonction",
      enonce: `<p>Soit f(x) = (x − 1)² − 4. a) Développe f(x). b) Factorise f(x). c) Calcule f(0) et résous f(x) = 0 en choisissant à chaque fois la forme la plus pratique.</p>`,
      correction: `<p>a) (x − 1)² − 4 = x² − 2x + 1 − 4 = x² − 2x − 3.</p><p>b) C'est a² − b² avec a = x − 1 et b = 2 : f(x) = (x − 1 − 2)(x − 1 + 2) = (x − 3)(x + 1).</p><p>c) Avec la forme développée : f(0) = −3. Avec la forme factorisée : (x − 3)(x + 1) = 0 donne x = 3 ou x = −1.</p>`
    },
    {
      titre: "Une preuve avec une identité",
      enonce: `<p>Démontre que pour tout entier n, (n + 1)² − n² est un nombre impair.</p>`,
      correction: `<p>(n + 1)² − n² = n² + 2n + 1 − n² = 2n + 1. C'est de la forme 2 × (entier) + 1 : c'est impair.</p><p>Bonus : on vient de prouver que l'écart entre deux carrés consécutifs est toujours impair (1, 4, 9, 16 : écarts 3, 5, 7…).</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "Développer (x + 3)² donne…", choix: ["x² + 9", "x² + 6x + 9", "x² + 3x + 9", "2x + 6"], bonne: 1,
      explication: "(a + b)² = a² + 2ab + b² avec a = x et b = 3 : x² + 6x + 9." },
    { type: "choix", enonce: "Développer (2x − 1)² donne…", choix: ["4x² − 1", "4x² − 4x + 1", "4x² + 1", "2x² − 4x + 1"], bonne: 1,
      explication: "(2x)² − 2 × 2x × 1 + 1² = 4x² − 4x + 1. Attention, (2x)² = 4x²." },
    { type: "choix", enonce: "(x − 5)(x + 5) = ?", choix: ["x² − 25", "x² + 25", "x² − 10x − 25", "x² − 10"], bonne: 0,
      explication: "C'est (a − b)(a + b) = a² − b² : x² − 25." },
    { type: "choix", enonce: "Factoriser x² − 49 donne…", choix: ["(x − 7)²", "(x − 7)(x + 7)", "x(x − 49)", "(x − 49)(x + 1)"], bonne: 1,
      explication: "Différence de deux carrés : x² − 7² = (x − 7)(x + 7)." },
    { type: "choix", enonce: "Factoriser 3x² + 6x donne…", choix: ["3x(x + 2)", "3(x² + 6x)", "x(3x + 2)", "3x(x + 6)"], bonne: 0,
      explication: "Le facteur commun est 3x : 3x × x + 3x × 2." },
    { type: "choix", enonce: "x² − 10x + 25 = ?", choix: ["(x + 5)²", "(x − 5)²", "(x − 5)(x + 5)", "(x − 25)²"], bonne: 1,
      explication: "C'est a² − 2ab + b² avec a = x et b = 5." },
    { type: "nombre", enonce: "Pour x = 10, combien vaut (x + 1)² − x² ?", reponse: 21,
      explication: "(x + 1)² − x² = 2x + 1, donc 21 pour x = 10. (Ou 121 − 100.)" },
    { type: "choix", enonce: "Si U = R × I, alors R = ?", choix: ["U × I", "U / I", "I / U", "U − I"], bonne: 1,
      explication: "On divise les deux côtés par I." },
    { type: "choix", enonce: "Factoriser (x + 1)(2x − 3) + (x + 1)(x + 5) donne…", choix: ["(x + 1)(3x + 2)", "(x + 1)(x − 8)", "(x + 1)²(3x + 2)", "(2x − 3)(x + 5)"], bonne: 0,
      explication: "Facteur commun (x + 1), il reste (2x − 3) + (x + 5) = 3x + 2." },
    { type: "nombre", enonce: "Sans calculatrice : combien vaut 101² ? (pense à (100 + 1)²)", reponse: 10201,
      explication: "100² + 2 × 100 × 1 + 1² = 10 000 + 200 + 1 = 10 201." }
  ],

  banque: [
    { type: "nombre", enonce: "Sans calculatrice : 99 × 101 = ?", reponse: 9999,
      explication: "(100 − 1)(100 + 1) = 100² − 1 = 9 999." },
    { type: "choix", enonce: "Factoriser 4x² − 12x + 9 donne…", choix: ["(2x − 3)²", "(4x − 3)²", "(2x + 3)²", "(2x − 9)(2x − 1)"], bonne: 0,
      explication: "(2x)² − 2 × 2x × 3 + 3² = (2x − 3)²." },
    { type: "choix", enonce: "Développer (x − 2)(x + 3) donne…", choix: ["x² + x − 6", "x² − x − 6", "x² − 6", "x² + 5x − 6"], bonne: 0,
      explication: "x² + 3x − 2x − 6 = x² + x − 6." },
    { type: "choix", enonce: "Dans V = πr²h, on isole h : h = ?", choix: ["V / (πr²)", "V − πr²", "V × πr²", "πr² / V"], bonne: 0,
      explication: "On divise les deux côtés par πr²." },
    { type: "nombre", enonce: "Calcule (√3 + 1)(√3 − 1).", reponse: 2,
      explication: "(a + b)(a − b) = a² − b² : 3 − 1 = 2." },
    { type: "choix", enonce: "Factoriser (x + 2)² − 16 donne…", choix: ["(x − 2)(x + 6)", "(x + 2)(x − 14)", "(x − 14)(x + 18)", "(x + 6)²"], bonne: 0,
      explication: "a² − b² avec a = x + 2 et b = 4 : (x + 2 − 4)(x + 2 + 4)." }
  ]
});
