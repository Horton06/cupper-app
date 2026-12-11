/* Cupping: one taster, one phone, one table. The flow is the walk down the line.
   Everything the taster creates is a mark. See SPEC.md for the data shape and the reasons. */
(() => {
"use strict";
const V = window.VOCAB, N = {};
V.nodes.forEach(n => (N[n.id] = n));
const KEY = "cupping-walk-v1";
const ATTRS = [["acidity", "Acidity"], ["sweetness", "Sweetness"], ["body", "Body"], ["finish", "Finish"]];
const SW = ["gone", "light", "medium", "strong"];
const QW = [, "extremely low", "very low", "moderately low", "slightly low", "neither high nor low", "slightly high", "moderately high", "very high", "extremely high"];
const TILES = [["floral", "Floral"], ["fruity", "Fruity"], ["sour-fermented", "Sour"], ["sweet", "Sweet"], ["nutty-cocoa", "Nutty"], ["spices", "Spices"],
  ["roasted", "Roasted"], ["green-vegetative", "Green"], ["other", "Other"], ["mouthfeel", "Feel"], ["fault", "Faults"]];
const TASTE_FROM = 7;            // minutes after the pour when the scales appear on their own
const WARM_FROM = 14, COOL_FROM = 21;   // labels only; the record is the minute
const LAP_GAP = 4 * 60000;       // on a one-cup table, a pause this long starts a new lap

/* ================= state ================= */
const rid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function newTable(n = 5) {
  const t = { id: rid(), type: "cupping", createdAt: Date.now(), startedAt: null, pouredAt: null, tasteFromMin: TASTE_FROM, finishedAt: null, submittedAt: null,
    vocabVersion: V.version, coffees: [], cups: [], marks: [], ui: { screen: "table", cup: 0, visit: null, more: {}, open: null, cat: "floral" } };
  for (let i = 0; i < n; i++) addCup(t);
  return t;
}
function addCup(t, coffeeId, at) {
  if (!coffeeId) { coffeeId = rid(); t.coffees.push({ id: coffeeId, name: "", roastNumber: "", roastedOn: "" }); }
  const c = { id: rid(), position: 0, coffeeId };
  t.cups.splice(at == null ? t.cups.length : at, 0, c);
  t.cups.forEach((c, i) => (c.position = i + 1));
  return c;
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!S || !S.table) S = { v: 1, taster: rid(), table: newTable(), archive: [], view: null };
let T, RO = false, sheet = null, drag = null;
const sync = () => { RO = S.view != null; T = RO ? S.archive[S.view] : S.table; };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
sync();

/* ================= the record ================= */
const coffee = cup => T.coffees.find(c => c.id === cup.coffeeId);
const cupById = id => T.cups.find(c => c.id === id);
const minAt = at => (T.pouredAt && at >= T.pouredAt ? Math.round((at - T.pouredAt) / 6000) / 10 : null);
const stageOfMin = min => (min == null ? "dry" : min < T.tasteFromMin ? "crust" : "taste");
const nowStage = () => stageOfMin(minAt(Date.now()));
const tempOf = min => (min < WARM_FROM ? "Hot" : min < COOL_FROM ? "Warm" : "Cool");
const stageWord = min => { const s = stageOfMin(min); return s === "dry" ? "Dry" : s === "crust" ? "Crust" : tempOf(min); };
const inFinish = () => T.ui.screen === "finish";
const isOverall = m => m.kind === "quality" && m.attr === "overall";
const kindOf = n => (n.kind === "x" || n.kind === "X" ? "fault" : n.kind === "m" ? "mouthfeel" : "flavor");
const isNote = m => m.kind === "flavor" || m.kind === "fault" || m.kind === "mouthfeel";
/* a mark is "own" while it can still be corrected in place: made on this visit to the cup, or made in review at Finish */
const own = m => (inFinish() ? !!m.review || isOverall(m) : !!T.ui.visit && m.cupId === T.ui.visit.cup && m.at >= T.ui.visit.since);
function latest(cupId, kind, key) {
  let r = null;
  for (const m of T.marks) if (m.cupId === cupId && m.kind === kind && (key.node ? m.node === key.node : m.attr === key.attr) && (!r || m.at >= r.at)) r = m;
  return r;
}
function put(cupId, kind, key, val) {
  const cur = latest(cupId, kind, key), at = Date.now();
  if (cur && own(cur)) Object.assign(cur, val, { at, min: minAt(at) });
  else {
    const m = Object.assign({ id: rid(), cupId, tasterId: S.taster, at, min: minAt(at), kind }, key, val);
    if (inFinish() && !isOverall(m)) m.review = true;
    T.marks.push(m);
  }
  save();
}
const drop = m => { T.marks.splice(T.marks.indexOf(m), 1); save(); };
function logNote(cupId, id, strength) { const n = N[id]; put(cupId, kindOf(n), { node: id, name: n.name, path: n.path }, { strength }); }
function notesOn(cupId) {
  const by = {};
  for (const m of T.marks) if (m.cupId === cupId && isNote(m)) (by[m.node] = by[m.node] || { id: m.node, marks: [] }).marks.push(m);
  const list = Object.values(by);
  list.forEach(e => { e.marks.sort((a, b) => a.at - b.at); e.cur = e.marks[e.marks.length - 1]; e.kind = e.cur.kind; });
  const rank = { flavor: 0, mouthfeel: 1, fault: 2 };
  return list.sort((a, b) => rank[a.kind] - rank[b.kind] || a.marks[0].at - b.marks[0].at);
}
const commentsOn = cupId => T.marks.filter(m => m.cupId === cupId && m.kind === "comment").sort((a, b) => a.at - b.at);
/* Laps come from the walk, not from fixed minutes: a new lap on a cup starts when the taster has marked another cup in between
   (or, on a one-cup table, after a pause). The minute then names it hot, warm or cool. Derived, never stored. */
function laps(cupId) {
  const ms = T.marks.filter(m => !m.review && !isOverall(m) && stageOfMin(m.min) === "taste").sort((a, b) => a.at - b.at);
  const out = []; let cur = null, last = null;
  for (const m of ms) {
    if (m.cupId === cupId) {
      if (!cur || last !== cupId || m.at - cur.end > LAP_GAP) out.push((cur = { from: m.min, end: m.at, temp: tempOf(m.min), marks: [] }));
      cur.marks.push(m); cur.end = m.at;
    }
    last = m.cupId;
  }
  return out;
}
function startVisit() { const c = T.cups[T.ui.cup]; T.ui.visit = { cup: c.id, since: Date.now(), stage: nowStage() }; }
function setPour(at) {
  T.pouredAt = at;
  for (const m of T.marks) m.min = minAt(m.at);
  save();
}

/* ================= bits of markup ================= */
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const hue = n => `style="--h:var(--${n.cat})"`;
const dots = s => '<span class="st">' + [1, 2, 3].map(i => `<u class="${i <= s ? "on" : ""}"></u>`).join("") + "</span>";
const cupName = cup => coffee(cup).name || "Cup " + cup.position;
function daysOff(cup) { const d = coffee(cup).roastedOn; return d ? Math.floor((T.createdAt - new Date(d + "T00:00").getTime()) / 864e5) : null; }
function sibling(cup) { const s = T.cups.filter(c => c.coffeeId === cup.coffeeId); return s.length > 1 ? { i: s.indexOf(cup) + 1, n: s.length, others: s.filter(c => c !== cup) } : null; }
function subline(cup) {
  const c = coffee(cup), d = daysOff(cup), sib = sibling(cup), p = [];
  if (c.name && sib) p.push("cup " + sib.i + " of " + sib.n); else if (sib) p.push("same coffee as cup " + sib.others.map(o => o.position).join(", "));
  if (c.roastNumber) p.push("roast " + c.roastNumber);
  if (d != null) p.push(d + (d === 1 ? " day" : " days") + " off roast");
  return p.join(" · ");
}
function chip(e, cupId) {
  const n = N[e.id], s = e.cur.strength, o = own(e.cur);
  const cls = (e.kind === "fault" ? "fault " : "") + (s === 0 ? "gone" : o ? "own" : "old");
  return `<button class="chip ${cls}" ${hue(n)} data-act="chip" data-cup="${cupId}" data-id="${e.id}"><i></i>${esc(n.name)}${s ? dots(s) : ""}</button>`;
}
function marksHtml(cupId, hint) {
  const ns = notesOn(cupId), cs = commentsOn(cupId);
  return '<section class="marks">' + (ns.length || cs.length ? "" : `<p class="hint">${hint || ""}</p>`) + ns.map(e => chip(e, cupId)).join("") +
    cs.map(m => `<button class="cm ${own(m) ? "own" : ""}" data-act="comment" data-cup="${cupId}" data-mid="${m.id}">${esc(m.text)}</button>`).join("") + "</section>";
}
function track(cupId, kind, attr, label) {
  const m = latest(cupId, kind, { attr }), v = m ? m.value : null, cls = m ? (own(m) ? " on" : " old") : "";
  const d = `data-cup="${cupId}" data-kind="${kind}" data-attr="${attr}"`;
  if (kind === "intensity") {
    let h = `<div class="tr int" ${d}>`;
    for (let i = 0; i <= 15; i++) h += `<span class="c${i ? "" : " z"}${v != null && (i ? i <= v : v === 0) ? cls : ""}">${i ? "" : "0"}</span>`;
    return h + `<span class="lab">${label}</span><span class="val${v == null ? " none" : ""}">${v == null ? "how much" : v}</span></div>`;
  }
  let h = `<div class="tr qual" ${d}><span class="ql">${label}</span>`;
  for (let i = 1; i <= 9; i++) h += `<span class="c${i === v ? cls : ""}">${i}</span>`;
  return h + "</div>";
}
const scaleRow = (cupId, a) => `<div class="sc">${track(cupId, "intensity", a[0], a[1])}${track(cupId, "quality", a[0], "how good")}</div>`;

/* ================= screens ================= */
const $app = document.getElementById("app"), $sheet = document.getElementById("sheet"), $bubble = document.getElementById("bubble");
function clockText() { const s = Math.max(0, Math.floor((Date.now() - T.pouredAt) / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
/* Redrawing must never move what is under the thumb: every scrolling region keeps its place. */
const KEEP = [".scroll", ".marks", ".dots", ".body", ".tabs", ".near"];
let shown = "";
function render() {
  sync();
  const scr = RO ? "finish" : T.ui.screen, key = scr + (scr === "cup" ? T.ui.cup : "") + (RO ? S.view : "") + "|" + (sheet ? sheet.type + (sheet.cat || "") + (sheet.type === "note" ? sheet.sel : "") : "");
  const pos = KEEP.map(q => { const el = document.querySelector(q); return el ? [el.scrollTop, el.scrollLeft] : null; });
  $app.innerHTML = scr === "table" ? tableScreen() : scr === "cup" ? cupScreen() : finishScreen();
  renderSheet();
  KEEP.forEach((q, i) => {
    const el = document.querySelector(q), sheetPart = i > 2;
    if (el && pos[i] && (sheetPart ? key.split("|")[1] === shown.split("|")[1] : key.split("|")[0] === shown.split("|")[0])) { el.scrollTop = pos[i][0]; el.scrollLeft = pos[i][1]; }
  });
  const dot = document.querySelector(".dot.on"); if (dot && dot.scrollIntoView && key.split("|")[0] !== shown.split("|")[0]) dot.scrollIntoView({ block: "nearest", inline: "center" });
  const tab = document.querySelector(".tab.on"); if (tab && key.split("|")[1] !== shown.split("|")[1]) tab.scrollIntoView({ block: "nearest", inline: "center" });
  shown = key;
}
function tableScreen() {
  const rows = T.cups.map(cup => {
    const c = coffee(cup), sib = sibling(cup), more = T.ui.more[cup.id];
    return `<div class="row"><span class="n">${cup.position}</span>
      <input data-f="name" data-coffee="${c.id}" value="${esc(c.name)}" placeholder="Name" autocomplete="off" autocapitalize="words" enterkeyhint="done">
      <button class="ib" data-act="more" data-cup="${cup.id}" aria-label="Roast details">Roast</button>
      <button class="ib" data-act="twin" data-cup="${cup.id}" aria-label="Add a second cup of this coffee">+1 cup</button>
      ${sib ? `<div class="tie">Same coffee as cup ${sib.others.map(o => o.position).join(", ")}</div>` : ""}
      ${more ? `<div class="more"><label>Roast number<input data-f="roastNumber" data-coffee="${c.id}" value="${esc(c.roastNumber)}" inputmode="numeric" autocomplete="off"></label>
        <label>Roasted on<input type="date" data-f="roastedOn" data-coffee="${c.id}" value="${esc(c.roastedOn)}"></label></div>` : ""}</div>`;
  }).join("");
  const past = S.archive.map((t, i) => `<button class="past" data-act="past" data-i="${i}"><span>${new Date(t.createdAt).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })},
    ${new Date(t.createdAt).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}</span><small>${t.cups.length} cups</small></button>`).join("");
  return `<div class="scr"><div class="scroll"><h1>Table</h1><p class="lead">${T.cups.length} cups, in the order they sit. Names can wait: leave them empty to cup blind and fill them in at the end.</p>
    ${rows}<div class="two"><button class="pill" data-act="less">Remove a cup</button><button class="pill" data-act="add">Add a cup</button></div>
    ${past ? "<h2>Past tables on this phone</h2>" + past : ""}</div>
    <div class="foot"><button class="big" data-act="start">Start</button></div></div>`;
}
function cupScreen() {
  const cup = T.cups[T.ui.cup], st = nowStage(), sub = subline(cup);
  const hint = st === "dry" ? "Dry fragrance. Smell the grounds, then pick a category below." : st === "crust" ? "Crust and break. What is in the aroma?" : "Slurp. Notes below, scales here.";
  const nx = T.cups[(T.ui.cup + 1) % T.cups.length];
  return `<div class="scr"><header class="hd">
      <button class="who" data-act="details" data-cup="${cup.id}"><span class="num">${cup.position}</span><span class="nm"><b>${esc(cupName(cup))}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span></button>
      ${T.pouredAt ? `<button class="pill quiet" data-act="finish">Finish</button><button class="pill clock" data-act="clock"><b id="clk">${clockText()}</b><small id="stg">${stageWord(minAt(Date.now()))}</small></button>`
        : `<button class="pill main" data-act="pour">Pour</button>`}
    </header>
    <main class="mid">${marksHtml(cup.id, hint)}
      ${st === "taste" ? `<section class="scales">${ATTRS.map(a => scaleRow(cup.id, a)).join("")}</section>` : st === "crust" ? `<button class="pill early" data-act="taste">Tasting already</button>` : ""}
    </main>
    <section class="grid">${TILES.map(t => `<button class="tile ${t[0] === "fault" ? "fault" : ""}" style="--h:var(--${t[0]})" data-act="pick" data-cat="${t[0]}" data-cup="${cup.id}">${t[1]}</button>`).join("")}
      <button class="tile plain" data-act="comment" data-cup="${cup.id}">Comment</button></section>
    <footer class="bar"><div class="dots">${T.cups.map((c, i) => `<button class="dot ${i === T.ui.cup ? "on" : ""} ${sibling(c) ? "same" : ""}" data-act="go" data-i="${i}">${c.position}</button>`).join("")}</div>
      <button class="next" data-act="next">${T.cups.length > 1 ? "Cup " + nx.position + " ›" : "Finish"}</button></footer></div>`;
}
function cell(cupId, attr) {
  const i = latest(cupId, "intensity", { attr }), q = latest(cupId, "quality", { attr });
  return i || q ? `<b>${i ? i.value : "–"}<span>·${q ? q.value : "–"}</span></b>` : "<b><span>–</span></b>";
}
function finishScreen() {
  const missing = T.cups.filter(c => !latest(c.id, "quality", { attr: "overall" })).length;
  const cmp = `<table class="cmp"><tr><th>Cup</th>${ATTRS.map(a => `<th>${a[1]}</th>`).join("")}<th>Overall</th></tr>` + T.cups.map(c => {
    const o = latest(c.id, "quality", { attr: "overall" });
    return `<tr data-act="jump" data-cup="${c.id}"><td>${c.position}&ensp;${esc(coffee(c).name)}</td>${ATTRS.map(a => `<td>${cell(c.id, a[0])}</td>`).join("")}<td><b>${o ? o.value : "<span>–</span>"}</b></td></tr>`;
  }).join("") + "</table>";
  const cards = T.cups.map(c => {
    const sub = subline(c), lp = laps(c.id), open = T.ui.open && T.ui.open.cup === c.id ? T.ui.open.attr : null;
    return `<section class="card" id="card-${c.id}">
      <button class="ch" data-act="details" data-cup="${c.id}"><span class="num">${c.position}</span><span class="nm"><b>${esc(cupName(c))}</b>
        <small>${esc([sub, lp.length ? lp.length + (lp.length === 1 ? " lap: " : " laps: ") + lp.map(l => l.temp.toLowerCase() + " " + Math.floor(l.from) + "′").join(", ") : ""].filter(Boolean).join(" · "))}</small></span></button>
      ${marksHtml(c.id, "")}
      ${RO ? "" : `<div class="add"><button class="pill" data-act="pick" data-cat="${T.ui.cat}" data-cup="${c.id}">Add a note</button><button class="pill" data-act="comment" data-cup="${c.id}">Add a comment</button></div>`}
      <div class="four">${ATTRS.map(a => `<button class="${open === a[0] ? "on" : ""}" data-act="open" data-cup="${c.id}" data-attr="${a[0]}">${a[1]}${cell(c.id, a[0])}</button>`).join("")}</div>
      ${open ? scaleRow(c.id, ATTRS.find(a => a[0] === open)) : ""}
      <div class="ov">${track(c.id, "quality", "overall", "Overall")}</div></section>`;
  }).join("");
  const when = new Date(T.createdAt).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
  return `<div class="scr ${RO ? "ro" : ""}"><div class="scroll"><h1>${RO ? esc(when) : "Finish"}</h1>
    <p class="lead">${RO ? "Submitted. This record is kept on this phone." : "Your whole table, side by side for the first time. Each cell reads how much · how good. Tap anything to change it."}</p>
    ${cmp}${cards}</div>
    <div class="foot">${RO ? `<button class="big" data-act="closepast">Back</button>` :
      `<button class="big alt" data-act="back">Back to the cups</button><button class="big two-line" data-act="submit">Submit${missing ? `<small>${missing} without an Overall</small>` : ""}</button>`}</div></div>`;
}

/* ================= sheets ================= */
function groupsFor(cat) {
  const ns = V.nodes.filter(n => n.cat === cat), head = ns.find(n => n.kind === "C" || n.kind === "X"), kids = id => ns.filter(n => n.parent === id);
  if (cat === "fault") return [{ items: [head] }].concat([["roast", "Roast"], ["age", "Age"], ["green", "Green coffee"]].map(g => ({ title: g[1], items: ns.filter(n => n.group === g[0]) })));
  const top = ns.filter(n => n !== head && (n.parent == null || (head && n.parent === head.id)));
  const loose = top.filter(n => !kids(n.id).length);
  const out = [];
  if (head || loose.length) out.push({ items: (head ? [head] : []).concat(loose) });
  top.filter(n => kids(n.id).length).forEach(f => out.push({ items: [f].concat(kids(f.id)) }));
  return out;
}
function focus(cupId, id) {
  const n = N[id], e = notesOn(cupId).find(x => x.id === id), cur = e && e.cur, o = cur && own(cur);
  const hist = e && e.marks.length > 1 || (cur && !o) ? e.marks.map(m => (m.review ? "Review" : stageWord(m.min)) + " " + SW[m.strength]).join(" · ") : "";
  const b = s => `<button class="${cur && cur.strength === s ? (o ? "on" : "was") : ""}" data-act="strength" data-s="${s}">${dots(s)}${SW[s][0].toUpperCase() + SW[s].slice(1)}</button>`;
  return `<div class="focus"><div class="t"><b>${esc(n.name)}</b><small style="flex:1">${esc(n.path.slice(0, -1).join(" › "))}</small>
      ${cur && (o || inFinish()) ? `<button class="pill quiet" style="height:32px" data-act="remove">Remove</button>` : ""}</div>
    ${n.desc ? `<p>${esc(n.desc)}</p>` : ""}${hist ? `<p class="hist">${esc(hist)}</p>` : ""}
    ${n.near.length ? `<div class="near">${n.near.map(x => `<button class="chip ${kindOf(N[x]) === "fault" ? "fault" : ""}" ${hue(N[x])} data-act="sel" data-id="${x}"><i></i>${esc(N[x].name)}</button>`).join("")}</div>` : ""}
    <div class="str">${cur ? `<button class="q ${cur.strength === 0 ? (o ? "on" : "was") : ""}" data-act="strength" data-s="0">Gone</button>` : ""}${b(1)}${b(2)}${b(3)}</div></div>`;
}
function renderSheet() {
  if (!sheet) { $sheet.className = ""; $sheet.innerHTML = ""; return; }
  let h = "";
  if (sheet.type === "pick") {
    const on = {}; notesOn(sheet.cup).forEach(e => { if (e.cur.strength) on[e.id] = 1; });
    h = `<div class="tabs">${TILES.map(t => `<button class="tab ${t[0] === sheet.cat ? "on" : ""} ${t[0] === "fault" ? "fault" : ""}" style="--h:var(--${t[0]})" data-act="tab" data-cat="${t[0]}"><i></i>${t[1]}</button>`).join("")}</div>
      <div class="body">${groupsFor(sheet.cat).map(g => `<div class="grp">${g.title ? `<h4>${g.title}</h4>` : ""}${g.items.map((n, i) =>
        `<button class="chip ${!g.title && i === 0 && (n.kind === "C" || n.kind === "F" || n.kind === "X" || (n.kind === "m" && g.items.length > 1 && !n.parent && g.items[1].parent === n.id)) ? "fam" : ""} ${kindOf(n) === "fault" ? "fault" : ""} ${on[n.id] ? "has" : ""} ${sheet.sel === n.id ? "sel" : ""}" ${hue(n)} data-act="sel" data-id="${n.id}"><i></i>${esc(n.name)}</button>`).join("")}</div>`).join("")}</div>
      ${sheet.sel ? focus(sheet.cup, sheet.sel) : ""}`;
  } else if (sheet.type === "note") h = focus(sheet.cup, sheet.sel);
  else if (sheet.type === "comment") {
    const m = sheet.mid && T.marks.find(x => x.id === sheet.mid);
    h = `<div class="form"><h3>Comment on cup ${cupById(sheet.cup).position}</h3><textarea id="ct" placeholder="Anything that came up" autocapitalize="sentences">${m ? esc(m.text) : ""}</textarea>
      <div class="two">${m ? `<button class="pill" data-act="delcomment">Delete</button>` : ""}<button class="pill main" data-act="savecomment">Save</button></div></div>`;
  } else if (sheet.type === "clock") {
    h = `<div class="form"><h3>Poured at ${new Date(T.pouredAt).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", second: "2-digit" })}</h3>
      <p>Every mark is timed from the pour. If you tapped Pour late or early, move it here and every minute is worked out again.</p>
      <div class="two"><button class="pill" data-act="shift" data-d="-60">1 min earlier</button><button class="pill" data-act="shift" data-d="60">1 min later</button></div>
      <div class="two"><button class="pill" data-act="unpour">Not poured yet</button><button class="pill main" data-act="close">Done</button></div></div>`;
  } else if (sheet.type === "details") {
    const cup = cupById(sheet.cup), c = coffee(cup), sib = sibling(cup);
    h = `<div class="form"><h3>Cup ${cup.position}</h3>${sib ? `<p>Same coffee as cup ${sib.others.map(o => o.position).join(", ")}. These details are shared.</p>` : ""}
      <label>Name<input data-f="name" data-coffee="${c.id}" value="${esc(c.name)}" autocomplete="off" autocapitalize="words" enterkeyhint="done"></label>
      <label>Roast number<input data-f="roastNumber" data-coffee="${c.id}" value="${esc(c.roastNumber)}" inputmode="numeric" autocomplete="off"></label>
      <label>Roasted on<input type="date" data-f="roastedOn" data-coffee="${c.id}" value="${esc(c.roastedOn)}"></label>
      <div class="two"><button class="pill main" data-act="close">Done</button></div></div>`;
  }
  $sheet.innerHTML = `<div class="sh">${h}</div>`;
  $sheet.className = "open";
}
const close = () => { sheet = null; render(); };

/* ================= taps ================= */
function goCup(i) { T.ui.cup = (i + T.cups.length) % T.cups.length; startVisit(); save(); render(); }
const acts = {
  add() { addCup(T); }, less() { if (T.cups.length > 1) { const c = T.cups.pop(); if (!T.cups.some(x => x.coffeeId === c.coffeeId)) T.coffees = T.coffees.filter(x => x.id !== c.coffeeId); } },
  more(d) { T.ui.more[d.cup] = !T.ui.more[d.cup]; },
  twin(d) { const c = cupById(d.cup); addCup(T, c.coffeeId, T.cups.indexOf(c) + 1); },
  start() { T.startedAt = Date.now(); T.ui.screen = "cup"; T.ui.cup = 0; startVisit(); wake(); },
  pour() { setPour(Date.now()); startVisit(); },
  taste() { T.tasteFromMin = Math.floor(minAt(Date.now()) * 10) / 10; startVisit(); },
  next() { if (T.cups.length > 1) return goCup(T.ui.cup + 1); acts.finish(); },
  go(d) { goCup(+d.i); },
  finish() { T.ui.screen = "finish"; if (!T.finishedAt) T.finishedAt = Date.now(); },
  back() { T.ui.screen = "cup"; T.ui.open = null; startVisit(); },
  open(d) { T.ui.open = T.ui.open && T.ui.open.cup === d.cup && T.ui.open.attr === d.attr ? null : { cup: d.cup, attr: d.attr }; },
  submit() { T.submittedAt = Date.now(); T.ui.screen = "finish"; S.archive.unshift(T); S.archive = S.archive.slice(0, 30); S.table = newTable(T.cups.length); },
  past(d) { S.view = +d.i; }, closepast() { S.view = null; },
  pick(d) { sheet = { type: "pick", cup: d.cup, cat: d.cat, sel: null }; T.ui.cat = d.cat; },
  tab(d) { sheet.cat = d.cat; sheet.sel = null; T.ui.cat = d.cat; },
  chip(d) { sheet = { type: "note", cup: d.cup, sel: d.id }; },
  sel(d) { sheet.sel = d.id; },
  strength(d) { logNote(sheet.cup, sheet.sel, +d.s); sheet = null; },
  remove() {
    const id = sheet.sel, cupId = sheet.cup;
    if (inFinish()) T.marks = T.marks.filter(m => !(m.cupId === cupId && m.node === id));
    else { const e = notesOn(cupId).find(x => x.id === id); if (e && own(e.cur)) drop(e.cur); }
    sheet = null;
  },
  comment(d) { sheet = { type: "comment", cup: d.cup, mid: d.mid || null }; },
  savecomment() {
    const text = document.getElementById("ct").value.trim(), m = sheet.mid && T.marks.find(x => x.id === sheet.mid);
    if (m) { if (text) m.text = text; else drop(m); }
    else if (text) { const at = Date.now(), k = { id: rid(), cupId: sheet.cup, tasterId: S.taster, at, min: minAt(at), kind: "comment", text }; if (inFinish()) k.review = true; T.marks.push(k); }
    sheet = null;
  },
  delcomment() { const m = T.marks.find(x => x.id === sheet.mid); if (m) drop(m); sheet = null; },
  clock() { sheet = { type: "clock" }; },
  shift(d) { setPour(Math.min(Date.now(), T.pouredAt + d.d * 1000)); },
  unpour() { setPour(null); T.tasteFromMin = TASTE_FROM; sheet = null; startVisit(); },
  details(d) { sheet = { type: "details", cup: d.cup }; },
  close() { sheet = null; },
  jump(d) { document.getElementById("card-" + d.cup).scrollIntoView({ behavior: "smooth", block: "start" }); return false; },
};
document.addEventListener("click", e => {
  if (e.target === $sheet) return close();
  const b = e.target.closest("[data-act]");
  if (!b) return;
  if (RO && !["closepast", "jump"].includes(b.dataset.act)) return;
  if (acts[b.dataset.act](b.dataset) !== false) { save(); render(); }
  if (sheet && sheet.type === "comment") { const t = document.getElementById("ct"); if (t && document.activeElement !== t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } }
});
/* text fields write straight to the record and never redraw the screen under the keyboard */
document.addEventListener("input", e => {
  const f = e.target.dataset && e.target.dataset.f;
  if (!f || RO) return;
  T.coffees.find(c => c.id === e.target.dataset.coffee)[f] = e.target.value; save();
  document.querySelectorAll(`input[data-f="${f}"][data-coffee="${e.target.dataset.coffee}"]`).forEach(i => { if (i !== e.target) i.value = e.target.value; });   // a second cup of the same coffee
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.tagName === "INPUT") e.target.blur(); });

/* ================= the two tracks: touch, slide, lift ================= */
function valAt(tr, x) {
  const r = tr.getBoundingClientRect();
  if (tr.dataset.kind === "intensity") { const u = ((x - r.left) / r.width) * 15.7; return u < 0.7 ? 0 : Math.max(1, Math.min(15, Math.ceil(u - 0.7))); }
  const w = tr.querySelector(".ql").offsetWidth;
  return Math.max(1, Math.min(9, Math.floor(((x - r.left - w) / (r.width - w)) * 9) + 1));
}
function preview(tr, v, x) {
  const cs = tr.querySelectorAll(".c"), int = tr.dataset.kind === "intensity";
  cs.forEach((c, i) => { c.classList.remove("old"); c.classList.toggle("on", int ? (i ? i <= v : v === 0) : i + 1 === v); });
  if (int) { const val = tr.querySelector(".val"); val.textContent = v; val.classList.remove("none"); }
  const r = tr.getBoundingClientRect();
  $bubble.innerHTML = int ? v : v + "<small>" + QW[v] + "</small>";
  $bubble.style.display = "block";
  $bubble.style.left = Math.max(60, Math.min(innerWidth - 60, x)) + "px";
  $bubble.style.top = r.top - 10 + "px";
}
document.addEventListener("pointerdown", e => {
  const tr = e.target.closest(".tr");
  if (!tr || RO || drag) return;
  e.preventDefault();
  const v = valAt(tr, e.clientX);
  drag = { tr, id: e.pointerId, first: v, v, moved: false };
  try { tr.setPointerCapture(e.pointerId); } catch (x) {}
  preview(tr, v, e.clientX);
});
document.addEventListener("pointermove", e => {
  if (!drag || e.pointerId !== drag.id) return;
  const v = valAt(drag.tr, e.clientX);
  if (v !== drag.v) { drag.v = v; drag.moved = true; }
  preview(drag.tr, v, e.clientX);
});
function lift(e, cancel) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag.tr.dataset, key = { attr: d.attr }, cur = latest(d.cup, d.kind, key);
  $bubble.style.display = "none";
  if (!cancel) {
    if (cur && own(cur) && cur.value === drag.v && !drag.moved) drop(cur);      // tapping the value you just set clears it: not rated is stored as nothing
    else put(d.cup, d.kind, key, { value: drag.v });
  }
  drag = null; render();
}
document.addEventListener("pointerup", e => lift(e, false));
document.addEventListener("pointercancel", e => lift(e, true));

/* ================= clock, wake lock, storage ================= */
setInterval(() => {
  sync();
  if (RO || T.ui.screen !== "cup" || !T.pouredAt) return;
  const k = document.getElementById("clk"), g = document.getElementById("stg");
  if (k) k.textContent = clockText();
  if (g) g.textContent = stageWord(minAt(Date.now()));
  // crossing from crust into tasting while standing at a cup: the scales appear and earlier marks become earlier marks
  if (T.ui.visit && T.ui.visit.stage !== nowStage() && !drag && !sheet) { startVisit(); save(); render(); }
}, 1000);
let lock = null;
async function wake() {
  try { if ("wakeLock" in navigator && document.visibilityState === "visible" && (!lock || lock.released)) lock = await navigator.wakeLock.request("screen"); } catch (e) {}
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { wake(); render(); } else save(); });
document.addEventListener("pointerdown", wake, { passive: true });
window.addEventListener("pagehide", save);
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
wake(); render();
})();
