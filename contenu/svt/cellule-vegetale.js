/* CHAPITRE : la cellule végétale (SVT, Seconde, trimestre 1). Format « cours vulgarisé ». */
{
const V = REVISION.verif;
const schema = (numeros) => {
  const noms = ["paroi", "membrane", "chloroplaste", "vacuole", "noyau", "cytoplasme"];
  const y = [22, 50, 78, 106, 134, 162], cible = [[211, 22], [203, 50], [182, 74], [160, 106], [58, 126], [150, 160]];
  return `<svg class="droite" viewBox="0 0 340 186" role="img" aria-label="Schéma d'une cellule végétale avec ${numeros ? "six éléments numérotés de 1 à 6" : "ses légendes : " + noms.join(", ")}">
    <rect x="6" y="8" width="206" height="170" rx="12" fill="color-mix(in srgb,var(--ok) 30%,var(--bg))" stroke="var(--ok)" stroke-width="7"/>
    <rect x="14" y="16" width="190" height="154" rx="8" fill="color-mix(in srgb,var(--hl) 25%,var(--bg))" stroke="var(--pen)" stroke-width="2.5"/>
    <rect x="76" y="86" width="104" height="58" rx="22" fill="color-mix(in srgb,var(--pen) 16%,var(--bg))" stroke="var(--pen)" stroke-width="1.5"/>
    <circle cx="44" cy="122" r="18" fill="color-mix(in srgb,var(--acc) 45%,var(--bg))" stroke="var(--acc)" stroke-width="2.5"/>
    <g fill="var(--ok)"><ellipse cx="46" cy="36" rx="15" ry="8"/><ellipse cx="98" cy="40" rx="15" ry="8"/><ellipse cx="150" cy="34" rx="15" ry="8"/><ellipse cx="50" cy="72" rx="15" ry="8"/><ellipse cx="112" cy="68" rx="15" ry="8"/><ellipse cx="172" cy="72" rx="15" ry="8"/></g>
    ${noms.map((n, i) => `<line x1="${cible[i][0]}" y1="${cible[i][1]}" x2="236" y2="${y[i]}" stroke="var(--ink)" stroke-width="1.5"/><circle cx="${cible[i][0]}" cy="${cible[i][1]}" r="2.5" fill="var(--ink)"/><text x="241" y="${y[i] + 5}" font-size="13.5" font-weight="700" fill="var(--ink)">${numeros ? i + 1 : n}</text>`).join("")}</svg>`;
};

REVISION.ajouterChapitre({
  matiere: "svt",
  id: "cellule-vegetale",
  titre: "La cellule végétale",
  accroche: "Une salade croquante, un oignon, une feuille verte : on regarde dedans pour comprendre comment une cellule de plante est faite, et à quoi sert chaque morceau.",
  trimestre: 1,
  duree: "35 min",

  sections: [
    {
      id: "salade",
      titre: "Pourquoi une salade est-elle croquante ?",
      html: `
        <p>Croque dans une feuille de salade : ça craque. Croque dans du jambon : ça ne craque pas. Oublie la salade deux jours sur la table : elle devient toute molle.</p>
        <p>Ces trois observations s'expliquent par la façon dont une <b>cellule végétale</b> est faite. « Végétale » veut dire « de plante ». On va la visiter comme un appartement, pièce par pièce.</p>
        <p>D'abord, ce qu'elle a <b>en commun</b> avec tes cellules :</p>
        <ul>
          <li>une <b>membrane</b>, fine frontière qui contrôle ce qui entre et sort ;</li>
          <li>un <b>cytoplasme</b>, la « gelée » qui remplit la cellule ;</li>
          <li>un <b>noyau</b>, qui contient l'ADN.</li>
        </ul>
        ${V("Une cellule de plante a-t-elle un noyau ?", ["Oui, comme une cellule animale", "Non, seuls les animaux en ont un"], 0, "Les plantes ont aussi de l'ADN, rangé dans un noyau.")}`
    },
    {
      id: "paroi",
      titre: "Étape 1 : la paroi, une coque solide",
      html: `
        <p>Mets un ballon gonflable dans une boîte en carton. Le ballon, souple, c'est la <b>membrane</b>. La boîte, rigide, c'est la <b>paroi</b>. Elle est placée <b>à l'extérieur</b> de la membrane.</p>
        <ul>
          <li>Elle est faite surtout de <b>cellulose</b>, la matière du papier et du coton.</li>
          <li>Elle donne sa forme à la cellule et la protège.</li>
          <li>Les parois des cellules voisines sont collées : elles tiennent la plante, qui n'a pas de squelette.</li>
        </ul>
        <div class="piege"><b>Erreur classique : « la cellule végétale a une paroi à la place de la membrane »</b>
          Pourquoi on se trompe : au microscope, on voit surtout la paroi, et la membrane est collée contre elle. Mais elle a <b>les deux</b>.</div>
        ${V("De l'extérieur vers l'intérieur d'une cellule végétale, on rencontre…", ["la membrane, puis la paroi", "la paroi, puis la membrane"], 1, "La boîte d'abord, le ballon ensuite.")}`
    },
    {
      id: "vacuole",
      titre: "Étape 2 : la vacuole, une poche d'eau",
      html: `
        <p>Au milieu de la cellule, il y a une très grande poche remplie d'eau : la <b>vacuole</b>. Elle prend tellement de place qu'elle pousse souvent le noyau sur le côté.</p>
        <p>Quand elle est pleine, elle appuie sur la paroi, comme l'air dans un pneu. La cellule est bien tendue, et la salade <b>croque</b>. Quand la plante manque d'eau, la vacuole se vide, la pression baisse, et la feuille <b>ramollit</b>.</p>
        <p>Elle stocke aussi des substances. Chez l'oignon rouge, c'est elle qui contient la couleur violette.</p>
        ${V("Une plante qu'on n'arrose pas se ramollit. Pourquoi ?", ["Ses vacuoles perdent de l'eau", "Ses noyaux disparaissent", "Ses parois fondent"], 0, "Moins d'eau dans les vacuoles, donc moins de pression contre les parois.")}`
    },
    {
      id: "chloroplaste",
      titre: "Étape 3 : les chloroplastes, des cuisines solaires",
      html: `
        <p>Les petits grains verts sont les <b>chloroplastes</b>. Ils contiennent un pigment vert, la <b>chlorophylle</b>, qui capte la lumière.</p>
        <p>Avec cette énergie, ils fabriquent du sucre à partir d'eau et du dioxyde de carbone (CO₂) de l'air. C'est la <b>photosynthèse</b> :</p>
        <div class="formule">CO₂ + eau + lumière → glucose + dioxygène</div>
        <p>Une partie du glucose est mise en réserve sous forme d'<b>amidon</b>. On peut le voir : l'<b>eau iodée</b>, jaune-brun, devient <b>bleu-noir</b> au contact de l'amidon.</p>
        <div class="exemple"><b>L'expérience classique</b>
          On cache la moitié d'une feuille avec du papier opaque pendant deux jours, puis on la décolore et on verse de l'eau iodée. La partie éclairée devient bleu-noir, la partie cachée reste jaune-brun. Donc la feuille a besoin de <b>lumière</b> pour fabriquer de l'amidon.</div>
        ${V("Une feuille devient bleu-noir avec l'eau iodée. Cela prouve qu'elle contient…", ["de la chlorophylle", "de l'eau", "de l'amidon"], 2, "L'eau iodée est le réactif de l'amidon.")}`
    },
    {
      id: "schema",
      titre: "Étape 4 : le schéma à savoir refaire",
      html: `
        ${schema(false)}
        <p>Pour l'apprendre : cache les légendes avec ta main, redis-les à voix haute, puis refais le schéma sur une feuille sans regarder.</p>
        <table class="signes">
          <tr><th>Élément</th><th>Son rôle</th></tr>
          <tr><td>Paroi</td><td>soutenir et protéger</td></tr>
          <tr><td>Membrane</td><td>contrôler les échanges</td></tr>
          <tr><td>Chloroplaste</td><td>faire la photosynthèse</td></tr>
          <tr><td>Vacuole</td><td>stocker l'eau</td></tr>
          <tr><td>Noyau</td><td>contenir l'ADN</td></tr>
        </table>
        <p>Il y a aussi des <b>mitochondries</b>, trop petites pour être vues avec ton microscope. La plante respire donc, comme toi.</p>
        ${V("Quels éléments trouve-t-on chez la cellule végétale mais pas chez la cellule animale ?", ["Noyau, membrane, cytoplasme", "Paroi, grande vacuole, chloroplastes", "Membrane, noyau, chloroplastes"], 1, "Ce sont les trois différences à citer en contrôle.")}`
    },
    {
      id: "oignon",
      titre: "Étape 5 : l'oignon, la feuille et la racine",
      html: `
        <p>Toutes les cellules d'une plante ne sont pas identiques. Elles sont <b>spécialisées</b>.</p>
        <table class="signes">
          <tr><th></th><th>Feuille</th><th>Oignon</th><th>Racine</th></tr>
          <tr><td>Paroi</td><td>oui</td><td>oui</td><td>oui</td></tr>
          <tr><td>Vacuole</td><td>oui</td><td>oui</td><td>oui</td></tr>
          <tr><td>Chloroplastes</td><td><b>oui</b></td><td>non</td><td>non</td></tr>
        </table>
        <p>L'oignon et la racine sont sous terre, dans le noir : des chloroplastes n'y serviraient à rien. Ces cellules se nourrissent du sucre fabriqué par les feuilles, transporté par la <b>sève</b>.</p>
        <p>Une cellule de feuille fabrique elle-même sa matière : elle est <b>autotrophe</b>. Une cellule de racine dépend des autres : elle est <b>hétérotrophe</b>.</p>
        <div class="piege"><b>Erreur classique : « pas de vert, donc pas végétale »</b>
          Pourquoi on se trompe : on associe plante et vert. Mais l'oignon est bien une plante. L'indice sûr, c'est la <b>paroi</b>.</div>
        ${V("Les cellules de racine n'ont pas de chloroplastes. D'où vient leur sucre ?", ["Du sol", "Des feuilles", "Elles n'en ont pas besoin"], 1, "Le sol apporte de l'eau et des sels minéraux, pas de sucre. Le sucre vient des feuilles par la sève.")}`
    },
    {
      id: "dessin",
      titre: "Étape 6 : réussir le dessin d'observation",
      html: `
        <p>On te demandera souvent de dessiner ce que tu vois au microscope. Ce n'est pas un concours d'art : les points sont surtout pour la <b>méthode</b>.</p>
        <ol class="etapes">
          <li>Dessine au <b>crayon à papier</b>, en grand, avec des traits nets.</li>
          <li>Dessine seulement <b>ce que tu vois</b>, pas ce que tu connais.</li>
          <li>Trace les <b>légendes à la règle</b>, d'un seul côté, sans que les traits se croisent.</li>
          <li>Écris un <b>titre</b> complet. Exemple : « Cellules d'épiderme d'oignon observées au microscope optique ».</li>
          <li>Indique le <b>grossissement</b> : oculaire × objectif.</li>
        </ol>
        <div class="exemple"><b>Exemple de grossissement</b>
          Oculaire ×10 et objectif ×40 : grossissement 10 × 40 = <b>400</b>.</div>
        ${V("Oculaire ×10, objectif ×10 : quel est le grossissement ?", ["×20", "×100", "×10"], 1, "On multiplie, on n'additionne pas : 10 × 10 = 100.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>Comme la cellule animale : <b>membrane, cytoplasme, noyau</b> (et mitochondries).</li>
          <li>En plus : <b>paroi</b>, grande <b>vacuole</b>, et <b>chloroplastes</b> dans les parties vertes.</li>
          <li><b>Paroi</b> : rigide, en cellulose, à l'extérieur de la membrane.</li>
          <li><b>Vacuole</b> : réserve d'eau, elle rend la cellule bien tendue.</li>
          <li><b>Chloroplaste</b> : photosynthèse. CO₂ + eau + lumière → glucose + dioxygène.</li>
          <li>L'<b>eau iodée</b> devient bleu-noir avec l'amidon.</li>
          <li>Oignon et racine : paroi, mais <b>pas de chloroplastes</b>.</li>
          <li>Grossissement = oculaire × objectif.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Légender le schéma",
      enonce: `<p>Donne le nom de chaque élément numéroté.</p>${schema(true)}`,
      correction: `<p><b>1</b> : paroi. <b>2</b> : membrane. <b>3</b> : chloroplaste. <b>4</b> : vacuole. <b>5</b> : noyau. <b>6</b> : cytoplasme.</p><p>Pour ne pas inverser 1 et 2 : la paroi est toujours à l'extérieur.</p>`
    },
    {
      titre: "La feuille à moitié cachée",
      enonce: `<p>Une feuille verte est à moitié cachée pendant deux jours, puis testée à l'eau iodée. Partie éclairée : bleu-noir. Partie cachée : jaune-brun. Que peut-on conclure ?</p>`,
      correction: `<p><b>Je vois</b> : bleu-noir à la lumière, jaune-brun dans la partie cachée.</p><p><b>Je sais</b> : l'eau iodée devient bleu-noir avec l'amidon, et l'amidon vient du glucose fabriqué par photosynthèse.</p><p><b>Donc</b> : seule la partie éclairée contient de l'amidon. La lumière est nécessaire à la photosynthèse.</p>`
    },
    {
      titre: "Identifier une cellule inconnue",
      enonce: `<p>Une cellule a un contour épais et rigide, un noyau sur le côté et une grande poche violette. Aucun grain vert. Est-elle animale ou végétale ? De quel aliment peut-elle venir ?</p>`,
      correction: `<p>Le contour épais et rigide est une <b>paroi</b>, et la grande poche est une <b>vacuole</b>. C'est donc une cellule <b>végétale</b>.</p><p>Il n'y a pas de chloroplastes : elle ne vient pas d'une partie verte. La vacuole violette fait penser à l'<b>oignon rouge</b>.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "Où se trouve la paroi ?", choix: ["Dans le noyau", "À l'extérieur de la membrane", "Dans la vacuole"], bonne: 1,
      explication: "C'est la « boîte » rigide autour du « ballon »." },
    { type: "choix", enonce: "Quel est le rôle principal de la vacuole ?", choix: ["Contenir l'ADN", "Capter la lumière", "Stocker de l'eau"], bonne: 2,
      explication: "Pleine d'eau, elle garde la cellule bien tendue." },
    { type: "choix", enonce: "Quel organite réalise la photosynthèse ?", choix: ["Le chloroplaste", "La mitochondrie", "Le noyau"], bonne: 0,
      explication: "Il contient la chlorophylle, qui capte la lumière." },
    { type: "choix", enonce: "Vrai ou faux : une cellule végétale n'a pas de membrane.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : elle a une paroi et une membrane." },
    { type: "choix", enonce: "Pourquoi une cellule d'oignon n'a-t-elle pas de chloroplastes ?", choix: ["C'est une cellule animale", "Elle est morte", "L'oignon pousse sous terre, sans lumière"], bonne: 2,
      explication: "Sans lumière, pas de photosynthèse possible." },
    { type: "nombre", enonce: "Oculaire ×10 et objectif ×40. Quel est le grossissement ?", reponse: 400,
      explication: "10 × 40 = 400." },
    { type: "choix", enonce: "L'eau iodée devient bleu-noir en présence…", choix: ["d'amidon", "de cellulose", "de dioxygène"], bonne: 0,
      explication: "C'est le test classique de l'amidon." },
    { type: "choix", enonce: "La paroi est faite surtout de…", choix: ["chlorophylle", "cellulose", "glucose", "ADN"], bonne: 1,
      explication: "La cellulose est aussi la matière du papier." },
    { type: "choix", enonce: "Que consomme la photosynthèse ?", choix: ["Du dioxygène et du glucose", "De l'amidon", "Du CO₂ et de l'eau"], bonne: 2,
      explication: "Et elle produit du glucose et du dioxygène, grâce à la lumière." },
    { type: "choix", enonce: "Quel indice prouve le mieux qu'une cellule est végétale ?", choix: ["Elle a un noyau", "Elle a une paroi avec une grande vacuole", "Elle est petite"], bonne: 1,
      explication: "Les cellules animales ont aussi un noyau, mais jamais de paroi." }
  ],

  banque: [
    { type: "choix", enonce: "Quel élément est commun aux cellules animales et végétales ?", choix: ["La paroi", "Le chloroplaste", "La membrane"], bonne: 2,
      explication: "Toutes les cellules ont une membrane." },
    { type: "choix", enonce: "Une salade se ramollit car…", choix: ["ses vacuoles ont perdu de l'eau", "elle a trop de chlorophylle", "ses cellules ont trop d'eau"], bonne: 0,
      explication: "La pression contre les parois baisse." },
    { type: "choix", enonce: "Une cellule de feuille verte est…", choix: ["hétérotrophe", "autotrophe"], bonne: 1,
      explication: "Elle fabrique elle-même sa matière organique." },
    { type: "nombre", enonce: "Grossissement ×100 avec un oculaire ×10. Quel est l'objectif utilisé (× combien) ?", reponse: 10,
      explication: "100 ÷ 10 = 10." },
    { type: "choix", enonce: "La chlorophylle sert à…", choix: ["capter la lumière", "stocker l'eau", "protéger la cellule"], bonne: 0,
      explication: "C'est le pigment vert des chloroplastes." },
    { type: "choix", enonce: "Dans un dessin d'observation, on dessine…", choix: ["tout ce qu'on a appris", "ce qu'on voit vraiment", "seulement le noyau"], bonne: 1,
      explication: "Le dessin rend compte de l'observation, avec un titre, des légendes et le grossissement." }
  ]
});
}
