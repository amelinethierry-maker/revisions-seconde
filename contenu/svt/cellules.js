/* CHAPITRE : cellules, tissus, organes (SVT, Seconde, trimestre 1). Format « cours vulgarisé ». */
{
const V = REVISION.verif;

REVISION.ajouterChapitre({
  matiere: "svt",
  id: "cellules",
  titre: "De l'organisme à la cellule",
  accroche: "Ton corps est une immense équipe de cellules qui se sont réparti le travail. On va zoomer dedans, étape par étape.",
  trimestre: 1,
  duree: "35 min",

  sections: [
    {
      id: "zoom",
      titre: "On zoome dans ton bras",
      html: `
        <p>Plie ton bras. Pour ce geste tout simple, il a fallu un muscle, le biceps. Regarde ce qu'on voit si on zoome dedans, de plus en plus près :</p>
        <svg class="droite" viewBox="0 0 340 262" role="img" aria-label="Boîtes emboîtées : l'organisme contient des organes, qui contiennent des tissus, qui contiennent des cellules, qui contiennent des organites, faits de molécules">
          <g stroke="var(--pen)" stroke-width="2">
            <rect x="2" y="2" width="336" height="258" rx="14" fill="color-mix(in srgb,var(--pen) 6%,var(--bg))"/>
            <rect x="12" y="38" width="316" height="212" rx="12" fill="color-mix(in srgb,var(--pen) 12%,var(--bg))"/>
            <rect x="22" y="74" width="296" height="166" rx="10" fill="color-mix(in srgb,var(--pen) 18%,var(--bg))"/>
            <rect x="32" y="110" width="276" height="120" rx="8" fill="var(--hl)"/>
            <rect x="42" y="146" width="256" height="74" rx="8" fill="var(--bg)"/>
            <rect x="52" y="182" width="236" height="30" rx="6" fill="color-mix(in srgb,var(--acc) 20%,var(--bg))"/>
          </g>
          <g font-size="13.5" fill="var(--ink)">
            <text x="14" y="26"><tspan font-weight="700">Organisme</tspan> : toi (environ 1,70 m)</text>
            <text x="24" y="62"><tspan font-weight="700">Organe</tspan> : le biceps (en cm)</text>
            <text x="34" y="98"><tspan font-weight="700">Tissu</tspan> : le tissu musculaire (en mm)</text>
            <text x="44" y="134" fill="#15172e"><tspan font-weight="700">Cellule</tspan> : cellule musculaire (en µm)</text>
            <text x="54" y="170"><tspan font-weight="700">Organite</tspan> : le noyau (en µm)</text>
            <text x="64" y="202"><tspan font-weight="700">Molécule</tspan> : l'ADN (en nm)</text>
          </g>
        </svg>
        <p>Chaque niveau est <b>fabriqué avec le niveau d'en dessous</b>. Un organe est fait de tissus, un tissu est fait de cellules, et ainsi de suite.</p>
        <div class="astuce"><b>La comparaison avec le lycée</b>
          L'organisme, c'est le lycée entier. Les organes sont les bâtiments, les tissus sont les classes, et les cellules sont les élèves.</div>
        ${V("Dans quel ordre range-t-on ces niveaux, du plus grand au plus petit ?", ["Cellule, tissu, organe", "Organe, tissu, cellule", "Tissu, organe, cellule"], 1, "Un organe contient des tissus, et un tissu contient des cellules.")}`
    },
    {
      id: "cellule",
      titre: "Étape 1 : la cellule, la brique de tout être vivant",
      html: `
        <p>Un chat, un chêne, un champignon, une bactérie : tous sont faits de <b>cellules</b>. C'est la plus petite unité vivante. Une cellule peut se nourrir, grandir, se diviser. Un morceau de cellule tout seul ne le peut pas.</p>
        <ul>
          <li>Une bactérie n'a qu'<b>une seule</b> cellule : c'est un être vivant <b>unicellulaire</b>.</li>
          <li>Toi, tu en as des milliers de milliards : tu es un être vivant <b>pluricellulaire</b> (« pluri » veut dire plusieurs).</li>
        </ul>
        <p>Beaucoup de cellules, dont les tiennes, ont trois éléments de base :</p>
        <svg class="droite" viewBox="0 0 340 170" role="img" aria-label="Schéma d'une cellule animale : membrane, cytoplasme, noyau contenant l'ADN">
          <ellipse cx="110" cy="85" rx="100" ry="74" fill="color-mix(in srgb,var(--hl) 35%,var(--bg))" stroke="var(--pen)" stroke-width="4"/>
          <circle cx="96" cy="88" r="28" fill="color-mix(in srgb,var(--acc) 45%,var(--bg))" stroke="var(--acc)" stroke-width="3"/>
          <g stroke="var(--ink)" stroke-width="1.5"><line x1="189" y1="40" x2="226" y2="30"/><line x1="170" y1="86" x2="226" y2="86"/><line x1="118" y1="104" x2="226" y2="140"/></g>
          <g font-size="13.5" font-weight="700" fill="var(--ink)"><text x="230" y="34">membrane</text><text x="230" y="90">cytoplasme</text><text x="230" y="144">noyau (ADN)</text></g>
        </svg>
        <ul>
          <li>la <b>membrane</b>, la frontière qui entoure la cellule et contrôle ce qui entre et sort ;</li>
          <li>le <b>cytoplasme</b>, l'intérieur, une sorte de gelée ;</li>
          <li>le <b>noyau</b>, qui contient l'ADN.</li>
        </ul>
        <p>Dans le cytoplasme, il y a des petits compartiments qui ont chacun un travail précis : les <b>organites</b>. Le noyau en est un. On verra les mitochondries et les chloroplastes dans le chapitre sur le métabolisme.</p>
        <div class="piege"><b>Erreur classique : « toutes les cellules ont un noyau »</b>
          Pourquoi on se trompe : le schéma du cours en montre toujours un. Mais les bactéries n'ont pas de noyau, leur ADN est directement dans le cytoplasme. Et nos globules rouges perdent le leur en devenant matures.</div>
        ${V("Une bactérie est un être vivant…", ["pluricellulaire", "unicellulaire", "sans cellule"], 1, "« Uni » veut dire un : la bactérie est faite d'une seule cellule.")}`
    },
    {
      id: "vegetale",
      titre: "Étape 2 : cellule animale ou cellule végétale ?",
      html: `
        <p>En contrôle, on te montre souvent une photo de microscope en te demandant d'où vient la cellule. Pose-toi une question : <b>qu'est-ce qu'elle a en plus ?</b></p>
        <svg class="droite" viewBox="0 0 340 176" role="img" aria-label="Schéma d'une cellule végétale : paroi, membrane, grande vacuole, chloroplastes et noyau">
          <rect x="6" y="8" width="208" height="158" rx="12" fill="color-mix(in srgb,var(--ok) 30%,var(--bg))" stroke="var(--ok)" stroke-width="7"/>
          <rect x="14" y="16" width="192" height="142" rx="8" fill="color-mix(in srgb,var(--hl) 25%,var(--bg))" stroke="var(--pen)" stroke-width="2.5"/>
          <rect x="66" y="44" width="124" height="88" rx="24" fill="color-mix(in srgb,var(--pen) 16%,var(--bg))" stroke="var(--pen)" stroke-width="1.5"/>
          <circle cx="40" cy="78" r="17" fill="color-mix(in srgb,var(--acc) 45%,var(--bg))" stroke="var(--acc)" stroke-width="2.5"/>
          <g fill="var(--ok)"><ellipse cx="44" cy="32" rx="14" ry="7"/><ellipse cx="104" cy="30" rx="14" ry="7"/><ellipse cx="166" cy="30" rx="14" ry="7"/><ellipse cx="42" cy="142" rx="14" ry="7"/><ellipse cx="110" cy="145" rx="14" ry="7"/></g>
          <g stroke="var(--ink)" stroke-width="1.5"><line x1="180" y1="30" x2="232" y2="26"/><line x1="214" y1="62" x2="232" y2="62"/><line x1="170" y1="98" x2="232" y2="98"/><line x1="206" y1="140" x2="232" y2="138"/></g>
          <g font-size="13" font-weight="700" fill="var(--ink)"><text x="236" y="30">chloroplaste</text><text x="236" y="66">paroi</text><text x="236" y="102">vacuole</text><text x="236" y="142">membrane</text></g>
        </svg>
        <table class="signes">
          <tr><th>Élément</th><th>Animale</th><th>Végétale</th></tr>
          <tr><td>Membrane, cytoplasme, noyau</td><td>oui</td><td>oui</td></tr>
          <tr><td>Paroi (coque rigide autour)</td><td>non</td><td>oui</td></tr>
          <tr><td>Grande vacuole (réserve d'eau)</td><td>non</td><td>oui</td></tr>
          <tr><td>Chloroplastes (verts)</td><td>non</td><td>dans les parties vertes</td></tr>
        </table>
        <div class="piege"><b>Erreur classique : « pas de chloroplaste, donc c'est une cellule animale »</b>
          Pourquoi on se trompe : on retient « plante = vert ». Mais une cellule d'oignon ou de racine vit dans le noir et n'a pas de chloroplastes. Le bon indice, c'est la <b>paroi</b>.</div>
        ${V("Tu vois une cellule avec une paroi, un noyau, une grande vacuole et aucun chloroplaste. C'est probablement…", ["une cellule de la joue", "une cellule d'oignon", "une bactérie"], 1, "La paroi et la grande vacuole indiquent une cellule végétale. L'oignon pousse sous terre, il n'a pas de chloroplastes.")}`
    },
    {
      id: "specialisation",
      titre: "Étape 3 : chaque cellule a son métier",
      html: `
        <p>Dans une équipe de foot, le gardien et l'attaquant n'ont ni le même rôle ni le même équipement. Pour tes cellules, c'est pareil. On dit qu'elles sont <b>spécialisées</b>.</p>
        <table class="signes">
          <tr><th>Cellule</th><th>Son équipement</th><th>Son travail</th></tr>
          <tr><td>Globule rouge</td><td>rempli d'hémoglobine</td><td>transporter le dioxygène</td></tr>
          <tr><td>Neurone</td><td>de longs prolongements</td><td>transmettre des messages</td></tr>
          <tr><td>Cellule musculaire</td><td>allongée, pleine de fibres qui se raccourcissent</td><td>se contracter</td></tr>
          <tr><td>Cellule de feuille</td><td>beaucoup de chloroplastes</td><td>faire la photosynthèse</td></tr>
        </table>
        <p>La phrase à savoir écrire : <b>la structure d'une cellule est adaptée à sa fonction</b>. « Structure » veut dire sa forme et ce qu'elle contient. « Fonction » veut dire son rôle.</p>
        <div class="exemple"><b>Exemple de réponse complète</b>
          Le neurone possède de longs prolongements (structure), ce qui lui permet de transmettre un message à distance (fonction). C'est donc une cellule spécialisée.</div>
        <p>Une cellule d'être vivant unicellulaire, elle, doit <b>tout faire toute seule</b> : se nourrir, se déplacer, se reproduire.</p>
        ${V("Pourquoi dit-on que le globule rouge est spécialisé ?", ["Parce qu'il est très petit", "Parce qu'il contient beaucoup d'hémoglobine, qui sert à transporter le dioxygène", "Parce qu'il est vivant"], 1, "On relie toujours un équipement (l'hémoglobine) à une fonction (transporter le dioxygène).")}`
    },
    {
      id: "tissus",
      titre: "Étape 4 : tissus, organes, et ce qui tient tout ensemble",
      html: `
        <p>Une cellule musculaire seule ne soulève rien. Il en faut énormément, qui travaillent ensemble.</p>
        <ul>
          <li>Un <b>tissu</b> est un ensemble de cellules qui se ressemblent et participent à une même fonction. Exemple : le tissu musculaire.</li>
          <li>Un <b>organe</b> est un ensemble de plusieurs tissus qui réalise une grande fonction. Exemple : le cœur contient du tissu musculaire, mais aussi du tissu nerveux.</li>
        </ul>
        <p>Mais pourquoi les cellules ne s'éparpillent-elles pas ? Imagine un mur : entre les briques, il y a du ciment. Entre les cellules, il y a la <b>matrice extracellulaire</b>. « Extracellulaire » veut dire « en dehors des cellules ». Elle est faite de molécules qui, pour la plupart, <b>font adhérer les cellules entre elles</b>.</p>
        <svg class="droite" viewBox="0 0 340 120" role="img" aria-label="Cellules d'un tissu séparées par la matrice extracellulaire, comme des briques et du ciment">
          <rect x="4" y="4" width="332" height="84" rx="10" fill="color-mix(in srgb,var(--acc) 35%,var(--bg))"/>
          <g fill="color-mix(in srgb,var(--hl) 45%,var(--bg))" stroke="var(--pen)" stroke-width="2"><rect x="14" y="12" width="70" height="30" rx="10"/><rect x="96" y="12" width="70" height="30" rx="10"/><rect x="178" y="12" width="70" height="30" rx="10"/><rect x="260" y="12" width="66" height="30" rx="10"/><rect x="14" y="52" width="40" height="28" rx="10"/><rect x="66" y="52" width="70" height="28" rx="10"/><rect x="148" y="52" width="70" height="28" rx="10"/><rect x="230" y="52" width="96" height="28" rx="10"/></g>
          <g fill="var(--pen)"><circle cx="49" cy="27" r="6"/><circle cx="131" cy="27" r="6"/><circle cx="213" cy="27" r="6"/><circle cx="293" cy="27" r="6"/><circle cx="34" cy="66" r="6"/><circle cx="101" cy="66" r="6"/><circle cx="183" cy="66" r="6"/><circle cx="278" cy="66" r="6"/></g>
          <text x="170" y="109" font-size="13" text-anchor="middle" fill="var(--ink)">Entre les cellules (en corail) : la matrice extracellulaire</text>
        </svg>
        <p>Chez les plantes, c'est la <b>paroi</b> qui joue ce rôle : les parois des cellules voisines sont collées.</p>
        <div class="piege"><b>Erreur classique : « la matrice extracellulaire est une partie de la cellule »</b>
          Pourquoi on se trompe : le mot contient « cellulaire ». Mais « extra » veut dire dehors. Elle est <b>entre</b> les cellules.</div>
        ${V("Quel est le rôle principal de la matrice extracellulaire ?", ["Contenir l'ADN", "Produire de l'énergie", "Faire tenir les cellules ensemble"], 2, "C'est le « ciment » du tissu : elle assure l'adhérence entre les cellules.")}`
    },
    {
      id: "tailles",
      titre: "Étape 5 : les tailles, sans paniquer",
      html: `
        <p>Prends 1 millimètre sur ta règle et coupe-le en 1 000 : tu obtiens <b>1 micromètre (µm)</b>. Coupe ce micromètre en 1 000 : tu obtiens <b>1 nanomètre (nm)</b>.</p>
        <div class="formule">1 mm = 1 000 µm<br>1 µm = 1 000 nm</div>
        <table class="signes">
          <tr><th>Objet</th><th>Taille habituelle</th></tr>
          <tr><td>Cellule animale ou végétale</td><td>10 à 100 µm</td></tr>
          <tr><td>Noyau</td><td>5 à 10 µm</td></tr>
          <tr><td>Bactérie</td><td>1 à quelques µm</td></tr>
          <tr><td>Largeur de la molécule d'ADN</td><td>2 nm</td></tr>
        </table>
        <p><b>Calculer une taille réelle.</b> Une photo est grossie 400 fois. La cellule mesure 20 mm sur la photo. En vrai, elle est donc 400 fois plus petite :</p>
        <ol class="etapes">
          <li>Je convertis : 20 mm = 20 000 µm.</li>
          <li>Je divise par le grossissement : 20 000 ÷ 400 = <b>50 µm</b>.</li>
          <li>Je vérifie : 50 µm, c'est bien entre 10 et 100 µm. C'est logique.</li>
        </ol>
        <div class="formule">taille réelle = taille sur l'image ÷ grossissement</div>
        <div class="piege"><b>Erreur classique : multiplier au lieu de diviser</b>
          Pourquoi on se trompe : on voit « grossissement » et on pense « plus grand ». Mais c'est la photo qui est agrandie, la vraie cellule est plus petite. Si tu trouves une cellule de 8 mètres, tu as multiplié !</div>
        ${V("Une cellule mesure 30 mm sur une photo grossie 1 000 fois. Sa taille réelle est…", ["30 µm", "30 000 mm", "3 µm"], 0, "30 mm = 30 000 µm, et 30 000 ÷ 1 000 = 30 µm.")}`
    },
    {
      id: "a-retenir",
      titre: "À retenir (la fiche de révision)",
      html: `
        <ul>
          <li>Du plus grand au plus petit : <b>organisme, organe, tissu, cellule, organite, molécule</b>.</li>
          <li>La <b>cellule</b> est l'unité de base du vivant : membrane, cytoplasme, et souvent un noyau.</li>
          <li>Une cellule végétale a en plus une <b>paroi</b>, une grande <b>vacuole</b> et, dans les parties vertes, des <b>chloroplastes</b>.</li>
          <li>Chez les pluricellulaires, les cellules sont <b>spécialisées</b> : leur structure est adaptée à leur fonction.</li>
          <li>Un <b>tissu</b> regroupe des cellules semblables, un <b>organe</b> regroupe plusieurs tissus.</li>
          <li>La <b>matrice extracellulaire</b> (la paroi chez les plantes) fait adhérer les cellules.</li>
          <li>1 mm = 1 000 µm, 1 µm = 1 000 nm. Taille réelle = taille sur l'image ÷ grossissement.</li>
        </ul>`
    }
  ],

  exercices: [
    {
      titre: "Reconnaître une cellule",
      enonce: `<p>On observe deux cellules au microscope.</p><ul><li>Cellule A : membrane, cytoplasme, noyau, contour souple.</li><li>Cellule B : paroi, noyau, grande vacuole, nombreux organites verts.</li></ul><p>Pour chacune, dis si elle est animale ou végétale en justifiant.</p>`,
      correction: `<p>La méthode : <b>je vois</b>, <b>je sais</b>, <b>donc</b>.</p>
        <p><b>Cellule A.</b> Je vois qu'elle n'a pas de paroi. Je sais que les cellules végétales ont toujours une paroi. Donc A n'est pas végétale : c'est une cellule <b>animale</b>.</p>
        <p><b>Cellule B.</b> Je vois une paroi, une grande vacuole et des organites verts, les chloroplastes. Je sais que ces éléments se trouvent chez les végétaux. Donc B est une cellule <b>végétale</b>, d'une partie verte de la plante.</p>`
    },
    {
      titre: "Relier structure et fonction",
      enonce: `<p>Une cellule de la paroi de l'intestin possède, du côté des aliments, des centaines de petits replis de membrane. Son rôle est d'absorber les nutriments. Explique pourquoi on peut dire que cette cellule est spécialisée.</p>`,
      correction: `<p><b>Structure</b> : la membrane forme des centaines de replis, donc la surface en contact avec les aliments est très grande.</p><p><b>Fonction</b> : plus la surface est grande, plus la cellule peut absorber de nutriments.</p><p><b>Conclusion</b> : sa structure est adaptée à sa fonction d'absorption, c'est donc une cellule spécialisée.</p>`
    },
    {
      titre: "Calculer une taille réelle",
      enonce: `<p>Sur une photo grossie 600 fois, une cellule mesure 3 cm et son noyau 6 mm. Calcule les deux tailles réelles en µm.</p>`,
      correction: `<p>Cellule : 3 cm = 30 mm = 30 000 µm, puis 30 000 ÷ 600 = <b>50 µm</b>.</p><p>Noyau : 6 mm = 6 000 µm, puis 6 000 ÷ 600 = <b>10 µm</b>.</p><p>Vérification : le noyau est plus petit que la cellule, et 50 µm est une taille normale pour une cellule.</p>`
    }
  ],

  quiz: [
    { type: "choix", enonce: "Quelle est la plus petite unité vivante ?", choix: ["La molécule d'ADN", "La cellule", "L'organe", "Le tissu"], bonne: 1,
      explication: "Une molécule n'est pas vivante. La cellule est la plus petite unité capable de vivre." },
    { type: "choix", enonce: "Le cœur est…", choix: ["une cellule", "un tissu", "un organe", "un organite"], bonne: 2,
      explication: "Il est composé de plusieurs tissus (musculaire, nerveux…) : c'est un organe." },
    { type: "choix", enonce: "Quel élément est présent autour d'une cellule végétale mais pas autour d'une cellule animale ?", choix: ["La paroi", "La membrane", "Le cytoplasme"], bonne: 0,
      explication: "Toutes les cellules ont une membrane. La paroi, rigide, existe chez les végétaux mais pas chez les animaux." },
    { type: "choix", enonce: "Vrai ou faux : la matrice extracellulaire se trouve dans le cytoplasme.", choix: ["Vrai", "Faux"], bonne: 1,
      explication: "Faux : « extra » veut dire à l'extérieur. Elle est entre les cellules." },
    { type: "nombre", enonce: "Combien y a-t-il de micromètres (µm) dans 2 mm ?", reponse: 2000,
      explication: "1 mm = 1 000 µm, donc 2 mm = 2 000 µm." },
    { type: "nombre", enonce: "Une cellule mesure 12 mm sur une photo grossie 400 fois. Quelle est sa taille réelle, en µm ?", reponse: 30,
      explication: "12 mm = 12 000 µm et 12 000 ÷ 400 = 30 µm." },
    { type: "choix", enonce: "Une cellule spécialisée est une cellule qui…", choix: ["peut tout faire", "vit toute seule", "a une structure adaptée à une fonction précise", "n'a pas d'ADN"], bonne: 2,
      explication: "C'est le lien structure et fonction : le neurone est allongé pour transmettre des messages, par exemple." },
    { type: "choix", enonce: "Un ensemble de cellules semblables qui participent à une même fonction s'appelle…", choix: ["un tissu", "un organisme", "un organite"], bonne: 0,
      explication: "C'est la définition du tissu. Plusieurs tissus forment un organe." },
    { type: "choix", enonce: "Une cellule de racine de carotte…", choix: ["a des chloroplastes et une paroi", "n'a ni paroi ni noyau", "est une cellule animale", "a une paroi mais pas de chloroplastes"], bonne: 3,
      explication: "La racine est une partie de plante, donc ses cellules ont une paroi. Dans le noir du sol, elles n'ont pas de chloroplastes." },
    { type: "choix", enonce: "Lequel de ces êtres vivants est unicellulaire ?", choix: ["La souris", "La bactérie", "Le chêne"], bonne: 1,
      explication: "Une bactérie est faite d'une seule cellule, qui assure toutes les fonctions." }
  ],

  banque: [
    { type: "choix", enonce: "Dans quel ordre, du plus petit au plus grand ?", choix: ["Cellule, organite, tissu, organe", "Organite, cellule, tissu, organe", "Organite, tissu, cellule, organe"], bonne: 1,
      explication: "L'organite est dans la cellule, la cellule dans le tissu, le tissu dans l'organe." },
    { type: "nombre", enonce: "Combien y a-t-il de nanomètres (nm) dans 3 µm ?", reponse: 3000,
      explication: "1 µm = 1 000 nm, donc 3 µm = 3 000 nm." },
    { type: "choix", enonce: "Quelle taille est réaliste pour une cellule humaine ?", choix: ["20 nm", "20 mm", "20 µm"], bonne: 2,
      explication: "La plupart des cellules mesurent entre 10 et 100 µm." },
    { type: "choix", enonce: "Chez les plantes, qu'est-ce qui assure l'adhérence entre les cellules ?", choix: ["La paroi", "La vacuole", "Le noyau"], bonne: 0,
      explication: "Les parois des cellules voisines sont accolées. Chez les animaux, c'est la matrice extracellulaire." },
    { type: "choix", enonce: "Vrai ou faux : tous les êtres vivants sont faits de cellules.", choix: ["Vrai", "Faux"], bonne: 0,
      explication: "Vrai : une seule cellule pour une bactérie, des milliers de milliards pour un humain." },
    { type: "choix", enonce: "Le globule rouge est rempli d'hémoglobine. Cela lui permet de…", choix: ["se contracter", "transmettre un message", "transporter le dioxygène"], bonne: 2,
      explication: "L'hémoglobine fixe le dioxygène : la structure est adaptée à la fonction." }
  ]
});
}
