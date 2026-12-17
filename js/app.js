/* Révisions Seconde : moteur du site (pages, quiz, évaluations, progression). */
{
  const R = window.REVISION;
  const app = document.getElementById("app");
  const crumb = document.getElementById("crumb");
  const CLE = "revision2nde-v1";

  /* ---------- Progression sauvegardée dans le navigateur ---------- */
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } };
  let P = lire();
  P.ch = P.ch || {}; P.ev = P.ev || {};
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(P)); } catch (e) {} };
  const etat = k => (P.ch[k] = P.ch[k] || { lu: [], quiz: null });

  const pctChapitre = k => {
    const c = R.chapitres[k]; if (!c) return 0;
    const s = etat(k);
    const lu = s.lu.filter(id => c.sections.some(x => x.id === id)).length / c.sections.length;
    const q = s.quiz == null ? 0 : s.quiz / c.quiz.length;
    return Math.round(50 * lu + 50 * q);
  };
  const chapitresDe = m => m.chapitres.map(id => m.id + "-" + id).filter(k => R.chapitres[k]);
  const pctMatiere = m => {
    const ks = chapitresDe(m); if (!ks.length) return 0;
    return Math.round(ks.reduce((a, k) => a + pctChapitre(k), 0) / ks.length);
  };
  const pctGlobal = () => {
    const ks = Object.keys(R.chapitres); if (!ks.length) return 0;
    return Math.round(ks.reduce((a, k) => a + pctChapitre(k), 0) / ks.length);
  };

  /* ---------- Petits outils ---------- */
  const fr = n => String(Math.round(n * 100) / 100).replace(".", ",").replace("-", "−");
  const bar = p => `<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
  const nombre = s => {
    s = String(s).trim().replace(/\s/g, "").replace(/,/g, ".").replace(/[−–]/g, "-");
    if (!s) return NaN;
    if (s.includes("/")) { const [a, b] = s.split("/").map(Number); return a / b; }
    return Number(s);
  };
  const melanger = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const tailleEval = n => Math.min(20, Math.max(10, 3 * n));
  const titreMatiere = id => (R.matieres.find(m => m.id === id) || {}).nom || "";

  /* ---------- Session en cours (pour ne rien perdre si la page se recharge) ---------- */
  let run = null; // { cle, mode: "quiz"|"eval", questions: [refs], rep: {i: valeur}, rendu: bool }
  window.claude?.hot?.snapshot?.(() => ({ run }));

  /* ---------- Pages ---------- */
  function accueil() {
    crumb.textContent = "";
    const g = pctGlobal();
    const dernier = P.dernier && R.chapitres[P.dernier] ? P.dernier : null;
    app.innerHTML = `
      <section class="hero sq"><div class="wrap">
        <h1>Réviser la Seconde,<br>sans le blabla.</h1>
        <p>Des fiches courtes et claires, un mini-contrôle à la fin de chaque chapitre pour vérifier que c'est acquis, et une évaluation par trimestre pour faire le point. Ta progression reste enregistrée sur cet appareil.</p>
        <div class="row" style="align-items:flex-end;gap:18px">
          <div><div class="big">${g} %</div><div>de ta progression globale</div></div>
          ${dernier ? `<a class="btn alt" href="#${dernier}">Reprendre : ${R.chapitres[dernier].titre}</a>` : `<a class="btn alt" href="#maths-nombres-reels">Commencer les maths</a>`}
        </div>
        ${bar(g)}
      </div></section>
      <section class="band"><div class="wrap">
        <h2>Choisis ta matière</h2>
        <div class="grid">${R.matieres.map(m => {
          const n = chapitresDe(m).length, p = pctMatiere(m);
          return n ? `<a class="card" href="#${m.id}"><h3>${m.nom}</h3><div class="meta">${n} chapitre${n > 1 ? "s" : ""} · ${m.resume}</div>${bar(p)}<div class="note" style="margin-top:6px">${p} % fait</div></a>`
                   : `<div class="card off"><h3>${m.nom}</h3><div class="meta">${m.resume}</div><span class="tag">Bientôt</span></div>`;
        }).join("")}</div>
      </div></section>`;
  }

  function matiere(m) {
    crumb.textContent = m.nom;
    const ks = chapitresDe(m);
    const evals = [1, 2, 3].map(t => {
      const dispo = ks.filter(k => R.chapitres[k].trimestre === t);
      const res = P.ev[m.id + "-t" + t];
      return dispo.length
        ? `<a class="card" href="#eval-${m.id}-t${t}"><h3>Évaluation du trimestre ${t}</h3><div class="meta">${dispo.length} chapitre${dispo.length > 1 ? "s" : ""} · ${tailleEval(dispo.length)} questions · note sur 20</div>${res ? `<span class="tag ok">Meilleure note : ${fr(res.note)}/20</span>` : `<span class="tag">Pas encore tentée</span>`}</a>`
        : `<div class="card off"><h3>Évaluation du trimestre ${t}</h3><div class="meta">S'ouvre quand des chapitres de ce trimestre seront en ligne.</div></div>`;
    }).join("");
    app.innerHTML = `
      <section class="hero"><div class="wrap">
        <h1>${m.nom}</h1>
        <p>${m.resume}</p>
        <div class="row"><div class="big">${pctMatiere(m)} %</div></div>
        ${bar(pctMatiere(m))}
      </div></section>
      <section class="band"><div class="wrap">
        <h2>Les chapitres</h2>
        <div class="grid">${ks.map(k => {
          const c = R.chapitres[k], p = pctChapitre(k), s = etat(k);
          return `<a class="card" href="#${k}"><h3>${c.titre}</h3><div class="meta">${c.accroche}<br>Trimestre ${c.trimestre} · ${c.duree}</div>${bar(p)}<div class="row" style="margin:8px 0 0">${s.quiz != null ? `<span class="tag ${s.quiz >= c.quiz.length * 0.8 ? "ok" : ""}">Quiz : ${s.quiz}/${c.quiz.length}</span>` : `<span class="note">${p} % fait</span>`}</div></a>`;
        }).join("")}</div>
      </div></section>
      <section class="band"><div class="wrap">
        <h2>Les évaluations trimestrielles</h2>
        <p class="note">Un vrai contrôle : pas de correction pendant, tu rends ta copie et tu as ta note sur 20 avec le corrigé.</p>
        <div class="grid">${evals}</div>
      </div></section>`;
  }

  function chapitre(k) {
    const c = R.chapitres[k];
    P.dernier = k; sauver();
    crumb.innerHTML = `<a href="#${c.matiere}">${titreMatiere(c.matiere)}</a>`;
    const s = etat(k);
    app.innerHTML = `
      <section class="hero"><div class="wrap">
        <div class="note" style="color:inherit;opacity:.85">${titreMatiere(c.matiere)} · Trimestre ${c.trimestre} · ${c.duree}</div>
        <h1>${c.titre}</h1>
        <p>${c.accroche}</p>
        <div id="pc">${bar(pctChapitre(k))}</div>
      </div></section>
      <div class="wrap">
        <nav class="toc" aria-label="Parties du cours">${c.sections.map((x, i) => `<a href="#${k}" data-go="${x.id}" class="${s.lu.includes(x.id) ? "done" : ""}">${i + 1}. ${x.titre}</a>`).join("")}${c.exercices ? `<a href="#${k}" data-go="exos">Exercices corrigés</a>` : ""}<a href="#${k}" data-go="quiz">Mini-contrôle</a></nav>
        ${c.sections.map((x, i) => `
          <article class="bloc" id="s-${x.id}">
            <h2><span>${i + 1}</span>${x.titre}</h2>
            ${x.html}
            ${x.labo ? laboHTML() : ""}
            <label class="compris"><input type="checkbox" data-lu="${x.id}" ${s.lu.includes(x.id) ? "checked" : ""}> J'ai compris cette partie</label>
          </article>`).join("")}
        ${c.exercices ? `<section id="s-exos">
          <h2 style="margin-top:28px">Exercices corrigés</h2>
          <p class="note">Cherche d'abord sur ton brouillon, puis ouvre la correction pour comparer.</p>
          ${c.exercices.map((x, i) => `<article class="bloc"><h3>Exercice ${i + 1}${x.titre ? " : " + x.titre : ""}</h3>${x.enonce}<details class="demo"><summary>Voir la correction</summary>${x.correction}</details></article>`).join("")}
        </section>` : ""}
        <section id="s-quiz">
          <h2 style="margin-top:28px">Mini-contrôle</h2>
          <p class="note">${c.quiz.length} questions, correction immédiate. Ton meilleur score est gardé${s.quiz != null ? ` (pour l'instant : ${s.quiz}/${c.quiz.length})` : ""}.</p>
          <div id="quiz"></div>
        </section>
      </div>`;
    app.querySelectorAll("[data-go]").forEach(a => a.addEventListener("click", e => {
      e.preventDefault();
      document.getElementById("s-" + a.dataset.go)?.scrollIntoView({ behavior: "smooth" });
    }));
    app.querySelectorAll("[data-lu]").forEach(cb => cb.addEventListener("change", () => {
      const id = cb.dataset.lu;
      s.lu = cb.checked ? [...new Set([...s.lu, id])] : s.lu.filter(x => x !== id);
      sauver();
      app.querySelector(`[data-go="${id}"]`)?.classList.toggle("done", cb.checked);
      document.getElementById("pc").innerHTML = bar(pctChapitre(k));
    }));
    if (document.getElementById("graphe")) labo();
    app.querySelectorAll(".check").forEach(box => box.addEventListener("click", e => {
      const b = e.target.closest("button[data-ok]"); if (!b || b.disabled) return;
      box.querySelectorAll("button").forEach(x => { x.disabled = true; if (x.dataset.ok === "1") x.classList.add("bon"); });
      if (b.dataset.ok !== "1") b.classList.add("faux");
      const r = box.querySelector(".rep"); r.hidden = false;
      r.insertAdjacentHTML("afterbegin", `<b>${b.dataset.ok === "1" ? "Exactement !" : "Pas tout à fait."}</b> `);
    }));
    if (!run || run.cle !== k) run = { cle: k, mode: "quiz", questions: c.quiz.map((_, i) => [k, "quiz", i]), rep: {} };
    questionnaire(document.getElementById("quiz"), () => {
      const n = Object.entries(run.rep).filter(([i, v]) => juste(q(run.questions[i]), v)).length;
      if (s.quiz == null || n > s.quiz) s.quiz = n;
      sauver();
      document.getElementById("pc").innerHTML = bar(pctChapitre(k));
      return { n, total: c.quiz.length };
    });
  }

  function evaluation(m, t) {
    const cle = "eval-" + m.id + "-t" + t;
    crumb.innerHTML = `<a href="#${m.id}">${m.nom}</a>`;
    const ks = chapitresDe(m).filter(k => R.chapitres[k].trimestre === t);
    if (!ks.length) { app.innerHTML = `<div class="wrap"><h1 style="margin-top:30px">Pas encore d'évaluation</h1><p>Aucun chapitre de ce trimestre n'est en ligne pour le moment.</p><a class="btn" href="#${m.id}">Retour</a></div>`; return; }
    if (!run || run.cle !== cle) {
      const paquets = melanger(ks).map(k => melanger([...R.chapitres[k].quiz.map((_, i) => [k, "quiz", i]), ...(R.chapitres[k].banque || []).map((_, i) => [k, "banque", i])]));
      const tire = [];
      for (let r = 0; tire.length < tailleEval(ks.length) && paquets.some(p => p.length > r); r++) paquets.forEach(p => { if (p[r] && tire.length < tailleEval(ks.length)) tire.push(p[r]); });
      run = { cle, mode: "eval", questions: tire, rep: {}, rendu: false };
    }
    const res = P.ev[m.id + "-t" + t];
    app.innerHTML = `
      <section class="hero"><div class="wrap">
        <div class="note" style="color:inherit;opacity:.85">${m.nom} · Évaluation</div>
        <h1>Trimestre ${t}</h1>
        <p>${run.questions.length} questions tirées au hasard dans : ${ks.map(k => R.chapitres[k].titre).join(", ")}. Réponds à tout, puis rends ta copie : la note et le corrigé arrivent à la fin.${res ? ` Ta meilleure note : <mark>${fr(res.note)}/20</mark>.` : ""}</p>
      </div></section>
      <div class="wrap"><div id="quiz"></div></div>`;
    questionnaire(document.getElementById("quiz"), () => {
      const n = Object.entries(run.rep).filter(([i, v]) => juste(q(run.questions[i]), v)).length;
      const note = Math.round((20 * n / run.questions.length) * 10) / 10;
      const k = m.id + "-t" + t;
      if (!P.ev[k] || note > P.ev[k].note) P.ev[k] = { note, date: new Date().toLocaleDateString("fr-FR") };
      sauver();
      return { n, total: run.questions.length, note };
    });
  }

  /* ---------- Moteur de questions (quiz et évaluation) ---------- */
  const q = ([k, liste, i]) => R.chapitres[k][liste][i];
  const juste = (qq, v) => qq.type === "choix" ? Number(v) === qq.bonne : Math.abs(nombre(v) - qq.reponse) < 1e-9;

  function questionnaire(zone, terminer) {
    const ev = run.mode === "eval";
    const corrige = i => !ev || run.rendu;
    const carte = (ref, i) => {
      const qq = q(ref), a = run.rep[i], fait = a !== undefined, voir = fait && corrige(i);
      const ok = fait && juste(qq, a);
      const champ = qq.type === "choix"
        ? `<div class="choix">${qq.choix.map((c, j) => {
            let cl = "";
            if (voir && j === qq.bonne) cl = "bon"; else if (voir && Number(a) === j) cl = "faux"; else if (fait && !voir && Number(a) === j) cl = "bon";
            return `<button type="button" data-q="${i}" data-c="${j}" class="${cl}" ${voir ? "disabled" : ""} aria-pressed="${fait && Number(a) === j}">${c}</button>`;
          }).join("")}</div>`
        : `<form class="saisie" data-q="${i}"><input id="rep-${run.cle}-${i}" inputmode="decimal" autocomplete="off" aria-label="Ta réponse" placeholder="Ta réponse" value="${fait ? String(a).replace(/"/g, "&quot;") : ""}" ${voir ? "disabled" : ""}><button class="btn" ${voir ? "disabled" : ""}>${ev ? "Noter" : "Valider"}</button></form>`;
      const retour = voir ? `<div class="retour ${ok ? "bon" : "faux"}"><b>${ok ? "Bien joué !" : qq.type === "nombre" ? `Pas tout à fait. Réponse attendue : ${fr(qq.reponse)}` : "Raté, mais c'est comme ça qu'on apprend."}</b>${qq.explication}</div>`
                         : fait && ev ? `<div class="note" style="margin-top:8px">Réponse notée.</div>` : "";
      return `<div class="q"><div class="n">Question ${i + 1} sur ${run.questions.length}</div><div class="enonce">${qq.enonce}</div>${champ}${retour}</div>`;
    };
    const dessiner = () => {
      const nb = Object.keys(run.rep).length, total = run.questions.length;
      let fin = "";
      if (ev && !run.rendu) {
        fin = `<div class="row"><button class="btn" id="rendre" ${nb < total ? "disabled" : ""}>Rendre ma copie</button><span class="note">${nb}/${total} réponses</span></div>`;
      } else if (nb === total) {
        const r = terminer();
        fin = `<div class="score" aria-live="polite"><div class="big">${ev ? fr(r.note) + "/20" : r.n + "/" + r.total}</div>
          <p>${r.n === r.total ? "Parfait. Tu maîtrises." : r.n >= r.total * 0.8 ? "Très bien, c'est acquis." : r.n >= r.total * 0.5 ? "C'est en bonne voie : relis les corrections et retente." : "Relis la fiche tranquillement, puis retente : ça va venir."}</p>
          <div class="row" style="justify-content:center"><button class="btn" id="refaire">${ev ? "Nouvelle évaluation" : "Recommencer le quiz"}</button></div></div>`;
      }
      zone.innerHTML = run.questions.map(carte).join("") + fin;
    };
    zone.addEventListener("click", e => {
      const b = e.target.closest("button[data-c]");
      if (b && !b.disabled) { run.rep[b.dataset.q] = Number(b.dataset.c); dessiner(); return; }
      if (e.target.id === "rendre") { run.rendu = true; dessiner(); zone.scrollIntoView({ behavior: "smooth" }); return; }
      if (e.target.id === "refaire") {
        const cle = run.cle; run = null;
        route(); if (!cle.startsWith("eval")) document.getElementById("s-quiz")?.scrollIntoView();
      }
    });
    zone.addEventListener("submit", e => {
      e.preventDefault();
      const f = e.target, v = f.querySelector("input").value;
      if (isNaN(nombre(v))) { f.querySelector("input").setAttribute("aria-invalid", "true"); f.querySelector("input").placeholder = "Écris un nombre, ex. 2,5"; f.querySelector("input").value = ""; return; }
      run.rep[f.dataset.q] = v; dessiner();
    });
    dessiner();
  }

  /* ---------- Labo : la droite qui bouge avec m et p ---------- */
  function laboHTML() {
    return `<div class="labo">
      <svg id="graphe" viewBox="0 0 320 320" role="img" aria-label="Droite représentant f(x) = mx + p"></svg>
      <div>
        <label for="lm">Coefficient directeur m : <span id="vm"></span></label>
        <input type="range" id="lm" min="-3" max="3" step="0.5" value="2">
        <label for="lp">Ordonnée à l'origine p : <span id="vp"></span></label>
        <input type="range" id="lp" min="-5" max="5" step="1" value="1">
        <div class="lecture" id="lecture" aria-live="polite"></div>
      </div></div>`;
  }
  function labo() {
    const svg = document.getElementById("graphe"), lm = document.getElementById("lm"), lp = document.getElementById("lp");
    const u = 20, X = x => 160 + x * u, Y = y => 160 - y * u;
    const css = getComputedStyle(document.documentElement);
    const dessin = () => {
      const m = Number(lm.value), p = Number(lp.value);
      let g = "";
      for (let i = -8; i <= 8; i++) g += `<line x1="${X(i)}" y1="0" x2="${X(i)}" y2="320" stroke="var(--grid)"/><line x1="0" y1="${Y(i)}" x2="320" y2="${Y(i)}" stroke="var(--grid)"/>`;
      g += `<line x1="0" y1="160" x2="320" y2="160" stroke="var(--soft)" stroke-width="1.5"/><line x1="160" y1="0" x2="160" y2="320" stroke="var(--soft)" stroke-width="1.5"/>`;
      g += `<text x="306" y="152" fill="var(--soft)" font-size="13">x</text><text x="166" y="14" fill="var(--soft)" font-size="13">y</text><text x="${X(1) - 3}" y="176" fill="var(--soft)" font-size="11">1</text>`;
      g += `<line x1="${X(-9)}" y1="${Y(m * -9 + p)}" x2="${X(9)}" y2="${Y(m * 9 + p)}" stroke="var(--pen)" stroke-width="4" stroke-linecap="round"/>`;
      g += `<path d="M${X(0)} ${Y(p)} H${X(1)} V${Y(p + m)}" fill="none" stroke="var(--acc)" stroke-width="3" stroke-dasharray="5 4"/>`;
      g += `<text x="${X(0.5) - 4}" y="${Y(p) + (m >= 0 ? 16 : -8)}" fill="var(--acc)" font-size="13" font-weight="700">+1</text>`;
      if (m) g += `<text x="${X(1) + 6}" y="${Y(p + m / 2) + 4}" fill="var(--acc)" font-size="13" font-weight="700">${m > 0 ? "+" : ""}${fr(m)}</text>`;
      g += `<circle cx="${X(0)}" cy="${Y(p)}" r="6" fill="var(--hl)" stroke="var(--ink)" stroke-width="2"/>`;
      g += `<text x="${X(0) - 8}" y="${Y(p) - 10}" text-anchor="end" fill="var(--ink)" font-size="13" font-weight="700">(0 ; ${fr(p)})</text>`;
      svg.innerHTML = g;
      document.getElementById("vm").textContent = fr(m);
      document.getElementById("vp").textContent = fr(p);
      const expr = (m === 0 ? "" : (m === 1 ? "" : m === -1 ? "−" : fr(m)) + "x") + (p === 0 ? (m === 0 ? "0" : "") : (m === 0 ? fr(p) : (p > 0 ? " + " : " − ") + fr(Math.abs(p))));
      const sens = m > 0 ? "croissante (la droite monte)" : m < 0 ? "décroissante (la droite descend)" : "constante (droite horizontale)";
      const zero = m ? ` Elle s'annule en x = ${fr(-p / m)}.` : "";
      document.getElementById("lecture").textContent = `f(x) = ${expr} : fonction ${sens}.${zero}`;
    };
    lm.addEventListener("input", dessin); lp.addEventListener("input", dessin);
    dessin();
  }

  /* ---------- Aiguillage selon l'adresse (#maths, #maths-fonctions-affines, #eval-maths-t1) ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    P = lire(); P.ch = P.ch || {}; P.ev = P.ev || {};
    const m = R.matieres.find(x => x.id === h);
    const ev = h.match(/^eval-(.+)-t([123])$/);
    if (R.chapitres[h]) chapitre(h);
    else if (m) matiere(m);
    else if (ev && R.matieres.find(x => x.id === ev[1])) evaluation(R.matieres.find(x => x.id === ev[1]), Number(ev[2]));
    else accueil();
  }
  addEventListener("hashchange", () => { if (!run || run.cle !== decodeURIComponent(location.hash.slice(1))) run = null; route(); scrollTo(0, 0); });

  document.getElementById("effacer").addEventListener("click", e => {
    const b = e.currentTarget;
    if (b.dataset.sur !== "1") { b.dataset.sur = "1"; b.textContent = "Sûr·e ? Appuie encore pour tout effacer"; return; }
    try { localStorage.removeItem(CLE); } catch (x) {}
    P = { ch: {}, ev: {} }; run = null; b.dataset.sur = ""; b.textContent = "Effacer ma progression"; route();
  });

  const demarrer = d => { if (d && d.run) run = d.run; route(); };
  window.claude?.hot?.ready ? window.claude.hot.ready(demarrer) : demarrer(window.claude?.hot?.data ?? {});
}
