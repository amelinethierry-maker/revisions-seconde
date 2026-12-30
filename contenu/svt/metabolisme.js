/* CHAPITRE : le métabolisme des cellules (SVT, Seconde, trimestre 2). Format « cours vulgarisé ». */
{
const V = REVISION.verif;
/* Schéma « ce qui entre / la cellule / ce qui sort ». */
const flux = (entre, organite, sort, coul, label) => {
  const lignes = (t, x, a) => t.map((l, i) => `<text x="${x}" y="${78 - (t.length - 1) * 11 + i * 22}" font-size="13" text-anchor="${a}" fill="var(--ink)">${l}</text>`).join("");
  const fleche = x => `<line x1="${x}" y1="74" x2="${x + 16}" y2="74" stroke="var(--ink)" stroke-width="2.5"/><path d="M${x + 14} 68 L${x + 24} 74 L${x + 14} 80 Z" fill="var(--ink)"/>`;
  return `<svg class="droite" viewBox="0 0 340 148" role="img" aria-label="${label}">
    <rect x="112" y="14" width="116" height="120" rx="26" fill="color-mix(in srgb,var(--hl) 25%,var(--bg))" stroke="var(--pen)" stroke-width="3"/>
    <ellipse cx="170" cy="74" rx="50" ry="26" fill="color-mix(in srgb,var(${coul}) 30%,var(--bg))" stroke="var(${coul})" stroke-width="3"/>
    <text x="170" y="78" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">${organite}</text>
    ${lignes(entre, 80, "end")}${fleche(86)}${fleche(230)}${lignes(sort, 260, "start")}</svg>`;
};

REVISION.ajouterChapitre({
  matiere: "svt",
  id: "metabolisme",
  titre: "Le métabolisme des cellules",
  accroche: "Pourquoi tu manges, pourquoi tu respires, et comment une plante fait pour vivre sans manger : tout se joue dans les cellules.",
  trimestre: 2,
  duree: "40 min",

  sections: [
    {
      id: "usine",
      titre: "La cellule est une petite usine",
      html: `
        <p>Pense à une boulangerie. De la farine, de l'eau et de l'énergie (le four) entrent. Du pain sort, avec un peu de fumée. Entre les deux, il y a eu des <b>transformations</b>.</p>
        <p>Une cellule fait exactement ça. Elle prend des molécules, les transforme, et rejette ce qui ne lui sert plus.</p>
        <div class="formule">Métabolisme = toutes les transformations chimiques qui ont lieu dans une cellule</div>
        <p>Ces transformations servent à deux choses : <b>obtenir de l'énergie</b> et <b>fabriquer la matière</b> dont la cellule a besoin.</p>
        ${V("Le métabolisme, c'est…", ["seulement la digestion dans l'estomac", "la vitesse à laquelle on court", "l'ensemble des transformations chimiques d'une cellule"], 2, "On parle bien de ce qui se passe dans les cellules, et de toutes les transformations.")}`
    },
    {
      id: "matiere",
      titre: "Étape 1 : matière minérale, matière organique",
      html: `
        <p>Pour comprendre la suite, il faut trier les molécules en deux tas.</p>
        <table class="signes">
          <tr><th>Matière minérale</th><th>Matière organique</th></tr>
          <tr><td>existe sans êtres vivants</td><td>fabriquée par les êtres vivants</td></tr>
          <tr><td>eau, dioxyde de carbone (CO₂), sels minéraux</td><td>glucose, amidon, protéines, graisses</td></tr>
        </table>
        <div class="astuce"><b>Pour se repérer</b>
          Une matière organique contient toujours du carbone <b>et</b> de l'hydrogène. Le glucose C₆H₁₂O₆ a les deux : organique. Le CO₂ a du carbone mais pas d'hydrogène : minéral.</div>
        ${V("Le dioxyde de carbone (CO₂) est une matière…", ["organique, car il contient du carbone", "minérale"], 1, "Il a du carbone, mais pas d'hydrogène. C'est le piège habituel.")}`
    },
    {
      id: "respiration",
      titre: "Étape 2 : la respiration, pour obtenir de l'énergie",
      html: `
        <p>Tu cours pour attraper le bus : tes muscles réclament de l'énergie. Elle vient du <b>glucose</b>, un sucre tiré de tes repas. Avec du dioxygène, tes cellules le « démontent » complètement et récupèrent l'énergie qu'il contient.</p>
        ${flux(["glucose", "O₂"], "mitochondrie", ["CO₂", "eau", "+ énergie"], "--acc", "Respiration : glucose et dioxygène entrent, dioxyde de carbone et eau sortent, la cellule récupère de l'énergie")}
        <div class="formule">glucose + dioxygène → dioxyde de carbone + eau<br>(et de l'énergie pour la cellule)</div>
        <p>Cela se passe surtout dans un organite : la <b>mitochondrie</b>. C'est un peu la centrale électrique de la cellule.</p>
        <div class="piege"><b>Erreur classique : « respirer, c'est faire entrer et sortir de l'air »</b>
          Pourquoi on se trompe : dans la vie courante, c'est le sens du mot. En SVT, l'air dans les poumons s'appelle la <b>ventilation</b>. La <b>respiration cellulaire</b>, c'est la réaction chimique dans tes cellules.</div>
        ${V("Que consomme une cellule qui respire ?", ["Du CO₂ et de l'eau", "Du glucose et du dioxygène", "De la lumière"], 1, "Elle utilise du glucose et du dioxygène, et rejette du CO₂ et de l'eau.")}`
    },
    {
      id: "photosynthese",
      titre: "Étape 3 : la photosynthèse, pour fabriquer sa matière",
      html: `
        <p>Un arbre ne mange pas. Pourtant il grossit de plusieurs tonnes. D'où vient toute cette matière ? Surtout de l'<b>air</b> et de l'<b>eau</b> !</p>
        <p>Grâce à la lumière, les cellules vertes assemblent du CO₂ et de l'eau pour fabriquer du glucose :</p>
        ${flux(["lumière", "CO₂", "eau"], "chloroplaste", ["glucose", "O₂"], "--ok", "Photosynthèse : lumière, dioxyde de carbone et eau entrent, glucose et dioxygène sont produits")}
        <div class="formule">dioxyde de carbone + eau + lumière → glucose + dioxygène</div>
        <p>Cela se passe dans le <b>chloroplaste</b>, l'organite vert. Il contient de la <b>chlorophylle</b>, qui capte la lumière.</p>
        <div class="piege"><b>Erreur classique : « les plantes ne respirent pas » ou « elles respirent seulement la nuit »</b>
          Pourquoi on se trompe : le jour, on voit la plante rejeter du dioxygène, pas du CO₂. En réalité elle <b>respire jour et nuit</b>, comme nous. Mais le jour, la photosynthèse produit plus de dioxygène que la respiration n'en consomme.</div>
        ${V("Une plante verte est placée dans le noir. Que fait-elle ?", ["Elle respire seulement", "Elle fait la photosynthèse seulement", "Plus rien"], 0, "Sans lumière, pas de photosynthèse. Mais elle respire toujours.")}`
    },
    {
      id: "auto-hetero",
      titre: "Étape 4 : autotrophe ou hétérotrophe ?",
      html: `
        <p>Deux mots compliqués pour une idée simple. « Trophe » veut dire « se nourrir », « auto » veut dire « soi-même », « hétéro » veut dire « autre ».</p>
        <ul>
          <li><b>Autotrophe</b> : fabrique sa matière organique avec <b>seulement de la matière minérale</b>. C'est celui qui cuisine lui-même.</li>
          <li><b>Hétérotrophe</b> : a besoin de matière organique <b>déjà faite par d'autres</b>. C'est celui qui commande un repas.</li>
        </ul>
        <table class="signes">
          <tr><th>Autotrophe</th><th>Hétérotrophe</th></tr>
          <tr><td>cellule de feuille verte, algue verte</td><td>cellule animale, levure, cellule de racine</td></tr>
        </table>
        <div class="piege"><b>Erreur classique : « toutes les cellules d'une plante sont autotrophes »</b>
          Pourquoi on se trompe : la plante entière est autotrophe, donc on l'étend à toutes ses cellules. Mais une cellule de racine n'a pas de chloroplastes ! Elle est <b>hétérotrophe</b> et reçoit le glucose fabriqué par les feuilles, apporté par la sève.</div>
        ${V("Une cellule de racine de haricot est…", ["autotrophe, car c'est une plante", "hétérotrophe, car elle n'a pas de chloroplastes"], 1, "On raisonne sur la cellule : pas de chloroplaste, pas de photosynthèse, donc elle dépend des feuilles.")}`
    },
    {
      id: "fermentation",
      titre: "Étape 5 : la fermentation, quand le dioxygène manque",
      html: `
        <p>Pourquoi la pâte à pain gonfle-t-elle ? À cause des <b>levures</b>, des champignons unicellulaires. Enfermées dans la pâte, elles n'ont vite plus de dioxygène. Elles changent alors de méthode : la <b>fermentation alcoolique</b>.</p>
        <div class="formule">glucose → éthanol (alcool) + dioxyde de carbone</div>
        <p>Les bulles de CO₂ font gonfler la pâte. L'alcool, lui, s'évapore presque entièrement à la cuisson.</p>
        <p>La fermentation libère <b>beaucoup moins d'énergie</b> que la respiration, parce que le glucose n'est pas démonté jusqu'au bout.</p>
        ${V("Quelle est la différence entre respiration et fermentation ?", ["La fermentation n'utilise pas de dioxygène", "La fermentation n'utilise pas de glucose", "La fermentation a besoin de lumière"], 0, "Les deux partent du glucose, mais la fermentation se passe de dioxygène.")}`
    },
    {
      id: "equipement",
      titre: "Étape 6 : tout dépend de l'équipement",
      html: `
        <p>Pour faire un gâteau, il faut un four et des ustensiles. Pour une réaction chimique, une cellule a besoin :</p>
        <ul>
          <li>des bons <b>organites</b> : chloroplaste pour la photosynthèse, mitochondrie pour la respiration ;</li>
          <li>des bonnes <b>enzymes</b> : des protéines qui rendent les réactions possibles à grande vitesse. Chaque enzyme a sa réaction.</li>
        </ul>
        <p>Souvent, il faut plusieurs réactions à la suite, comme les étapes d'une recette. Cette suite s'appelle une <b>voie métabolique</b> :</p>
        <svg class="droite" viewBox="0 0 340 74" role="img" aria-label="Voie métabolique : la molécule A devient B grâce à l'enzyme 1, puis C grâce à l'enzyme 2">
          <g font-size="16" font-weight="700" text-anchor="middle"><g fill="var(--hl)" stroke="var(--pen)" stroke-width="2"><circle cx="34" cy="46" r="20"/><circle cx="170" cy="46" r="20"/><circle cx="306" cy="46" r="20"/></g><g fill="#15172e"><text x="34" y="52">A</text><text x="170" y="52">B</text><text x="306" y="52">C</text></g></g>
          <g stroke="var(--ink)" stroke-width="2.5"><line x1="60" y1="46" x2="134" y2="46"/><line x1="196" y1="46" x2="270" y2="46"/></g><g fill="var(--ink)"><path d="M132 40 L143 46 L132 52 Z"/><path d="M268 40 L279 46 L268 52 Z"/></g>
          <g font-size="13" text-anchor="middle" fill="var(--acc)" font-weight="700"><text x="100" y="34">enzyme 1</text><text x="236" y="34">enzyme 2</text></g>
        </svg>
        <p>On peut maintenant relier plusieurs chapitres : <b>les gènes exprimés</b> décident des enzymes fabriquées, donc du <b>métabolisme</b>, donc de la <b>spécialisation</b> de la cellule.</p>
        ${V("Dans la voie A → B → C, l'enzyme 2 ne marche plus. Que se passe-t-il ?", ["C n'est plus fabriqué et B s'accumule", "A n'est plus transformé", "Rien ne change"], 0, "L'étape de A à B marche encore, mais B reste bloqué : il s'accumule, et C manque.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li><b>Métabolisme</b> : toutes les transformations chimiques d'une cellule.</li>
          <li><b>Respiration</b> (mitochondrie) : glucose + O₂ → CO₂ + eau, avec beaucoup d'énergie.</li>
          <li><b>Photosynthèse</b> (chloroplaste) : CO₂ + eau + lumière → glucose + O₂.</li>
          <li><b>Fermentation</b> : sans O₂, peu d'énergie. Chez la levure : glucose → éthanol + CO₂.</li>
          <li><b>Autotrophe</b> : fabrique sa matière organique à partir de matière minérale. <b>Hétérotrophe</b> : a besoin de matière organique déjà faite.</li>
          <li>Une plante verte respire jour et nuit, et ses racines sont hétérotrophes.</li>
          <li>Le métabolisme dépend des <b>organites</b> et des <b>enzymes</b> de la cellule.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Lire une expérience sur des algues vertes",
      enonce: `<p>On place des algues vertes unicellulaires dans de l'eau et on mesure le dioxygène (données simplifiées).</p>
        <table class="signes"><tr><th>Temps</th><th>Éclairage</th><th>O₂ (mg/L)</th></tr><tr><td>0 min</td><td>début lumière</td><td>8</td></tr><tr><td>5 min</td><td>fin lumière</td><td>12</td></tr><tr><td>10 min</td><td>après 5 min de noir</td><td>10</td></tr></table>
        <p>Décris les résultats, puis explique-les.</p>`,
      correction: `<p><b>Je décris avec des chiffres.</b> À la lumière, le dioxygène augmente de 8 à 12 mg/L. À l'obscurité, il diminue de 12 à 10 mg/L.</p>
        <p><b>J'explique la lumière.</b> Les algues produisent du dioxygène : elles font la photosynthèse. Elles respirent aussi, mais en consomment moins qu'elles n'en produisent.</p>
        <p><b>J'explique le noir.</b> Sans lumière, pas de photosynthèse. Il ne reste que la respiration, qui consomme du dioxygène.</p>
        <div class="astuce"><b>Le point souvent perdu</b>« Ça monte puis ça descend » ne suffit pas. Donne toujours les valeurs de départ et d'arrivée, avec l'unité.</div>`
    },
    {
      titre: "Autotrophe ou hétérotrophe ?",
      enonce: `<p>On cultive deux êtres vivants unicellulaires à la lumière. Le milieu 1 contient seulement de l'eau et des sels minéraux, avec du CO₂. Le milieu 2 contient en plus du glucose.</p>
        <table class="signes"><tr><th></th><th>Milieu 1</th><th>Milieu 2</th></tr><tr><td>Levure</td><td>ne se développe pas</td><td>se développe</td></tr><tr><td>Algue verte</td><td>se développe</td><td>se développe</td></tr></table>
        <p>Détermine le type de métabolisme de chacun.</p>`,
      correction: `<p><b>Levure</b> : elle ne se développe que si on lui donne du glucose, une matière organique. Elle a donc besoin de matière organique déjà faite : elle est <b>hétérotrophe</b>.</p><p><b>Algue verte</b> : elle se développe même avec uniquement de la matière minérale. Elle fabrique donc sa matière organique : elle est <b>autotrophe</b>.</p>`
    },
    {
      titre: "Mettre les échanges en ordre",
      enonce: `<p>Une plante verte est à la lumière. Explique pourquoi elle rejette du dioxygène alors qu'elle en consomme aussi.</p>`,
      correction: `<p>Deux réactions ont lieu en même temps. La respiration consomme du dioxygène, la photosynthèse en produit.</p><p>À la lumière, la photosynthèse en produit <b>plus</b> que la respiration n'en consomme. Le surplus est rejeté.</p><p>C'est comme gagner 20 € et en dépenser 5 : il reste 15 €, même si tu as bien dépensé.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "Dans quel organite a lieu la photosynthèse ?", choix: ["Le noyau", "La mitochondrie", "Le chloroplaste", "La vacuole"], bonne: 2,
      explication: "Le chloroplaste contient la chlorophylle, qui capte la lumière." },
    { type: "choix", enonce: "La respiration cellulaire consomme…", choix: ["du glucose et du dioxygène", "du CO₂ et de l'eau", "de l'éthanol"], bonne: 0,
      explication: "Elle rejette du CO₂ et de l'eau, et libère de l'énergie." },
    { type: "choix", enonce: "Un être vivant autotrophe…", choix: ["mange des plantes", "fabrique sa matière organique à partir de matière minérale", "vit sans énergie", "ne respire pas"], bonne: 1,
      explication: "« Auto » : par soi-même." },
    { type: "choix", enonce: "Vrai ou faux : une plante respire uniquement la nuit.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : elle respire jour et nuit. Le jour, la photosynthèse masque la respiration." },
    { type: "choix", enonce: "Laquelle de ces molécules est organique ?", choix: ["L'eau", "Le CO₂", "Le dioxygène", "Le glucose"], bonne: 3,
      explication: "Le glucose C₆H₁₂O₆ contient du carbone et de l'hydrogène." },
    { type: "choix", enonce: "Une cellule de racine est…", choix: ["hétérotrophe", "autotrophe", "sans métabolisme"], bonne: 0,
      explication: "Elle n'a pas de chloroplastes et dépend du glucose fabriqué par les feuilles." },
    { type: "choix", enonce: "La fermentation alcoolique produit…", choix: ["du dioxygène et du glucose", "de l'éthanol et du CO₂", "de l'eau et de la lumière"], bonne: 1,
      explication: "Le CO₂ fait gonfler la pâte à pain." },
    { type: "choix", enonce: "Quel est le rôle des enzymes ?", choix: ["Stocker l'ADN", "Capter la lumière", "Coller les cellules entre elles", "Rendre possibles et rapides les réactions chimiques"], bonne: 3,
      explication: "Chaque enzyme permet une réaction précise." },
    { type: "choix", enonce: "Que devient le dioxygène de l'eau si on place des algues vertes dans le noir ?", choix: ["Il augmente", "Il diminue", "Il reste constant"], bonne: 1,
      explication: "Plus de photosynthèse, mais la respiration continue et consomme du dioxygène." },
    { type: "nombre", enonce: "À la lumière, le dioxygène passe de 6 à 11 mg/L en 10 minutes. De combien augmente-t-il en moyenne par minute (en mg/L) ?", reponse: 0.5,
      explication: "(11 − 6) ÷ 10 = 5 ÷ 10 = 0,5 mg/L par minute." }
  ],

  banque: [
    { type: "choix", enonce: "Quelle réaction libère le plus d'énergie à partir d'un glucose ?", choix: ["La fermentation", "La respiration"], bonne: 1,
      explication: "La respiration démonte le glucose complètement, la fermentation seulement en partie." },
    { type: "choix", enonce: "La photosynthèse a besoin de…", choix: ["dioxygène, glucose et lumière", "glucose et eau", "CO₂, eau et lumière"], bonne: 2,
      explication: "Elle fabrique du glucose et rejette du dioxygène." },
    { type: "choix", enonce: "Une levure ne pousse que si on ajoute du glucose. Elle est donc…", choix: ["hétérotrophe", "autotrophe", "chlorophyllienne"], bonne: 0,
      explication: "Elle a besoin de matière organique déjà faite." },
    { type: "choix", enonce: "Une suite de réactions chimiques qui s'enchaînent s'appelle…", choix: ["un organite", "une voie métabolique", "une séquence d'ADN"], bonne: 1,
      explication: "Le produit d'une réaction est utilisé par la suivante." },
    { type: "choix", enonce: "Dans quel organite a surtout lieu la respiration ?", choix: ["Le chloroplaste", "Le noyau", "La mitochondrie"], bonne: 2,
      explication: "La mitochondrie est la « centrale électrique » de la cellule." },
    { type: "choix", enonce: "Vrai ou faux : les cellules des feuilles vertes ont des chloroplastes et des mitochondries.", choix: ["Vrai", "Faux"], bonne: 0,
      explication: "Vrai : elles font la photosynthèse et elles respirent." }
  ]
});
}
