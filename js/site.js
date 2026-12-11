// English is the page's own text; German replaces it on demand (index.html?lang=de).
const DE = {
  brand_sub: "Klinische Forschung und Data Science",
  nav_data: "Warum Daten", nav_trials: "Studien", nav_reg: "Register", nav_about: "Zur Person", nav_contact: "Kontakt",
  h1: "Klinische Forschung, die in der Analyse besteht",
  role: "FMH Orthopädie und Traumatologie und Data Scientist (MAS ZHAW)",
  teams: "Über 300 klinische Forschungsteams mit REDCap unterstützt",
  cta: "Studie besprechen", cta2: "Was ich mache",
  ds_title: "Gleiche Statistik, andere Daten",
  ds_p1: "Dreizehn Datensätze, eine Zusammenfassung. Alle haben auf eine Kommastelle denselben Mittelwert, dieselbe Standardabweichung und dieselbe Korrelation. Trotzdem ist der eine ein Dinosaurier, der nächste ein Stern, ein anderer eine Schar paralleler Linien.",
  ds_p2: "Eine Tabelle mit Mittelwert, Median und Standardabweichung verbirgt genau das. Vor jedem Test schaue ich mir die Verteilung an: die Rohdaten, Ausreisser, Häufungen und fehlende Werte. Davon hängt ab, welche Analyse zu den Daten passt.",
  ds_desc: "Animiertes Streudiagramm, das zwischen dreizehn Formen wechselt, darunter ein Dinosaurier, ein Stern, ein Kreis und parallele Linien, während die Kennzahlen gleich bleiben.",
  ds_set: "Datensatz",
  st_cap: "Kennzahlen des gezeigten Datensatzes",
  st_mx: "Mittelwert x", st_my: "Mittelwert y",
  st_sx: "Standardabweichung x", st_sy: "Standardabweichung y",
  st_r: "Korrelation", st_medx: "Median x", st_medy: "Median y",
  ds_side: "Nur die Mediane bewegen sich. Trotzdem zeigt keine einzelne Zahl die Form.",
  ds_credit: "Daten: Datasaurus Dozen von Justin Matejka und George Fitzmaurice (2017), nach dem Datasaurus von Alberto Cairo.",
  cx_title: "Gleiche Zahl, andere Bedeutung",
  cx_lead: "Ein und dasselbe Resultat in vier verschiedenen Settings. Was es bedeutet, hängt davon ab, woher es kommt.",
  cx_res_t: "Das Resultat",
  cx_res: "Die behandelte Gruppe erreicht nach einem Jahr 12&nbsp;Punkte mehr in einem Funktionsscore als die Kontrollgruppe, 95%-Konfidenzintervall 4 bis 20&nbsp;Punkte.",
  t_drug: "Medizinische Studie", t_surg: "Chirurgische Studie", t_pros: "Prospektive klinische Studie", t_retro: "Qualitätsmessung/Retrospektive Analyse",
  fh_aspect: "Aspekt", fh_setting: "In diesem Setting",
  f_alloc: "Design: Zuteilung und Verblindung", f_risk: "Risiken und Verzerrungen (Bias)", f_read: "Interpretation des Resultats",
  d_alloc: "Randomisiert und doppelblind gegen Placebo. Weder die Behandelten noch das Behandlungsteam noch die Auswertenden wissen, wer was erhält.",
  d_risk: "Schlechte Therapietreue, Studienabbrüche und Nebenwirkungen, die die Zuteilung verraten.",
  d_read: "Nahe am Effekt des Medikaments selbst, sofern die Therapietreue gut war und fehlende Daten richtig behandelt wurden.",
  s_alloc: "Randomisiert, aber das Operationsteam weiss immer, welche Operation durchgeführt wurde. Behandelte und Auswertende zu verblinden ist oft unmöglich, Scheinoperationen sind selten.",
  s_risk: "Die Resultate hängen von Können und Lernkurve ab und häufen sich nach Operationsteam und Zentrum. Manche wechseln den Studienarm.",
  s_read: "Der Effekt dieser Operation in diesen Händen. Die Analyse muss die Häufung berücksichtigen, und die Übertragung auf andere Zentren braucht Vorsicht.",
  p_alloc: "Die Patientinnen und Patienten werden vor der Behandlung eingeschlossen und nach Protokoll verfolgt, oft ohne Randomisierung. Die Gruppen entstehen durch den klinischen Entscheid und können sich deshalb von Anfang an unterscheiden.",
  p_risk: "Selektion beim Einschluss, Verluste in der Nachkontrolle und Confounding, das kein Protokoll beseitigt.",
  p_read: "Endpunkte, Definitionen und Nachkontrollen sind im Voraus festgelegt, deshalb sind die Daten vollständiger als bei einer retrospektiven Analyse. Ohne Randomisierung bleibt es ein Zusammenhang, der eine Adjustierung für Confounder braucht.",
  r_alloc: "Keine Randomisierung. Die Behandelnden wählten die Therapie aus Gründen, die auch das Ergebnis beeinflussen, bekannt als Confounding by Indication.",
  r_risk: "Daten, die für die Behandlung erhoben wurden, nicht für die Forschung: fehlende Werte, wechselnde Definitionen und eine Auswahl, wer nachkontrolliert wurde.",
  r_read: "Ein Zusammenhang, kein Beweis für einen Effekt. Vor jeder kausalen Deutung braucht es eine Adjustierung für Confounder und Sensitivitätsanalysen.",
  cx_note: "Deshalb plane ich Design, Fallzahl und Datenbank von Anfang an für das jeweilige Setting und passe sie nicht erst nachträglich an.",
  tr_title: "Klinische Studien mit REDCap",
  tr_lead: "Alle gängigen Studiendesigns, monozentrisch oder multizentrisch, vom Protokoll bis zur finalen Analyse. REDCap ist eine sichere Webplattform für Forschungsdaten, die an Universitäten und Spitälern weit verbreitet ist.",
  tr1_t: "Power und Fallzahl", tr1_p: "Fallzahl für den primären Endpunkt mit realistischen Annahmen zu Effekt, Varianz und Ausfällen, für Überlegenheits-, Nichtunterlegenheits- und Äquivalenzdesigns.",
  tr2_t: "Randomisierung", tr2_p: "Schemata mit Blöcken variabler Grösse und Stratifizierung nach Zentrum oder Risikofaktoren, eingerichtet im Randomisierungsmodul von REDCap, mit verdeckter Zuteilung für das Studienteam.",
  tr3_t: "Datenbank und Prüfbögen", tr3_p: "Formulare für den Ablauf auf der Station und in der Sprechstunde: longitudinale Visiten, wiederholbare Instrumente, Patientenfragebögen und Validierung bei der Eingabe.",
  tr4_t: "Monitoring", tr4_p: "Datenqualitätsregeln, Vollständigkeitsberichte und Audit Trail als Grundlage für ein risikobasiertes Monitoring. Probleme zeigen sich während der Rekrutierung, nicht erst am Schluss.",
  tr5_t: "Qualitätssicherung und Queries", tr5_p: "Query-Abläufe zwischen Monitoring und Studienzentren mit dokumentierten Antworten und klaren Zuständigkeiten, damit jede Korrektur nachvollziehbar bleibt.",
  tr6_t: "Zwischen- und Schlussanalyse", tr6_p: "Statistischer Analyseplan, Zwischenanalysen mit vorab festgelegten Regeln und die Schlussanalyse in R oder Python, reproduzierbar ab dem Rohexport.",
  tr10_t: "Überlebenszeitanalyse", tr10_p: "Endpunkte mit Zeit bis zum Ereignis wie Überleben, Implantatstandzeit oder Rezidiv: Kaplan-Meier-Schätzer, Cox-Regression und konkurrierende Risiken, mit korrekter Behandlung zensierter Daten.",
  tr7_t: "Multizentrische Studien", tr7_p: "Data Access Groups pro Zentrum, Rollen und Rechte, Berichte pro Standort und nach Zentrum stratifizierte Randomisierung.",
  tr11_t: "Konzeption und Aufbau von Registern", tr11_p: "Vom Kerndatensatz und den Outcome-Definitionen bis zur laufenden Datenbank: Dokumentation, die in den klinischen Alltag passt, Patientenfragebögen, Datenqualitätsprüfungen und regelmässige Berichte für die Klinik.",
  tr8_t: "Unterstützung für IT und Administration", tr8_p: "Hilfe für Ihr IT-Team bei der Integration von REDCap in klinische Systeme und für Ihre REDCap-Administration bei Fragen zu Compliance, Einstellungen und Funktionen. Diese Fragen stellen sich in fast jedem Projekt, und die Erfahrung, sie zu beantworten, entsteht nur im täglichen Betrieb von REDCap.",
  tr9_t: "REDCap-Schulungen", tr9_p: "Einzelunterricht, regelmässige Kurse für Einsteigende, Fortgeschrittene und Administrierende oder eine einmalige Instruktion für Ihr Team. Meist online, auf Wunsch auch vor Ort.",
  rg_title: "Register und Value-based Healthcare",
  rg_p1: "Ich habe Register und Qualitätsmanagementprojekte für Value-based Healthcare in mehreren medizinischen und chirurgischen Fachgebieten aufgebaut. Das erste war ein Frakturregister für die Traumatologie am Universitätsspital Basel. Es funktionierte, weil das Chirurgieteam einen Fall zwischen zwei Operationen erfassen konnte.",
  rg_p2: "Im Zentrum dieser Arbeit stehen die von Patientinnen und Patienten berichteten Ergebnisse. Sie zeigen, ob eine Behandlung verbessert, was für sie zählt, und machen Resultate über die Zeit vergleichbar.",
  rg_p3: "Die Teams, die ich unterstützt habe, arbeiten in Kardiologie, Endokrinologie, Innerer Medizin, Nephrologie, Infektiologie, Dermatologie, Viszeralchirurgie, Orthopädie und Traumatologie und vielen weiteren Fächern. Jedes hat eigene Patienten, Abläufe und Richtlinien, und jedes braucht seine eigene Datenbank.",
  ab_title: "Zur Person",
  ab_p1: "Ich bin Facharzt für Orthopädische Chirurgie und Traumatologie und Data Scientist. Acht Jahre lang habe ich REDCap am Universitätsspital Basel als Systemadministrator und Lead Data Scientist betreut, ab 2023 als Leiter der REDCap Services im Qualitätsmanagement und Value-based Healthcare. In dieser Zeit habe ich über 300 klinische Forschungsteams unterstützt.",
  ab_p2: "Seit 2025 berate ich Forschungsteams und Spitäler selbständig. Ich bin Mitglied des wissenschaftlichen Teams der Klinik für Urologie am Universitätsspital Basel und führe eine orthopädische Sprechstunde in Binningen, <a href=\"https://mb-orthopaedie.ch\">mb-orthopaedie.ch</a>.",
  cv1: "Facharzt FMH für Orthopädische Chirurgie und Traumatologie des Bewegungsapparates",
  cv2: "Master of Advanced Studies in Data Science, ZHAW",
  cv7: "Mitglied des wissenschaftlichen Teams, Klinik für Urologie, Universitätsspital Basel",
  cv3: "Leiter REDCap Services und Data Scientist, Qualitätsmanagement und Value-based Healthcare, Universitätsspital Basel, 2023 bis 2025",
  cv4: "REDCap Systemadministrator und Lead Data Scientist, Universitätsspital Basel, 2017 bis 2025",
  cv5: "Mitglied des Steering Boards, Data Governance Board, Universitätsspital Basel, 2022 bis 2025",
  cv6: "Programmierung in R, Python und SQL",
  ct_title: "Kontakt",
  ct1_t: "Beratung", ct1_p: "Für eine konkrete Frage oder eine erste Einschätzung einer Studie, in jedem Fachgebiet.", ct1_b: "Beratung anfragen",
  ct2_t: "Zusammenarbeit", ct2_p: "Für die laufende Unterstützung einer Klinik oder Forschungsgruppe, vor Ort oder aus der Ferne.", ct2_b: "Offerte anfragen",
  f_role: "Klinische Forschung und Data Science",
  f_lang: "Deutsch, Englisch",
  ft_legal: "Impressum", ft_privacy: "Datenschutz"
};
const UI = { en: { play: "Play", pause: "Pause" }, de: { play: "Abspielen", pause: "Anhalten" } };
let lang = "en";

/* ---------- language ---------- */
const i18nEls = document.querySelectorAll("[data-i18n]");
const original = {};
i18nEls.forEach(el => { original[el.dataset.i18n] = el.innerHTML; });

function setLang(next) {
  lang = next === "de" ? "de" : "en";
  document.documentElement.lang = lang;
  i18nEls.forEach(el => {
    const k = el.dataset.i18n;
    el.innerHTML = (lang === "de" && DE[k]) || original[k];
  });
  const b = document.getElementById("langBtn");
  b.textContent = lang === "de" ? "EN" : "DE";
  b.lang = lang === "de" ? "en" : "de";
  b.setAttribute("aria-label", lang === "de" ? "English" : "Deutsch");
  saurus.label();
  saurus.stats();
  try {
    const url = new URL(location.href);
    if (lang === "de") url.searchParams.set("lang", "de"); else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  } catch (e) { /* file:// pages may refuse */ }
}

/* ---------- setting tabs ---------- */
const tabs = document.querySelectorAll('[role="tab"]');
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
}));

/* ---------- datasaurus ---------- */
const saurus = (function () {
  const ORDER = ["dino", "star", "h_lines", "circle", "x_shape", "bullseye", "high_lines",
                 "dots", "slant_up", "v_lines", "wide_lines", "slant_down", "away"];
  const sets = ORDER.map(name => {
    const a = DOZEN[name], pts = [];
    for (let i = 0; i < a.length; i += 2) pts.push([a[i], a[i + 1]]);
    return pts;
  });
  const N = sets[0].length;
  const svgNS = "http://www.w3.org/2000/svg";
  const g = document.getElementById("pts");
  const dots = [];
  let cur = sets[0].map(p => p.slice());
  for (let i = 0; i < N; i++) {
    const c = document.createElementNS(svgNS, "circle");
    c.setAttribute("r", "1.05");
    g.appendChild(c);
    dots.push(c);
  }
  const H = 104;
  function draw(P) {
    for (let i = 0; i < N; i++) {
      dots[i].setAttribute("cx", P[i][0].toFixed(2));
      dots[i].setAttribute("cy", (H - P[i][1]).toFixed(2));
    }
  }

  // minimum-cost matching (Hungarian method) so every point travels a short way
  function match(from, to) {
    const n = from.length, INF = 1e18;
    const u = new Float64Array(n + 1), v = new Float64Array(n + 1);
    const p = new Int32Array(n + 1), way = new Int32Array(n + 1);
    const cost = (i, j) => { const dx = from[i][0] - to[j][0], dy = from[i][1] - to[j][1]; return dx * dx + dy * dy; };
    for (let i = 1; i <= n; i++) {
      p[0] = i; let j0 = 0;
      const minv = new Float64Array(n + 1).fill(INF), used = new Uint8Array(n + 1);
      do {
        used[j0] = 1; const i0 = p[j0]; let delta = INF, j1 = 0;
        for (let j = 1; j <= n; j++) if (!used[j]) {
          const c = cost(i0 - 1, j - 1) - u[i0] - v[j];
          if (c < minv[j]) { minv[j] = c; way[j] = j0; }
          if (minv[j] < delta) { delta = minv[j]; j1 = j; }
        }
        for (let j = 0; j <= n; j++) {
          if (used[j]) { u[p[j]] += delta; v[j] -= delta; } else minv[j] -= delta;
        }
        j0 = j1;
      } while (p[j0] !== 0);
      do { const j1 = way[j0]; p[j0] = p[j1]; j0 = j1; } while (j0);
    }
    const target = new Array(n);
    for (let j = 1; j <= n; j++) target[p[j] - 1] = to[j - 1];
    return target;
  }

  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  const sd = a => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)); };
  const median = a => { const b = a.slice().sort((x, y) => x - y), h = b.length >> 1; return b.length % 2 ? b[h] : (b[h - 1] + b[h]) / 2; };
  const STATS = sets.map(P => {
    const x = P.map(p => p[0]), y = P.map(p => p[1]);
    const mx = mean(x), my = mean(y), sx = sd(x), sy = sd(y);
    const r = x.reduce((s, xi, i) => s + (xi - mx) * (y[i] - my), 0) / ((x.length - 1) * sx * sy);
    return { mx, my, sx, sy, r, medx: median(x), medy: median(y) };
  });

  let moving = false;
  let idx = 0, playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches, timer = null;
  const btn = document.getElementById("playBtn");
  const fmt = (v, d) => {
    let s = v.toFixed(d);
    if (s.startsWith("-")) s = "−" + s.slice(1);   // minus sign, not a dash
    return lang === "de" ? s.replace(".", ",") : s;
  };
  function stats() {
    const s = STATS[idx];
    for (const k of ["mx", "my", "sx", "sy"]) document.getElementById(k).textContent = fmt(s[k], 1);
    document.getElementById("r").textContent = fmt(s.r, 1);
    document.getElementById("medx").textContent = fmt(s.medx, 1);
    document.getElementById("medy").textContent = fmt(s.medy, 1);
    document.getElementById("setNo").textContent = idx + 1;
  }
  // pause on each shape: longer on phones, shorter on wide screens (layout breakpoint 820px)
  const pause = () => window.matchMedia("(max-width: 820px)").matches ? 850 : 700;
  function label() { btn.textContent = playing ? UI[lang].pause : UI[lang].play; }

  function go(next) {
    const from = cur, to = match(cur, sets[next]);
    const t0 = performance.now(), D = 200;
    moving = true;
    function frame(t) {
      const k = Math.min(1, (t - t0) / D), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      const P = from.map((p, i) => [p[0] + (to[i][0] - p[0]) * e, p[1] + (to[i][1] - p[1]) * e]);
      draw(P);
      if (k < 1) requestAnimationFrame(frame);
      else { cur = to; moving = false; idx = next; stats(); if (playing) timer = setTimeout(() => go((idx + 1) % sets.length), pause()); }
    }
    requestAnimationFrame(frame);
  }

  btn.addEventListener("click", () => {
    playing = !playing;
    label();
    clearTimeout(timer);
    if (playing && !moving) go((idx + 1) % sets.length);
  });

  draw(cur);
  stats();
  label();
  // start only when the figure is visible, so the first shape is seen
  const fig = document.getElementById("saurus");
  if (playing && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => {
      if (es[0].isIntersecting) { io.disconnect(); timer = setTimeout(() => go(1), 200); }
    }, { threshold: .4 });
    io.observe(fig);
  } else if (playing) timer = setTimeout(() => go(1), 200);
  return { label, stats };
})();

document.getElementById("langBtn").addEventListener("click", () => setLang(lang === "de" ? "en" : "de"));
if (new URLSearchParams(location.search).get("lang") === "de") setLang("de");
