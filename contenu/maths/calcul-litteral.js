/*
  CHAPITRE : Calcul littéral et identités remarquables (maths, Seconde, trimestre 1).
  Cours vulgarisé : du concret vers la règle, un petit pas à la fois (modèle : nombres-reels.js).
*/
{
const V = REVISION.verif;

REVISION.ajouterChapitre({
  matiere: "maths",
  id: "calcul-litteral",
  titre: "Calcul littéral et identités remarquables",
  accroche: "Calculer avec des lettres, c'est calculer avec des nombres qu'on ne connaît pas encore. Et ça permet de démasquer des tours de magie.",
  trimestre: 1,
  duree: "50 min",

  sections: [
    {
      id: "magie",
      titre: "Un tour de magie pour commencer",
      html: `
        <p>Fais l'expérience avec un ami :</p>
        <ol class="etapes">
          <li>Pense à un nombre (par exemple 7).</li>
          <li>Ajoute 3 (→ 10).</li>
          <li>Multiplie par 2 (→ 20).</li>
          <li>Enlève 6 (→ 14).</li>
          <li>Divise par 2 (→ 7).</li>
        </ol>
        <p>On retombe toujours sur le nombre de départ ! Pourquoi ? Pour le prouver pour <b>tous</b> les nombres, on appelle le nombre de départ <b>x</b> et on suit les étapes : x → x + 3 → 2(x + 3) = 2x + 6 → 2x + 6 − 6 = 2x → 2x ÷ 2 = <b>x</b>.</p>
        <p>Voilà à quoi sert le <b>calcul littéral</b> (« avec des lettres ») : une lettre représente un nombre qu'on ne connaît pas, ou n'importe quel nombre. Les règles de calcul restent exactement les mêmes qu'avec des nombres.</p>`
    },
    {
      id: "ecrire",
      titre: "Étape 1 : les règles d'écriture, et ce qu'on a le droit d'additionner",
      html: `
        <p>Quelques conventions pour écrire plus vite :</p>
        <ul>
          <li>3x veut dire 3 × x (on ne met pas le signe ×) ;</li>
          <li>x² veut dire x × x ;</li>
          <li>1x s'écrit simplement x, et −1x s'écrit −x.</li>
        </ul>
        <p><b>On ne peut additionner que des choses de la même sorte</b>, comme on n'additionne pas des pommes et des euros :</p>
        <div class="exemple"><b>Exemples</b>
          2x + 3x = 5x (2 « x » plus 3 « x »)<br>
          4x² − x² = 3x²<br>
          2x + 3 reste 2x + 3 (des x et des nombres seuls)<br>
          x² + x reste x² + x (des x² et des x, ce n'est pas la même sorte)</div>
        <p><b>Réduire</b> une expression, c'est regrouper chaque sorte ensemble : 4x + 2 − x + 5 = (4x − x) + (2 + 5) = 3x + 7.</p>
        <div class="piege"><b>Erreur classique : 2x + 3 = 5x</b>
          Pourquoi on se trompe : on additionne tout ce qu'on voit. Teste avec x = 10 : 2 × 10 + 3 = 23, alors que 5 × 10 = 50. Ce n'est pas pareil, donc c'est faux.</div>
        <div class="astuce"><b>Le réflexe qui sauve</b>
          Un doute sur un calcul ? <b>Remplace x par un nombre simple</b> (2 ou 10) des deux côtés. Si tu ne trouves pas pareil, il y a une erreur.</div>
        ${V("Réduire 4x + 2 − x + 5 donne…", ["10x", "3x + 7", "5x + 7"], 1, "Les x ensemble : 4x − x = 3x. Les nombres ensemble : 2 + 5 = 7. Résultat : 3x + 7.")}`
    },
    {
      id: "distribuer",
      titre: "Étape 2 : développer, c'est distribuer",
      html: `
        <p>Pour acheter 3 menus composés d'un burger à 5 € et d'une boisson à 2 €, tu peux calculer 3 × (5 + 2) = 21, ou bien 3 × 5 + 3 × 2 = 15 + 6 = 21. Même résultat : le 3 se <b>distribue</b> sur chaque élément de la parenthèse.</p>
        <div class="formule">k(a + b) = ka + kb</div>
        <div class="labo">
          <svg viewBox="0 0 260 120" role="img" aria-label="Rectangle de hauteur k et de longueur a + b, découpé en deux rectangles ka et kb">
            <rect x="20" y="20" width="140" height="80" fill="var(--pen)" opacity=".85"/>
            <rect x="160" y="20" width="80" height="80" fill="var(--hl)"/>
            <rect x="20" y="20" width="220" height="80" fill="none" stroke="var(--ink)" stroke-width="2"/>
            <text x="90" y="66" fill="#fff" font-size="20" font-weight="700" text-anchor="middle">k × a</text>
            <text x="200" y="66" fill="#15172e" font-size="20" font-weight="700" text-anchor="middle">k × b</text>
            <text x="90" y="14" fill="var(--ink)" font-size="14" text-anchor="middle">a</text>
            <text x="200" y="14" fill="var(--ink)" font-size="14" text-anchor="middle">b</text>
            <text x="10" y="64" fill="var(--ink)" font-size="14" text-anchor="middle">k</text>
          </svg>
          <p>L'aire du grand rectangle (hauteur k, longueur a + b) est k(a + b). C'est aussi la somme des deux petits rectangles : ka + kb.</p>
        </div>
        <p><b>Développer</b>, c'est enlever les parenthèses en distribuant : 3(x + 4) = 3x + 12.</p>
        <div class="piege"><b>Erreur classique : −2(x − 5) = −2x − 10</b>
          Pourquoi on se trompe : on oublie que le −2 se multiplie aussi avec le −5. Or (−2) × (−5) = +10. La bonne réponse : −2x + 10.</div>
        <div class="piege"><b>Erreur classique : 4 − (x − 3) = 4 − x − 3</b>
          Un moins devant une parenthèse, c'est un « −1 × » : il change <b>tous</b> les signes à l'intérieur. 4 − (x − 3) = 4 − x + 3 = 7 − x.</div>
        ${V("Développer 5(2x − 3) donne…", ["10x − 3", "10x − 15", "7x − 8"], 1, "On distribue le 5 : 5 × 2x = 10x et 5 × (−3) = −15.")}`
    },
    {
      id: "double",
      titre: "Étape 3 : deux parenthèses, tout le monde se serre la main",
      html: `
        <p>Pour développer (a + b)(c + d), imagine que chaque terme de la première parenthèse doit « serrer la main » à chaque terme de la seconde. Ça fait 4 poignées de main :</p>
        <div class="formule">(a + b)(c + d) = ac + ad + bc + bd</div>
        <div class="exemple"><b>Exemple pas à pas : (x + 2)(x + 5)</b>
          x serre la main à x : x² ; x serre la main à 5 : 5x ;<br>
          2 serre la main à x : 2x ; 2 serre la main à 5 : 10.<br>
          Total : x² + 5x + 2x + 10, puis on réduit : <b>x² + 7x + 10</b>.<br>
          Vérification avec x = 1 : (1 + 2)(1 + 5) = 18 et 1 + 7 + 10 = 18. ✔</div>
        <div class="exemple"><b>Avec des signes moins : (x + 2)(3x − 5)</b>
          3x² − 5x + 6x − 10 = <b>3x² + x − 10</b>.</div>
        ${V("Développer (x + 1)(x + 4) donne…", ["x² + 4", "x² + 5x + 4", "x² + 4x + 1"], 1, "x² + 4x + x + 4 = x² + 5x + 4. (Test avec x = 1 : 2 × 5 = 10 et 1 + 5 + 4 = 10.)")}`
    },
    {
      id: "identites",
      titre: "Étape 4 : les trois identités remarquables",
      html: `
        <p>Trois développements reviennent tellement souvent qu'on leur a donné un nom. Ce ne sont que des cas particuliers de l'étape 3 :</p>
        <div class="exemple"><b>(a + b)²</b>, c'est (a + b)(a + b) = a² + ab + ba + b² = <b>a² + 2ab + b²</b>.</div>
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
          <div><p><b>Le dessin qui explique tout</b> : un carré de côté a + b a pour aire (a + b)². Découpe-le : un carré a², un carré b², et <b>deux</b> rectangles a × b (en jaune). Total : a² + 2ab + b².</p>
          <p>Le « 2ab » que tout le monde oublie, ce sont les deux rectangles jaunes.</p></div>
        </div>
        <p>Pour la troisième, les termes du milieu s'annulent : (a + b)(a − b) = a² − ab + ab − b² = a² − b².</p>
        <div class="piege"><b>Erreur classique : (x + 3)² = x² + 9</b>
          Pourquoi on se trompe : on met « le carré sur chaque morceau ». Teste avec x = 1 : (1 + 3)² = 16, mais 1 + 9 = 10. Il manque le double produit 2 × x × 3 = 6x : (x + 3)² = x² + 6x + 9.</div>
        ${V("(x − 4)² = ?", ["x² − 16", "x² − 8x + 16", "x² + 16"], 1, "a = x, b = 4 : a² − 2ab + b² = x² − 8x + 16.")}`
    },
    {
      id: "factoriser",
      titre: "Étape 5 : factoriser, le chemin du retour",
      html: `
        <p><b>Factoriser</b>, c'est l'inverse de développer : transformer une somme en produit. Comme écrire 12 = 3 × 4 au lieu de 12.</p>
        <p><b>La méthode en 3 étapes</b> :</p>
        <ol class="etapes">
          <li>Cherche un <b>facteur commun</b> à tous les termes, et « sors-le » devant.</li>
          <li>Sinon, cherche une <b>identité remarquable</b> lue à l'envers.</li>
          <li><b>Vérifie</b> en redéveloppant : tu dois retrouver l'expression de départ.</li>
        </ol>
        <div class="exemple"><b>Facteur commun</b>
          3x + 6 = 3 × x + 3 × 2 = <b>3(x + 2)</b>.<br>
          3x² + 6x = 3x × x + 3x × 2 = <b>3x(x + 2)</b>.<br>
          (x + 1)(2x − 3) + (x + 1)(x + 5) : le facteur commun est le bloc (x + 1) → (x + 1)[(2x − 3) + (x + 5)] = <b>(x + 1)(3x + 2)</b>.</div>
        <div class="exemple"><b>Identités à l'envers</b>
          x² − 49 = x² − 7² = <b>(x − 7)(x + 7)</b> (forme a² − b²).<br>
          x² − 10x + 25 = x² − 2 × x × 5 + 5² = <b>(x − 5)²</b>.<br>
          (x + 2)² − 16 = (x + 2)² − 4² = (x + 2 − 4)(x + 2 + 4) = <b>(x − 2)(x + 6)</b>.</div>
        <div class="astuce"><b>Le signal à repérer</b>
          « Quelque chose au carré MOINS autre chose au carré » ? C'est a² − b², ça se factorise toujours en (a − b)(a + b).</div>
        <div class="piege"><b>Erreur classique : (x + 1)(2x − 3) + (x + 1) = (x + 1)(2x − 3)</b>
          Pourquoi on se trompe : quand on sort (x + 1) du second terme, on croit qu'il ne reste rien. Il reste <b>1</b> (car x + 1 = 1 × (x + 1)). Résultat : (x + 1)(2x − 3 + 1) = (x + 1)(2x − 2).</div>
        ${V("Factoriser 5x + 10 donne…", ["5(x + 10)", "5(x + 2)", "x(5 + 10)"], 1, "5x = 5 × x et 10 = 5 × 2 : le facteur commun est 5. Vérification : 5(x + 2) = 5x + 10. ✔")}`
    },
    {
      id: "bonne-forme",
      titre: "Étape 6 : choisir la bonne forme, et isoler une lettre",
      html: `
        <p>Une même expression peut s'écrire de plusieurs façons, et chacune est un outil. Prenons f(x) = (x − 1)² − 4 :</p>
        <ul>
          <li><b>développée</b> : f(x) = x² − 2x − 3 → la plus pratique pour calculer f(0) = −3 ;</li>
          <li><b>factorisée</b> : f(x) = (x − 3)(x + 1) → la plus pratique pour résoudre f(x) = 0 (x = 3 ou x = −1, voir le chapitre sur les équations) ;</li>
          <li><b>de départ</b> : (x − 1)² − 4 → montre que f(x) ≥ −4, car un carré est toujours positif.</li>
        </ul>
        <p><b>Isoler une lettre dans une formule</b>, c'est aussi du calcul littéral, très utile en physique. On fait la même opération des deux côtés :</p>
        <div class="exemple"><b>Exemples</b>
          U = R × I. Pour avoir R, on divise les deux côtés par I : <b>R = U / I</b>.<br>
          V = πr²h. Pour avoir h, on divise par πr² : <b>h = V / (πr²)</b>.</div>
        ${V("Si d = v × t, alors t = ?", ["d × v", "d / v", "v / d"], 1, "On divise les deux côtés par v : t = d / v (le temps = la distance divisée par la vitesse).")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>On n'additionne que des termes de même sorte : 2x + 3x = 5x, mais 2x + 3 reste tel quel.</li>
          <li>Un doute ? Remplace x par un nombre simple des deux côtés.</li>
          <li>k(a + b) = ka + kb. Un moins devant une parenthèse change tous les signes.</li>
          <li>(a + b)(c + d) : chacun serre la main à chacun, 4 termes.</li>
          <li>(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².</li>
          <li>Factoriser : facteur commun, sinon identité à l'envers, puis vérifier en redéveloppant.</li>
          <li>f(x) = 0 → forme factorisée ; f(0) → forme développée.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Démasquer un tour de magie",
      enonce: `<p>Pense à un nombre, multiplie-le par 4, ajoute 8, divise le tout par 4, puis enlève ton nombre de départ. Tu trouves toujours 2. Prouve-le.</p>`,
      correction: `<p>On appelle x le nombre de départ. On suit les étapes : 4x, puis 4x + 8, puis (4x + 8)/4 = x + 2, puis x + 2 − x = 2.</p><p>Le résultat ne dépend pas de x : on trouve toujours 2.</p>`
    },
    {
      titre: "Trois formes pour une fonction",
      enonce: `<p>Soit f(x) = (x − 1)² − 4. a) Développe f(x). b) Factorise f(x). c) Calcule f(0) et résous f(x) = 0 en choisissant à chaque fois la forme la plus pratique.</p>`,
      correction: `<p>a) (x − 1)² − 4 = x² − 2x + 1 − 4 = x² − 2x − 3.</p><p>b) C'est a² − b² avec a = x − 1 et b = 2 : f(x) = (x − 1 − 2)(x − 1 + 2) = (x − 3)(x + 1).</p><p>c) Avec la forme développée : f(0) = −3. Avec la forme factorisée : (x − 3)(x + 1) = 0 donne x = 3 ou x = −1.</p>`
    },
    {
      titre: "Une preuve avec une identité",
      enonce: `<p>Démontre que pour tout entier n, (n + 1)² − n² est un nombre impair.</p>`,
      correction: `<p>(n + 1)² − n² = n² + 2n + 1 − n² = 2n + 1. C'est de la forme 2 × (entier) + 1 : c'est impair.</p><p>Bonus : l'écart entre deux carrés qui se suivent est toujours impair (1, 4, 9, 16 : écarts 3, 5, 7…).</p>`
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
}
