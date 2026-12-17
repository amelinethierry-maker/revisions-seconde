/* CHAPITRE : Multiples, diviseurs et nombres premiers (maths, Seconde, trimestre 1). */
REVISION.ajouterChapitre({
  matiere: "maths",
  id: "arithmetique",
  titre: "Multiples, diviseurs, nombres premiers",
  accroche: "Les entiers ont leurs secrets : qui divise qui, et pourquoi 1 n'est pas premier.",
  trimestre: 1,
  duree: "25 min",

  sections: [
    {
      id: "multiples",
      titre: "Multiples et diviseurs",
      html: `
        <p>Soit a et b deux entiers. On dit que <b>a est un multiple de b</b> s'il existe un entier k tel que :</p>
        <div class="formule">a = k × b</div>
        <p>On dit aussi que <b>b est un diviseur de a</b>, ou que b divise a. Exemple : 42 = 6 × 7, donc 42 est un multiple de 7, et 7 est un diviseur de 42.</p>
        <div class="astuce"><b>Les critères de divisibilité (rappel du collège)</b>
          Par 2 : le chiffre des unités est pair. Par 5 : il finit par 0 ou 5. Par 10 : il finit par 0.
          Par 3 : la somme des chiffres est un multiple de 3. Par 9 : la somme des chiffres est un multiple de 9.</div>
        <p>En Python, on teste si a est un multiple de b avec le reste de la division (l'opérateur %) :</p>
        <pre><code>def est_multiple(a, b):
    return a % b == 0</code></pre>`
    },
    {
      id: "pair-impair",
      titre: "Pair, impair, et deux démonstrations",
      html: `
        <p>Un entier <b>pair</b> s'écrit <b>2k</b>, un entier <b>impair</b> s'écrit <b>2k + 1</b> (avec k entier). C'est cette écriture qui permet de démontrer des choses pour <i>tous</i> les entiers d'un coup, pas juste sur trois exemples.</p>
        <details class="demo"><summary>Démonstration : la somme de deux multiples de a est un multiple de a</summary>
          <p>Si m = k × a et n = k' × a, alors m + n = k a + k' a = (k + k') × a. Comme k + k' est un entier, m + n est un multiple de a.</p>
        </details>
        <details class="demo"><summary>Démonstration : le carré d'un nombre impair est impair</summary>
          <p>Soit n = 2k + 1. Alors n² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1.</p>
          <p>C'est de la forme 2 × (un entier) + 1, donc n² est impair.</p>
        </details>
        <div class="piege"><b>Piège</b>
          Pour écrire deux impairs différents, n'utilise pas le même k : 2k + 1 et 2k' + 1. Sinon tu parles deux fois du même nombre.</div>`
    },
    {
      id: "premiers",
      titre: "Les nombres premiers",
      html: `
        <p>Un nombre est <b>premier</b> s'il a <b>exactement deux diviseurs</b> : 1 et lui-même.</p>
        <p>Les premiers jusqu'à 30 : <mark>2, 3, 5, 7, 11, 13, 17, 19, 23, 29</mark>.</p>
        <div class="piege"><b>Piège</b>
          1 n'est pas premier : il n'a qu'un seul diviseur. Et 2 est le seul nombre premier pair.</div>
        <p><b>Tester si n est premier</b> : on essaie de le diviser par 2, 3, 5, 7… et on peut s'arrêter dès que le diviseur dépasse √n. Exemple : pour 97, √97 ≈ 9,8 ; ni 2, ni 3, ni 5, ni 7 ne divisent 97, donc 97 est premier.</p>
        <p><b>Décomposition en facteurs premiers</b> : tout entier ≥ 2 s'écrit comme un produit de nombres premiers. On divise par 2 tant qu'on peut, puis par 3, etc.</p>
        <div class="formule">60 = 2² × 3 × 5</div>`
    },
    {
      id: "fractions",
      titre: "Rendre une fraction irréductible",
      html: `
        <p>Une fraction est <b>irréductible</b> quand on ne peut plus la simplifier : numérateur et dénominateur n'ont plus de diviseur commun (à part 1).</p>
        <p>La méthode qui marche à tous les coups : décomposer en facteurs premiers et barrer ce qui est commun.</p>
        <div class="exemple"><b>Exemple</b>
          84/126 = (2² × 3 × 7) / (2 × 3² × 7). On barre un 2, un 3 et le 7 : il reste 2/3.</div>`
    },
    {
      id: "a-retenir",
      titre: "À retenir en 30 secondes",
      html: `
        <ul>
          <li>a multiple de b ⟺ a = k × b avec k entier.</li>
          <li>Pair = 2k, impair = 2k + 1. C'est l'outil pour démontrer.</li>
          <li>Premier = exactement deux diviseurs. 1 n'est pas premier, 2 est le seul premier pair.</li>
          <li>Pour tester n : diviseurs premiers jusqu'à √n.</li>
          <li>Fraction irréductible : on décompose et on simplifie tout ce qui est commun.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Trois entiers qui se suivent",
      enonce: `<p>Démontre que la somme de trois entiers consécutifs est toujours un multiple de 3.</p>`,
      correction: `<p>On appelle n le premier entier : les trois sont n, n + 1 et n + 2.</p><p>Leur somme vaut n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1). Comme n + 1 est un entier, la somme est un multiple de 3.</p>`
    },
    {
      titre: "221 est-il premier ?",
      enonce: `<p>Sans calculatrice ou presque : 221 est-il un nombre premier ?</p>`,
      correction: `<p>√221 ≈ 14,9 : il suffit de tester 2, 3, 5, 7, 11 et 13.</p><p>221 est impair, la somme de ses chiffres (5) n'est pas un multiple de 3, il ne finit pas par 0 ou 5. 221 = 7 × 31 + 4, pas divisible par 7. 221 = 11 × 20 + 1, pas par 11. Mais 13 × 17 = 221.</p><p>Donc 221 n'est pas premier.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "91 est-il un nombre premier ?", choix: ["Oui", "Non"], bonne: 1,
      explication: "Non : 91 = 7 × 13. Il a l'air premier, c'est un piège classique." },
    { type: "choix", enonce: "Lequel de ces nombres est premier ?", choix: ["21", "27", "29", "33"], bonne: 2,
      explication: "21 = 3 × 7, 27 = 3 × 9, 33 = 3 × 11. 29 n'a que 1 et 29 comme diviseurs." },
    { type: "nombre", enonce: "Quel est le plus petit nombre premier ?", reponse: 2,
      explication: "2 : ses seuls diviseurs sont 1 et 2. (1 n'est pas premier.)" },
    { type: "choix", enonce: "Vrai ou faux : 1 est un nombre premier.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : un premier a exactement deux diviseurs, et 1 n'en a qu'un." },
    { type: "choix", enonce: "La décomposition en facteurs premiers de 60 est…", choix: ["2² × 3 × 5", "2 × 30", "4 × 15", "2 × 3 × 10"], bonne: 0,
      explication: "4, 15, 30 et 10 ne sont pas premiers. 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5." },
    { type: "choix", enonce: "La forme irréductible de 84/126 est…", choix: ["2/3", "4/6", "14/21", "3/2"], bonne: 0,
      explication: "84 = 2² × 3 × 7 et 126 = 2 × 3² × 7 : il reste 2/3." },
    { type: "choix", enonce: "Si n est un entier, le nombre 2n + 1 est…", choix: ["toujours pair", "toujours impair", "ça dépend de n"], bonne: 1,
      explication: "2n est pair, et on ajoute 1 : c'est la définition d'un impair." },
    { type: "nombre", enonce: "Combien 36 a-t-il de diviseurs (positifs) ?", reponse: 9,
      explication: "1, 2, 3, 4, 6, 9, 12, 18, 36 : neuf diviseurs." },
    { type: "choix", enonce: "123 est-il divisible par 3 ?", choix: ["Oui", "Non"], bonne: 0,
      explication: "1 + 2 + 3 = 6, multiple de 3. Effectivement 123 = 3 × 41." },
    { type: "choix", enonce: "La somme de deux nombres impairs est…", choix: ["toujours paire", "toujours impaire", "ça dépend"], bonne: 0,
      explication: "(2k + 1) + (2k' + 1) = 2(k + k' + 1) : toujours paire." }
  ],

  banque: [
    { type: "nombre", enonce: "Quel est le plus grand multiple de 7 inférieur ou égal à 100 ?", reponse: 98,
      explication: "7 × 14 = 98 et 7 × 15 = 105 dépasse 100." },
    { type: "choix", enonce: "Le produit de deux entiers consécutifs n(n + 1) est…", choix: ["toujours pair", "toujours impair", "ça dépend"], bonne: 0,
      explication: "L'un des deux est forcément pair, donc le produit aussi." },
    { type: "nombre", enonce: "72 = 2ⁿ × 3². Combien vaut n ?", reponse: 3,
      explication: "72 = 8 × 9 = 2³ × 3²." },
    { type: "choix", enonce: "En Python, a % b == 0 vaut True quand…", choix: ["a est un multiple de b", "b est un multiple de a", "a et b sont premiers", "a est plus grand que b"], bonne: 0,
      explication: "a % b est le reste de la division de a par b. Reste nul : b divise a." },
    { type: "choix", enonce: "La forme irréductible de 45/60 est…", choix: ["3/4", "9/12", "15/20", "4/3"], bonne: 0,
      explication: "45 = 3² × 5 et 60 = 2² × 3 × 5 : on simplifie par 15, il reste 3/4." },
    { type: "choix", enonce: "Pour savoir si 97 est premier, quels diviseurs suffit-il de tester ?", choix: ["2, 3, 5 et 7", "tous les nombres de 2 à 96", "seulement 2", "2, 3, 5, 7, 11 et 13"], bonne: 0,
      explication: "√97 ≈ 9,8 : on teste les premiers jusqu'à 9, soit 2, 3, 5 et 7." }
  ]
});
