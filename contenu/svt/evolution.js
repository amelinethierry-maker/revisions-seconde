/* CHAPITRE : l'évolution de la biodiversité (SVT, Seconde, trimestre 2). Format « cours vulgarisé ». */
{
const V = REVISION.verif;
/* Une population dessinée en ronds : pop([[n, couleur], ...]) */
const rangee = (groupes, y) => {
  const l = groupes.flatMap(([n, c]) => Array(n).fill(c)), pas = 24, x0 = 200 - (l.length - 1) * pas / 2;
  return l.map((c, i) => `<circle cx="${x0 + i * pas}" cy="${y}" r="9" fill="var(${c})" stroke="var(--ink)" stroke-width="1.5"/>`).join("");
};
const generations = (lignes, label) => `<svg class="droite" viewBox="0 0 340 ${lignes.length * 38 + 6}" role="img" aria-label="${label}">${lignes.map(([t, g], i) => `<text x="4" y="${i * 38 + 27}" font-size="13" fill="var(--ink)">${t}</text>` + rangee(g, i * 38 + 22)).join("")}</svg>`;

REVISION.ajouterChapitre({
  matiere: "svt",
  id: "evolution",
  titre: "L'évolution : hasard et sélection",
  accroche: "Les espèces changent, disparaissent, apparaissent. On va comprendre comment avec des papillons, des pinsons et un sac de billes.",
  trimestre: 2,
  duree: "50 min",

  sections: [
    {
      id: "temps",
      titre: "La biodiversité a toujours changé",
      html: `
        <p>Il y a 70 millions d'années, il y avait des tyrannosaures et aucun humain. Aujourd'hui, c'est l'inverse. Comment le sait-on ? Grâce aux <b>fossiles</b>, des restes ou des traces d'êtres vivants conservés dans les roches.</p>
        <p>En les comparant avec les espèces actuelles, on comprend que <b>la biodiversité d'aujourd'hui n'est qu'une étape</b> d'une très longue histoire. La plupart des espèces qui ont existé ont disparu.</p>
        <p>L'<b>évolution</b>, c'est ce changement des populations et des espèces au fil des générations.</p>
        <div class="piege"><b>Erreur classique : « un animal évolue pendant sa vie »</b>
          Pourquoi on se trompe : dans les jeux vidéo, un personnage « évolue ». En SVT, un individu n'évolue pas. C'est la <b>population</b> qui change, de génération en génération.</div>
        ${V("Qu'est-ce qui évolue, au sens de la SVT ?", ["Un individu au cours de sa vie", "Une population au fil des générations"], 1, "Un individu grandit et vieillit, mais c'est la population qui évolue.")}`
    },
    {
      id: "crises",
      titre: "Étape 1 : les crises biologiques",
      html: `
        <p>Parfois, tout s'accélère. Il y a <b>66 millions d'années</b>, une énorme météorite est tombée au Mexique, et de très grandes éruptions volcaniques avaient lieu en Inde. Le climat a été bouleversé. Environ trois quarts des espèces ont disparu, dont les ammonites et tous les dinosaures, sauf ceux qui ont donné les oiseaux.</p>
        <p>C'est une <b>crise biologique</b>. Elle se passe en deux temps :</p>
        <ol class="etapes">
          <li>Une <b>extinction massive</b> : énormément d'espèces disparaissent, partout sur la planète, en un temps court à l'échelle de la Terre.</li>
          <li>Une <b>diversification</b> : les survivants occupent les places libérées, et de nouvelles espèces apparaissent. Après cette crise, les mammifères se sont beaucoup diversifiés.</li>
        </ol>
        <p>La Terre a connu <b>cinq</b> grandes crises. Aujourd'hui, à cause des activités humaines (destruction des milieux, surexploitation, pollution, réchauffement, espèces invasives), les espèces disparaissent beaucoup plus vite que la normale. On parle souvent d'une <b>sixième crise</b>.</p>
        <div class="piege"><b>Erreur classique : « tous les dinosaures ont disparu »</b>
          Pourquoi on se trompe : on pense aux géants. Mais les oiseaux descendent de petits dinosaures à plumes. Un pigeon est donc, pour les scientifiques, un dinosaure !</div>
        ${V("Quels sont les deux temps d'une crise biologique ?", ["Extinction massive puis diversification", "Diversification puis extinction massive", "Seulement une extinction"], 0, "Beaucoup d'espèces disparaissent, puis les survivants se diversifient.")}`
    },
    {
      id: "frequence",
      titre: "Étape 2 : la fréquence d'un allèle",
      html: `
        <p>Pour suivre l'évolution, on compte les allèles. Prends un sac de 20 billes qui représentent les allèles d'une population : 14 bleues et 6 jaunes.</p>
        <p>La <b>fréquence</b> de l'allèle bleu, c'est sa part dans le total : 14 ÷ 20 = 0,7, soit <b>70 %</b>.</p>
        <div class="formule">fréquence = nombre de cet allèle ÷ nombre total d'allèles</div>
        <p>Une population <b>évolue</b> quand les fréquences de ses allèles changent d'une génération à l'autre.</p>
        <div class="astuce"><b>Attention au total</b>
          Chaque individu porte 2 allèles d'un gène. Une population de 50 animaux compte donc 100 allèles.</div>
        ${V("Sur 40 allèles, 10 sont « r ». Quelle est la fréquence de r ?", ["10 %", "25 %", "40 %"], 1, "10 ÷ 40 = 0,25, soit 25 %.")}
        <p>Reste à savoir <b>pourquoi</b> ces fréquences changent. Il y a deux moteurs principaux : la sélection naturelle et la dérive génétique.</p>`
    },
    {
      id: "selection",
      titre: "Étape 3 : la sélection naturelle",
      html: `
        <p>En Angleterre, la phalène du bouleau est un papillon qui existe en version <b>claire</b> et en version <b>sombre</b>. Il se pose sur les troncs, et les oiseaux le mangent.</p>
        <ul>
          <li><b>Avant l'industrie</b>, les troncs sont clairs. Les papillons sombres se voient et sont mangés. Les clairs sont les plus nombreux.</li>
          <li><b>Avec les usines à charbon</b>, la suie noircit les troncs. Ce sont maintenant les clairs qui se voient. Les sombres survivent mieux, ont plus de descendants, et deviennent majoritaires.</li>
          <li><b>Quand l'air redevient propre</b>, les clairs redeviennent majoritaires.</li>
        </ul>
        ${generations([["Avant", [[7, "--hl"], [1, "--pen"]]], ["Suie", [[4, "--hl"], [4, "--pen"]]], ["Plus tard", [[1, "--hl"], [7, "--pen"]]]], "Population de papillons au fil des générations : les clairs, d'abord majoritaires, deviennent minoritaires sur les troncs noircis")}
        <p class="note">Jaune : papillons clairs. Bleu : papillons sombres.</p>
        <p>C'est la <b>sélection naturelle</b>. On peut toujours l'expliquer avec les mêmes quatre étapes :</p>
        <ol class="etapes">
          <li>Au départ, les individus sont <b>différents</b> (ils ont des allèles différents).</li>
          <li>Dans ce milieu, certains sont <b>avantagés</b> : ils survivent mieux ou se reproduisent plus.</li>
          <li>Ils ont <b>plus de descendants</b>, à qui ils transmettent leurs allèles.</li>
          <li>La <b>fréquence</b> de ces allèles augmente dans la population.</li>
        </ol>
        <div class="piege"><b>Erreur classique : « les papillons sont devenus noirs pour se cacher »</b>
          Pourquoi on se trompe : on imagine que l'animal choisit. Mais aucun papillon n'a changé de couleur. Les sombres <b>existaient déjà</b> grâce à une mutation due au hasard, et ils ont eu plus de descendants. En contrôle, évite « pour » et « afin de ».</div>
        <p>Et l'avantage dépend du <b>milieu</b> : être sombre est utile sur un tronc noir, et dangereux sur un tronc clair.</p>
        ${V("Quelle phrase est correcte ?", ["Les papillons se sont adaptés en devenant sombres", "Les papillons sombres, mieux cachés, ont eu plus de descendants", "La suie a coloré les papillons"], 1, "On parle de survie et de nombre de descendants, jamais d'un choix ou d'un but.")}`
    },
    {
      id: "derive",
      titre: "Étape 4 : la dérive génétique, le pur hasard",
      html: `
        <p>Reprends un sac avec 50 % de billes bleues et 50 % de jaunes. Tires-en seulement 8 au hasard : tu peux très bien avoir 6 bleues et 2 jaunes. Personne n'a favorisé les bleues, c'est la <b>chance</b>.</p>
        <p>À chaque génération, les allèles transmis sont tirés au sort de cette façon. Les fréquences changent donc un peu au hasard : c'est la <b>dérive génétique</b>.</p>
        ${generations([["Génér. 1", [[4, "--pen"], [4, "--hl"]]], ["Génér. 2", [[5, "--pen"], [3, "--hl"]]], ["Génér. 3", [[7, "--pen"], [1, "--hl"]]], ["Génér. 4", [[8, "--pen"]]]], "Dans une petite population, un allèle peut disparaître par hasard en quelques générations")}
        <p>Ici, l'allèle jaune a disparu par malchance, alors qu'il n'était ni bon ni mauvais.</p>
        <p><b>Plus la population est petite, plus la dérive est forte.</b> Lance une pièce 4 fois : tu peux avoir 4 fois pile. Lance-la 1 000 fois : tu seras toujours proche de la moitié.</p>
        <table class="signes">
          <tr><th></th><th>Sélection naturelle</th><th>Dérive génétique</th></tr>
          <tr><td>Cause</td><td>un avantage dans le milieu</td><td>le hasard</td></tr>
          <tr><td>Allèles concernés</td><td>ceux qui aident ou gênent</td><td>tous</td></tr>
          <tr><td>Surtout forte si</td><td>l'avantage est grand</td><td>la population est petite</td></tr>
        </table>
        ${V("Dans quelle population la dérive génétique est-elle la plus forte ?", ["20 lézards sur une petite île", "100 000 lézards sur un continent"], 0, "Avec peu d'individus, le hasard pèse beaucoup plus.")}`
    },
    {
      id: "speciation",
      titre: "Étape 5 : comment naît une nouvelle espèce",
      html: `
        <p>Sur les îles Galápagos vivent plusieurs espèces de pinsons, toutes issues d'un même ancêtre venu du continent. Certaines ont un gros bec pour casser les graines, d'autres un bec fin pour attraper des insectes. Que s'est-il passé ?</p>
        <ol class="etapes">
          <li><b>Séparation</b> : des groupes se retrouvent sur des îles différentes et ne se reproduisent plus ensemble.</li>
          <li><b>Évolution chacun de son côté</b> : mutations, sélection et dérive ne donnent pas le même résultat sur chaque île.</li>
          <li><b>Nouvelle espèce</b> : après beaucoup de générations, les groupes sont si différents qu'ils ne peuvent plus se reproduire entre eux.</li>
        </ol>
        <svg class="droite" viewBox="0 0 340 130" role="img" aria-label="Une population se sépare en deux groupes qui deviennent deux espèces">
          <g fill="none" stroke="var(--pen)" stroke-width="4"><path d="M86 65 H130 C160 65 160 30 190 30 H214"/><path d="M130 65 C160 65 160 100 190 100 H214"/></g>
          <g font-size="13" font-weight="700" fill="var(--ink)"><text x="4" y="62">une seule</text><text x="4" y="79">population</text><text x="220" y="27">gros bec</text><text x="220" y="44" font-weight="400">espèce 1</text><text x="220" y="97">bec fin</text><text x="220" y="114" font-weight="400">espèce 2</text></g>
          <text x="150" y="70" font-size="12" fill="var(--acc)" font-weight="700">séparation</text>
        </svg>
        <p>La formation d'une nouvelle espèce s'appelle la <b>spéciation</b>.</p>
        ${V("Quelle est souvent la première étape d'une spéciation ?", ["Deux groupes d'une population sont séparés", "Un individu décide de changer", "L'espèce de départ disparaît"], 0, "Sans échange d'allèles entre eux, les deux groupes peuvent devenir de plus en plus différents.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>Les <b>fossiles</b> montrent que la biodiversité change. Celle d'aujourd'hui n'est qu'une étape.</li>
          <li><b>Crise biologique</b> : extinction massive, puis diversification. Exemple : il y a 66 millions d'années.</li>
          <li><b>Évoluer</b>, pour une population : les fréquences de ses allèles changent au fil des générations.</li>
          <li><b>Sélection naturelle</b> : les individus avantagés dans un milieu ont plus de descendants, leurs allèles deviennent plus fréquents.</li>
          <li><b>Dérive génétique</b> : les fréquences changent au hasard, surtout dans les petites populations.</li>
          <li><b>Spéciation</b> : deux groupes séparés deviennent deux espèces.</li>
          <li>À éviter en contrôle : « pour s'adapter », « il a voulu », « il a évolué » en parlant d'un seul individu.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Expliquer une sélection naturelle",
      enonce: `<p>Pendant une sécheresse aux Galápagos, il ne reste presque que de grosses graines dures. Avant la sécheresse, les pinsons d'une île ont des becs de tailles variées. Quelques années plus tard, les becs sont en moyenne plus épais. Explique.</p>`,
      correction: `<p>On suit les quatre étapes.</p><ol class="etapes"><li>Au départ, les becs sont <b>variés</b> : il y en a des fins et des épais.</li><li>Pendant la sécheresse, un bec épais permet de casser les grosses graines. Ces pinsons sont <b>avantagés</b> et survivent mieux.</li><li>Ils ont plus de <b>descendants</b> et leur transmettent les allèles liés au bec épais.</li><li>La <b>fréquence</b> de ces allèles augmente, donc les becs sont en moyenne plus épais.</li></ol><p>À ne pas écrire : « les becs ont grossi pour casser les graines ».</p>`
    },
    {
      titre: "Calculer des fréquences",
      enonce: `<p>Une population de 50 souris porte un gène avec deux allèles, N et b. On compte 80 allèles N et 20 allèles b. Dix générations plus tard, toujours pour 50 souris, on compte 60 N et 40 b. Calcule les fréquences de b et conclus.</p>`,
      correction: `<p>50 souris portent 2 × 50 = 100 allèles.</p><p>Au début : 20 ÷ 100 = <b>20 %</b>. Dix générations plus tard : 40 ÷ 100 = <b>40 %</b>.</p><p>La fréquence de l'allèle b a doublé : la population <b>a évolué</b>. Ces chiffres seuls ne disent pas si c'est par sélection ou par dérive. Il faudrait savoir si b donne un avantage.</p>`
    },
    {
      titre: "Sélection ou dérive ?",
      enonce: `<p>Une tempête emporte 6 lézards sur une île déserte. Par hasard, 5 d'entre eux ont des taches, alors que les taches sont rares sur le continent. Elles n'apportent aucun avantage. Cent ans plus tard, presque tous les lézards de l'île ont des taches. Quel mécanisme est en jeu ?</p>`,
      correction: `<p><b>Je vois</b> que la population de départ est très petite (6 individus), choisie au hasard, et que les taches n'apportent aucun avantage.</p><p><b>Je sais</b> que la sélection naturelle demande un avantage, et que la dérive est forte dans les petites populations.</p><p><b>Donc</b> c'est la <b>dérive génétique</b>.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "La dérive génétique est due…", choix: ["au hasard", "à la volonté des individus", "à un avantage dans le milieu"], bonne: 0,
      explication: "C'est un tirage au sort des allèles à chaque génération." },
    { type: "choix", enonce: "Une crise biologique comprend…", choix: ["seulement l'arrivée de nouvelles espèces", "une extinction massive puis une diversification", "la disparition d'une seule espèce"], bonne: 1,
      explication: "Beaucoup d'espèces disparaissent, puis les survivants se diversifient." },
    { type: "nombre", enonce: "Il y a combien de millions d'années a eu lieu la crise qui a fait disparaître la plupart des dinosaures ?", reponse: 66,
      explication: "C'est la crise Crétacé-Paléocène, il y a 66 millions d'années." },
    { type: "nombre", enonce: "Dans une population, 30 allèles sur 120 sont « a ». Quelle est la fréquence de « a », en % ?", reponse: 25,
      explication: "30 ÷ 120 = 0,25, soit 25 %." },
    { type: "choix", enonce: "La dérive génétique est plus forte dans…", choix: ["une grande population", "une petite population", "toutes les populations de la même façon"], bonne: 1,
      explication: "Avec peu d'individus, le hasard pèse davantage." },
    { type: "choix", enonce: "Quelle phrase décrit correctement la sélection naturelle ?", choix: ["Les individus changent pour survivre", "Le plus fort tue les autres", "Les individus avantagés ont plus de descendants"], bonne: 2,
      explication: "Ce qui compte, c'est le nombre de descendants laissés dans un milieu donné." },
    { type: "choix", enonce: "Vrai ou faux : un caractère avantageux l'est dans tous les milieux.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : le papillon sombre est avantagé sur un tronc noir, pas sur un tronc clair." },
    { type: "choix", enonce: "La spéciation est…", choix: ["la disparition d'une espèce", "la formation d'une nouvelle espèce", "la spécialisation d'une cellule"], bonne: 1,
      explication: "Attention à ne pas confondre avec la spécialisation des cellules." },
    { type: "choix", enonce: "Quel est le rôle des fossiles dans l'étude de l'évolution ?", choix: ["Ils fabriquent de nouvelles espèces", "Ils prouvent que rien ne change", "Ils montrent que la biodiversité du passé était différente"], bonne: 2,
      explication: "On y trouve des espèces qui n'existent plus aujourd'hui." },
    { type: "choix", enonce: "Une population évolue quand…", choix: ["les fréquences de ses allèles changent", "ses individus vieillissent", "elle mange davantage"], bonne: 0,
      explication: "On regarde la population au fil des générations, pas les individus." }
  ],

  banque: [
    { type: "nombre", enonce: "Combien d'allèles d'un gène y a-t-il au total dans une population de 200 individus (2 allèles chacun) ?", reponse: 400,
      explication: "2 × 200 = 400." },
    { type: "choix", enonce: "Un allèle sans avantage ni inconvénient devient très fréquent dans une petite île. C'est probablement…", choix: ["la sélection naturelle", "une crise biologique", "la dérive génétique"], bonne: 2,
      explication: "Pas d'avantage et une petite population : c'est le hasard." },
    { type: "choix", enonce: "Vrai ou faux : les oiseaux descendent de dinosaures.", choix: ["Vrai", "Faux"], bonne: 0,
      explication: "Vrai : ils viennent de petits dinosaures à plumes." },
    { type: "choix", enonce: "Qu'est-ce qui peut lancer une spéciation ?", choix: ["Une mer qui sépare deux groupes", "Un individu très fort", "Une bonne année de récolte"], bonne: 0,
      explication: "Les deux groupes ne se reproduisent plus ensemble et évoluent chacun de leur côté." },
    { type: "choix", enonce: "La disparition rapide d'espèces aujourd'hui est surtout due…", choix: ["aux météorites", "aux activités humaines", "à la dérive des continents"], bonne: 1,
      explication: "Destruction des milieux, surexploitation, pollution, réchauffement, espèces invasives." },
    { type: "choix", enonce: "Avant la suie, pourquoi les phalènes sombres étaient-elles rares ?", choix: ["Elles n'existaient pas", "Elles étaient plus visibles sur les troncs clairs, donc plus mangées", "Elles vivaient dans les usines"], bonne: 1,
      explication: "Elles existaient déjà, mais laissaient moins de descendants dans ce milieu." }
  ]
});
}
