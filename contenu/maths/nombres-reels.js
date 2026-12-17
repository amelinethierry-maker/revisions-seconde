/*
  CHAPITRE : Nombres réels, intervalles et valeur absolue (maths, Seconde, trimestre 1).

  Chapitre MODÈLE du « cours vulgarisé » : on part du concret, un seul petit pas à la fois,
  un exemple juste après chaque idée, une question « Vérifie que tu suis » (REVISION.verif)
  à la fin de chaque étape, et les erreurs classiques expliquées (pourquoi on se trompe).
*/
{
const V = REVISION.verif, D = REVISION.droite;

REVISION.ajouterChapitre({
  matiere: "maths",
  id: "nombres-reels",
  titre: "Nombres réels et intervalles",
  accroche: "Tu connais déjà tous ces nombres. On va juste leur donner des noms de famille, puis apprendre à parler de « tous les nombres entre ceci et cela ».",
  trimestre: 1,
  duree: "45 min",

  sections: [
    {
      id: "pourquoi",
      titre: "Tu connais déjà tous ces nombres",
      html: `
        <p>Avant de parler de « ℕ », « ℤ » ou « ℝ », regarde ces situations de tous les jours :</p>
        <ul>
          <li>Il y a <b>28</b> élèves dans ta classe.</li>
          <li>Ce matin, il faisait <b>−4</b> °C.</li>
          <li>Ton sandwich coûte <b>3,50</b> €.</li>
          <li>Vous êtes trois à partager une pizza : chacun en a <b>1/3</b>.</li>
          <li>Le nombre <b>π</b> (environ 3,14) sert à calculer le tour d'un cercle.</li>
        </ul>
        <p>Ce sont tous des nombres, mais ils ne se ressemblent pas : certains servent à compter, d'autres peuvent être négatifs, d'autres ont une virgule… Les maths les rangent donc en <b>familles</b>, un peu comme on range des affaires dans des boîtes.</p>
        <p>Dans ce chapitre, on va découvrir ces familles <b>une par une</b>, de la plus petite à la plus grande. Chaque nouvelle famille contient la précédente et ajoute de nouveaux nombres.</p>
        <div class="astuce"><b>À quoi ça sert ?</b>
          Savoir dans quelle famille est un nombre, c'est savoir quel genre de réponse est possible. Par exemple, si un exercice te demande un nombre d'élèves et que tu trouves 27,3, il y a sûrement une erreur : un nombre d'élèves est forcément un entier positif.</div>`
    },
    {
      id: "naturels",
      titre: "Étape 1 : ℕ, les nombres pour compter",
      html: `
        <p>Les premiers nombres que tu as appris, petit, servent à <b>compter</b> : 0, 1, 2, 3, 4… On les appelle les <b>entiers naturels</b>, et leur famille s'appelle <b>ℕ</b> (N comme « naturel »).</p>
        <div class="exemple"><b>Exemples</b>
          28 élèves, 0 message reçu, 1 000 abonnés : tous ces nombres sont dans ℕ.</div>
        <p>Dans ℕ, il n'y a <b>ni nombre négatif, ni virgule</b>. Pas de −2, pas de 2,5.</p>
        <p>Pour dire « 28 appartient à ℕ », on écrit <b>28 ∈ ℕ</b>. Et pour dire « −2 n'appartient pas à ℕ » : <b>−2 ∉ ℕ</b>. Le symbole ∈ se lit « appartient à ».</p>
        ${V("Le nombre 0 appartient-il à ℕ ?", ["Oui", "Non"], 0, "0 appartient bien à ℕ : il sert aussi à compter : « 0 message reçu ». C'est le tout premier entier naturel.")}`
    },
    {
      id: "relatifs",
      titre: "Étape 2 : ℤ, on ajoute les négatifs",
      html: `
        <p>Avec ℕ, impossible de dire qu'il fait −4 °C, ou que l'ascenseur descend au parking du −2. On a besoin des <b>entiers négatifs</b>.</p>
        <p>La famille <b>ℤ</b> contient tous les <b>entiers relatifs</b> : …, −3, −2, −1, 0, 1, 2, 3, … Ce sont les entiers « avec un signe », positifs ou négatifs, mais toujours <b>sans virgule</b>.</p>
        ${D({ min: -4, max: 4, points: [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(x => ({ x })), label: "Les entiers relatifs de −4 à 4 placés sur une droite graduée" })}
        <p>Remarque importante : tous les nombres de ℕ sont aussi dans ℤ. Le nombre 5, c'est aussi « +5 ». On dit que <b>ℕ est inclus dans ℤ</b>, et on écrit <b>ℕ ⊂ ℤ</b>. C'est le principe des boîtes : la boîte ℤ contient la boîte ℕ.</p>
        ${V("Dans quelle plus petite famille est le nombre −12 ?", ["ℕ", "ℤ"], 1, "−12 est négatif, donc il n'est pas dans ℕ. Mais c'est un entier, donc il est dans ℤ.")}`
    },
    {
      id: "decimaux",
      titre: "Étape 3 : 𝔻, les nombres à virgule qui s'arrêtent",
      html: `
        <p>Ton sandwich coûte 3,50 €, tu mesures 1,62 m : il faut des nombres <b>à virgule</b>. Les <b>décimaux</b> (famille <b>𝔻</b>) sont les nombres dont l'écriture à virgule <b>s'arrête</b>.</p>
        <div class="exemple"><b>Exemples de décimaux</b>
          3,5 · 1,62 · −0,25 · 7 (oui, 7 = 7,0 : les entiers sont aussi décimaux)</div>
        <p>Le petit truc pour les reconnaître : un décimal peut toujours s'écrire comme une fraction <b>sur 10, 100, 1 000…</b> Par exemple 3,5 = 35/10 et 1,62 = 162/100.</p>
        <div class="piege"><b>Erreur classique : « une fraction, ce n'est pas un décimal »</b>
          Pourquoi on se trompe : on croit que la façon d'écrire le nombre décide de sa famille. Mais 3/4 = 0,75, qui s'arrête : 3/4 est donc un décimal, même écrit en fraction. Ce qui compte, c'est le nombre lui-même, pas son écriture.</div>
        <p>On a maintenant trois boîtes les unes dans les autres : <b>ℕ ⊂ ℤ ⊂ 𝔻</b>.</p>
        ${V("Le nombre 1/4 est-il un décimal ?", ["Oui", "Non"], 0, "1/4 est bien un décimal : 1/4 = 0,25, son écriture à virgule s'arrête. (Et 0,25 = 25/100.)")}`
    },
    {
      id: "rationnels",
      titre: "Étape 4 : ℚ, toutes les fractions",
      html: `
        <p>Partageons une pizza en 3. Chaque part vaut 1/3 de pizza. Tape 1 ÷ 3 sur ta calculatrice : elle affiche 0,333333333. En réalité, les 3 <b>ne s'arrêtent jamais</b> : la calculatrice coupe juste parce qu'elle n'a plus de place.</p>
        <p>Donc 1/3 n'est <b>pas</b> un décimal. Mais c'est une fraction très normale ! Il faut une famille plus grande : les <b>rationnels</b>, notés <b>ℚ</b> (Q comme « quotient »). Ce sont tous les nombres qui s'écrivent comme une fraction a/b, avec a et b entiers (et b ≠ 0).</p>
        <div class="exemple"><b>Exemples de rationnels</b>
          1/3 · −7/4 · 2/9 · et aussi tous les décimaux (0,25 = 1/4) et tous les entiers (5 = 5/1).</div>
        <div class="astuce"><b>Comment reconnaître un rationnel à sa virgule</b>
          Soit les chiffres après la virgule s'arrêtent (c'est un décimal), soit ils se répètent en boucle. Par exemple 1/7 = 0,<mark>142857</mark>142857142857… : le bloc 142857 revient à l'infini.</div>
        <div class="piege"><b>Erreur classique : « la calculatrice affiche 0,3333333, donc ça s'arrête »</b>
          Pourquoi on se trompe : l'écran a un nombre de chiffres limité. Ce qu'il affiche est un arrondi, pas le vrai nombre.</div>
        ${V("Le nombre 2/3 = 0,6666… est…", ["un décimal", "un rationnel, mais pas un décimal", "ni l'un ni l'autre"], 1, "C'est une fraction, donc un rationnel. Mais les 6 ne s'arrêtent jamais, donc ce n'est pas un décimal.")}`
    },
    {
      id: "reels",
      titre: "Étape 5 : ℝ, et les nombres qui ne sont pas des fractions",
      html: `
        <p>Pendant longtemps, on a cru que tous les nombres étaient des fractions. Puis les mathématiciens grecs ont découvert une surprise.</p>
        <p>Prends un carré de côté 1. Avec le théorème de Pythagore, sa diagonale mesure <b>√2</b> ≈ 1,414213… Et on peut prouver que √2 <b>n'est pas une fraction</b> : ses décimales ne s'arrêtent jamais et ne se répètent jamais. Pareil pour <b>π</b> ≈ 3,14159265…</p>
        <p>Ces nombres sont appelés <b>irrationnels</b> (« pas rationnels »). Si on ajoute tous ces nombres aux rationnels, on obtient la plus grande famille de la Seconde : les <b>réels</b>, notés <b>ℝ</b>.</p>
        <div class="astuce"><b>Une image simple</b>
          ℝ, c'est <b>tous les points de la droite graduée</b>, sans aucun trou. Chaque point correspond à un réel, et chaque réel à un point.</div>
        ${D({ min: -2, max: 4, points: [{ x: -1.5, txt: "−1,5" }, { x: 1 / 3, txt: "1/3" }, { x: Math.SQRT2, txt: "√2" }, { x: Math.PI, txt: "π" }], label: "Les nombres −1,5, 1/3, √2 et π placés sur une droite graduée" })}
        ${V("Lequel de ces nombres est irrationnel ?", ["√9", "√2", "0,5"], 1, "√9 = 3, c'est un entier. 0,5 est un décimal. √2 est le célèbre irrationnel.")}`
    },
    {
      id: "boites",
      titre: "Le schéma des boîtes, et la méthode pour trouver la famille",
      html: `
        <p>Voici le résumé de toutes les étapes, sous forme de poupées russes : chaque boîte est rangée dans la suivante.</p>
        <svg class="droite" style="max-width:420px" viewBox="0 0 340 250" role="img" aria-label="Boîtes emboîtées : ℕ dans ℤ dans 𝔻 dans ℚ dans ℝ, avec des exemples">
          <rect x="2" y="2" width="336" height="246" rx="14" fill="color-mix(in srgb,var(--pen) 10%,var(--bg))" stroke="var(--pen)" stroke-width="2"/>
          <rect x="14" y="40" width="312" height="196" rx="12" fill="color-mix(in srgb,var(--pen) 18%,var(--bg))" stroke="var(--pen)" stroke-width="2"/>
          <rect x="26" y="78" width="288" height="146" rx="10" fill="color-mix(in srgb,var(--pen) 26%,var(--bg))" stroke="var(--pen)" stroke-width="2"/>
          <rect x="38" y="116" width="264" height="96" rx="8" fill="color-mix(in srgb,var(--pen) 34%,var(--bg))" stroke="var(--pen)" stroke-width="2"/>
          <rect x="50" y="154" width="240" height="46" rx="6" fill="var(--hl)" stroke="var(--pen)" stroke-width="2"/>
          <g font-size="14" fill="var(--ink)">
            <text x="14" y="26"><tspan font-weight="700">ℝ réels</tspan> : √2, π</text>
            <text x="26" y="64"><tspan font-weight="700">ℚ rationnels</tspan> : 1/3, −7/4</text>
            <text x="38" y="102"><tspan font-weight="700">𝔻 décimaux</tspan> : 3,5 ; −0,25</text>
            <text x="50" y="140"><tspan font-weight="700">ℤ entiers relatifs</tspan> : −4, −12</text>
          </g>
          <text x="62" y="183" font-size="14" fill="#15172e"><tspan font-weight="700">ℕ entiers naturels</tspan> : 0, 28, 1000</text>
        </svg>
        <div class="formule">ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ</div>
        <p><b>La méthode</b> pour trouver la plus petite famille d'un nombre :</p>
        <ol class="etapes">
          <li><b>Simplifie d'abord</b> le nombre : √9 = 3, 12/4 = 3, −6/2 = −3.</li>
          <li>C'est un entier positif ou nul ? → <b>ℕ</b>.</li>
          <li>Sinon, c'est un entier (négatif) ? → <b>ℤ</b>.</li>
          <li>Sinon, sa virgule s'arrête ? → <b>𝔻</b>.</li>
          <li>Sinon, c'est une fraction ? → <b>ℚ</b>.</li>
          <li>Sinon, c'est un <b>irrationnel</b>, il est seulement dans <b>ℝ</b>.</li>
        </ol>
        <div class="piege"><b>Erreur classique : « √9 est irrationnel parce qu'il y a une racine »</b>
          Pourquoi on se trompe : on regarde l'écriture au lieu de calculer. √9 = 3, c'est un entier naturel. Seules les racines qui « ne tombent pas juste » (√2, √5…) sont irrationnelles.</div>
        <div class="piege"><b>Erreur classique : « π = 3,14 »</b>
          3,14 n'est qu'une valeur approchée. 3,14 est un décimal, π est irrationnel : ce sont deux nombres différents, très proches.</div>
        ${V("Quelle est la plus petite famille de 12/4 ?", ["ℚ, car c'est une fraction", "ℕ, car 12/4 = 3", "𝔻"], 1, "On simplifie d'abord : 12/4 = 3, un entier positif, donc ℕ.")}
        <details class="demo"><summary>Pour le contrôle : les deux démonstrations au programme</summary>
          <p><b>1/3 n'est pas décimal.</b> Si 1/3 était décimal, on pourrait l'écrire a/10ⁿ avec a entier. Alors 10ⁿ = 3a, donc 10ⁿ serait un multiple de 3. Mais la somme des chiffres de 10ⁿ (un 1 suivi de zéros) vaut 1, qui n'est pas un multiple de 3. C'est impossible : 1/3 n'est pas décimal.</p>
          <p><b>√2 est irrationnel.</b> Supposons √2 = p/q, avec une fraction irréductible. En élevant au carré : p² = 2q². Donc p² est pair, donc p est pair (le carré d'un impair est impair) : on écrit p = 2k. Alors 4k² = 2q², soit q² = 2k², donc q est pair aussi. p et q seraient tous les deux pairs, alors que la fraction était irréductible : c'est impossible. √2 n'est donc pas rationnel.</p>
          <p>L'idée commune s'appelle un <b>raisonnement par l'absurde</b> : on suppose le contraire, et on tombe sur quelque chose d'impossible.</p>
        </details>`
    },
    {
      id: "intervalles",
      titre: "Les intervalles : « tous les nombres entre… »",
      html: `
        <p>Imagine une alerte météo : « températures comprises <b>entre −2 °C et 5 °C</b> ». Ça ne parle pas d'un seul nombre, mais de <b>tous les nombres entre −2 et 5</b>. Sur la droite graduée, c'est un morceau, sans trou :</p>
        ${D({ min: -3, max: 6, intervalle: { a: -2, b: 5, fa: true, fb: true }, label: "Intervalle de −2 à 5, bornes incluses" })}
        <p>En maths, ce morceau s'appelle un <b>intervalle</b>, et on l'écrit <b>[−2 ; 5]</b>. Les deux nombres aux bouts sont les <b>bornes</b>.</p>
        <p>Maintenant, la question importante : <b>les bornes font-elles partie du morceau ?</b> Ça dépend de la phrase.</p>
        <ul>
          <li>« x est <b>supérieur ou égal</b> à 2 » : 2 est inclus. Sur le dessin, rond <b>plein</b> ; dans l'écriture, crochet <b>tourné vers le nombre</b> : <b>[2</b>.</li>
          <li>« x est <b>strictement inférieur</b> à 5 » : 5 est exclu. Rond <b>vide</b> ; crochet qui <b>tourne le dos</b> au nombre : <b>5[</b>.</li>
        </ul>
        ${D({ min: 0, max: 7, intervalle: { a: 2, b: 5, fa: true, fb: false }, label: "Intervalle [2 ; 5[ : 2 inclus, 5 exclu" })}
        <div class="formule">2 ≤ x &lt; 5 ⟺ x ∈ [2 ; 5[</div>
        <p><b>Et quand ça ne s'arrête pas ?</b> « x est supérieur ou égal à 2 », sans limite. On utilise le symbole <b>+∞</b> (plus l'infini) : <b>[2 ; +∞[</b>. Du côté de l'infini, le crochet est <b>toujours ouvert</b>, parce que l'infini n'est pas un nombre qu'on peut atteindre.</p>
        ${D({ min: 0, max: 7, intervalle: { a: 2, infD: true, fa: true }, label: "Intervalle [2 ; +∞[" })}
        <p><b>La méthode en 3 temps</b> : je lis la phrase, je dessine sur la droite (rond plein ou vide), j'écris avec les crochets.</p>
        <table class="signes">
          <tr><th>La phrase</th><th>L'intervalle</th></tr>
          <tr><td>2 ≤ x ≤ 5</td><td>[2 ; 5]</td></tr>
          <tr><td>2 &lt; x &lt; 5</td><td>]2 ; 5[</td></tr>
          <tr><td>x ≥ 2</td><td>[2 ; +∞[</td></tr>
          <tr><td>x &lt; 5</td><td>]−∞ ; 5[</td></tr>
        </table>
        <div class="piege"><b>Erreur classique : écrire [2 ; +∞]</b>
          Pourquoi on se trompe : on met le même crochet des deux côtés par habitude. Mais on ne peut pas « atteindre » l'infini, donc côté ∞ le crochet est toujours ouvert.</div>
        ${V("Comment s'écrit « x est strictement supérieur à −1 » ?", ["[−1 ; +∞[", "]−1 ; +∞[", "]−1 ; +∞]"], 1, "« Strictement » veut dire que −1 est exclu : crochet qui lui tourne le dos, ]−1. Côté +∞, toujours ouvert.")}`
    },
    {
      id: "valeur-absolue",
      titre: "La valeur absolue : une distance",
      html: `
        <p>Tu habites au kilomètre 0 d'une route droite. Ton ami Léo habite au km 3, ton amie Inès au km −3 (de l'autre côté). Qui habite le plus loin de chez toi ? <b>Personne</b> : les deux sont à 3 km. Une distance n'a pas de signe.</p>
        ${D({ min: -4, max: 4, points: [{ x: -3, txt: "Inès" }, { x: 0, txt: "toi" }, { x: 3, txt: "Léo" }], label: "Inès à −3 et Léo à 3 sont tous les deux à 3 de 0" })}
        <p>La <b>valeur absolue</b> d'un nombre, c'est exactement ça : <b>sa distance à 0</b>. On la note avec deux barres :</p>
        <div class="formule">|3| = 3  et  |−3| = 3</div>
        <p>En pratique : la valeur absolue « enlève le signe moins ». |−8| = 8, |5| = 5, |0| = 0.</p>
        ${V("Combien vaut |−15| ?", ["−15", "15", "0"], 1, "−15 est à 15 unités de 0. Une distance est toujours positive.")}
        <p><b>Un cran plus loin : la distance entre deux nombres.</b> Entre −3 et 4, combien d'unités ? Tu peux compter sur la droite : 7. La formule, c'est <b>|4 − (−3)| = |7| = 7</b>. On retient : <b>|a − b| est la distance entre a et b</b>.</p>
        ${D({ min: -4, max: 5, points: [{ x: -3 }, { x: 4 }], distance: { a: -3, b: 4, txt: "distance 7" }, label: "La distance entre −3 et 4 vaut 7" })}
        <p><b>Le grand classique du contrôle</b> : « |x − 3| ≤ 2 ». Traduis en français : « la distance entre x et 3 est au plus 2 ». Ce sont tous les nombres à moins de 2 pas de 3, donc de 1 à 5 :</p>
        ${D({ min: 0, max: 6, intervalle: { a: 1, b: 5, fa: true, fb: true }, points: [{ x: 3, txt: "centre 3" }], label: "Les x à distance au plus 2 de 3 forment l'intervalle [1 ; 5]" })}
        <div class="formule">|x − a| ≤ r ⟺ x ∈ [a − r ; a + r]</div>
        <div class="piege"><b>Erreur classique : |x + 1| ≤ 3, « le centre est 1 »</b>
          Pourquoi on se trompe : on lit le nombre tel qu'il est écrit. Mais la formule parle de x <b>moins</b> quelque chose. Or x + 1 = x − (−1) : le centre est −1, et on obtient [−4 ; 2].</div>
        ${V("|x − 10| ≤ 1 correspond à…", ["[9 ; 11]", "[−1 ; 1]", "[10 ; 11]"], 0, "Les nombres à distance au plus 1 de 10 : de 10 − 1 = 9 à 10 + 1 = 11.")}`
    },
    {
      id: "encadrement",
      titre: "Encadrer et arrondir un nombre",
      html: `
        <p>Si on te demande ta taille, tu peux dire « entre 1,60 m et 1,70 m ». Tu as <b>encadré</b> ta taille. L'écart entre les deux bornes (ici 0,1 m) s'appelle l'<b>amplitude</b>. Plus elle est petite, plus c'est précis.</p>
        <p>C'est très utile pour les nombres comme √2, qu'on ne peut pas écrire en entier. On peut le « coincer » :</p>
        <ol class="etapes">
          <li>1,4² = 1,96 (plus petit que 2) et 1,5² = 2,25 (plus grand que 2). Donc <b>1,4 &lt; √2 &lt; 1,5</b> : amplitude 0,1, c'est-à-dire 10⁻¹.</li>
          <li>On zoome : 1,41² = 1,9881 et 1,42² = 2,0164. Donc <b>1,41 &lt; √2 &lt; 1,42</b> : amplitude 0,01, c'est-à-dire 10⁻².</li>
        </ol>
        <p><b>Arrondir</b>, c'est choisir la valeur la plus proche avec un certain nombre de chiffres. La règle : on regarde <b>le chiffre juste après</b> celui où on coupe. De 0 à 4, on garde ; de 5 à 9, on monte de 1.</p>
        <div class="exemple"><b>Exemples</b>
          π = 3,14<u>1</u>59… arrondi au centième : le chiffre d'après est 1, on garde → 3,14.<br>
          2,67<u>8</u> arrondi au centième : le chiffre d'après est 8, on monte → 2,68.</div>
        <div class="astuce"><b>Les chiffres significatifs</b>
          On les compte à partir du premier chiffre qui n'est pas 0. 0,004 52 a 3 chiffres significatifs (4, 5 et 2). En sciences, on donne un résultat avec à peu près autant de chiffres significatifs que les données de l'énoncé.</div>
        ${V("Arrondi au dixième, 7,46 donne…", ["7,4", "7,5", "7,46"], 1, "On coupe après le 4 ; le chiffre d'après est 6 (entre 5 et 9), donc on monte : 7,5.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li><b>ℕ</b> compter (0, 1, 2…) ⊂ <b>ℤ</b> + les négatifs ⊂ <b>𝔻</b> virgule qui s'arrête ⊂ <b>ℚ</b> fractions ⊂ <b>ℝ</b> toute la droite.</li>
          <li>Pour trouver la famille d'un nombre : <b>on simplifie d'abord</b> (√9 = 3, 12/4 = 3).</li>
          <li>√2 et π sont <b>irrationnels</b>. 1/3 est rationnel mais pas décimal.</li>
          <li>Intervalles : rond plein = crochet tourné vers le nombre = inclus. Côté ∞, toujours ouvert.</li>
          <li>|a| = distance de a à 0. |a − b| = distance entre a et b.</li>
          <li>|x − a| ≤ r ⟺ x ∈ [a − r ; a + r]. Attention, |x + 1| a pour centre −1.</li>
          <li>Arrondir : on regarde le chiffre d'après. 0 à 4 on garde, 5 à 9 on monte.</li>
        </ul>
        <p>Tu as suivi toutes les étapes ? Essaie les exercices corrigés, puis le mini-contrôle.</p>`
    }
  ],

  exercices: [
    {
      titre: "Ranger des nombres dans la bonne boîte",
      enonce: `<p>Pour chaque nombre, donne la plus petite famille à laquelle il appartient : 12/4 ; −5 ; 0,75 ; 2/3 ; √16 ; √5 ; −1,5 ; π.</p>`,
      correction: `<p>On simplifie d'abord, puis on applique la méthode des étapes.</p>
        <ul>
          <li>12/4 = 3 → <b>ℕ</b>.</li>
          <li>−5 → entier négatif → <b>ℤ</b>.</li>
          <li>0,75 → virgule qui s'arrête → <b>𝔻</b>.</li>
          <li>2/3 = 0,666… → ne s'arrête pas, mais c'est une fraction → <b>ℚ</b>.</li>
          <li>√16 = 4 → <b>ℕ</b> (la racine « tombe juste »).</li>
          <li>√5 → ne tombe pas juste → irrationnel, donc seulement <b>ℝ</b>.</li>
          <li>−1,5 → virgule qui s'arrête → <b>𝔻</b>.</li>
          <li>π → irrationnel → <b>ℝ</b>.</li>
        </ul>`
    },
    {
      titre: "Traduire en intervalles",
      enonce: `<p>Écris avec un intervalle l'ensemble des réels x tels que : a) −1 ≤ x &lt; 4 ; b) x &gt; 2 ; c) |x − 1| ≤ 0,5.</p>`,
      correction: `<p>a) −1 inclus (≤), 4 exclu (&lt;) : <b>[−1 ; 4[</b>.</p>
        ${D({ min: -2, max: 5, intervalle: { a: -1, b: 4, fa: true, fb: false } })}
        <p>b) 2 exclu, et pas de limite à droite : <b>]2 ; +∞[</b>.</p>
        <p>c) Les x à distance au plus 0,5 de 1 : de 1 − 0,5 à 1 + 0,5, soit <b>[0,5 ; 1,5]</b>.</p>`
    },
    {
      titre: "22/7, une bonne approximation de π ?",
      enonce: `<p>a) Donne un encadrement de 22/7 d'amplitude 10⁻². b) Sachant que π = 3,14159…, compare 22/7 et π.</p>`,
      correction: `<p>a) À la calculatrice, 22/7 = 3,142857… donc 3,14 &lt; 22/7 &lt; 3,15.</p><p>b) 22/7 = 3,1428… et π = 3,1415… : mêmes deux premières décimales, mais au millième 22/7 est plus grand. Donc 22/7 &gt; π, avec un écart d'environ 0,001. Une bonne approximation, mais ce n'est pas π (d'ailleurs 22/7 est rationnel, et π ne l'est pas).</p>`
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
      explication: "−2 est exclu (crochet qui lui tourne le dos) et 5 est inclus (crochet tourné vers lui)." },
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
    { type: "choix", enonce: "Quelle est la plus petite famille de √25 ?", choix: ["ℕ", "ℝ", "ℚ"], bonne: 0,
      explication: "√25 = 5 : un entier naturel. On simplifie toujours avant de choisir la famille." }
  ]
});
}
