/* CHAPITRE : les échelles de la biodiversité (SVT, Seconde, trimestre 2). Format « cours vulgarisé ». */
{
const V = REVISION.verif;

REVISION.ajouterChapitre({
  matiere: "svt",
  id: "biodiversite",
  titre: "La biodiversité et les allèles",
  accroche: "La biodiversité, ce n'est pas seulement compter les espèces. Elle existe aussi entre toi et ton voisin de table.",
  trimestre: 2,
  duree: "35 min",

  sections: [
    {
      id: "trois-echelles",
      titre: "Trois façons de regarder la nature",
      html: `
        <p>Tu te promènes au bord d'un étang. Tu peux regarder la diversité de trois façons, en zoomant à chaque fois :</p>
        <ol class="etapes">
          <li><b>De loin</b> : il y a un étang, une forêt, une prairie. C'est la diversité des <b>écosystèmes</b>.</li>
          <li><b>De plus près</b>, dans l'étang : des grenouilles, des libellules, des roseaux. C'est la diversité des <b>espèces</b>.</li>
          <li><b>De très près</b>, chez les grenouilles d'une même espèce : certaines sont plus vertes, d'autres plus brunes. C'est la diversité <b>génétique</b>, entre individus.</li>
        </ol>
        <svg class="droite" viewBox="0 0 340 150" role="img" aria-label="Trois échelles emboîtées : écosystèmes, espèces, individus d'une même espèce">
          <g stroke="var(--pen)" stroke-width="2"><rect x="2" y="2" width="336" height="146" rx="14" fill="color-mix(in srgb,var(--ok) 15%,var(--bg))"/><rect x="16" y="44" width="308" height="94" rx="12" fill="color-mix(in srgb,var(--pen) 14%,var(--bg))"/><rect x="30" y="88" width="280" height="40" rx="8" fill="var(--hl)"/></g>
          <g font-size="13.5" fill="var(--ink)"><text x="16" y="28"><tspan font-weight="700">Écosystèmes</tspan> : étang, forêt, prairie</text><text x="30" y="72"><tspan font-weight="700">Espèces</tspan> : grenouille, libellule, roseau</text><text x="42" y="113" fill="#15172e"><tspan font-weight="700">Individus</tspan> : leurs différences génétiques</text></g>
        </svg>
        <p>La <b>biodiversité</b>, c'est l'ensemble de ces trois diversités.</p>
        ${V("Dans une portée de chiots, il y en a des noirs et des marron. De quelle échelle parle-t-on ?", ["Diversité des écosystèmes", "Diversité des espèces", "Diversité génétique"], 2, "Ils sont tous de la même espèce. Leurs différences sont à l'échelle des individus.")}`
    },
    {
      id: "ecosysteme",
      titre: "Étape 1 : qu'est-ce qu'un écosystème ?",
      html: `
        <p>Un <b>écosystème</b>, c'est un lieu de vie <b>et</b> tous ses habitants, avec leurs relations.</p>
        <ul>
          <li>Le <b>milieu</b> : température, eau, lumière, sol.</li>
          <li>Les <b>êtres vivants</b> qui y habitent.</li>
          <li>Les <b>interactions</b> : le renard mange le lapin, l'abeille pollinise la fleur, l'arbre fait de l'ombre.</li>
        </ul>
        <p>Une forêt est un écosystème, mais une simple mare aussi : il n'y a pas de taille obligatoire.</p>
        ${V("Un écosystème, c'est…", ["uniquement le lieu", "uniquement les animaux", "un milieu, ses êtres vivants et leurs interactions"], 2, "Il faut les trois.")}`
    },
    {
      id: "espece",
      titre: "Étape 2 : qu'est-ce qu'une espèce ?",
      html: `
        <p>Un chihuahua et un berger allemand ne se ressemblent pas du tout. Pourtant, ils sont de la <b>même espèce</b>. Un cheval et un âne se ressemblent bien plus, mais ce sont <b>deux espèces</b>. La ressemblance ne suffit donc pas !</p>
        <div class="formule">Même espèce : les individus peuvent se reproduire entre eux et avoir des petits viables et fertiles</div>
        <p><b>Viables</b> : les petits peuvent vivre. <b>Fertiles</b> : ils pourront avoir des petits à leur tour.</p>
        <div class="exemple"><b>Le cas du mulet</b>
          Un âne et une jument peuvent avoir un petit, le mulet. Il est viable, mais presque toujours <b>stérile</b>. L'âne et le cheval sont donc deux espèces différentes.</div>
        <div class="piege"><b>Erreur classique : oublier « fertiles »</b>
          Pourquoi on se trompe : on s'arrête à « peuvent avoir des petits ». Avec cette définition, l'âne et le cheval seraient de la même espèce. Le mot « fertiles » vaut des points.</div>
        <p>Cette définition est une <b>idée inventée par les humains</b> pour classer. Elle a des limites : les bactéries, par exemple, se reproduisent en se divisant, sans partenaire.</p>
        ${V("Le mulet montre que l'âne et le cheval…", ["sont de la même espèce, car ils ont un petit", "sont deux espèces, car leur petit est stérile"], 1, "Le petit doit être fertile pour qu'on parle d'une seule espèce.")}`
    },
    {
      id: "alleles",
      titre: "Étape 3 : les allèles, des versions d'un même gène",
      html: `
        <p>Tu te souviens du livre de recettes ? Tous les humains ont la recette « groupe sanguin », au même endroit du même chromosome. Mais il en existe plusieurs <b>versions</b> : A, B et O.</p>
        <p>Un <b>allèle</b> est une version d'un gène. Tous les humains ont les <b>mêmes gènes</b>, mais pas forcément les <b>mêmes allèles</b>.</p>
        <pre>Allèle 1 : A T G C C A T T G
Allèle 2 : A T G C <b>T</b> A T T G</pre>
        <p>C'est le même gène : tout est identique, sauf une lettre. Cette petite différence peut changer un caractère, ou ne rien changer du tout.</p>
        <p>Tu possèdes chaque gène <b>en deux exemplaires</b> : un reçu de ta mère, un de ton père. (C'est vrai pour presque tous les gènes. Ceux des chromosomes sexuels X et Y sont un cas à part.)</p>
        <div class="piege"><b>Erreur classique : dire « il a le gène des yeux bleus »</b>
          Pourquoi on se trompe : tout le monde le dit, même à la télé. En SVT, on dit que la personne a certains <b>allèles</b>. Les gènes de la couleur des yeux, tout le monde les a.</div>
        ${V("Quel est le lien entre gène et allèle ?", ["Un allèle est une version d'un gène", "Un gène est une version d'un allèle", "Ce sont deux mots pour la même chose"], 0, "Le gène est la recette, l'allèle est une version de cette recette.")}`
    },
    {
      id: "mutations",
      titre: "Étape 4 : d'où viennent les nouveaux allèles ?",
      html: `
        <p>Recopie un livre à la main : tu feras forcément quelques fautes. Quand une cellule copie son ADN, elle fait aussi, très rarement, des erreurs. Une <b>mutation</b> est une modification de la séquence de l'ADN.</p>
        <table class="signes">
          <tr><th>Type</th><th>Avant</th><th>Après</th></tr>
          <tr><td>Substitution (remplacer)</td><td>ATGCCA</td><td>ATG<b>T</b>CA</td></tr>
          <tr><td>Délétion (enlever)</td><td>ATGCCA</td><td>ATGCA</td></tr>
          <tr><td>Insertion (ajouter)</td><td>ATGCCA</td><td>ATG<b>A</b>CCA</td></tr>
        </table>
        <p>Les mutations arrivent <b>au hasard</b>. Certains agents, comme les UV du soleil ou la fumée du tabac, les rendent plus fréquentes. Elles créent de nouveaux allèles : elles sont donc <b>à l'origine de la diversité génétique</b>.</p>
        <div class="piege"><b>Erreur classique : « une mutation, c'est toujours grave »</b>
          Pourquoi on se trompe : les films en font des monstres. En vrai, beaucoup de mutations n'ont aucun effet, certaines sont nuisibles et quelques-unes sont utiles.</div>
        <p>Une mutation n'est transmise aux enfants que si elle touche une <b>cellule reproductrice</b> (ou une cellule qui en fabrique). Un coup de soleil sur ton bras ne changera rien pour tes futurs enfants.</p>
        ${V("Une mutation est…", ["un choix de l'organisme pour s'adapter", "une modification de la séquence d'ADN, au hasard", "un nouvel être vivant"], 1, "Personne ne décide d'une mutation. Elle arrive au hasard.")}`
    },
    {
      id: "echantillonnage",
      titre: "Étape 5 : comment compter sans tout compter",
      html: `
        <p>Impossible de compter toutes les pâquerettes d'une prairie. Alors on compte dans <b>quelques petits carrés</b>, puis on calcule pour toute la surface. Ces carrés s'appellent des <b>quadrats</b>, et la méthode s'appelle l'<b>échantillonnage</b>.</p>
        <div class="exemple"><b>Exemple</b>
          On pose 4 carrés de 1 m² et on compte 6, 9, 7 et 10 pâquerettes.<br>
          Moyenne : (6 + 9 + 7 + 10) ÷ 4 = 8 par m².<br>
          La prairie fait 500 m² : 8 × 500 = environ <b>4 000 pâquerettes</b>.</div>
        <p>Pour que le résultat soit fiable, on place les carrés <b>au hasard</b> et on en fait <b>assez</b>. Si tu ne choisis que les coins les plus fleuris, ton résultat sera trop grand.</p>
        ${V("Pourquoi placer les quadrats au hasard ?", ["Pour aller plus vite", "Pour que l'échantillon représente bien toute la zone", "Pour trouver les zones les plus riches"], 1, "Choisir les beaux endroits fausserait le résultat.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>La <b>biodiversité</b> existe à trois échelles : <b>écosystèmes</b>, <b>espèces</b>, <b>individus</b> (diversité génétique).</li>
          <li><b>Écosystème</b> : un milieu, ses êtres vivants et leurs interactions.</li>
          <li><b>Espèce</b> : individus capables de se reproduire entre eux et d'avoir des descendants viables et <b>fertiles</b>. C'est un concept créé par les humains.</li>
          <li><b>Allèle</b> : une version d'un gène. Même espèce : mêmes gènes, allèles parfois différents.</li>
          <li><b>Mutation</b> : modification au hasard de la séquence d'ADN. Elle crée de nouveaux allèles.</li>
          <li>Pour estimer une population : <b>échantillonner</b>, faire la moyenne, multiplier par la surface totale.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Comparer deux allèles",
      enonce: `<p>Voici un morceau du même gène chez deux individus de la même espèce.</p><pre>Individu 1 : G A T T C A G C
Individu 2 : G A T T G A G C</pre><p>a) Combien de nucléotides sont différents ? b) De quel type de mutation s'agit-il ? c) Comment appelle-t-on ces deux versions ?</p>`,
      correction: `<p>a) On compare lettre par lettre : seule la 5ᵉ change, C chez l'un et G chez l'autre. Il y a <b>1 différence</b>.</p><p>b) Une lettre est remplacée par une autre et la longueur est la même : c'est une <b>substitution</b>.</p><p>c) Ce sont deux <b>allèles</b> du même gène.</p>`
    },
    {
      titre: "Même espèce ou pas ?",
      enonce: `<p>Un lion et une tigresse gardés ensemble en captivité peuvent avoir des petits, les ligres. Les ligres mâles sont stériles. Dans la nature, lions et tigres ne se reproduisent pas ensemble. Le lion et le tigre forment-ils une seule espèce ?</p>`,
      correction: `<p><b>Je sais</b> que des individus sont de la même espèce s'ils se reproduisent entre eux et ont des descendants viables et fertiles.</p><p><b>Je vois</b> que les mâles ligres sont stériles et que ces croisements n'ont pas lieu dans la nature.</p><p><b>Donc</b> le critère n'est pas rempli : le lion et le tigre sont <b>deux espèces différentes</b>.</p>`
    },
    {
      titre: "Estimer une population",
      enonce: `<p>Dans une prairie de 800 m², on compte les trèfles dans 5 quadrats de 1 m² : 12, 8, 15, 10 et 5. Estime le nombre total de trèfles.</p>`,
      correction: `<p>Moyenne : (12 + 8 + 15 + 10 + 5) ÷ 5 = 50 ÷ 5 = 10 trèfles par m².</p><p>Pour 800 m² : 10 × 800 = environ <b>8 000 trèfles</b>.</p><p>C'est une estimation. Avec plus de quadrats, elle serait plus précise.</p>`
    }
  ],

  quiz: [
    { type: "nombre", enonce: "À combien d'échelles étudie-t-on la biodiversité ?", reponse: 3,
      explication: "Les écosystèmes, les espèces et la diversité génétique entre individus." },
    { type: "choix", enonce: "Deux individus sont de la même espèce s'ils…", choix: ["se ressemblent", "vivent au même endroit", "peuvent avoir ensemble des descendants viables et fertiles"], bonne: 2,
      explication: "La ressemblance et le lieu ne suffisent pas. Pense au mulet, stérile." },
    { type: "choix", enonce: "Un allèle est…", choix: ["une version d'un gène", "un type de cellule", "une espèce rare", "un chromosome"], bonne: 0,
      explication: "Exemple : A, B et O sont trois allèles du gène des groupes sanguins." },
    { type: "choix", enonce: "Qu'est-ce qui crée de nouveaux allèles ?", choix: ["L'alimentation", "Les mutations", "L'échantillonnage"], bonne: 1,
      explication: "Une mutation modifie la séquence d'un gène : une nouvelle version apparaît." },
    { type: "choix", enonce: "ATTGC devient ATGC. C'est…", choix: ["une substitution", "une insertion", "une délétion"], bonne: 2,
      explication: "Une lettre T a été enlevée." },
    { type: "choix", enonce: "Vrai ou faux : toutes les mutations sont mauvaises pour l'organisme.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : beaucoup n'ont pas d'effet, et certaines sont avantageuses." },
    { type: "choix", enonce: "Deux humains ont en général…", choix: ["des gènes différents et les mêmes allèles", "les mêmes gènes mais certains allèles différents", "aucun gène en commun"], bonne: 1,
      explication: "Mêmes recettes, versions parfois différentes." },
    { type: "choix", enonce: "Une mare, ses plantes, ses animaux et leurs relations forment…", choix: ["une espèce", "une population", "un allèle", "un écosystème"], bonne: 3,
      explication: "Un milieu, des êtres vivants et des interactions." },
    { type: "nombre", enonce: "On trouve en moyenne 4 orties par m². Combien peut-on en estimer dans 250 m² ?", reponse: 1000,
      explication: "4 × 250 = 1 000." },
    { type: "choix", enonce: "Une mutation peut être transmise à la descendance si elle touche…", choix: ["une cellule de la peau", "une cellule reproductrice", "un muscle"], bonne: 1,
      explication: "Seules les cellules reproductrices passent leur ADN aux enfants." }
  ],

  banque: [
    { type: "choix", enonce: "La diversité entre individus d'une même espèce est…", choix: ["la diversité des écosystèmes", "la diversité des espèces", "la diversité génétique"], bonne: 2,
      explication: "Elle vient des différents allèles." },
    { type: "choix", enonce: "Le mulet est presque toujours stérile. Cela montre que l'âne et le cheval…", choix: ["sont deux espèces différentes", "sont la même espèce", "n'ont pas d'ADN en commun"], bonne: 0,
      explication: "Leur descendant n'est pas fertile, le critère n'est pas rempli." },
    { type: "nombre", enonce: "Combien de nucléotides diffèrent entre ATTCGA et ATGCGT ?", reponse: 2,
      explication: "La 3ᵉ lettre (T et G) et la 6ᵉ (A et T)." },
    { type: "choix", enonce: "AGTC devient AGATC. C'est…", choix: ["une insertion", "une délétion", "une substitution"], bonne: 0,
      explication: "Une lettre A a été ajoutée." },
    { type: "nombre", enonce: "Dans 3 quadrats de 1 m², on compte 5, 7 et 9 fleurs. Quelle est la moyenne par m² ?", reponse: 7,
      explication: "(5 + 7 + 9) ÷ 3 = 21 ÷ 3 = 7." },
    { type: "choix", enonce: "Vrai ou faux : la notion d'espèce est une définition créée par les humains.", choix: ["Vrai", "Faux"], bonne: 0,
      explication: "Vrai : c'est un outil pour classer, avec des limites (les bactéries, par exemple)." }
  ]
});
}
