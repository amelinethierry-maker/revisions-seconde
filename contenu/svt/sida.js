/*
  CHAPITRE : le VIH et le SIDA (SVT, Seconde, trimestre 1). Format « cours vulgarisé ».
  Chiffres : ONUSIDA (fiche de novembre 2026, données 2025), Santé publique France (bilan 2025).
  Conseils de santé : sante.fr. À revérifier chaque année en décembre.
*/
{
const V = REVISION.verif;

REVISION.ajouterChapitre({
  matiere: "svt",
  id: "sida",
  titre: "Le VIH et le SIDA",
  accroche: "Un virus qui attaque les défenses du corps. Comment il agit, comment il se transmet (et surtout comment il ne se transmet pas), et comment s'en protéger.",
  trimestre: 1,
  duree: "40 min",

  sections: [
    {
      id: "deux-mots",
      titre: "VIH et SIDA : deux mots, deux choses",
      html: `
        <p>On les mélange tout le temps. Commençons par là, parce que c'est la première question du contrôle.</p>
        <ul>
          <li>Le <b>VIH</b> est un <b>virus</b> : le Virus de l'Immunodéficience Humaine.</li>
          <li>Le <b>SIDA</b> est la <b>maladie</b> que ce virus peut provoquer au bout de plusieurs années sans traitement : le Syndrome d'ImmunoDéficience Acquise.</li>
        </ul>
        <p>« Immunodéficience » veut dire que les défenses du corps (l'<b>immunité</b>) deviennent trop faibles (<b>déficience</b>).</p>
        <p>Une personne qui a le VIH dans son corps est <b>séropositive</b>. Avec un traitement, elle peut rester séropositive toute sa vie <b>sans jamais avoir le SIDA</b>.</p>
        <div class="piege"><b>Erreur classique : « il a attrapé le SIDA »</b>
          Pourquoi on se trompe : tout le monde le dit. Mais ce qui se transmet, c'est le <b>virus</b>, donc le VIH. Le SIDA est un stade de la maladie.</div>
        ${V("Une personne séropositive sous traitement, en bonne santé…", ["a forcément le SIDA", "a le VIH, mais pas le SIDA", "n'a plus aucun virus"], 1, "Le virus est là, mais le traitement l'empêche d'abîmer les défenses.")}`
    },
    {
      id: "pathogene",
      titre: "Étape 1 : un agent pathogène, c'est quoi ?",
      html: `
        <p>Un <b>agent pathogène</b> est un microorganisme ou un virus qui provoque une maladie. (La plupart des microbes, eux, sont inoffensifs, et beaucoup te sont utiles.)</p>
        <p>Il vit aux dépens d'un autre être vivant, son <b>hôte</b>. Pour le VIH, l'hôte est l'être humain.</p>
        <p>Un <b>virus</b> n'est pas une cellule. C'est une minuscule boîte qui contient un message génétique. Tout seul, il ne peut rien faire. Pour se multiplier, il doit entrer dans une cellule et <b>utiliser son matériel</b>, comme quelqu'un qui s'introduirait dans une imprimerie pour y faire tirer ses propres tracts.</p>
        <table class="signes">
          <tr><th></th><th>VIH</th><th>Paludisme</th></tr>
          <tr><td>Agent</td><td>un virus</td><td>un parasite unicellulaire</td></tr>
          <tr><td>Transmission</td><td><b>directe</b>, d'humain à humain</td><td>par un <b>vecteur</b>, un moustique</td></tr>
        </table>
        <p>Un <b>vecteur</b> est un être vivant qui transporte l'agent pathogène d'un hôte à l'autre. Le VIH n'en a pas.</p>
        ${V("Le VIH est-il transmis par un vecteur ?", ["Oui, par les moustiques", "Non, il passe directement d'un humain à un autre"], 1, "Le moustique transmet le paludisme, jamais le VIH.")}`
    },
    {
      id: "attaque",
      titre: "Étape 2 : ce que le virus fait dans le corps",
      html: `
        <p>Ton corps a une équipe de défense : les <b>globules blancs</b>. Parmi eux, certains <b>lymphocytes</b> (appelés LT4 ou CD4) jouent le rôle d'entraîneurs : ils donnent le signal aux autres.</p>
        <p>Le VIH s'attaque justement aux entraîneurs. Il entre dans les LT4, s'y multiplie et les détruit. Sans entraîneur, l'équipe ne se défend plus.</p>
        <p><b>Sans traitement</b>, cela se passe en trois phases :</p>
        <ol class="etapes">
          <li><b>La primo-infection</b> (premières semaines) : le virus se multiplie très vite. La personne peut avoir des signes proches d'une grippe, ou ne rien sentir.</li>
          <li><b>La phase sans symptômes</b> (souvent plusieurs années) : la personne se sent bien, mais ses LT4 diminuent peu à peu. <b>Elle peut transmettre le virus sans le savoir.</b></li>
          <li><b>Le SIDA</b> : il n'y a plus assez de LT4. Des microbes d'habitude peu dangereux provoquent des maladies graves, dites <b>opportunistes</b>.</li>
        </ol>
        <svg class="droite" viewBox="0 0 340 176" role="img" aria-label="Schéma simplifié sans traitement : la quantité de lymphocytes LT4 baisse au fil des années pendant que la quantité de virus remonte à la fin">
          <g fill="color-mix(in srgb,var(--pen) 10%,var(--bg))"><rect x="24" y="10" width="54" height="120"/><rect x="250" y="10" width="84" height="120"/></g>
          <path d="M24 8 V130 H336" fill="none" stroke="var(--soft)" stroke-width="2"/>
          <path d="M24 26 C40 28 48 74 60 62 C70 54 78 46 92 48 C150 56 210 76 252 104 C280 120 300 124 332 126" fill="none" stroke="var(--pen)" stroke-width="4"/>
          <path d="M24 128 C38 126 44 30 54 30 C66 30 68 108 92 110 C160 112 210 104 252 84 C284 66 304 36 332 22" fill="none" stroke="var(--acc)" stroke-width="4" stroke-dasharray="8 5"/>
          <g font-size="12" fill="var(--ink)" text-anchor="middle"><text x="51" y="146">semaines</text><text x="164" y="146">plusieurs années</text><text x="292" y="146">SIDA</text></g>
          <g font-size="13" font-weight="700"><text x="112" y="44" fill="var(--pen)">lymphocytes LT4</text><text x="120" y="126" fill="var(--acc)">virus</text></g>
          <text x="180" y="168" font-size="12" text-anchor="middle" fill="var(--soft)">Schéma simplifié, sans traitement</text>
        </svg>
        <div class="piege"><b>Erreur classique : « le VIH tue directement »</b>
          Pourquoi on se trompe : on résume trop. Le virus détruit les défenses, et ce sont les <b>maladies opportunistes</b> qui peuvent tuer.</div>
        ${V("Quelles cellules le VIH détruit-il surtout ?", ["Les globules rouges", "Des lymphocytes, qui dirigent la défense du corps", "Les neurones"], 1, "Les LT4 sont les « entraîneurs » de l'équipe de défense.")}`
    },
    {
      id: "transmission",
      titre: "Étape 3 : comment il se transmet, comment il ne se transmet pas",
      html: `
        <p>Le VIH ne survit presque pas en dehors du corps. Il ne passe que par <b>certains liquides</b> : le sang, le sperme, les sécrétions vaginales et anales, et le lait maternel.</p>
        <p><b>Les trois voies de transmission :</b></p>
        <ol class="etapes">
          <li><b>Sexuelle</b> : lors d'un rapport sans protection.</li>
          <li><b>Sanguine</b> : surtout par du matériel d'injection partagé. En France, le sang des dons est contrôlé.</li>
          <li><b>De la mère à l'enfant</b> : pendant la grossesse, l'accouchement ou l'allaitement, si la mère n'est pas traitée.</li>
        </ol>
        <p><b>Aucun risque avec :</b> serrer la main, faire la bise ou un câlin, partager un verre, un repas ou des toilettes, la salive, la sueur, les larmes, une piqûre de moustique.</p>
        <p>On peut donc vivre, manger, faire du sport et étudier avec une personne séropositive <b>sans aucun danger</b>. La mettre à l'écart n'a aucune raison scientifique, et c'est une discrimination, punie par la loi.</p>
        ${V("Laquelle de ces situations peut transmettre le VIH ?", ["Boire dans le même verre", "Un rapport sexuel sans protection", "Une piqûre de moustique"], 1, "Le virus passe par le sang, le lait maternel et les liquides sexuels, pas par la salive ni par les moustiques.")}`
    },
    {
      id: "proteger",
      titre: "Étape 4 : se protéger et protéger les autres",
      html: `
        <ul>
          <li>Le <b>préservatif</b>, externe ou interne, protège du VIH et de la plupart des autres infections sexuellement transmissibles (<b>IST</b>). La pilule, elle, évite une grossesse mais <b>ne protège d'aucune IST</b>.</li>
          <li>Le <b>dépistage</b> est un test, le plus souvent une prise de sang. C'est le seul moyen de savoir, puisqu'on peut n'avoir aucun symptôme.</li>
          <li>Le <b>matériel d'injection à usage unique</b>, jamais partagé.</li>
          <li>La <b>PrEP</b>, un médicament préventif pour des personnes très exposées.</li>
          <li>Le <b>traitement</b> des personnes séropositives, qui protège aussi leurs partenaires (étape suivante).</li>
        </ul>
        <p>Il n'existe <b>pas encore de vaccin</b> contre le VIH.</p>
        <div class="astuce"><b>Bon à savoir dans la vraie vie</b>
          En France, le test du VIH est gratuit dans les laboratoires d'analyses, sans ordonnance ni rendez-vous. Il est vraiment sûr 6 semaines après le risque.<br>
          Après une prise de risque, il existe un <b>traitement d'urgence</b> : il faut aller aux urgences de l'hôpital le plus vite possible, au mieux dans les 4 heures et au plus tard dans les 48 heures.<br>
          Pour poser une question de façon anonyme et gratuite : Sida Info Service, <b>0 800 840 800</b>.</div>
        ${V("Quel moyen protège à la fois d'une grossesse et des IST ?", ["La pilule", "Le dépistage", "Le préservatif"], 2, "La pilule ne bloque pas les virus, et le dépistage informe sans protéger à lui seul.")}`
    },
    {
      id: "traitement",
      titre: "Étape 5 : vivre avec le VIH aujourd'hui",
      html: `
        <p>On ne sait pas encore <b>guérir</b> une infection par le VIH de façon courante : le virus reste caché dans certaines cellules. Mais on sait très bien la <b>contrôler</b>.</p>
        <p>Les médicaments <b>antirétroviraux</b> empêchent le virus de se multiplier. Il en reste alors si peu dans le sang que les tests n'arrivent plus à le mesurer : on dit qu'il est <b>indétectable</b>.</p>
        <div class="formule">Indétectable = intransmissible<br>(par voie sexuelle)</div>
        <p>Une personne bien soignée ne transmet donc pas le virus à ses partenaires. Elle peut travailler, avoir des enfants et vivre presque aussi longtemps que les autres. Il faut par contre prendre le traitement <b>toute sa vie</b>.</p>
        <table class="signes">
          <tr><th>Dans le monde</th><th>Nombre de personnes</th></tr>
          <tr><td>Vivent avec le VIH (2025)</td><td>41 millions</td></tr>
          <tr><td>Reçoivent un traitement (2025)</td><td>32 millions</td></tr>
          <tr><td>Nouvelles infections en 2025</td><td>1,2 million</td></tr>
          <tr><td>Morts liées au SIDA en 2004 (record)</td><td>2,1 millions</td></tr>
          <tr><td>Morts liées au SIDA en 2025</td><td>570 000</td></tr>
        </table>
        <p>En France, environ 5 000 personnes ont découvert leur séropositivité en 2025.</p>
        <p class="note">Sources : ONUSIDA, novembre 2026 ; Santé publique France, bilan 2025. Chiffres arrondis.</p>
        <p>Une maladie présente dans le monde entier est une <b>pandémie</b>. C'est le cas du SIDA.</p>
        ${V("« Indétectable » veut dire que…", ["la personne est guérie", "il y a trop peu de virus dans le sang pour le mesurer", "le test ne marche pas"], 1, "Le virus est contrôlé, pas éliminé. Il revient si on arrête le traitement.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li><b>VIH</b> = le virus. <b>SIDA</b> = le stade grave, sans traitement. <b>Séropositif</b> = qui a le VIH.</li>
          <li>Le VIH détruit des <b>lymphocytes</b> (LT4). Le corps ne se défend plus contre les <b>maladies opportunistes</b>.</li>
          <li>Trois phases sans traitement : primo-infection, phase sans symptômes, SIDA.</li>
          <li>Trois voies : <b>sexuelle, sanguine, de la mère à l'enfant</b>. Transmission directe, sans vecteur.</li>
          <li>Pas de risque : salive, sueur, câlin, verre, toilettes, moustique.</li>
          <li>Se protéger : <b>préservatif, dépistage</b>, matériel d'injection non partagé, PrEP, traitement.</li>
          <li>Pas de vaccin, pas de guérison courante, mais des traitements très efficaces : <b>indétectable = intransmissible</b>.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Analyser l'évolution des lymphocytes",
      enonce: `<p>On suit une personne infectée par le VIH et non traitée (données simplifiées).</p>
        <table class="signes"><tr><th>Temps</th><th>LT4 par mm³ de sang</th></tr><tr><td>avant l'infection</td><td>1 000</td></tr><tr><td>2 ans</td><td>600</td></tr><tr><td>6 ans</td><td>350</td></tr><tr><td>10 ans</td><td>100</td></tr></table>
        <p>Au-dessous de 200 LT4 par mm³, les maladies opportunistes deviennent fréquentes. Décris l'évolution, puis explique l'état de la personne à 10 ans.</p>`,
      correction: `<p><b>Je décris avec des chiffres.</b> Le nombre de LT4 baisse de 1 000 à 100 par mm³ en 10 ans. Il est divisé par 10.</p><p><b>J'explique.</b> Le VIH se multiplie dans les LT4 et les détruit.</p><p><b>Je conclus.</b> À 10 ans, la personne est à 100, donc sous le seuil de 200. Son corps ne se défend plus assez et des maladies opportunistes peuvent apparaître : elle est au stade <b>SIDA</b>.</p>`
    },
    {
      titre: "Vrai ou faux, en justifiant",
      enonce: `<p>a) On peut avoir le VIH et se sentir en pleine forme. b) La pilule protège du VIH. c) Il faut éviter de manger avec une personne séropositive.</p>`,
      correction: `<p>a) <b>Vrai.</b> La phase sans symptômes peut durer des années. C'est pour ça que le dépistage est important.</p><p>b) <b>Faux.</b> La pilule empêche une grossesse, mais ne bloque pas le virus. Il faut un préservatif.</p><p>c) <b>Faux.</b> Le VIH ne se transmet ni par la salive ni par les aliments.</p>`
    },
    {
      titre: "Mesurer l'effet des traitements",
      enonce: `<p>En 2004, environ 2,1 millions de personnes sont mortes de maladies liées au SIDA dans le monde. En 2025, environ 570 000. Calcule la baisse en pourcentage et propose une explication.</p>`,
      correction: `<p>570 000 = 0,57 million. Baisse : 2,1 − 0,57 = 1,53 million.</p><p>En pourcentage : 1,53 ÷ 2,1 ≈ 0,73, soit une baisse d'environ <b>73 %</b>.</p><p>Explication : de plus en plus de personnes ont accès aux antirétroviraux, qui empêchent le virus de détruire les LT4. La prévention et le dépistage ont aussi réduit les infections.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "Le VIH est…", choix: ["une bactérie", "une maladie", "un virus"], bonne: 2,
      explication: "Le VIH est le virus, le SIDA est la maladie." },
    { type: "choix", enonce: "Quelles cellules le VIH détruit-il ?", choix: ["Des lymphocytes", "Des globules rouges", "Des cellules de la peau"], bonne: 0,
      explication: "Les LT4, qui dirigent les défenses du corps." },
    { type: "choix", enonce: "Laquelle de ces situations présente un risque ?", choix: ["Faire la bise", "Partager une seringue", "Utiliser les mêmes toilettes"], bonne: 1,
      explication: "Le sang est l'une des voies de transmission." },
    { type: "choix", enonce: "Une personne séropositive…", choix: ["a forcément le SIDA", "est toujours visiblement malade", "a le VIH dans son corps"], bonne: 2,
      explication: "Elle peut n'avoir aucun symptôme et, avec un traitement, ne jamais développer le SIDA." },
    { type: "choix", enonce: "Vrai ou faux : le moustique peut transmettre le VIH.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : il transmet le paludisme, pas le VIH." },
    { type: "choix", enonce: "Lequel protège contre le VIH lors d'un rapport sexuel ?", choix: ["Le préservatif", "La pilule", "La contraception d'urgence"], bonne: 0,
      explication: "Les deux autres évitent une grossesse, mais n'arrêtent pas les virus." },
    { type: "nombre", enonce: "Combien y a-t-il de voies de transmission du VIH ?", reponse: 3,
      explication: "Sexuelle, sanguine, et de la mère à l'enfant." },
    { type: "choix", enonce: "Une maladie opportuniste est…", choix: ["une maladie due à un moustique", "une maladie qui profite de défenses affaiblies", "une maladie de naissance"], bonne: 1,
      explication: "Elle « saisit l'opportunité » quand il n'y a plus assez de lymphocytes." },
    { type: "choix", enonce: "Que font les antirétroviraux ?", choix: ["Ils guérissent définitivement", "Ils remplacent les lymphocytes", "Ils tuent les bactéries", "Ils empêchent le virus de se multiplier"], bonne: 3,
      explication: "Le virus est contrôlé, mais pas éliminé. Le traitement se prend à vie." },
    { type: "choix", enonce: "Pourquoi le dépistage est-il indispensable ?", choix: ["Parce qu'on peut être infecté sans symptôme", "Parce qu'il remplace le préservatif", "Parce qu'il soigne"], bonne: 0,
      explication: "Sans test, on peut transmettre le virus sans le savoir." }
  ],

  banque: [
    { type: "choix", enonce: "Dans quel ordre, sans traitement ?", choix: ["SIDA, primo-infection, phase sans symptômes", "Primo-infection, phase sans symptômes, SIDA", "Phase sans symptômes, SIDA, primo-infection"], bonne: 1,
      explication: "Le SIDA est le dernier stade, après plusieurs années." },
    { type: "choix", enonce: "« Indétectable = intransmissible » signifie qu'une personne bien traitée…", choix: ["est guérie", "ne doit plus se soigner", "ne transmet pas le virus à ses partenaires"], bonne: 2,
      explication: "La quantité de virus est trop faible pour une transmission sexuelle." },
    { type: "choix", enonce: "Un vecteur est…", choix: ["un être vivant qui transporte un agent pathogène", "un médicament", "un globule blanc"], bonne: 0,
      explication: "Exemple : le moustique pour le paludisme. Le VIH n'a pas de vecteur." },
    { type: "choix", enonce: "Vrai ou faux : il existe un vaccin contre le VIH.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : la recherche continue, mais il n'y en a pas encore." },
    { type: "choix", enonce: "Un virus a besoin d'une cellule pour…", choix: ["respirer", "faire la photosynthèse", "se multiplier"], bonne: 2,
      explication: "Il utilise le matériel de la cellule qu'il infecte." },
    { type: "choix", enonce: "Le SIDA touche le monde entier. C'est donc…", choix: ["une pandémie", "une allergie", "une mutation"], bonne: 0,
      explication: "Une pandémie est une épidémie étendue au monde entier." }
  ]
});
}
