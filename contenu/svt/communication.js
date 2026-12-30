/* CHAPITRE : communication et sélection sexuelle (SVT, Seconde, trimestre 2). Format « cours vulgarisé ». */
{
const V = REVISION.verif;

REVISION.ajouterChapitre({
  matiere: "svt",
  id: "communication",
  titre: "Communication et sélection sexuelle",
  accroche: "Pourquoi le paon traîne-t-il une queue aussi encombrante ? Pour répondre, il faut comprendre comment les êtres vivants communiquent.",
  trimestre: 2,
  duree: "30 min",

  sections: [
    {
      id: "message",
      titre: "Un message, un émetteur, un récepteur",
      html: `
        <p>Tu envoies « j'arrive » à une amie. Elle lit le message et descend t'ouvrir. Il y a eu <b>communication</b> : ton message a changé ce qu'elle fait.</p>
        <p>Dans la nature, c'est le même principe :</p>
        <svg class="droite" viewBox="0 0 340 116" role="img" aria-label="Un émetteur envoie un message à un récepteur, dont le comportement change">
          <g fill="color-mix(in srgb,var(--pen) 16%,var(--bg))" stroke="var(--pen)" stroke-width="2.5"><rect x="4" y="22" width="96" height="46" rx="12"/><rect x="240" y="22" width="96" height="46" rx="12"/></g>
          <g stroke="var(--acc)" stroke-width="3"><line x1="106" y1="45" x2="224" y2="45" stroke-dasharray="7 5"/></g><path d="M222 38 L235 45 L222 52 Z" fill="var(--acc)"/>
          <g font-size="14" font-weight="700" text-anchor="middle" fill="var(--ink)"><text x="52" y="50">émetteur</text><text x="288" y="50">récepteur</text><text x="168" y="34" fill="var(--acc)">message</text></g>
          <text x="336" y="94" font-size="13" text-anchor="end" fill="var(--ink)">son comportement change</text>
        </svg>
        <div class="formule">Communication = un émetteur transmet un message à un récepteur, ce qui peut modifier son comportement</div>
        <p>Quand elle a lieu entre individus de la <b>même espèce</b>, on parle de communication <b>intra-spécifique</b> (« intra » : à l'intérieur).</p>
        ${V("Une marmotte siffle en voyant un aigle, les autres se cachent. Qui est l'émetteur ?", ["L'aigle", "La marmotte qui siffle", "Les marmottes qui se cachent"], 1, "Elle envoie le message (le sifflement). Les autres marmottes sont les récepteurs, et leur comportement change.")}`
    },
    {
      id: "modalites",
      titre: "Étape 1 : mille façons de parler",
      html: `
        <table class="signes">
          <tr><th>Type de message</th><th>Exemple</th><th>À quoi il sert</th></tr>
          <tr><td>Sonore</td><td>le chant du rossignol</td><td>attirer une femelle, défendre un territoire</td></tr>
          <tr><td>Visuel</td><td>la danse des abeilles, les plumes du paon</td><td>indiquer de la nourriture, séduire</td></tr>
          <tr><td>Chimique</td><td>les pistes laissées par les fourmis</td><td>guider vers la nourriture</td></tr>
        </table>
        <p>Une molécule qui porte un message entre individus d'une même espèce s'appelle une <b>phéromone</b>. Le mâle du papillon bombyx repère ainsi une femelle de très loin.</p>
        <p>Un message sert toujours une grande <b>fonction</b> : se <b>nourrir</b>, se <b>défendre</b> ou se <b>reproduire</b>.</p>
        <div class="astuce"><b>Et les plantes ?</b>
          Elles communiquent aussi. Certaines plantes attaquées par des insectes libèrent des molécules dans l'air, et leurs voisines renforcent leurs défenses.</div>
        ${V("Une fourmi suit une piste de phéromones. La communication est…", ["sonore", "visuelle", "chimique"], 2, "Une phéromone est une molécule, donc c'est un message chimique.")}`
    },
    {
      id: "dimorphisme",
      titre: "Étape 2 : quand mâle et femelle ne se ressemblent pas",
      html: `
        <p>Le paon mâle a d'immenses plumes colorées, la femelle est brune et discrète. Le cerf a des bois, la biche n'en a pas.</p>
        <p>Cette différence d'apparence entre les mâles et les femelles d'une même espèce s'appelle le <b>dimorphisme sexuel</b> (« di » : deux, « morphe » : forme).</p>
        ${V("Le lion a une crinière, la lionne n'en a pas. C'est…", ["une spéciation", "un dimorphisme sexuel", "une dérive génétique"], 1, "Deux formes dans la même espèce, selon le sexe.")}`
    },
    {
      id: "selection-sexuelle",
      titre: "Étape 3 : l'énigme du paon",
      html: `
        <p>Une queue géante est lourde, visible et gênante pour fuir. D'après le chapitre précédent, la sélection naturelle devrait l'éliminer. Pourquoi existe-t-elle encore ?</p>
        <p>Parce que survivre ne suffit pas. Pour transmettre ses allèles, il faut aussi <b>se reproduire</b>. Or la femelle choisit souvent son partenaire, et les mâles aux belles plumes sont plus souvent choisis.</p>
        <ol class="etapes">
          <li>Les mâles ont des queues <b>différentes</b>.</li>
          <li>Les femelles <b>choisissent plus souvent</b> certains mâles, ici ceux à la queue impressionnante.</li>
          <li>Ces mâles ont <b>plus de descendants</b>, à qui ils transmettent leurs allèles.</li>
          <li>Ces allèles deviennent <b>plus fréquents</b>.</li>
        </ol>
        <p>C'est la <b>sélection sexuelle</b>. Elle a deux formes : le <b>choix du partenaire</b> (le paon) et la <b>compétition</b> entre individus du même sexe (les combats de cerfs).</p>
        <div class="astuce"><b>Un équilibre</b>
          Une queue plus longue attire davantage, mais rend plus vulnérable. Le caractère se maintient tant que le gain en descendants dépasse le risque.</div>
        <div class="piege"><b>Erreur classique : « le paon a de belles plumes pour séduire »</b>
          Pourquoi on se trompe : on imagine encore un but. Écris plutôt : « les mâles aux belles plumes ont été plus souvent choisis, donc ils ont eu plus de descendants ».</div>
        ${V("Pourquoi un caractère gênant pour survivre peut-il se maintenir ?", ["Parce qu'il augmente les chances de se reproduire", "Parce que la nature aime la beauté", "C'est impossible"], 0, "Ce qui compte pour l'évolution, c'est le nombre de descendants.")}`
    },
    {
      id: "isolement",
      titre: "Étape 4 : quand on ne se comprend plus",
      html: `
        <p>Imagine deux groupes d'oiseaux de la même espèce, séparés depuis longtemps par une montagne. Le chant change un peu à chaque génération, différemment dans chaque groupe.</p>
        <p>Un jour, ils se retrouvent. Mais les femelles d'un groupe <b>ne reconnaissent plus</b> le chant des mâles de l'autre. Ils ne se reproduisent donc pas ensemble : c'est un <b>isolement reproducteur</b>.</p>
        <p>Avec le temps, les deux groupes peuvent devenir <b>deux espèces</b>. Un problème de communication peut donc participer à une <b>spéciation</b>.</p>
        ${V("Deux groupes ne reconnaissent plus leurs chants. Quelle est la conséquence possible ?", ["Ils se reproduisent davantage", "Ils fusionnent", "Ils peuvent devenir deux espèces"], 2, "Sans reproduction entre eux, ils évoluent chacun de leur côté.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li><b>Communication</b> : un émetteur transmet un message à un récepteur, ce qui peut modifier son comportement.</li>
          <li>Le message peut être <b>sonore, visuel ou chimique</b> (phéromone).</li>
          <li>Il sert à se nourrir, à se défendre ou à se reproduire.</li>
          <li><b>Dimorphisme sexuel</b> : mâles et femelles d'une même espèce ont une apparence différente.</li>
          <li><b>Sélection sexuelle</b> : les individus qui accèdent plus facilement à un partenaire ont plus de descendants. Par choix ou par compétition.</li>
          <li>Un caractère gênant peut se maintenir s'il augmente assez les chances de se reproduire.</li>
          <li>Une communication qui ne passe plus entre deux groupes peut mener à une <b>spéciation</b>.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Repérer la communication",
      enonce: `<p>La nuit, une femelle de ver luisant (un insecte) émet une lumière verte. Un mâle en vol l'aperçoit et vient se poser près d'elle. Identifie l'émetteur, le récepteur, le type de message, le changement de comportement et la fonction.</p>`,
      correction: `<ul><li>Émetteur : la femelle.</li><li>Récepteur : le mâle.</li><li>Message : la lumière verte, donc un message visuel.</li><li>Changement : le mâle se dirige vers elle.</li><li>Fonction : la reproduction.</li></ul>`
    },
    {
      titre: "L'expérience des oiseaux à longue queue",
      enonce: `<p>Chez l'euplecte à longue queue, un oiseau d'Afrique, un chercheur a raccourci la queue de certains mâles et rallongé celle d'autres. Il a ensuite compté les nids de femelles sur leur territoire (valeurs simplifiées).</p>
        <table class="signes"><tr><th>Queue du mâle</th><th>Nids par mâle</th></tr><tr><td>raccourcie</td><td>0,5</td></tr><tr><td>non modifiée</td><td>1</td></tr><tr><td>rallongée</td><td>2</td></tr></table>
        <p>Que montre cette expérience ?</p>`,
      correction: `<p><b>Je vois</b> que les mâles à queue rallongée ont 2 nids, contre 1 pour une queue non modifiée et 0,5 pour une queue raccourcie.</p><p><b>J'en déduis</b> que les femelles choisissent plus souvent les mâles à longue queue. On n'a changé que la queue, donc c'est bien elle qui compte.</p><p><b>Je relie au cours</b> : ces mâles ont plus de descendants, et les allèles liés à une longue queue deviennent plus fréquents. C'est la <b>sélection sexuelle</b>.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "Dans une communication, celui qui reçoit le message est…", choix: ["l'émetteur", "le récepteur", "la phéromone"], bonne: 1,
      explication: "Son comportement peut être modifié par le message." },
    { type: "choix", enonce: "Une phéromone est un message…", choix: ["sonore", "visuel", "chimique"], bonne: 2,
      explication: "C'est une molécule émise par un individu." },
    { type: "choix", enonce: "« Intra-spécifique » veut dire…", choix: ["entre individus de la même espèce", "entre espèces différentes", "à l'intérieur d'une cellule"], bonne: 0,
      explication: "« Intra » : à l'intérieur de l'espèce." },
    { type: "choix", enonce: "Le dimorphisme sexuel est…", choix: ["le changement de sexe", "une différence d'apparence entre mâles et femelles", "un combat entre mâles"], bonne: 1,
      explication: "Exemples : le paon et la paonne, le cerf et la biche." },
    { type: "choix", enonce: "La longue queue du paon s'explique surtout par…", choix: ["la recherche de nourriture", "le climat", "la dérive des continents", "la sélection sexuelle"], bonne: 3,
      explication: "Les femelles choisissent plus souvent les mâles aux plumes impressionnantes." },
    { type: "choix", enonce: "Vrai ou faux : seuls les animaux communiquent.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : des plantes échangent aussi des messages chimiques." },
    { type: "choix", enonce: "Deux cerfs se battent pour accéder aux biches. C'est un exemple de…", choix: ["compétition entre mâles", "choix du partenaire", "fermentation"], bonne: 0,
      explication: "C'est l'une des deux formes de sélection sexuelle." },
    { type: "choix", enonce: "Des oiseaux ne reconnaissent plus le chant d'un autre groupe. Cela peut mener à…", choix: ["une mutation immédiate", "une spéciation", "une photosynthèse"], bonne: 1,
      explication: "Ils ne se reproduisent plus ensemble et peuvent devenir deux espèces." },
    { type: "choix", enonce: "Une abeille danse, et les autres partent vers les fleurs. La fonction de ce message est…", choix: ["la reproduction", "la défense", "la nutrition"], bonne: 2,
      explication: "La danse indique où trouver de la nourriture." },
    { type: "choix", enonce: "Pour l'évolution, un caractère est favorisé s'il permet…", choix: ["d'être plus beau", "d'avoir plus de descendants", "de vivre sans manger"], bonne: 1,
      explication: "Plus de descendants, donc des allèles plus fréquents." }
  ],

  banque: [
    { type: "choix", enonce: "Une marmotte siffle pour signaler un danger. Quel est le type de message ?", choix: ["Chimique", "Sonore", "Visuel"], bonne: 1,
      explication: "Le sifflement est un son." },
    { type: "choix", enonce: "Quel mot désigne celui qui envoie le message ?", choix: ["L'émetteur", "Le récepteur", "Le vecteur"], bonne: 0,
      explication: "Il émet le message, le récepteur le reçoit." },
    { type: "choix", enonce: "Vrai ou faux : un caractère gênant pour fuir peut quand même devenir fréquent.", choix: ["Vrai", "Faux"], bonne: 0,
      explication: "Vrai, s'il augmente assez les chances de se reproduire." },
    { type: "choix", enonce: "Quelles sont les deux formes de sélection sexuelle ?", choix: ["Mutation et dérive", "Extinction et diversification", "Choix du partenaire et compétition"], bonne: 2,
      explication: "Le paon est choisi, le cerf se bat." },
    { type: "choix", enonce: "Quelle phrase est la mieux écrite pour un contrôle ?", choix: ["Le paon a fait pousser ses plumes pour plaire", "Les mâles aux plumes voyantes sont plus souvent choisis et ont plus de descendants", "Le paon a voulu être beau"], bonne: 1,
      explication: "On évite le « pour » et on parle de descendants." },
    { type: "choix", enonce: "L'isolement reproducteur, c'est quand deux groupes…", choix: ["vivent dans la même forêt", "mangent la même chose", "ne se reproduisent plus ensemble"], bonne: 2,
      explication: "C'est une étape importante vers la formation de deux espèces." }
  ]
});
}
