/*
  CHAPITRE : Puissances et racines carrées (maths, Seconde, trimestre 1).
  Cours vulgarisé : du concret vers la règle, un petit pas à la fois (modèle : nombres-reels.js).
*/
{
const V = REVISION.verif;

REVISION.ajouterChapitre({
  matiere: "maths",
  id: "puissances-racines",
  titre: "Puissances et racines carrées",
  accroche: "Des raccourcis pour écrire les très grands et les très petits nombres, et des règles que tu peux retrouver toi-même au lieu de les apprendre par cœur.",
  trimestre: 1,
  duree: "45 min",

  sections: [
    {
      id: "pourquoi",
      titre: "Trop de zéros tue les zéros",
      html: `
        <p>La Terre est à environ <b>150 000 000 km</b> du Soleil. Un virus mesure environ <b>0,000 000 1 m</b>. Avec autant de zéros, on se trompe vite en recopiant, et on ne voit plus rien.</p>
        <p>Les <b>puissances</b> sont un raccourci d'écriture, exactement comme la multiplication est un raccourci de l'addition :</p>
        <ul>
          <li>3 + 3 + 3 + 3, c'est <b>4 × 3</b> ;</li>
          <li>3 × 3 × 3 × 3, c'est <b>3⁴</b>.</li>
        </ul>
        <p>Avec ce raccourci, 150 000 000 km devient 1,5 × 10<sup>8</sup> km, et 0,000 000 1 m devient 10<sup>−7</sup> m. À la fin du chapitre, tu sauras écrire et lire ces nombres. Puis on verra l'opération « inverse » du carré : la <b>racine carrée</b>.</p>`
    },
    {
      id: "definition",
      titre: "Étape 1 : ce que veut dire aⁿ",
      html: `
        <div class="formule">a<sup>n</sup> = a × a × … × a (n fois)</div>
        <p>Le nombre a s'appelle la <b>base</b>, et le petit n en haut l'<b>exposant</b> : il dit combien de fois on multiplie.</p>
        <div class="exemple"><b>Exemples</b>
          2⁴ = 2 × 2 × 2 × 2 = 16 · 5² = 25 (« 5 au carré ») · 10³ = 1 000 (« 10 au cube »)</div>
        <div class="piege"><b>Erreur classique : 2³ = 6</b>
          Pourquoi on se trompe : on confond « 3 fois 2 » (2 × 3 = 6) et « 2 multiplié 3 fois par lui-même » (2 × 2 × 2 = 8). L'exposant compte des multiplications, pas une multiplication par 3.</div>
        <div class="piege"><b>Erreur classique : −3² = 9</b>
          Sans parenthèses, le carré ne s'applique qu'au 3 : −3² = −(3 × 3) = −9. Avec des parenthèses, il s'applique à tout : (−3)² = (−3) × (−3) = 9. Sur la calculatrice aussi, mets les parenthèses.</div>
        ${V("Combien vaut 3⁴ ?", ["12", "81", "64"], 1, "3 × 3 × 3 × 3 = 9 × 9 = 81.")}`
    },
    {
      id: "regles",
      titre: "Étape 2 : les règles de calcul, qu'on retrouve en comptant",
      html: `
        <p>Pas besoin d'apprendre les règles par cœur : il suffit de <b>déplier</b> les puissances et de compter.</p>
        <div class="exemple"><b>Un produit : 2³ × 2²</b>
          = (2 × 2 × 2) × (2 × 2) = 2 multiplié 5 fois = 2⁵. Les exposants <b>s'ajoutent</b> : 3 + 2 = 5.</div>
        <div class="exemple"><b>Un quotient : 2⁵ / 2²</b>
          = (2 × 2 × 2 × 2 × 2) / (2 × 2). On barre deux 2 en haut et en bas : il reste 2³. Les exposants <b>se soustraient</b> : 5 − 2 = 3.</div>
        <div class="exemple"><b>Une puissance de puissance : (2³)²</b>
          = 2³ × 2³ = 2⁶. Les exposants <b>se multiplient</b> : 3 × 2 = 6.</div>
        <p>En résumé, pour a non nul et m, n entiers :</p>
        <ul>
          <li>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></li>
          <li>a<sup>m</sup> / a<sup>n</sup> = a<sup>m−n</sup></li>
          <li>(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup></li>
          <li>(a × b)<sup>n</sup> = a<sup>n</sup> × b<sup>n</sup></li>
        </ul>
        <div class="piege"><b>Erreur classique : 2³ + 2⁴ = 2⁷</b>
          Pourquoi on se trompe : on applique la règle du produit à une somme. Vérifie : 2³ + 2⁴ = 8 + 16 = 24, alors que 2⁷ = 128. Les règles ne marchent que pour les <b>produits</b> et les <b>quotients</b>.</div>
        ${V("5² × 5³ = ?", ["5⁶", "5⁵", "25⁵"], 1, "On déplie : (5 × 5) × (5 × 5 × 5), soit 5 multiplié 5 fois : 5⁵. Les exposants s'ajoutent.")}`
    },
    {
      id: "negatifs",
      titre: "Étape 3 : l'exposant 0 et les exposants négatifs",
      html: `
        <p>Que peut bien vouloir dire 2⁰ ou 2<sup>−1</sup> ? On ne peut pas « multiplier −1 fois ». Regarde plutôt cet escalier :</p>
        <table class="signes">
          <tr><th>Puissance</th><td>2³</td><td>2²</td><td>2¹</td><td>2⁰</td><td>2<sup>−1</sup></td><td>2<sup>−2</sup></td></tr>
          <tr><th>Valeur</th><td>8</td><td>4</td><td>2</td><td><b>1</b></td><td><b>1/2</b></td><td><b>1/4</b></td></tr>
        </table>
        <p>À chaque pas vers la droite, on <b>divise par 2</b>. En continuant le motif, on trouve naturellement 2⁰ = 1, puis 2<sup>−1</sup> = 1/2, puis 2<sup>−2</sup> = 1/2² = 1/4. D'où les deux règles :</p>
        <div class="formule">a<sup>0</sup> = 1  ·  a<sup>−n</sup> = 1 / a<sup>n</sup></div>
        <p>Avec 10, c'est très pratique : 10<sup>−1</sup> = 0,1 ; 10<sup>−2</sup> = 0,01 ; 10<sup>−3</sup> = 0,001. L'exposant négatif dit <b>combien de rangs</b> derrière la virgule.</p>
        <div class="piege"><b>Erreur classique : « 2<sup>−3</sup> est négatif »</b>
          Pourquoi on se trompe : on croit que le signe moins de l'exposant passe sur le résultat. Mais 2<sup>−3</sup> = 1/8 = 0,125, un nombre positif, juste petit. Le moins dans l'exposant veut dire « divisé », pas « négatif ».</div>
        ${V("10<sup>−2</sup> = ?", ["−100", "0,01", "−20"], 1, "10<sup>−2</sup> = 1/10² = 1/100 = 0,01.")}`
    },
    {
      id: "scientifique",
      titre: "Étape 4 : l'écriture scientifique",
      html: `
        <p>C'est la façon « officielle » d'écrire les très grands et très petits nombres, utilisée en physique, en SVT, sur ta calculatrice :</p>
        <div class="formule">a × 10<sup>n</sup>, avec 1 ≤ a &lt; 10</div>
        <p>Le nombre a devant a <b>un seul chiffre</b> (pas 0) avant la virgule.</p>
        <p><b>La méthode</b> :</p>
        <ol class="etapes">
          <li>Place la virgule juste après le premier chiffre qui n'est pas 0.</li>
          <li>Compte de combien de rangs tu l'as déplacée : c'est la valeur de n.</li>
          <li>Si le nombre de départ était grand (≥ 10), n est positif ; s'il était petit (&lt; 1), n est négatif.</li>
        </ol>
        <div class="exemple"><b>Exemples</b>
          150 000 000 → virgule après le 1 : 1,5. On l'a déplacée de 8 rangs vers la gauche, grand nombre : <b>1,5 × 10⁸</b>.<br>
          0,000 72 → virgule après le 7 : 7,2. Déplacée de 4 rangs vers la droite, petit nombre : <b>7,2 × 10<sup>−4</sup></b>.</div>
        <div class="piege"><b>Erreur classique : écrire 45 × 10³</b>
          C'est égal à 45 000, mais ce n'est pas l'écriture scientifique : 45 a deux chiffres avant la virgule. Il faut 4,5 × 10⁴.</div>
        ${V("L'écriture scientifique de 0,003 est…", ["3 × 10<sup>−3</sup>", "3 × 10³", "0,3 × 10<sup>−2</sup>"], 0, "La virgule va après le 3 : 3 rangs vers la droite, petit nombre, donc 3 × 10<sup>−3</sup>.")}`
    },
    {
      id: "racine",
      titre: "Étape 5 : la racine carrée, l'inverse du carré",
      html: `
        <p>Un jardin carré a une aire de <b>49 m²</b>. Combien mesure son côté ? On cherche un nombre qui, multiplié par lui-même, donne 49 : c'est <b>7</b>, car 7 × 7 = 49.</p>
        <p>Ce nombre s'appelle la <b>racine carrée</b> de 49, et on écrit <b>√49 = 7</b>.</p>
        <div class="formule">√a est le nombre positif dont le carré vaut a</div>
        <ul>
          <li>√a n'existe que si <b>a ≥ 0</b> (aucun carré n'est négatif) ;</li>
          <li>√a est toujours <b>positif</b> (un côté de jardin ne mesure pas −7 m) ;</li>
          <li>(√a)² = a : faire « racine » puis « carré », c'est revenir au départ.</li>
        </ul>
        <div class="astuce"><b>Les carrés parfaits à connaître</b>
          1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144. Leurs racines « tombent juste » (1 à 12). Les autres, comme √2 ≈ 1,414, ne tombent pas juste.</div>
        <div class="piege"><b>Erreur classique : √((−5)²) = −5</b>
          Pourquoi on se trompe : on pense que racine et carré « s'annulent ». Calcule dans l'ordre : (−5)² = 25, puis √25 = 5. Le résultat est positif. En général, <b>√(a²) = |a|</b> (la valeur absolue).</div>
        ${V("√81 = ?", ["9", "−9", "40,5"], 0, "9 × 9 = 81, et la racine carrée est toujours positive.")}`
    },
    {
      id: "regles-racines",
      titre: "Étape 6 : calculer et simplifier avec des racines",
      html: `
        <p><b>Ce qui marche : les produits.</b> Vérifions sur un exemple : √(4 × 9) = √36 = 6, et √4 × √9 = 2 × 3 = 6. Pareil !</p>
        <div class="formule">√(a × b) = √a × √b  (a, b ≥ 0)</div>
        <details class="demo"><summary>La démonstration (au programme)</summary>
          <p>√a × √b est positif, et son carré vaut (√a)² × (√b)² = a × b. C'est donc LE nombre positif dont le carré est ab : c'est √(ab).</p>
        </details>
        <p><b>Ce qui ne marche pas : les sommes.</b> √(9 + 16) = √25 = 5, mais √9 + √16 = 3 + 4 = 7. C'est <mark>le piège n°1 du chapitre</mark> :</p>
        <div class="formule">√(a + b) ≠ √a + √b</div>
        <details class="demo"><summary>La démonstration : √(a + b) &lt; √a + √b (a, b &gt; 0)</summary>
          <p>Les deux nombres sont positifs, on compare leurs carrés. (√(a + b))² = a + b, et (√a + √b)² = a + 2√a√b + b. Le second a 2√a√b &gt; 0 en plus : il est plus grand. Donc √(a + b) &lt; √a + √b.</p>
        </details>
        <p><b>Simplifier une racine</b>, c'est utiliser la règle du produit pour « sortir » un carré parfait :</p>
        <ol class="etapes">
          <li>Cherche le plus grand carré parfait qui divise le nombre : pour 50, c'est 25.</li>
          <li>Écris le produit : √50 = √(25 × 2).</li>
          <li>Sépare : √25 × √2 = 5√2.</li>
        </ol>
        <p>Ensuite, on peut additionner les racines « de la même famille », comme des objets : 5√2 + 6√2 = 11√2 (5 pommes + 6 pommes). Mais √2 + √3 ne se simplifie pas (des pommes et des poires).</p>
        ${V("√12 simplifié donne…", ["2√3", "3√2", "4√3"], 0, "12 = 4 × 3, et 4 est un carré parfait : √12 = √4 × √3 = 2√3.")}`
    },
    {
      id: "x-carre",
      titre: "Étape 7 : résoudre x² = a",
      html: `
        <p>« Quels nombres ont pour carré 16 ? » Réponse rapide : 4. Mais attention : (−4)² = 16 aussi ! Il y a <b>deux</b> solutions.</p>
        <ul>
          <li>si <b>a &gt; 0</b> : deux solutions, <b>√a et −√a</b> ;</li>
          <li>si <b>a = 0</b> : une seule solution, 0 ;</li>
          <li>si <b>a &lt; 0</b> : <b>aucune</b> solution, car un carré n'est jamais négatif.</li>
        </ul>
        <div class="exemple"><b>Exemples</b>
          x² = 16 : x = 4 ou x = −4.<br>
          x² = 7 : x = √7 ou x = −√7 (on laisse la racine, c'est la valeur exacte).<br>
          x² = −9 : aucune solution.</div>
        <div class="piege"><b>Erreur classique : oublier la solution négative</b>
          Pourquoi on se trompe : la touche √ de la calculatrice ne donne que la racine positive. Pense toujours « plus ou moins ».</div>
        ${V("Les solutions de x² = 25 sont…", ["5", "−5 et 5", "12,5"], 1, "5² = 25 et (−5)² = 25 : deux solutions.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>a<sup>n</sup> = a multiplié n fois. (−3)² = 9 mais −3² = −9.</li>
          <li>Produit : on ajoute les exposants. Quotient : on soustrait. Puissance de puissance : on multiplie. Jamais pour une somme.</li>
          <li>a<sup>0</sup> = 1, a<sup>−n</sup> = 1/a<sup>n</sup> (petit, pas négatif).</li>
          <li>Écriture scientifique : a × 10<sup>n</sup> avec 1 ≤ a &lt; 10.</li>
          <li>√a : le nombre positif dont le carré vaut a. √(a²) = |a|.</li>
          <li>√(ab) = √a × √b, mais √(a + b) ≠ √a + √b. Simplifier : √50 = 5√2.</li>
          <li>x² = a : deux solutions ±√a si a &gt; 0, une si a = 0, aucune si a &lt; 0.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Un calcul de puissances",
      enonce: `<p>Écris A = (2⁵ × 2<sup>−3</sup>) / 2⁴ sous la forme d'une puissance de 2, puis sous forme de fraction.</p>`,
      correction: `<p>Au numérateur : 2⁵ × 2<sup>−3</sup> = 2<sup>5+(−3)</sup> = 2².</p><p>Puis A = 2² / 2⁴ = 2<sup>2−4</sup> = 2<sup>−2</sup> = 1/2² = 1/4.</p>`
    },
    {
      titre: "Réduire une somme de racines",
      enonce: `<p>Écris B = √72 + √18 − √8 sous la forme a√2, avec a entier.</p>`,
      correction: `<p>On sort les carrés parfaits : √72 = √(36 × 2) = 6√2 ; √18 = √(9 × 2) = 3√2 ; √8 = √(4 × 2) = 2√2.</p><p>Ce sont tous des « √2 » : B = 6√2 + 3√2 − 2√2 = 7√2.</p>`
    },
    {
      titre: "La Lune et le tour de la Terre",
      enonce: `<p>La Lune est à environ 384 000 km de la Terre. Le tour de la Terre mesure environ 4 × 10⁴ km. a) Écris 384 000 en écriture scientifique. b) Combien de tours de Terre faudrait-il pour aller jusqu'à la Lune ?</p>`,
      correction: `<p>a) 384 000 = 3,84 × 10⁵.</p><p>b) On divise : (3,84 × 10⁵) / (4 × 10⁴) = (3,84 / 4) × 10<sup>5−4</sup> = 0,96 × 10 = 9,6. Il faudrait environ 9,6 tours de Terre.</p>`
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
}
