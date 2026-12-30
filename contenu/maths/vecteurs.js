/*
  CHAPITRE : Vecteurs (maths, Seconde).
  Cours vulgarisé : du concret vers la règle, un petit pas à la fois (modèle : nombres-reels.js).
  Notation : v("AB") écrit le vecteur AB avec sa flèche.
*/
{
const V = REVISION.verif, F = REVISION.vecteurs, v = t => `<span class="v">${t}</span>`;

REVISION.ajouterChapitre({
  matiere: "maths",
  id: "vecteurs",
  titre: "Vecteurs",
  accroche: "Un vecteur, ce n'est pas un endroit, c'est un déplacement. Comme dans un jeu vidéo : « 3 cases à droite, 2 vers le haut ».",
  trimestre: 1,
  duree: "55 min",

  sections: [
    {
      id: "deplacement",
      titre: "Un déplacement, pas un endroit",
      html: `
        <p>Dans un jeu vidéo sur quadrillage, tu appuies sur une touche et ton personnage glisse de <b>3 cases vers la droite et 2 cases vers le haut</b>. Peu importe où il se trouvait au départ : le mouvement est toujours le même.</p>
        ${F({ xmin: 0, xmax: 12, ymin: 0, ymax: 7, fleches: [{ a: [1, 1], b: [4, 3] }, { a: [5, 0.5], b: [8, 2.5] }, { a: [2, 4], b: [5, 6] }, { a: [8, 4], b: [11, 6] }], label: "Quatre flèches identiques, placées à des endroits différents" })}
        <p>Ces quatre flèches sont à des endroits différents, mais elles représentent <b>le même déplacement</b>. En maths, ce déplacement s'appelle un <b>vecteur</b>. On le dessine avec une flèche, et on le note avec une petite flèche au-dessus : ${v("u")}.</p>
        <p>Quand la flèche part d'un point A et arrive en un point B, on note le vecteur ${v("AB")} (on lit « vecteur AB »). Le déplacement qui envoie A sur B s'appelle une <b>translation</b>.</p>
        <div class="astuce"><b>À quoi ça sert ?</b>
          Les vecteurs servent à décrire des déplacements et des forces (en physique, le poids est un vecteur dirigé vers le bas). En géométrie, ils permettent de prouver qu'un quadrilatère est un parallélogramme ou que trois points sont alignés, juste avec des calculs.</div>`
    },
    {
      id: "caracteristiques",
      titre: "Étape 1 : ce qui définit un vecteur",
      html: `
        <p>Pour décrire complètement un déplacement, il faut dire trois choses :</p>
        <ul>
          <li>la <b>direction</b> : sur quelle « ligne » on se déplace (horizontale, verticale, en biais…) ;</li>
          <li>le <b>sens</b> : vers où sur cette ligne (vers la droite ou vers la gauche, vers le haut ou vers le bas) ;</li>
          <li>la <b>longueur</b>, qu'on appelle la <b>norme</b> : de combien on se déplace. On la note ‖${v("AB")}‖, et c'est la longueur AB.</li>
        </ul>
        <div class="piege"><b>Erreur classique : confondre direction et sens</b>
          Pourquoi on se trompe : dans la vie courante, on dit « dans quelle direction ? » pour dire « vers où ? ». En maths, ce sont deux choses différentes. Une rue est une <b>direction</b> ; aller vers la gare ou vers la mairie dans cette rue, ce sont deux <b>sens</b>.</div>
        ${F({ xmin: 0, xmax: 10, ymin: 0, ymax: 3, fleches: [{ a: [1, 1.5], b: [4, 1.5], txt: "AB" }, { a: [9, 1.5], b: [6, 1.5], txt: "BA", c: "acc" }], label: "Deux flèches horizontales de même longueur, de sens contraires" })}
        <p>Ci-dessus : même direction (horizontale), même longueur, mais sens contraires. Ce sont ${v("AB")} et son <b>opposé</b> ${v("BA")}, qu'on note aussi −${v("AB")}.</p>
        <p><b>Deux vecteurs sont égaux</b> s'ils ont la même direction, le même sens et la même norme. Autrement dit, s'ils représentent le même déplacement, comme les quatre flèches de l'introduction.</p>
        <p>Le <b>vecteur nul</b>, noté ${v("0")}, c'est « ne pas bouger » : ${v("AA")} = ${v("0")}.</p>
        <div class="formule">${v("AB")} = ${v("DC")} ⟺ ABCD est un parallélogramme</div>
        <p>Pourquoi ? Si on part de A et de D avec le même déplacement, on arrive en B et en C : les côtés [AB] et [DC] sont parallèles et de même longueur. Attention à l'ordre des lettres : A, B, C, D en tournant autour de la figure.</p>
        ${V("Les vecteurs " + v("AB") + " et " + v("BA") + " ont…", ["la même direction et le même sens", "la même direction mais des sens contraires", "des directions différentes"], 1, "C'est le même trajet parcouru dans l'autre sens : même ligne, même longueur, sens contraire.")}`
    },
    {
      id: "somme",
      titre: "Étape 2 : enchaîner deux déplacements (la somme)",
      html: `
        <p>Tu vas de chez toi (A) à la boulangerie (B), puis de la boulangerie au lycée (C). Au total, tu es parti de A et arrivé en C. En vecteurs :</p>
        <div class="formule">${v("AB")} + ${v("BC")} = ${v("AC")}</div>
        <p>C'est la <b>relation de Chasles</b>. Le truc pour la reconnaître : la lettre du milieu est la même (B), on la « supprime ».</p>
        ${F({ xmin: 0, xmax: 9, ymin: 0, ymax: 5, fleches: [{ a: [1, 1], b: [5, 1], txt: "AB" }, { a: [5, 1], b: [7, 4], txt: "BC" }, { a: [1, 1], b: [7, 4], txt: "AC", c: "acc" }], points: [{ x: 1, y: 1, txt: "A", dx: -10, dy: 4 }, { x: 5, y: 1, txt: "B", dy: 16 }, { x: 7, y: 4, txt: "C", dx: 10 }], label: "Triangle ABC : la flèche AB suivie de la flèche BC donne la flèche AC" })}
        <p><b>Additionner deux vecteurs quelconques</b> ${v("u")} + ${v("w")} : on dessine ${v("u")}, puis on fait partir ${v("w")} <b>du bout</b> de ${v("u")} (on les met bout à bout). La somme va du tout premier départ à la toute dernière arrivée.</p>
        <div class="piege"><b>Erreur classique : « AB = 4 et BC = 3, donc AC = 7 »</b>
          Pourquoi on se trompe : on additionne les vecteurs comme des longueurs. Mais ${v("AB")} + ${v("BC")} = ${v("AC")} parle de déplacements, pas de distances : en coupant en biais, le trajet direct est plus court. Ici, si ABC est rectangle en B, AC = 5 (Pythagore), pas 7.</div>
        <p>Et ${v("AB")} + ${v("BA")} = ${v("AA")} = ${v("0")} : aller puis revenir, c'est ne pas avoir bougé.</p>
        ${V(v("MN") + " + " + v("NP") + " = ?", [v("MP"), v("PM"), v("NN")], 0, "Chasles : la lettre du milieu (N) disparaît, il reste " + v("MP") + ".")}`
    },
    {
      id: "multiplier",
      titre: "Étape 3 : multiplier un vecteur par un nombre",
      html: `
        <p>Si ${v("u")} veut dire « 2 cases à droite, 1 vers le haut », alors faire ce déplacement <b>deux fois de suite</b>, c'est 2${v("u")} : « 4 à droite, 2 vers le haut ».</p>
        ${F({ xmin: 0, xmax: 12, ymin: 0, ymax: 5, fleches: [{ a: [1, 1], b: [3, 2], txt: "u" }, { a: [4, 1], b: [8, 3], txt: "2u", c: "ok" }, { a: [11, 4], b: [9, 3], txt: "−u", c: "acc" }], label: "Le vecteur u, le vecteur 2u deux fois plus long, et −u en sens inverse" })}
        <ul>
          <li>k${v("u")} avec <b>k &gt; 0</b> : même direction, même sens, longueur multipliée par k ;</li>
          <li>k${v("u")} avec <b>k &lt; 0</b> : même direction, mais <b>sens contraire</b> ;</li>
          <li>0,5${v("u")} : la moitié du trajet.</li>
        </ul>
        <p><b>Vecteurs colinéaires</b> : deux vecteurs sont <b>colinéaires</b> s'ils ont la même direction (leurs flèches sont parallèles). C'est le cas quand l'un est un multiple de l'autre : ${v("w")} = k${v("u")}. Ci-dessus, ${v("u")}, 2${v("u")} et −${v("u")} sont tous colinéaires.</p>
        <p>C'est l'outil n°1 de la géométrie avec les vecteurs :</p>
        <ul>
          <li>(AB) et (CD) sont <b>parallèles</b> ⟺ ${v("AB")} et ${v("CD")} sont colinéaires ;</li>
          <li>A, B et C sont <b>alignés</b> ⟺ ${v("AB")} et ${v("AC")} sont colinéaires.</li>
        </ul>
        ${V("Si " + v("w") + " = −3" + v("u") + ", alors…", [v("w") + " et " + v("u") + " ne sont pas colinéaires", v("w") + " et " + v("u") + " sont colinéaires, de sens contraires", v("w") + " est plus court que " + v("u")], 1, "w est un multiple de u, donc ils sont colinéaires. Le −3 est négatif : sens contraire, et 3 fois plus long.")}`
    },
    {
      id: "coordonnees",
      titre: "Étape 4 : les coordonnées d'un vecteur",
      html: `
        <p>Dans un repère, on décrit un déplacement par deux nombres : <b>combien on avance horizontalement</b> (x) et <b>combien on monte</b> (y). « 3 à droite, 2 en haut », c'est le vecteur de coordonnées (3 ; 2). « 1 à gauche, 4 en bas », c'est (−1 ; −4).</p>
        <p>Pour aller de A à B, on calcule ce qu'il faut ajouter aux coordonnées de A pour obtenir celles de B :</p>
        <div class="formule">${v("AB")} (x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub>)</div>
        <p>Retiens la phrase : <b>« arrivée moins départ »</b>.</p>
        <div class="exemple"><b>Exemple : A(1 ; 2) et B(4 ; −1)</b>
          x : 4 − 1 = 3 ; y : −1 − 2 = −3. Donc ${v("AB")} (3 ; −3) : 3 cases à droite, 3 cases vers le bas.
          ${F({ xmin: -1, xmax: 6, ymin: -2, ymax: 3, axes: true, fleches: [{ a: [1, 2], b: [4, -1], txt: "AB" }], points: [{ x: 1, y: 2, txt: "A" }, { x: 4, y: -1, txt: "B", dx: 10, dy: 4 }], label: "Le vecteur AB de A(1 ; 2) à B(4 ; −1) a pour coordonnées (3 ; −3)" })}</div>
        <div class="piege"><b>Erreur classique : faire « départ moins arrivée »</b>
          Pourquoi on se trompe : on soustrait dans l'ordre où on lit A puis B. On obtient alors (−3 ; 3), qui est ${v("BA")}, le trajet à l'envers. Pense « où j'arrive, moins d'où je pars ».</div>
        <p><b>Calculer avec les coordonnées</b>, c'est très simple : pour additionner deux vecteurs, on additionne les x entre eux et les y entre eux. Pour multiplier par k, on multiplie les deux coordonnées par k. Si ${v("u")} (2 ; 1) et ${v("w")} (3 ; −4) : ${v("u")} + ${v("w")} (5 ; −3) et 2${v("u")} (4 ; 2).</p>
        ${V("Avec A(2 ; 1) et B(5 ; 3), les coordonnées de " + v("AB") + " sont…", ["(3 ; 2)", "(7 ; 4)", "(−3 ; −2)"], 0, "Arrivée moins départ : 5 − 2 = 3 et 3 − 1 = 2.")}`
    },
    {
      id: "norme-milieu",
      titre: "Étape 5 : longueur et milieu",
      html: `
        <p><b>La norme (la longueur)</b>. Un vecteur ${v("u")} (3 ; 4), c'est 3 cases à droite et 4 vers le haut. La flèche est l'hypoténuse d'un triangle rectangle de côtés 3 et 4. Avec Pythagore : √(3² + 4²) = √25 = 5.</p>
        <div class="formule">‖${v("u")}‖ = √(x² + y²)</div>
        <p>Pour la distance entre deux points, on calcule d'abord ${v("AB")}, puis sa norme :</p>
        <div class="formule">AB = √((x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)²)</div>
        <div class="exemple"><b>Exemple : A(1 ; 2) et B(4 ; 6)</b>
          ${v("AB")} (3 ; 4), donc AB = √(9 + 16) = √25 = 5.</div>
        <div class="piege"><b>Erreur classique : √(3² + 4²) = 3 + 4</b>
          La racine d'une somme n'est pas la somme des racines (voir le chapitre Puissances et racines). On calcule d'abord sous la racine : 9 + 16 = 25, puis √25 = 5.</div>
        <p><b>Le milieu</b> I de [AB], c'est le point « à mi-chemin » : ses coordonnées sont les <b>moyennes</b> de celles de A et B.</p>
        <div class="formule">I ( (x<sub>A</sub> + x<sub>B</sub>) / 2 ; (y<sub>A</sub> + y<sub>B</sub>) / 2 )</div>
        <p>En vecteurs : I est le milieu de [AB] ⟺ ${v("AI")} = ${v("IB")} (même déplacement pour aller de A à I que de I à B).</p>
        ${V("Le milieu de A(2 ; 4) et B(6 ; 0) est…", ["(4 ; 2)", "(8 ; 4)", "(2 ; −2)"], 0, "(2 + 6)/2 = 4 et (4 + 0)/2 = 2.")}`
    },
    {
      id: "determinant",
      titre: "Étape 6 : tester la colinéarité avec un calcul (le déterminant)",
      html: `
        <p>Comment savoir, sans dessin, si ${v("u")} (2 ; 3) et ${v("w")} (4 ; 6) sont colinéaires ? On voit que ${v("w")} = 2${v("u")} : les coordonnées sont <b>proportionnelles</b>. Mais ce n'est pas toujours aussi visible. On utilise alors un calcul « en croix », le <b>déterminant</b> :</p>
        <div class="formule">det(${v("u")} ; ${v("w")}) = x × y' − y × x'</div>
        <p>où ${v("u")} a pour coordonnées (x ; y) et ${v("w")} (x' ; y'). Et la règle :</p>
        <div class="formule">${v("u")} et ${v("w")} colinéaires ⟺ det(${v("u")} ; ${v("w")}) = 0</div>
        <div class="exemple"><b>Exemple 1 : ${v("u")} (2 ; 3) et ${v("w")} (4 ; 6)</b>
          det = 2 × 6 − 3 × 4 = 12 − 12 = 0 : colinéaires. ✔</div>
        <div class="exemple"><b>Exemple 2 : ${v("u")} (1 ; 2) et ${v("w")} (3 ; 5)</b>
          det = 1 × 5 − 2 × 3 = 5 − 6 = −1 ≠ 0 : pas colinéaires.</div>
        <div class="astuce"><b>Pour se souvenir du calcul</b>
          Écris les deux vecteurs en colonnes, côte à côte : (2 ; 3) puis (4 ; 6). Multiplie en diagonale « haut gauche × bas droite » (2 × 6), puis soustrais l'autre diagonale (3 × 4). C'est le produit en croix du collège.</div>
        <p><b>Méthode pour prouver que A, B, C sont alignés</b> : calcule les coordonnées de ${v("AB")} et ${v("AC")}, puis leur déterminant. S'il vaut 0, les points sont alignés.</p>
        <details class="demo"><summary>Pourquoi ça marche (la démonstration au programme)</summary>
          <p>Si ${v("w")} = k${v("u")}, alors x' = kx et y' = ky. Donc det = x × ky − y × kx = 0.</p>
          <p>Réciproquement, si det = 0 et ${v("u")} n'est pas nul (disons x ≠ 0), on pose k = x'/x. Alors x' = kx, et xy' = yx' = ykx, donc y' = ky (en divisant par x). Ainsi ${v("w")} = k${v("u")} : ils sont colinéaires. Autrement dit, le déterminant est nul exactement quand les coordonnées sont proportionnelles.</p>
        </details>
        ${V("Le déterminant de " + v("u") + " (3 ; 1) et " + v("w") + " (6 ; 2) vaut…", ["0", "12", "−12"], 0, "3 × 2 − 1 × 6 = 6 − 6 = 0 : ils sont colinéaires (w = 2u).")}`
    },
    {
      id: "projete",
      titre: "Bonus du programme : le projeté orthogonal",
      html: `
        <p>Tu es au point M, au milieu d'un champ, et tu veux rejoindre une route droite (Δ) le plus vite possible. Le meilleur chemin : y aller <b>perpendiculairement</b>. Le point H où tu arrives s'appelle le <b>projeté orthogonal</b> de M sur Δ.</p>
        ${F({ xmin: 0, xmax: 10, ymin: 0, ymax: 5, fleches: [{ a: [4, 4], b: [4, 1.05], c: "ok" }, { a: [4, 4], b: [7.9, 1.1], c: "acc", pointille: true }], points: [{ x: 4, y: 4, txt: "M" }, { x: 4, y: 1, txt: "H", dy: 18 }, { x: 8, y: 1, txt: "N", dy: 18 }], label: "M au-dessus d'une droite, son projeté H et un autre point N plus loin" }).replace("</svg>", `<line x1="0" y1="${Math.round((5 - 1) * 28.8 + 16)}" x2="320" y2="${Math.round((5 - 1) * 28.8 + 16)}" stroke="var(--ink)" stroke-width="2.5"/></svg>`)}
        <p><b>Pourquoi c'est le point le plus proche</b> (démonstration au programme) : prends n'importe quel autre point N de la droite. Le triangle MHN est rectangle en H, donc par Pythagore MN² = MH² + HN². Comme HN² &gt; 0, on a MN² &gt; MH², donc MN &gt; MH. Tout autre point est plus loin.</p>
        ${V("Le projeté orthogonal de M sur une droite, c'est…", ["le point de la droite le plus proche de M", "n'importe quel point de la droite", "le milieu de la droite"], 0, "On y arrive en partant perpendiculairement, et c'est le chemin le plus court.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>Un vecteur = un déplacement : direction, sens, norme (longueur). Deux vecteurs égaux = même déplacement.</li>
          <li>${v("AB")} = ${v("DC")} ⟺ ABCD parallélogramme.</li>
          <li>Chasles : ${v("AB")} + ${v("BC")} = ${v("AC")}. Les longueurs, elles, ne s'additionnent pas.</li>
          <li>k${v("u")} : même direction ; même sens si k &gt; 0, sens contraire si k &lt; 0.</li>
          <li>Colinéaires = même direction. Sert à prouver parallélisme et alignement.</li>
          <li>Coordonnées de ${v("AB")} : <b>arrivée moins départ</b>.</li>
          <li>Norme : √(x² + y²). Milieu : moyenne des coordonnées.</li>
          <li>det(${v("u")} ; ${v("w")}) = xy' − yx'. Nul ⟺ colinéaires.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Construire un parallélogramme",
      enonce: `<p>On donne A(1 ; 1), B(4 ; 2) et C(5 ; 5). Trouve les coordonnées du point D pour que ABCD soit un parallélogramme.</p>`,
      correction: `<p>ABCD est un parallélogramme ⟺ ${v("AB")} = ${v("DC")}.</p><p>${v("AB")} (4 − 1 ; 2 − 1) = (3 ; 1). Pour aller de D à C, il faut le même déplacement : D est donc « C moins (3 ; 1) », soit D(5 − 3 ; 5 − 1) = <b>D(2 ; 4)</b>.</p><p>Vérification : ${v("AD")} (1 ; 3) et ${v("BC")} (1 ; 3) sont égaux aussi. ✔</p>`
    },
    {
      titre: "Trois points alignés ?",
      enonce: `<p>Les points A(−1 ; 2), B(1 ; 3) et C(5 ; 5) sont-ils alignés ?</p>`,
      correction: `<p>On calcule ${v("AB")} (1 − (−1) ; 3 − 2) = (2 ; 1) et ${v("AC")} (5 − (−1) ; 5 − 2) = (6 ; 3).</p><p>det = 2 × 3 − 1 × 6 = 6 − 6 = 0. Les vecteurs sont colinéaires, donc <b>A, B et C sont alignés</b>. (On remarque d'ailleurs que ${v("AC")} = 3${v("AB")}.)</p>`
    },
    {
      titre: "Quelle est la nature de ce triangle ?",
      enonce: `<p>On donne A(1 ; 1), B(5 ; 1) et C(1 ; 4). Calcule AB, AC et BC, puis dis si le triangle ABC est rectangle.</p>`,
      correction: `<p>${v("AB")} (4 ; 0) donc AB = √16 = 4. ${v("AC")} (0 ; 3) donc AC = √9 = 3. ${v("BC")} (−4 ; 3) donc BC = √(16 + 9) = 5.</p><p>Le plus grand côté est BC : BC² = 25 et AB² + AC² = 16 + 9 = 25. D'après la réciproque du théorème de Pythagore, <b>ABC est rectangle en A</b>.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: v("AB") + " + " + v("BC") + " = ?", choix: [v("AC"), v("CA"), v("BA"), "AB + BC (la somme des longueurs)"], bonne: 0,
      explication: "Relation de Chasles : la lettre du milieu disparaît." },
    { type: "choix", enonce: "Avec A(2 ; 1) et B(5 ; 3), les coordonnées de " + v("AB") + " sont…", choix: ["(3 ; 2)", "(−3 ; −2)", "(7 ; 4)", "(2,5 ; 1,5)"], bonne: 0,
      explication: "Arrivée moins départ : (5 − 2 ; 3 − 1) = (3 ; 2)." },
    { type: "nombre", enonce: "Quelle est la norme du vecteur " + v("u") + " (3 ; 4) ?", reponse: 5,
      explication: "√(3² + 4²) = √(9 + 16) = √25 = 5." },
    { type: "choix", enonce: "Les vecteurs " + v("u") + " (2 ; −1) et " + v("w") + " (−4 ; 2) sont-ils colinéaires ?", choix: ["Oui", "Non"], bonne: 0,
      explication: "w = −2u. Ou avec le déterminant : 2 × 2 − (−1) × (−4) = 4 − 4 = 0." },
    { type: "nombre", enonce: "Calcule le déterminant de " + v("u") + " (1 ; 2) et " + v("w") + " (3 ; 5).", reponse: -1,
      explication: "1 × 5 − 2 × 3 = 5 − 6 = −1. Il n'est pas nul : les vecteurs ne sont pas colinéaires." },
    { type: "choix", enonce: "−" + v("AB") + " est égal à…", choix: [v("BA"), v("AB"), v("0")], bonne: 0,
      explication: "L'opposé de AB, c'est le même trajet à l'envers : BA." },
    { type: "choix", enonce: "Le milieu de [AB] avec A(2 ; 4) et B(6 ; 0) est…", choix: ["(4 ; 2)", "(8 ; 4)", "(2 ; −2)", "(3 ; 3)"], bonne: 0,
      explication: "Moyennes : (2 + 6)/2 = 4 et (4 + 0)/2 = 2." },
    { type: "choix", enonce: "Si " + v("AB") + " = " + v("DC") + ", alors ABCD est…", choix: ["un parallélogramme", "un triangle", "forcément un carré"], bonne: 0,
      explication: "Même déplacement de A vers B et de D vers C : côtés parallèles et de même longueur." },
    { type: "choix", enonce: "Si " + v("u") + " (3 ; −1), les coordonnées de 2" + v("u") + " sont…", choix: ["(6 ; −2)", "(5 ; 1)", "(6 ; −1)", "(3 ; −2)"], bonne: 0,
      explication: "On multiplie les deux coordonnées par 2." },
    { type: "choix", enonce: v("u") + " et −" + v("u") + " ont…", choix: ["la même direction mais des sens contraires", "des directions différentes", "le même sens"], bonne: 0,
      explication: "Multiplier par −1 garde la direction et la longueur, mais inverse le sens." }
  ],

  banque: [
    { type: "nombre", enonce: "Calcule la distance AB avec A(1 ; 2) et B(4 ; 6).", reponse: 5,
      explication: v("AB") + " (3 ; 4), donc AB = √(9 + 16) = 5." },
    { type: "choix", enonce: "Vrai ou faux : A, B et C sont alignés si et seulement si " + v("AB") + " et " + v("AC") + " sont colinéaires.", choix: ["Vrai", "Faux"], bonne: 0,
      explication: "Vrai : c'est la méthode classique pour prouver un alignement." },
    { type: "choix", enonce: "Si " + v("u") + " (2 ; 3) et " + v("w") + " (−1 ; 4), alors " + v("u") + " + " + v("w") + " a pour coordonnées…", choix: ["(1 ; 7)", "(3 ; −1)", "(−2 ; 12)", "(1 ; 1)"], bonne: 0,
      explication: "On additionne les x (2 − 1 = 1) et les y (3 + 4 = 7)." },
    { type: "nombre", enonce: "Pour quelle valeur de x les vecteurs " + v("u") + " (2 ; x) et " + v("w") + " (4 ; 6) sont-ils colinéaires ?", reponse: 3,
      explication: "det = 2 × 6 − x × 4 = 12 − 4x = 0, donc x = 3." },
    { type: "choix", enonce: v("AB") + " + " + v("BA") + " = ?", choix: [v("0"), "2" + v("AB"), v("AA") + " + " + v("BB") + " n'existe pas"], bonne: 0,
      explication: "Aller de A à B puis revenir en A : on n'a pas bougé, c'est le vecteur nul." },
    { type: "choix", enonce: "Avec A(−1 ; 3) et B(2 ; −1), les coordonnées de " + v("AB") + " sont…", choix: ["(3 ; −4)", "(1 ; 2)", "(−3 ; 4)", "(3 ; 4)"], bonne: 0,
      explication: "Arrivée moins départ : 2 − (−1) = 3 et −1 − 3 = −4." }
  ]
});
}
