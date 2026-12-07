(() => {
"use strict";

/* ---------- Daten ---------- */
const DECKS = {
  fisi1: { name: "Konzeption & Administration von IT-Systemen", short: "Teil 1 · IT-Systeme", color: "var(--d1)" },
  fisi2: { name: "Analyse & Entwicklung von Netzwerken", short: "Teil 2 · Netzwerke", color: "var(--d2)" },
  wiso:  { name: "Wirtschafts- und Sozialkunde", short: "WiSo", color: "var(--d3)" },
};
// Aktualität: je neuer die Prüfung, desto höher
const RECENCY = { W26: 13, S26: 12, W25: 11, S25: 10, W24: 9, S24: 8, W23: 7, S23: 6, W22: 5, S22: 4, W21: 3, Basis: 5 };
const HOT = new Set(["W26"]);
const RECENT = new Set(["S24", "W24", "S25", "W25", "S26", "W26"]);
const DEFAULT_EXAM = "2027-04-28";

const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }

const CARDS = (window.CARDS || []).map(([deck, topic, src, q, a, wrong = [], opt = ""]) => {
  const srcs = src.split(",").map(s => s.trim()).filter(Boolean);
  return { id: deck + "-" + hash(q), deck, topic, srcs, q, a, wrong, opt: opt || a, qh: esc(q), ah: /^(SELECT|ip |ip\.|\(zahl|FF:)/.test(a) ? `<code>${esc(a)}</code>` : esc(a),
    rec: Math.max(...srcs.map(s => RECENCY[s] || 1)), recent: srcs.some(s => RECENT.has(s)) };
});
const MC = (window.WISO_MC || []).map(x => ({ ...x, id: "mc-" + hash(x.q) }));
const CALC = window.CALC || [];

/* ---------- Speicher ---------- */
const KEY = "fisi-ap2-v1";
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(KEY + ":" + k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(KEY + ":" + k, JSON.stringify(v)); } catch {} },
};
let progress = store.get("progress", {});
let prefs = { decks: ["fisi1", "fisi2", "wiso"], recent: false, topicsOff: [], goal: 30, exam: DEFAULT_EXAM, calcTopic: "", newPerRound: 20, cardMode: "mc", ...store.get("prefs", {}) };
let days = store.get("days", {});      // "YYYY-MM-DD" -> Anzahl bearbeiteter Karten/Aufgaben
let calcStats = store.get("calc", {}); // Thema -> {ok, n}
let mcStats = store.get("mc", {});     // id -> {ok, n}
const saveP = () => store.set("progress", progress);
const saveF = () => store.set("prefs", prefs);

/* ---------- Tage, Ziel, Serie ---------- */
const DAY = 864e5;
const dkey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
function tick() { const k = dkey(); days[k] = (days[k] || 0) + 1; store.set("days", days); }
function streak() {
  let n = 0, t = Date.now();
  if ((days[dkey(t)] || 0) < prefs.goal) t -= DAY; // heute zählt erst, wenn das Ziel erreicht ist
  while ((days[dkey(t)] || 0) >= prefs.goal) { n++; t -= DAY; }
  return n;
}

/* ---------- Spaced Repetition (Leitner) ---------- */
const INTERVALS = [0, 1, 3, 7, 16, 35, 80];
const MASTER_BOX = 4;
const startOfDay = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
function nextBox(box, r) {
  if (r === 1) return 0;
  if (r === 2) return Math.max(1, box);
  if (r === 3) return Math.min(Math.max(box + 1, 2), INTERVALS.length - 1);
  return Math.min(Math.max(box + 2, 3), INTERVALS.length - 1);
}
const fmtInt = d => d < 1 ? "heute" : d === 1 ? "1 Tag" : d < 30 ? d + " Tage" : Math.round(d / 30) + " Mon.";
const isDue = p => p && p.due <= startOfDay(Date.now()) + DAY - 1;

/* ---------- Auswahl ---------- */
function topicsFor(decks) {
  const m = new Map();
  CARDS.filter(c => decks.includes(c.deck)).forEach(c => m.set(c.deck + "|" + c.topic, (m.get(c.deck + "|" + c.topic) || 0) + 1));
  return [...m.entries()];
}
const selection = () => CARDS.filter(c => prefs.decks.includes(c.deck) && !prefs.topicsOff.includes(c.deck + "|" + c.topic) && (!prefs.recent || c.recent));

/* ---------- DOM ---------- */
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const srcBadges = srcs => srcs.map(s => `<span class="src${HOT.has(s) ? " hot" : ""}" title="${s === "Basis" ? "Grundlagenwissen" : "Thema kam in dieser Prüfung vor"}">${HOT.has(s) ? "NEU " + s : s}</span>`).join("");
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

let current = "home";
function show(view) {
  current = view;
  document.querySelectorAll(".view").forEach(v => v.hidden = v.id !== "view-" + view);
  document.querySelectorAll(".navbtn").forEach(b => b.classList.toggle("on", b.dataset.view === view));
  ({ home: renderHome, browse: renderBrowse, stats: renderStats, settings: renderSettings })[view]?.();
  window.scrollTo(0, 0);
}

/* ---------- Startseite ---------- */
function deckCounts(deck) {
  const cs = CARDS.filter(c => c.deck === deck);
  let n = 0, l = 0, m = 0, due = 0;
  cs.forEach(c => { const p = progress[c.id]; if (!p) n++; else { if (p.box >= MASTER_BOX) m++; else l++; if (isDue(p)) due++; } });
  return { total: cs.length, n, l, m, due };
}
function renderCountdown() {
  const box = $("#countdown");
  const ex = new Date(prefs.exam + "T08:00:00");
  if (isNaN(ex)) { box.hidden = true; return; }
  const diff = Math.ceil((startOfDay(ex) - startOfDay(Date.now())) / DAY);
  const date = ex.toLocaleDateString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" });
  box.hidden = false;
  box.innerHTML = diff > 0
    ? `<b>${diff}</b> <span>${diff === 1 ? "Tag" : "Tage"} bis zur schriftlichen AP2 · ${date}<small>${Math.floor(diff / 7)} Wochen · bei ${prefs.goal} pro Tag noch ${diff * prefs.goal} Wiederholungen</small></span>`
    : diff === 0 ? `<b>Heute</b> <span>ist Prüfungstag – viel Erfolg! 🍀</span>`
    : `<span>Prüfungstermin vorbei. Neues Datum unter „Fortschritt“ eintragen.</span>`;
}
function renderHome() {
  renderCountdown();
  let ms = 0;
  CARDS.forEach(c => { const p = progress[c.id]; if (p && p.box >= MASTER_BOX) ms++; });
  const sel = selection(), due = sel.filter(c => isDue(progress[c.id])).length, fresh = sel.filter(c => !progress[c.id]).length;
  $("#learnSub").textContent = !sel.length ? "Keine Karten ausgewählt – unten anpassen"
    : due ? `${due} fällig · ${Math.min(fresh, prefs.newPerRound)} neue dazu` : fresh ? `${Math.min(fresh, prefs.newPerRound)} neue Karten – neueste Prüfungen zuerst` : "Alles erledigt für heute ✓";
  const decksTxt = prefs.decks.length === 3 ? "Alle Bereiche" : prefs.decks.map(d => DECKS[d].short).join(", ") || "Kein Bereich";
  const offN = topicsFor(prefs.decks).filter(([k]) => prefs.topicsOff.includes(k)).length;
  $("#selSummary").textContent = `${decksTxt} · ${offN ? offN + " Themen ausgeblendet" : "alle Themen"}${prefs.recent ? " · nur ab 2024" : ""} · ${sel.length} Karten`;
  const today = days[dkey()] || 0, st = streak();
  $("#todayCount").textContent = today;
  $("#todayGoal").textContent = today >= prefs.goal ? "Ziel erreicht ✓" : `von ${prefs.goal}`;
  $("#todayBar").style.width = Math.min(today / prefs.goal * 100, 100) + "%";
  $(".today .goal").classList.toggle("met", today >= prefs.goal);
  $("#streak").textContent = st; $("#streakLbl").textContent = st === 1 ? "Tag" : "Tage";
  $("#masteredCount").textContent = ms; $("#cardCount").textContent = "von " + CARDS.length;

  const box = $("#decks"); box.innerHTML = "";
  Object.entries(DECKS).forEach(([k, d]) => {
    const s = deckCounts(k), on = prefs.decks.includes(k);
    const b = el("button", "deck" + (on ? " on" : ""));
    b.setAttribute("aria-pressed", on);
    b.innerHTML = `<span class="dot" style="background:${d.color}"></span>
      <span class="t"><b>${d.name}</b><small>${s.total} Karten · ${s.due} fällig · ${s.m} gefestigt</small>
      <span class="bar"><i style="width:${s.m / s.total * 100}%;background:var(--good)"></i><i style="width:${s.l / s.total * 100}%;background:var(--hard)"></i></span></span>
      <span class="check">✓</span>`;
    b.onclick = () => { prefs.decks = on ? prefs.decks.filter(x => x !== k) : [...prefs.decks, k]; saveF(); renderHome(); };
    box.appendChild(b);
  });
  $("#optRecent").checked = prefs.recent;
  const tb = $("#topics"); tb.innerHTML = "";
  topicsFor(prefs.decks).forEach(([key, n]) => {
    const on = !prefs.topicsOff.includes(key);
    const ch = el("button", "chip" + (on ? " on" : ""), `${esc(key.split("|")[1])}<small>${n}</small>`);
    ch.onclick = () => { prefs.topicsOff = on ? [...prefs.topicsOff, key] : prefs.topicsOff.filter(x => x !== key); saveF(); renderHome(); };
    tb.appendChild(ch);
  });
  $("#startLearn").disabled = $("#startExam").disabled = sel.length === 0;
}

/* ---------- Karteikarten ---------- */
let queue = [], pos = 0, sessionTotal = 0, mode = "learn", revealed = false, doneCount = 0, firstRight = 0, answered = 0, mcResult = 0;
const triedWrong = new Set();
function buildLearnQueue(limitNew = 20) {
  const sel = selection();
  const due = sel.filter(c => isDue(progress[c.id])).sort((a, b) => progress[a.id].due - progress[b.id].due || b.rec - a.rec);
  const fresh = sel.filter(c => !progress[c.id]).sort((a, b) => b.rec - a.rec || Math.random() - .5).slice(0, limitNew);
  const out = []; let i = 0, j = 0;
  while (i < due.length || j < fresh.length) {
    if (i < due.length) out.push(due[i++]);
    if (i < due.length) out.push(due[i++]);
    if (j < fresh.length) out.push(fresh[j++]);
  }
  return out;
}
function startSession(m) {
  mode = m;
  queue = m === "learn" ? buildLearnQueue(prefs.newPerRound)
    : selection().map(c => ({ c, k: Math.random() * (1 + c.rec / 6) })).sort((a, b) => b.k - a.k).slice(0, 20).map(x => x.c);
  pos = 0; doneCount = 0; firstRight = 0; triedWrong.clear(); sessionTotal = queue.length;
  show("study");
  $("#doneBox").hidden = true; $("#card").hidden = false;
  if (!queue.length) return finish(true);
  renderCard();
}
function renderCard() {
  const c = queue[pos]; revealed = false;
  $("#cDeck").textContent = DECKS[c.deck].short;
  $("#cDeck").style.background = `color-mix(in srgb, ${DECKS[c.deck].color} 22%, transparent)`;
  $("#cTopic").textContent = c.topic;
  $("#cSrc").innerHTML = srcBadges(c.srcs);
  $("#cQ").innerHTML = c.qh; $("#cA").innerHTML = c.ah; $("#cA").hidden = true;
  $("#rateBar").hidden = true; $("#rateHint").hidden = true; $("#mcBar").hidden = true;
  const mc = prefs.cardMode === "mc" && c.wrong.length === 3;
  $("#revealBtn").hidden = mc; $("#choices").hidden = !mc; $("#choices").innerHTML = "";
  answered = 0;
  if (mc) {
    shuffle([[c.opt, true], ...c.wrong.map(w => [w, false])]).forEach(([txt, ok], i) => {
      const b = el("button", "choice", `<span class="key">${"ABCD"[i]}</span><span>${esc(txt)}</span>`);
      b.dataset.ok = ok ? "1" : ""; b.type = "button";
      b.onclick = () => choose(b);
      $("#choices").appendChild(b);
    });
  }
  const p = progress[c.id] || { box: 0 };
  [2, 3, 4].forEach(r => $("#i" + r).textContent = fmtInt(INTERVALS[nextBox(p.box, r)]));
  $("#progFill").style.width = (doneCount / Math.max(sessionTotal, 1) * 100) + "%";
  $("#progText").textContent = `${doneCount} / ${sessionTotal}`;
  $("#card").focus({ preventScroll: true });
}
function choose(btn) {
  if (answered) return;
  const c = queue[pos], ok = btn.dataset.ok === "1";
  answered = 1; mcResult = ok ? 3 : 1; revealed = true;
  $("#choices").querySelectorAll(".choice").forEach(b => {
    b.disabled = true;
    if (b.dataset.ok) b.classList.add("right"); else if (b === btn) b.classList.add("wrong"); else b.classList.add("dim");
  });
  if (ok && !triedWrong.has(c.id)) firstRight++;
  if (!ok) triedWrong.add(c.id);
  $("#cA").hidden = c.opt === c.a; // ausführliche Antwort nur, wenn die Auswahl eine Kurzfassung war
  $("#mcBar").hidden = false; $("#guessBtn").hidden = !ok;
  $("#mcMsg").textContent = ok ? "Richtig!" : "Leider falsch.";
  $("#mcMsg").className = ok ? "ok" : "bad";
  $("#mcNext").focus({ preventScroll: true });
}
function mcContinue(guessed) { if (!answered) return; rate(guessed ? 2 : mcResult); }
function reveal() {
  if (revealed) return; revealed = true; $("#cA").hidden = false; $("#revealBtn").hidden = true; $("#rateBar").hidden = false;
  $("#rateHint").hidden = Object.keys(progress).length >= 15;
}
function rate(r) {
  if (!revealed) return;
  const c = queue[pos], p = progress[c.id] || { box: 0, seen: 0, lapses: 0 };
  p.box = nextBox(p.box, r); p.seen = (p.seen || 0) + 1; if (r === 1) p.lapses = (p.lapses || 0) + 1;
  p.due = startOfDay(Date.now()) + INTERVALS[p.box] * DAY; p.last = Date.now();
  progress[c.id] = p; saveP(); tick();
  if (r === 1) queue.splice(Math.min(pos + 4, queue.length), 0, c); else doneCount++;
  pos++;
  if (pos >= queue.length) return finish();
  renderCard();
}
function finish(empty) {
  $("#card").hidden = true; $("#rateBar").hidden = true; $("#rateHint").hidden = true; $("#doneBox").hidden = false;
  $("#progFill").style.width = "100%"; $("#progText").textContent = `${doneCount} / ${sessionTotal}`;
  const today = days[dkey()] || 0;
  $("#doneText").textContent = empty
    ? "Für deine Auswahl ist gerade nichts fällig. Wähle unter „Karteikarten-Auswahl“ weitere Bereiche oder nutze Zufallsrunde, Rechentrainer oder WiSo-Test."
    : `${doneCount} Karten bearbeitet${prefs.cardMode === "mc" ? `, ${firstRight} davon beim ersten Versuch richtig` : ""}. Heute insgesamt ${today}${today >= prefs.goal ? " – Tagesziel erreicht!" : ` von ${prefs.goal}`}.`;
}

/* ---------- Rechentrainer ---------- */
let calcCur = null, calcDone = false, calcSession = { ok: 0, n: 0 };
const norm = s => String(s).trim().toLowerCase().replace(/\s+/g, "");
function parseNum(s) {
  s = String(s).trim().replace(/\s|€|%|ms|s$/g, "");
  if (!s) return NaN;
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");          // 1.234,56
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");         // 1.234.567
  return Number(s);
}
function checkField(f, v) {
  if (f.t === "num") { const n = parseNum(v); return !isNaN(n) && Math.abs(n - f.a) <= (f.tol ?? 0) + 1e-9; }
  if (f.t === "ip") return norm(v).replace(/^\//, "") === norm(f.a);
  return norm(v).replace(/^0x/, "") === norm(f.a);
}
function renderCalcTopics() {
  const sel = $("#calcTopics");
  sel.innerHTML = ["", ...window.CALC_TOPICS].map(t => { const s = calcStats[t]; return `<option value="${esc(t)}"${prefs.calcTopic === t ? " selected" : ""}>${t ? esc(t) + (s ? ` (${s.ok}/${s.n})` : "") : "Gemischt – alle Themen"}</option>`; }).join("");
}
function nextCalc() {
  let pool = prefs.calcTopic ? CALC.filter(g => g.topic === prefs.calcTopic) : CALC;
  if (!pool.length) { prefs.calcTopic = ""; pool = CALC; }
  const g = pool[Math.floor(Math.random() * pool.length)];
  calcCur = { g, ...g.gen() }; calcDone = false;
  $("#calcTag").textContent = `${DECKS[g.deck].short} · ${g.topic}`;
  $("#calcTag").style.background = `color-mix(in srgb, ${DECKS[g.deck].color} 22%, transparent)`;
  $("#calcQ").innerHTML = calcCur.q;
  const form = $("#calcForm"); form.innerHTML = "";
  calcCur.f.forEach((f, i) => {
    const lab = el("label", "field");
    lab.innerHTML = `<span>${esc(f.l)}</span><input name="f${i}" inputmode="${f.t === "num" ? "decimal" : f.t === "ip" ? "decimal" : "text"}" autocapitalize="off" spellcheck="false"><em></em>`;
    form.appendChild(lab);
  });
  $("#calcSol").hidden = true; $("#calcSol").innerHTML = "";
  $("#calcCheck").hidden = false; $("#calcShow").hidden = false; $("#calcNext").hidden = true;
  $("#calcScore").textContent = calcSession.n ? `${calcSession.ok} / ${calcSession.n} richtig` : "";
  form.querySelector("input")?.focus({ preventScroll: true });
}
function finishCalc(showOnly) {
  if (calcDone) return; calcDone = true;
  const inputs = [...$("#calcForm").querySelectorAll("input")];
  let all = true;
  calcCur.f.forEach((f, i) => {
    const inp = inputs[i], ok = !showOnly && checkField(f, inp.value);
    all = all && ok;
    inp.closest(".field").classList.add(ok ? "ok" : "bad");
    inp.nextElementSibling.textContent = ok ? "✓" : "→ " + (f.t === "num" ? Number(f.a).toLocaleString("de-DE", { maximumFractionDigits: 6 }) : f.a);
    inp.readOnly = true;
  });
  const t = calcCur.g.topic, s = calcStats[t] || { ok: 0, n: 0 };
  s.n++; if (all) s.ok++; calcStats[t] = s; store.set("calc", calcStats);
  calcSession.n++; if (all) calcSession.ok++;
  tick();
  $("#calcSol").innerHTML = `<b>${all ? "Richtig! ✓" : showOnly ? "Lösungsweg" : "Nicht ganz – so geht's:"}</b><br>${calcCur.s}`;
  $("#calcSol").hidden = false;
  $("#calcCheck").hidden = true; $("#calcShow").hidden = true; $("#calcNext").hidden = false;
  $("#calcScore").textContent = `${calcSession.ok} / ${calcSession.n} richtig`;
  renderCalcTopics();
  $("#calcNext").focus({ preventScroll: true });
}
function startCalc() { calcSession = { ok: 0, n: 0 }; show("calc"); renderCalcTopics(); nextCalc(); }

/* ---------- WiSo-Test ---------- */
let quiz = [], qi = 0, qPts = 0, qChecked = false, qResults = [];
function startQuiz(n) {
  // bevorzugt Aufgaben, die man noch nicht oder falsch beantwortet hat
  const sorted = shuffle([...MC]).sort((a, b) => ((mcStats[a.id]?.ok || 0) - (mcStats[a.id]?.n || 0) * .3) - ((mcStats[b.id]?.ok || 0) - (mcStats[b.id]?.n || 0) * .3));
  quiz = shuffle(n ? sorted.slice(0, n) : sorted); qi = 0; qPts = 0; qResults = [];
  $("#quizSetup").hidden = true; $("#quizDone").hidden = true; $("#quizCard").hidden = false;
  renderQ();
}
function renderQ() {
  const x = quiz[qi]; qChecked = false;
  $("#qTopic").textContent = x.topic; $("#qSrc").innerHTML = srcBadges([x.src]);
  $("#qQ").innerHTML = esc(x.q);
  $("#quizFill").style.width = (qi / quiz.length * 100) + "%"; $("#quizText").textContent = `${qi + 1} / ${quiz.length}`;
  const f = $("#qForm"); f.innerHTML = "";
  if (x.t === "mc") {
    const multi = x.a.length > 1;
    $("#qHint").textContent = multi ? `${x.a.length} Antworten sind richtig.` : "Eine Antwort ist richtig.";
    // Antwortreihenfolge mischen, Original-Index merken
    shuffle(x.o.map((o, i) => [o, i])).forEach(([o, i], k) => {
      const lab = el("label", "opt");
      lab.innerHTML = `<input type="${multi ? "checkbox" : "radio"}" name="o" value="${i}"><span class="num">${k + 1}</span><span>${esc(o)}</span>`;
      f.appendChild(lab);
    });
  } else if (x.t === "num") {
    $("#qHint").textContent = "Ergebnis eintragen.";
    f.innerHTML = `<label class="field"><span>${esc(x.unit || "Ergebnis")}</span><input name="n" inputmode="decimal"><em></em></label>`;
  } else {
    $("#qHint").textContent = "Ordne jedem Punkt die passende Kategorie zu.";
    x.items.forEach((it, i) => {
      const row = el("label", "match");
      row.innerHTML = `<span>${esc(it)}</span><select name="m${i}"><option value="">– wählen –</option>${x.cats.map((c, k) => `<option value="${k}">${k + 1} · ${esc(c)}</option>`).join("")}</select><em></em>`;
      f.appendChild(row);
    });
  }
  $("#qExpl").hidden = true; $("#qCheck").hidden = false; $("#qNext").hidden = true;
  f.querySelector("input,select")?.focus({ preventScroll: true });
}
function checkQ() {
  if (qChecked) return; const x = quiz[qi], f = $("#qForm");
  let score = 0; // 0..1
  if (x.t === "mc") {
    const chosen = [...f.querySelectorAll("input:checked")].map(i => +i.value);
    if (!chosen.length) return;
    f.querySelectorAll(".opt").forEach(l => {
      const v = +l.querySelector("input").value, right = x.a.includes(v), sel = chosen.includes(v);
      l.classList.add(right ? "right" : sel ? "wrong" : "dim");
    });
    score = chosen.length === x.a.length && chosen.every(v => x.a.includes(v)) ? 1 : 0;
  } else if (x.t === "num") {
    const inp = f.querySelector("input"); if (!inp.value.trim()) return;
    const n = parseNum(inp.value); score = !isNaN(n) && Math.abs(n - x.a) <= (x.tol || 0) + 1e-9 ? 1 : 0;
    inp.closest(".field").classList.add(score ? "ok" : "bad");
    inp.nextElementSibling.textContent = score ? "✓" : "→ " + Number(x.a).toLocaleString("de-DE", { maximumFractionDigits: 4 });
  } else {
    const sels = [...f.querySelectorAll("select")]; if (sels.some(s => s.value === "")) return;
    let ok = 0;
    sels.forEach((s, i) => { const r = +s.value === x.a[i]; if (r) ok++; s.closest(".match").classList.add(r ? "ok" : "bad"); s.nextElementSibling.textContent = r ? "✓" : "→ " + x.cats[x.a[i]]; });
    score = ok / sels.length;
  }
  qChecked = true; qPts += score; qResults.push({ x, score });
  const s = mcStats[x.id] || { ok: 0, n: 0 }; s.n++; if (score === 1) s.ok++; mcStats[x.id] = s; store.set("mc", mcStats);
  tick();
  $("#qExpl").innerHTML = `<b>${score === 1 ? "Richtig ✓" : score > 0 ? `Teilweise richtig (${Math.round(score * 100)} %)` : "Leider falsch"}</b>${x.e ? "<br>" + esc(x.e) : ""}`;
  $("#qExpl").hidden = false; $("#qCheck").hidden = true; $("#qNext").hidden = false;
  $("#qNext").textContent = qi + 1 < quiz.length ? "Weiter" : "Auswertung";
  $("#qNext").focus({ preventScroll: true });
}
function grade(p) { return p >= 92 ? [1, "sehr gut"] : p >= 81 ? [2, "gut"] : p >= 67 ? [3, "befriedigend"] : p >= 50 ? [4, "ausreichend"] : p >= 30 ? [5, "mangelhaft"] : [6, "ungenügend"]; }
function nextQ() {
  qi++;
  if (qi < quiz.length) return renderQ();
  const pct = Math.round(qPts / quiz.length * 100), [g, gt] = grade(pct);
  $("#quizCard").hidden = true; $("#quizFill").style.width = "100%";
  const wrong = qResults.filter(r => r.score < 1);
  $("#quizDone").hidden = false;
  $("#quizDone").innerHTML = `<h2>${pct} Punkte · Note ${g}</h2><p class="muted">${gt} (IHK-Schlüssel: ab 92 = 1, 81 = 2, 67 = 3, 50 = 4, 30 = 5)</p>
    ${wrong.length ? `<h3 class="sectionh">Nochmal anschauen</h3><ul class="wronglist">${wrong.map(r => `<li>${esc(r.x.q)}</li>`).join("")}</ul>` : "<p>Alles richtig – stark! 💪</p>"}
    <div class="actions center"><button class="btn primary" data-quiz-again>Neuer Test</button><button class="btn" data-home>Zur Übersicht</button></div>`;
  $("#quizDone").querySelector("[data-quiz-again]").onclick = showQuizSetup;
  $("#quizDone").querySelector("[data-home]").onclick = () => show("home");
}
function showQuizSetup() {
  show("quiz");
  $("#quizSetup").hidden = false; $("#quizCard").hidden = true; $("#quizDone").hidden = true;
  $("#quizFill").style.width = "0"; $("#quizText").textContent = "";
  $("#quizAllCount").textContent = MC.length + " Aufgaben";
}

/* ---------- Alle Karten ---------- */
function renderBrowse() {
  const sel = $("#browseDeck");
  if (sel.options.length === 1) Object.entries(DECKS).forEach(([k, d]) => sel.add(new Option(d.short, k)));
  const term = $("#search").value.trim().toLowerCase();
  const strip = s => s.replace(/<[^>]+>/g, " ").toLowerCase();
  const list = CARDS.filter(c => (!sel.value || c.deck === sel.value) && (!term || strip(c.q + " " + c.a + " " + c.topic + " " + c.srcs.join(" ")).includes(term)))
    .sort((a, b) => b.rec - a.rec);
  $("#browseCount").textContent = `${list.length} Karten · neueste Prüfungen zuerst`;
  const box = $("#list"); box.innerHTML = "";
  const frag = document.createDocumentFragment();
  list.forEach(c => {
    const p = progress[c.id], col = !p ? "var(--line)" : p.box >= MASTER_BOX ? "var(--good)" : "var(--hard)";
    const d = el("details", "item");
    d.innerHTML = `<summary><span class="lvl" style="background:${col}"></span><span class="qq">${c.qh}<span class="tt">${DECKS[c.deck].short} · ${esc(c.topic)} · ${c.srcs.join(", ")}</span></span></summary><div class="a">${c.ah}</div>`;
    frag.appendChild(d);
  });
  box.appendChild(frag);
}

/* ---------- Statistik ---------- */
function renderStats() {
  const box = $("#statsBox"); box.innerHTML = "";
  // Aktivität der letzten 4 Wochen
  const cells = []; for (let i = 27; i >= 0; i--) { const t = Date.now() - i * DAY, n = days[dkey(t)] || 0; cells.push(`<i title="${new Date(t).toLocaleDateString("de-DE")}: ${n}" class="${n >= prefs.goal ? "met" : n ? "some" : ""}"></i>`); }
  box.appendChild(el("div", "stat wide", `<h3>Letzte 4 Wochen</h3><div class="heat">${cells.join("")}</div><small class="muted">Serie: ${streak()} Tage mit erreichtem Tagesziel (${prefs.goal}) · gesamt ${Object.values(days).reduce((a, b) => a + b, 0)} Wiederholungen</small>`));

  const g = el("div", "statgrid");
  Object.entries(DECKS).forEach(([k, d]) => {
    const s = deckCounts(k);
    g.appendChild(el("div", "stat", `<h3>${d.short}</h3><div class="bar"><i style="width:${s.m / s.total * 100}%;background:var(--good)"></i><i style="width:${s.l / s.total * 100}%;background:var(--hard)"></i></div>
      <small class="muted">${s.m} gefestigt · ${s.l} in Arbeit · ${s.n} neu · ${s.due} fällig</small>`));
  });
  const cs = Object.values(calcStats).reduce((a, s) => ({ ok: a.ok + s.ok, n: a.n + s.n }), { ok: 0, n: 0 });
  g.appendChild(el("div", "stat", `<h3>Rechentrainer</h3><b class="big">${cs.n ? Math.round(cs.ok / cs.n * 100) : 0} %</b><small class="muted">${cs.ok} von ${cs.n} Aufgaben richtig</small>`));
  const done = MC.filter(x => mcStats[x.id]), okq = MC.filter(x => mcStats[x.id] && mcStats[x.id].ok > 0 && mcStats[x.id].ok >= mcStats[x.id].n - mcStats[x.id].ok);
  g.appendChild(el("div", "stat", `<h3>WiSo-Test</h3><b class="big">${okq.length} / ${MC.length}</b><small class="muted">Aufgaben sicher · ${done.length} schon bearbeitet</small>`));
  box.appendChild(g);
  box.appendChild(el("div", "legend", `<span style="--c:var(--good)">gefestigt (≥ 16 Tage Intervall)</span><span style="--c:var(--hard)">in Arbeit</span><span style="--c:var(--surface2)">neu</span>`));

  const t = new Map();
  CARDS.forEach(c => { const key = DECKS[c.deck].short + " · " + c.topic, o = t.get(key) || { n: 0, sum: 0 }; o.n++; o.sum += Math.min((progress[c.id]?.box || 0) / MASTER_BOX, 1); t.set(key, o); });
  const rows = [...t.entries()].map(([k, o]) => [k, o.sum / o.n]).sort((a, b) => a[1] - b[1]);
  const ts = el("div", "topicstats", `<h2 class="sectionh">Themen – schwächste zuerst</h2>`);
  rows.forEach(([k, v]) => ts.appendChild(el("div", "trow", `<span>${esc(k)}</span><span class="bar"><i style="width:${v * 100}%"></i></span><b>${Math.round(v * 100)}%</b>`)));
  if (Object.keys(calcStats).length) {
    ts.appendChild(el("h2", "sectionh", "Rechentrainer je Thema"));
    Object.entries(calcStats).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).forEach(([k, s]) =>
      ts.appendChild(el("div", "trow", `<span>${esc(k)}</span><span class="bar"><i style="width:${s.ok / s.n * 100}%"></i></span><b>${s.ok}/${s.n}</b>`)));
  }
  box.appendChild(ts);
}
function renderSettings() {
  $("#setExam").value = prefs.exam; $("#setGoal").value = prefs.goal; $("#setNew").value = prefs.newPerRound; $("#setMode").value = prefs.cardMode;
  $("#setTheme").value = store.get("theme", "") || ""; $("#setMsg").textContent = "";
}

/* ---------- Events ---------- */
$("#homeBtn").onclick = () => show("home");
document.querySelectorAll(".navbtn").forEach(b => b.onclick = () => show(b.dataset.view));
document.querySelectorAll("[data-home]").forEach(b => b.onclick = () => show("home"));
$("#optRecent").onchange = e => { prefs.recent = e.target.checked; saveF(); renderHome(); };
$("#topicAll").onclick = () => { prefs.topicsOff = []; saveF(); renderHome(); };
$("#topicNone").onclick = () => { prefs.topicsOff = topicsFor(prefs.decks).map(x => x[0]); saveF(); renderHome(); };
$("#startLearn").onclick = () => startSession("learn");
$("#startExam").onclick = () => startSession("exam");
$("#startCalc").onclick = startCalc;
$("#startQuiz").onclick = showQuizSetup;
$("#doneMore").onclick = () => startSession(mode);
$("#revealBtn").onclick = reveal;
$("#card").onclick = e => { if (prefs.cardMode !== "mc" && !revealed && !e.target.closest("a")) reveal(); };
$("#mcNext").onclick = () => mcContinue(false);
$("#guessBtn").onclick = () => mcContinue(true);
document.querySelectorAll(".r").forEach(b => b.onclick = () => rate(+b.dataset.r));
$("#calcForm").onsubmit = e => { e.preventDefault(); calcDone ? nextCalc() : finishCalc(false); };
$("#calcShow").onclick = () => finishCalc(true);
$("#calcTopics").onchange = e => { prefs.calcTopic = e.target.value; saveF(); nextCalc(); };
$("#calcNext").onclick = nextCalc;
document.querySelectorAll("[data-quiz]").forEach(b => b.onclick = () => startQuiz(+b.dataset.quiz));
$("#qForm").onsubmit = e => { e.preventDefault(); qChecked ? nextQ() : checkQ(); };
$("#qNext").onclick = nextQ;
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && current !== "home") return show("home");
  if (current === "study" && !e.target.matches("input,select,textarea") && !$("#choices").hidden) {
    const k = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
    if (!answered && k !== undefined) { e.preventDefault(); $("#choices").children[k]?.click(); }
    else if (answered && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); mcContinue(false); }
    else if (answered && e.key.toLowerCase() === "g" && !$("#guessBtn").hidden) mcContinue(true);
  } else if (current === "study" && !e.target.matches("input,select,textarea")) {
    if ((e.key === " " || e.key === "Enter") && !revealed) { e.preventDefault(); reveal(); }
    else if (revealed && ["1", "2", "3", "4"].includes(e.key)) rate(+e.key);
  } else if (current === "calc" && e.key === "Enter" && calcDone) { e.preventDefault(); nextCalc(); }
  else if (current === "quiz" && e.key === "Enter" && qChecked && !$("#quizCard").hidden) { e.preventDefault(); nextQ(); }
  else if (current === "quiz" && !qChecked && !$("#quizCard").hidden && /^[1-9]$/.test(e.key) && !e.target.matches("input[name=n],select")) {
    const opt = $("#qForm").querySelectorAll(".opt input")[+e.key - 1]; if (opt) { opt.checked = opt.type === "radio" ? true : !opt.checked; }
  }
});
let st; $("#search").oninput = () => { clearTimeout(st); st = setTimeout(renderBrowse, 120); };
$("#browseDeck").onchange = renderBrowse;
$("#setExam").onchange = e => { if (e.target.value) { prefs.exam = e.target.value; saveF(); } };
$("#setGoal").onchange = e => { const v = Math.max(5, Math.min(200, +e.target.value || 30)); prefs.goal = v; e.target.value = v; saveF(); };
$("#setNew").onchange = e => { const v = Math.max(0, Math.min(100, Math.round(+e.target.value) || 0)); prefs.newPerRound = v; e.target.value = v; saveF(); };
$("#setMode").onchange = e => { prefs.cardMode = e.target.value; saveF(); };
$("#setTheme").onchange = e => { const v = e.target.value; if (v) document.documentElement.dataset.theme = v; else delete document.documentElement.dataset.theme; store.set("theme", v || null); };

$("#exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify({ v: 2, progress, prefs, days, calc: calcStats, mc: mcStats }, null, 1)], { type: "application/json" });
  const a = el("a"); a.href = URL.createObjectURL(blob); a.download = `fisi-ap2-fortschritt-${dkey()}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$("#importFile").onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (d.progress) { progress = d.progress; saveP(); }
    if (d.prefs) { prefs = { ...prefs, ...d.prefs }; saveF(); }
    if (d.days) { days = d.days; store.set("days", days); }
    if (d.calc) { calcStats = d.calc; store.set("calc", calcStats); }
    if (d.mc) { mcStats = d.mc; store.set("mc", mcStats); }
    renderSettings(); $("#setMsg").textContent = "Fortschritt importiert ✓";
  } catch { $("#setMsg").textContent = "Die Datei konnte nicht gelesen werden."; }
};
let resetArmed = false;
$("#resetBtn").onclick = () => {
  if (!resetArmed) { resetArmed = true; $("#resetBtn").textContent = "Wirklich? Nochmal klicken"; setTimeout(() => { resetArmed = false; $("#resetBtn").textContent = "Alles zurücksetzen"; }, 4000); return; }
  progress = {}; days = {}; calcStats = {}; mcStats = {};
  saveP(); store.set("days", days); store.set("calc", calcStats); store.set("mc", mcStats);
  resetArmed = false; $("#resetBtn").textContent = "Alles zurücksetzen"; $("#setMsg").textContent = "Fortschritt gelöscht.";
};

// Theme
const theme = store.get("theme", null);
if (theme) document.documentElement.dataset.theme = theme;


if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
show("home");
})();
