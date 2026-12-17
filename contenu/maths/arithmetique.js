/*
  CHAPITRE : Multiples, diviseurs et nombres premiers (maths, Seconde, trimestre 1).
  Cours vulgarisé : du concret vers la règle, un petit pas à la fois (modèle : nombres-reels.js).
*/
{
const V = REVISION.verif, D = REVISION.droite;

REVISION.ajouterChapitre({
  matiere: "maths",
  id: "arithmetique",
  titre: "Multiples, diviseurs, nombres premiers",
  accroche: "Partager des bonbons sans dispute, et découvrir les « briques » avec lesquelles on fabrique tous les nombres entiers.",
  trimestre: 1,
  duree: "45 min",

  sections: [
    {
      id: "partager",
      titre: "Partager sans dispute",
      html: `
        <p>Tu as un paquet de <b>24 bonbons</b> à partager avec tes amis, et tout le monde doit en avoir autant, sans en couper aucun.</p>
        <ul>
          <li>À 2 : 12 chacun. ✔</li>
          <li>À 3 : 8 chacun. ✔</li>
          <li>À 4 : 6 chacun. ✔</li>
          <li>À 5 : 24 ÷ 5 = 4,8. Il en reste 4 sur les bras. ✘</li>
          <li>À 6 : 4 chacun. ✔</li>
        </ul>
        <p>Quand le partage « tombe juste », les mathématiciens disent que le nombre de personnes est un <b>diviseur</b> de 24. Tout ce chapitre tourne autour de cette idée simple : <b>qui divise qui, sans reste</b>.</p>
        <div class="astuce"><b>À quoi ça sert ?</b>
          À simplifier des fractions, à organiser des groupes ou des rangées, à trouver des horaires qui se répètent… et, plus surprenant, à sécuriser les paiements par carte bancaire sur Internet : le chiffrement repose sur les nombres premiers.</div>`
    },
    {
      id: "multiples",
      titre: "Étape 1 : multiple et diviseur, deux façons de dire la même chose",
      html: `
        <p>Tu connais 6 × 4 = 24 par cœur. Cette égalité peut se lire de deux façons :</p>
        <ul>
          <li><b>24 est un multiple de 6</b> (il est dans la table de 6) ;</li>
          <li><b>6 est un diviseur de 24</b> (24 se partage en 6 sans reste).</li>
        </ul>
        <p>C'est la même information, vue d'un côté ou de l'autre. En général, avec a et b deux entiers :</p>
        <div class="formule">a est un multiple de b ⟺ a = k × b, avec k entier</div>
        <p><b>Comment trouver tous les diviseurs d'un nombre ?</b> On les cherche <b>par paires</b>, en partant de 1 :</p>
        <div class="exemple"><b>Les diviseurs de 24</b>
          1 × 24 · 2 × 12 · 3 × 8 · 4 × 6. Ensuite, on retomberait sur des paires déjà trouvées (6 × 4…), on s'arrête.<br>
          Donc les diviseurs de 24 sont : 1, 2, 3, 4, 6, 8, 12, 24.</div>
        <div class="piege"><b>Erreur classique : mélanger « multiple » et « diviseur »</b>
          Pourquoi on se trompe : les deux mots parlent de la même multiplication. Astuce : le <b>multiple</b> est le <b>grand</b> nombre (24), le <b>diviseur</b> est le <b>petit</b> (6). Tout nombre est multiple de 1 et de lui-même.</div>
        ${V("35 est-il un multiple de 7 ?", ["Oui, car 35 = 5 × 7", "Non"], 0, "35 = 5 × 7 : 35 est dans la table de 7. On peut aussi dire que 7 est un diviseur de 35.")}`
    },
    {
      id: "criteres",
      titre: "Étape 2 : les trucs pour aller vite, et le reste",
      html: `
        <p>Pas besoin de poser la division à chaque fois. Ces <b>critères de divisibilité</b> se vérifient de tête :</p>
        <table class="signes">
          <tr><th>Divisible par…</th><th>si…</th><th>Exemple</th></tr>
          <tr><td>2</td><td>il finit par 0, 2, 4, 6 ou 8</td><td>358</td></tr>
          <tr><td>5</td><td>il finit par 0 ou 5</td><td>1 235</td></tr>
          <tr><td>10</td><td>il finit par 0</td><td>470</td></tr>
          <tr><td>3</td><td>la somme de ses chiffres est dans la table de 3</td><td>2 451 : 2+4+5+1 = 12</td></tr>
          <tr><td>9</td><td>la somme de ses chiffres est dans la table de 9</td><td>3 609 : 3+6+0+9 = 18</td></tr>
        </table>
        <div class="piege"><b>Erreur classique : « 13 est divisible par 3 car il finit par 3 »</b>
          Pourquoi on se trompe : on copie le critère de 2 et de 5 (qui regardent le dernier chiffre). Pour 3 et 9, on regarde la <b>somme des chiffres</b> : 1 + 3 = 4, pas dans la table de 3. 13 n'est pas divisible par 3.</div>
        <p><b>Le reste</b> : quand on divise 26 par 5, on obtient 5 et il reste 1 (26 = 5 × 5 + 1). Si le reste vaut <b>0</b>, le partage tombe juste : c'est un diviseur. En Python, le reste s'obtient avec <b>%</b> :</p>
        <pre><code>def est_multiple(a, b):
    return a % b == 0      # vrai si le reste de a ÷ b vaut 0</code></pre>
        ${V("Le nombre 2 451 est-il divisible par 3 ?", ["Oui", "Non"], 0, "2 + 4 + 5 + 1 = 12, qui est dans la table de 3. Donc oui : 2 451 = 3 × 817.")}`
    },
    {
      id: "pair-impair",
      titre: "Étape 3 : pair, impair, et pourquoi on écrit avec des lettres",
      html: `
        <p>Un nombre <b>pair</b> est un multiple de 2 : 0, 2, 4, 6… Un nombre <b>impair</b> ne l'est pas : 1, 3, 5, 7…</p>
        <p>Pour <b>démontrer</b> quelque chose sur <i>tous</i> les nombres pairs (il y en a une infinité !), on ne peut pas tous les tester. Alors on utilise une lettre :</p>
        <ul>
          <li>un nombre pair s'écrit <b>2k</b> (k entier) : 14 = 2 × 7 ;</li>
          <li>un nombre impair s'écrit <b>2k + 1</b> : 15 = 2 × 7 + 1.</li>
        </ul>
        <p>Le k est un entier « quelconque » : ce qu'on prouve avec lui marche pour tous les entiers d'un coup.</p>
        <div class="exemple"><b>Exemple guidé : la somme de deux multiples de a est un multiple de a</b>
          On prend deux multiples de a : m = k × a et n = k' × a (deux lettres différentes, car ce ne sont pas forcément les mêmes).<br>
          On additionne : m + n = k × a + k' × a = (k + k') × a.<br>
          k + k' est un entier, donc m + n est bien de la forme « entier × a ». ✔</div>
        <div class="exemple"><b>Exemple guidé : le carré d'un nombre impair est impair</b>
          On prend un impair : n = 2k + 1.<br>
          On calcule son carré : n² = (2k + 1)² = 4k² + 4k + 1.<br>
          On fait apparaître « 2 × quelque chose + 1 » : n² = 2(2k² + 2k) + 1. C'est un impair. ✔<br>
          (Vérifie sur un exemple : 7² = 49, impair.)</div>
        <div class="piege"><b>Erreur classique : écrire deux impairs 2k + 1 et 2k + 1</b>
          Pourquoi on se trompe : on réutilise la même lettre par réflexe. Mais alors on parle deux fois du même nombre ! Pour deux nombres différents, il faut 2k + 1 et 2k' + 1.</div>
        ${V("Avec k = 10, le nombre 2k + 1 vaut…", ["20", "21", "12"], 1, "2 × 10 + 1 = 21, un nombre impair, comme toujours avec 2k + 1.")}`
    },
    {
      id: "premiers",
      titre: "Étape 4 : les nombres premiers, les briques de base",
      html: `
        <p>Certains nombres se décomposent facilement : 12 = 3 × 4, 30 = 5 × 6. D'autres refusent : 7 ne s'écrit que 1 × 7. Ce sont les <b>nombres premiers</b>.</p>
        <div class="formule">Premier = exactement deux diviseurs : 1 et lui-même</div>
        <p>Les premiers jusqu'à 30 : <mark>2, 3, 5, 7, 11, 13, 17, 19, 23, 29</mark>.</p>
        <div class="piege"><b>Erreur classique : « 1 est premier »</b>
          Pourquoi on se trompe : 1 n'est divisible que par 1 et par lui-même… mais « 1 et lui-même », c'est le même nombre ! 1 n'a qu'<b>un</b> diviseur, pas deux. Il n'est pas premier.</div>
        <div class="piege"><b>Erreur classique : « tous les impairs sont premiers »</b>
          9 = 3 × 3, 15 = 3 × 5, 91 = 7 × 13. Et 2, qui est pair, est premier (c'est le seul).</div>
        <p><b>Comment tester si un nombre est premier ?</b> On essaie de le diviser par 2, 3, 5, 7, 11… et on peut s'arrêter dès qu'on dépasse <b>√n</b>.</p>
        <div class="astuce"><b>Pourquoi s'arrêter à √n ?</b>
          Si n = a × b, les deux nombres a et b ne peuvent pas être tous les deux plus grands que √n (sinon leur produit dépasserait n). Donc s'il existe un diviseur, on en trouve forcément un avant √n.</div>
        <div class="exemple"><b>97 est-il premier ?</b> √97 ≈ 9,8. On teste 2 (non, impair), 3 (9 + 7 = 16, non), 5 (ne finit pas par 0 ou 5), 7 (97 = 7 × 13 + 6, non). Aucun ne marche : 97 est premier.</div>
        ${V("Lequel de ces nombres est premier ?", ["21", "29", "27"], 1, "21 = 3 × 7 et 27 = 3 × 9. 29 n'a que 1 et 29 comme diviseurs.")}`
    },
    {
      id: "decomposition",
      titre: "Étape 5 : décomposer un nombre en facteurs premiers",
      html: `
        <p>Les nombres premiers sont comme des briques de LEGO : <b>tout entier à partir de 2 se construit en multipliant des nombres premiers</b>, et d'une seule façon (à l'ordre près).</p>
        <p><b>La méthode</b> : on divise par le plus petit nombre premier possible, encore et encore.</p>
        <ol class="etapes">
          <li>60 est pair : 60 ÷ 2 = 30.</li>
          <li>30 est pair : 30 ÷ 2 = 15.</li>
          <li>15 n'est pas pair, mais 1 + 5 = 6 : 15 ÷ 3 = 5.</li>
          <li>5 est premier : 5 ÷ 5 = 1. On s'arrête.</li>
        </ol>
        <p>On a divisé par 2, 2, 3 et 5, donc :</p>
        <div class="formule">60 = 2 × 2 × 3 × 5 = 2² × 3 × 5</div>
        <div class="piege"><b>Erreur classique : écrire 60 = 4 × 15</b>
          C'est juste comme calcul, mais ce n'est pas une décomposition en facteurs <b>premiers</b> : 4 et 15 ne sont pas premiers. Il faut continuer jusqu'à n'avoir que des briques premières.</div>
        ${V("La décomposition en facteurs premiers de 18 est…", ["2 × 9", "2 × 3²", "3 × 6"], 1, "18 ÷ 2 = 9, 9 ÷ 3 = 3, 3 ÷ 3 = 1 : 18 = 2 × 3 × 3 = 2 × 3².")}`
    },
    {
      id: "fractions",
      titre: "Étape 6 : rendre une fraction irréductible",
      html: `
        <p>Manger 6 parts d'une pizza coupée en 8, ou 3 parts d'une pizza coupée en 4 : c'est <b>la même quantité</b>. 6/8 = 3/4. On a <b>simplifié</b> en divisant en haut et en bas par 2.</p>
        <p>Une fraction est <b>irréductible</b> quand on ne peut plus la simplifier. Pour y arriver d'un coup, on décompose en haut et en bas, puis on barre ce qui est commun :</p>
        <div class="exemple"><b>Exemple : 84/126</b>
          84 = 2² × 3 × 7 et 126 = 2 × 3² × 7.<br>
          En commun : un 2, un 3 et le 7. On les barre.<br>
          Il reste en haut 2, en bas 3 : <b>84/126 = 2/3</b>.</div>
        <div class="piege"><b>Erreur classique : simplifier dans une somme</b>
          (6 + 2)/(6 + 3) n'est PAS égal à 2/3. Pourquoi on se trompe : on « barre » les 6 comme dans un produit. Mais on ne simplifie que des <b>facteurs</b> (des choses multipliées), jamais des termes additionnés. Ici, (6 + 2)/(6 + 3) = 8/9.</div>
        ${V("La forme irréductible de 15/25 est…", ["3/5", "5/15", "1/10"], 0, "15 = 3 × 5 et 25 = 5 × 5. On barre un 5 : il reste 3/5.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>a = k × b : a est un <b>multiple</b> de b, b est un <b>diviseur</b> de a.</li>
          <li>Diviseurs d'un nombre : on les cherche par paires.</li>
          <li>Divisible par 3 (ou 9) : somme des chiffres dans la table de 3 (ou 9).</li>
          <li>Pair = 2k, impair = 2k + 1 : c'est l'outil pour démontrer.</li>
          <li>Premier = exactement 2 diviseurs. 1 n'est pas premier, 2 est le seul premier pair. Test : jusqu'à √n.</li>
          <li>Décomposer : diviser par 2, 3, 5… jusqu'à 1. Exemple : 60 = 2² × 3 × 5.</li>
          <li>Fraction irréductible : on décompose et on barre les facteurs communs. Jamais dans une somme.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Trois entiers qui se suivent",
      enonce: `<p>Démontre que la somme de trois entiers consécutifs est toujours un multiple de 3.</p>`,
      correction: `<p>On teste d'abord pour comprendre : 4 + 5 + 6 = 15 = 3 × 5. Ça marche. Pour le prouver pour tous, on utilise une lettre.</p><p>On appelle n le premier entier : les trois sont n, n + 1 et n + 2.</p><p>Leur somme vaut n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1). Comme n + 1 est un entier, la somme est un multiple de 3.</p>`
    },
    {
      titre: "221 est-il premier ?",
      enonce: `<p>Sans calculatrice ou presque : 221 est-il un nombre premier ?</p>`,
      correction: `<p>√221 ≈ 14,9 : il suffit de tester 2, 3, 5, 7, 11 et 13.</p><p>221 est impair, la somme de ses chiffres (5) n'est pas dans la table de 3, il ne finit pas par 0 ou 5. 221 = 7 × 31 + 4 : pas divisible par 7. 221 = 11 × 20 + 1 : pas par 11. Mais 13 × 17 = 221.</p><p>Donc 221 n'est pas premier.</p>`
    },
    {
      titre: "Simplifier une grosse fraction",
      enonce: `<p>Décompose 180 et 252 en facteurs premiers, puis rends la fraction 180/252 irréductible.</p>`,
      correction: `<p>180 ÷ 2 = 90, ÷ 2 = 45, ÷ 3 = 15, ÷ 3 = 5, ÷ 5 = 1 : 180 = 2² × 3² × 5.</p><p>252 ÷ 2 = 126, ÷ 2 = 63, ÷ 3 = 21, ÷ 3 = 7, ÷ 7 = 1 : 252 = 2² × 3² × 7.</p><p>En commun : 2² × 3². Il reste <b>180/252 = 5/7</b>.</p>`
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
}
