/* Günlük tekrar motoru (aralıklı tekrar + Parsons/boşluk/hata bul/hatırla), rozetler, günlük hedef, ses, kutlama ve kaynaklar.
   Ana sayfadaki S, P, ALL, COURSE, evalLine, explain, renderLesson, loseHeart gibi tanımları çağrı anında kullanır. */

/* ---------- Günlük hedef ve seri ---------- */
const todayStr = () => new Date().toISOString().slice(0, 10);
function dayXp() { return P.day && P.day.d === todayStr() ? P.day.xp : 0; }
function addXp(n) { P.xp += n; if (!P.day || P.day.d !== todayStr()) P.day = { d: todayStr(), xp: 0 }; P.day.xp += n; }
function touchStreak() {
  const t = todayStr(), y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  if (P.last !== t) { P.streak = P.last === y ? P.streak + 1 : 1; P.last = t; }
}
const GOALS = [[10, 'Rahat'], [20, 'Normal'], [30, 'Ciddi'], [50, 'Yoğun']];
function goalHtml() {
  const g = P.goal || 20, x = dayXp();
  return `<div class="card"><h3>Günlük hedef</h3><div class="goalbar" role="progressbar" aria-valuenow="${x}" aria-valuemax="${g}"><i style="width:${Math.min(100, x / g * 100)}%"></i></div>
    <p style="margin:6px 0 10px">Bugün <b class="ink">${x}/${g} XP</b>${x >= g ? ' · hedef tamam' : ''}</p>
    <div class="links">${GOALS.map(([n, t]) => `<button class="chip ${g === n ? 'on' : ''}" data-act="goal" data-n="${n}">${t} · ${n}</button>`).join('')}</div></div>`;
}

/* ---------- Ses ve kutlama ---------- */
let AC = null;
function tone(freqs, dur = 0.09, type = 'sine', gap = 0.07) {
  if (P.sound === false) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    freqs.forEach((f, i) => {
      const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * gap;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + 0.02);
    });
  } catch (e) {}
}
const SND = { ok: () => tone([660, 880]), bad: () => tone([220, 170], 0.14, 'square', 0.1), win: () => tone([523, 659, 784, 1047], 0.14, 'triangle', 0.1) };
function confetti() {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const w = c.width = innerWidth, h = c.height = innerHeight, ctx = c.getContext('2d');
  const cols = ['#ff7a33', '#3ccf7d', '#4f8cff', '#ffd23f', '#ff6b86'];
  const ps = Array.from({ length: 140 }, () => ({ x: w / 2, y: h / 3, vx: (Math.random() - .5) * 14, vy: Math.random() * -12 - 4, s: 5 + Math.random() * 5, c: cols[Math.random() * cols.length | 0], r: Math.random() * 6 }));
  let f = 0;
  (function loop() {
    ctx.clearRect(0, 0, w, h);
    ps.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.r += .2; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); ctx.restore(); });
    if (++f < 120) requestAnimationFrame(loop); else c.remove();
  })();
}
function toast(html) { const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = html; document.body.appendChild(t); setTimeout(() => t.remove(), 3800); }

/* ---------- Rozetler ---------- */
const lvlLessons = lv => COURSE.filter(u => u.level === lv).flatMap(u => u.lessons || []);
const ACH = [
  ['ilk', 'İlk adım', 'İlk dersini bitir', () => ALL.some(l => P.done[l.id])],
  ['hatasiz', 'Hatasız', 'Bir dersi hiç yanlışsız ve kopyasız bitir', () => (P.flawless || 0) >= 1],
  ['seri3', 'Üç gün', '3 gün üst üste çalış', () => P.streak >= 3],
  ['seri7', 'Bir hafta', '7 gün üst üste çalış', () => P.streak >= 7],
  ['usta', 'Usta', 'Bir derste 3/3 seviyeye ulaş', () => ALL.some(l => cntOf(l.id) >= 3)],
  ['pratik5', 'Tekrarcı', '5 günlük tekrar oturumu', () => (P.practice || 0) >= 5],
  ['xp500', '500 XP', 'Toplam 500 XP topla', () => P.xp >= 500],
  ['junior', 'Junior', 'Bütün Junior derslerini bitir', () => lvlLessons('Junior').every(l => P.done[l.id])],
  ['mid', 'Mid', 'Bütün Mid derslerini bitir', () => lvlLessons('Mid').every(l => P.done[l.id])],
  ['senior', 'Senior', 'Bütün Senior derslerini bitir', () => lvlLessons('Senior').every(l => P.done[l.id])],
];
function checkAch() {
  P.ach = P.ach || {};
  const fresh = ACH.filter(([id, , , t]) => !P.ach[id] && t());
  fresh.forEach(([id]) => { P.ach[id] = todayStr(); });
  if (fresh.length) save();
  return fresh;
}
function achHtml() {
  P.ach = P.ach || {};
  const n = ACH.filter(([id]) => P.ach[id]).length;
  return `<div class="card"><h3>Rozetler · ${n}/${ACH.length}</h3><div class="badges">${ACH.map(([id, t, d]) => `<div class="badge ${P.ach[id] ? 'on' : ''}"><span class="bi">${P.ach[id] ? ICON.star : ICON.lock}</span><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div></div>`;
}
const announce = fresh => setTimeout(() => fresh.forEach((a, i) => setTimeout(() => toast('Yeni rozet: <b>' + esc(a[1]) + '</b>'), i * 900)), 500);

/* ---------- Zayıf satırlar (aralıklı tekrar) ---------- */
function assignKeys() {
  ALL.forEach(l => l.steps.forEach((s, si) => { if (s.type === 'code') s.lines.forEach((ln, i) => { if (ln && !ln._k) ln._k = l.id + '|' + si + '|' + i; }); }));
}
const weakCount = () => Object.values(P.weak || {}).filter(v => v > 0).length;
function markWeak(lines, bad) {
  P.weak = P.weak || {};
  lines.forEach(ln => { if (!ln || !ln._k) return; if (bad) P.weak[ln._k] = (P.weak[ln._k] || 0) + 1; else if (P.weak[ln._k]) P.weak[ln._k]--; });
  save();
}
function practiceOk(lines) { S.ok = (S.ok || 0) + 1; SND.ok(); markWeak(lines, false); }
function practiceBad(lines) { markWeak(lines, true); loseHeart(); }

/* ---------- Alıştırma üreticileri ---------- */
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wOf = ln => 1 + 3 * ((P.weak || {})[ln._k] || 0);
function pickW(items, w) { const tot = items.reduce((a, x) => a + w(x), 0); let r = Math.random() * tot; for (const x of items) { r -= w(x); if (r <= 0) return x; } return items[items.length - 1]; }
const realLines = s => s.lines.map((ln, i) => ({ ln, i })).filter(x => x.ln);
const srcInfo = src => ({ lang: src.s.lang, path: src.s.path, title: src.s.title, from: src.l });

function mkParsons(src) {
  const rl = realLines(src.s); if (rl.length < 3) return null;
  const n = Math.min(6, rl.length), focus = rl.indexOf(pickW(rl, x => wOf(x.ln)));
  const start = Math.max(0, Math.min(rl.length - n, focus - 2));
  const seg = rl.slice(start, start + n).map(x => x.ln);
  if (new Set(seg.map(x => x.c)).size < 3) return null;
  let order = shuffle(seg.map((_, k) => k));
  if (order.every((k, j) => seg[k].c === seg[j].c)) order = order.reverse();
  return { type: 'parsons', ...srcInfo(src), lines: seg, order };
}
const SKIPTOK = new Set(['import', 'package', 'public', 'return', 'const', 'export']);
function mkCloze(src) {
  const rl = realLines(src.s).filter(x => /[A-Za-z]{3,}/.test(x.ln.c));
  if (!rl.length) return null;
  const x = pickW(rl, y => wOf(y.ln)), c = x.ln.c;
  const toks = [...c.matchAll(/[A-Za-z_][A-Za-z0-9_]*/g)].filter(m => m[0].length >= 3 && !SKIPTOK.has(m[0]));
  if (!toks.length) return null;
  const tk = toks[Math.random() * toks.length | 0];
  const ctx = []; for (let k = Math.max(0, x.i - 2); k <= Math.min(src.s.lines.length - 1, x.i + 2); k++) ctx.push({ ln: src.s.lines[k], cur: k === x.i });
  return { type: 'cloze', ...srcInfo(src), ln: x.ln, before: c.slice(0, tk.index), token: tk[0], after: c.slice(tk.index + tk[0].length), ctx };
}
const MUT = [
  [/([\w.]+(?:\(\))?)\.equals\(([\w.]+)\)/, '$1 == $2'],
  [/([\w.()]+)\.compareTo\(([\w.]+)\) (<=|<|>=|>) 0/, '$1 $3 $2'],
  [/^this\.balance = (this\.balance\.(add|subtract)\(amount\);)$/, '$1'],
  [/^this\.(\w+) = (\w+);$/, '$1 = $2;'],
  [/private BigDecimal/, 'private double'],
  [/^@RestController$/, '@Controller'],
  [/^\}, \[\]\);$/, '});'],
  [/await fetch/, 'fetch'],
  [/\bString\b/, 'string'],
  [/\bLong\b/, 'long'],
  [/"([^"]*)"/, "'$1'"],
  [/;$/, ''],
  [/\{$/, ''],
  [/^(import|package|public|private|return) /, (m, w) => w[0].toUpperCase() + w.slice(1) + ' '],
  [/\b([A-Z][a-z]+)([A-Z]\w*)/, (m, a, b) => a.toLowerCase() + b],
];
function mutate(ln, lang) {
  for (const [re, to] of MUT) {
    if (!re.test(ln.c)) continue;
    const mt = ln.c.replace(re, to);
    if (mt === ln.c) continue;
    const r = evalLine(ln, mt, lang);
    if (!r.ok) return { text: mt, msg: r.msg };
  }
  return null;
}
function mkBug(src) {
  const rl = realLines(src.s); if (rl.length < 4) return null;
  const cands = rl.filter(x => x.ln.c.length > 3 && mutate(x.ln, src.s.lang)); if (!cands.length) return null;
  const x = pickW(cands, y => wOf(y.ln)), pos = rl.indexOf(x);
  const start = Math.max(0, Math.min(rl.length - 4, pos - (Math.random() * 4 | 0)));
  const seg = rl.slice(start, start + 4), mu = mutate(x.ln, src.s.lang);
  return { type: 'bug', ...srcInfo(src), lines: seg.map(y => y.ln), bad: seg.indexOf(x), text: mu.text, msg: mu.msg };
}
function mkRecall(src) {
  const rl = realLines(src.s).filter(x => x.ln.c.length > 8); if (!rl.length) return null;
  const x = pickW(rl, y => wOf(y.ln));
  return { type: 'code', lang: src.s.lang, title: src.s.title, path: src.s.path, from: src.l, intro: `Açıklamadan hatırla ve yaz. Bu satır <b>${esc(src.l.title)}</b> dersinden.`, lines: [Object.assign({}, x.ln, { i: 0 })] };
}

function startPractice() {
  const pool = ALL.filter(l => P.done[l.id]);
  if (!pool.length) return toast('Önce bir ders bitir; tekrar o dersten alıştırma üretir.');
  const srcs = [], quizzes = [];
  pool.forEach(l => l.steps.forEach(s => { if (s.type === 'code') srcs.push({ l, s }); if (s.type === 'quiz') quizzes.push(s); }));
  const sw = src => 1 + src.s.lines.filter(Boolean).reduce((a, ln) => a + ((P.weak || {})[ln._k] || 0), 0) * 2;
  const mk = { parsons: mkParsons, cloze: mkCloze, bug: mkBug, recall: mkRecall };
  const steps = [];
  ['parsons', 'cloze', 'bug', 'recall', 'quiz', 'cloze', 'parsons', 'bug', 'quiz', 'recall'].forEach(t => {
    if (t === 'quiz') { if (quizzes.length) { const q = quizzes[Math.random() * quizzes.length | 0]; if (!steps.includes(q)) steps.push(q); } return; }
    for (let k = 0; k < 8 && srcs.length; k++) { const st = mk[t](pickW(srcs, sw)); if (st) { steps.push(st); break; } }
  });
  if (!steps.length) return toast('Tekrar için henüz yeterli alıştırma yok.');
  const lesson = { id: 'practice', title: 'Günlük tekrar', num: '★', practice: true, steps, vs: '', study: [] };
  S = { lesson, steps, cnt: 0, i: 0, hearts: 5, wrong: 0, kopya: 0, ok: 0, ghost: 'desc', fb: null, st: {}, hint: null };
  renderLesson(); window.scrollTo(0, 0);
}

/* ---------- Alıştırma ekranları ---------- */
function parsonsHtml(s) {
  return `<h2>Satırları doğru sıraya diz</h2><p class="intro"><b>${esc(s.from.title)}</b> dersinden, <code>${esc(s.title)}</code>. Alttaki satırlara dokunarak sırayla yerleştir; yerleştirdiğin bir satıra dokunursan geri döner.</p>
  <div class="vsc"><div class="vsc-title"><span class="logo"></span><span class="t">${esc(s.title)}</span></div><div class="pans" id="pans"></div></div>
  <div class="pbank" id="pbank"></div>`;
}
function renderParsons() {
  const s = step(), st = S.st;
  $('#pans').innerHTML = st.ans.length ? st.ans.map((k, j) => `<button class="pchip in ${st.badAt === j ? 'bad' : ''}" data-act="pans" data-j="${j}" style="--ind:${s.lines[k].i}"><span class="pn">${j + 1}</span><span>${esc(s.lines[k].c)}</span></button>`).join('') : '<p class="pempty">Satırlar buraya gelecek.</p>';
  $('#pbank').innerHTML = s.order.filter(k => !st.ans.includes(k)).map(k => `<button class="pchip" data-act="pchip" data-k="${k}">${esc(s.lines[k].c)}</button>`).join('');
  renderFooter();
}
function checkParsons() {
  const s = step(), st = S.st;
  if (st.ans.length < s.lines.length) { S.fb = { kind: 'bad', title: 'Eksik', msg: 'Önce bütün satırları yerleştir.' }; return renderFooter(); }
  const j = st.ans.findIndex((k, i) => s.lines[k].c !== s.lines[i].c);
  if (j < 0) { practiceOk(s.lines); S.fb = { kind: 'ok', title: 'Sıra doğru!', msg: 'Kodun akışını hatırlıyorsun.' }; }
  else { st.badAt = j; practiceBad([s.lines[j]]); S.fb = { kind: 'bad', title: `${j + 1}. satırdan itibaren sıra yanlış`, msg: `Orada olması gereken: <code>${esc(s.lines[j].c)}</code>. ${esc(explain(s.lines[j]))}`, next: true }; }
  renderParsons();
}
function clozeHtml(s) {
  const rows = s.ctx.map(({ ln, cur }) => !ln ? '<div class="pl">&nbsp;</div>'
    : cur ? `<div class="pl cur" style="--ind:${ln.i}">${esc(s.before)}<input id="cz-${S.i}" class="czin" spellcheck="false" autocomplete="off" autocapitalize="off" style="width:${Math.max(5, s.token.length + 2)}ch" aria-label="Boşluğa gelen kelime">${esc(s.after)}</div>`
    : `<div class="pl dim" style="--ind:${ln.i}">${esc(ln.c)}</div>`).join('');
  return `<h2>Boşluğu doldur</h2><p class="intro"><b>${esc(s.from.title)}</b> dersinden, <code>${esc(s.title)}</code>. Eksik kelimeyi yaz ve <kbd>Enter</kbd>'a bas.</p>
  <div class="vsc"><div class="vsc-title"><span class="logo"></span><span class="t">${esc(s.title)}</span></div><div class="pans">${rows}</div></div>
  <p class="small">Satırın görevi: ${esc(s.ln.d)}</p>`;
}
function checkCloze() {
  const s = step(), v = (($('.czin') || {}).value || '').trim();
  if (!v) return;
  if (v === s.token) { practiceOk([s.ln]); S.fb = { kind: 'ok', title: 'Doğru!', msg: esc(explain(s.ln)) }; }
  else {
    const caseOnly = v.toLowerCase() === s.token.toLowerCase();
    practiceBad([s.ln]);
    S.fb = { kind: 'bad', title: caseOnly ? 'Harf hatası' : 'Bu değil', msg: `${caseOnly ? 'Büyük/küçük harfe dikkat. ' : ''}Doğrusu <code>${esc(s.token)}</code>. Tam satır: <code>${esc(s.ln.c)}</code>`, next: true };
  }
  renderFooter();
}
function bugHtml(s) {
  return `<h2>Hatayı bul</h2><p class="intro"><b>${esc(s.from.title)}</b> dersinden, <code>${esc(s.title)}</code>. Bu satırlardan birinde hata var. Hangisi?</p>
  <div class="opts">${s.lines.map((ln, j) => `<button class="opt code" data-act="pick" data-i="${j}"><span class="n">${j + 1}</span><code>${esc(j === s.bad ? s.text : ln.c)}</code></button>`).join('')}</div>`;
}
function checkBug() {
  const s = step(), btns = document.querySelectorAll('.opt'), j = S.st.sel;
  btns[s.bad].classList.add('right'); btns[s.bad].classList.remove('sel');
  const fix = ` Doğrusu: <code>${esc(s.lines[s.bad].c)}</code>`;
  if (j === s.bad) { practiceOk([s.lines[s.bad]]); S.fb = { kind: 'ok', title: 'Buldun!', msg: esc(s.msg) + fix }; }
  else { btns[j].classList.add('wrong'); practiceBad([s.lines[s.bad]]); S.fb = { kind: 'bad', title: `Hata ${s.bad + 1}. satırdaydı`, msg: esc(s.msg) + fix, next: true }; }
  renderFooter();
}
function finishPractice() {
  const total = S.steps.length, ok = Math.min(S.ok || 0, total), earned = 5 + ok * 2;
  addXp(earned); P.practice = (P.practice || 0) + 1; touchStreak(); save(); renderStats();
  const fresh = checkAch(); SND.win(); if (ok >= total - 1) confetti();
  main.innerHTML = `<div class="done-wrap"><div class="eyebrow">Günlük tekrar bitti</div><h2>${ok}/${total} doğru</h2>
    <div class="tiles">
      <div class="tile" style="border-color:var(--ok)"><div class="h" style="background:var(--ok)">Kazanılan XP</div><div class="v">+${earned}</div></div>
      <div class="tile" style="border-color:var(--accent)"><div class="h" style="background:var(--accent)">Bugün</div><div class="v">${dayXp()}/${P.goal || 20}</div></div>
      <div class="tile" style="border-color:var(--bad)"><div class="h" style="background:var(--bad)">Zayıf satır</div><div class="v">${weakCount()}</div></div></div>
    <div class="card"><h3>Neden işe yarıyor?</h3><p style="margin:0">Bilgiyi hafızadan geri çağırmak, tekrar okumaktan daha kalıcıdır. Zorlandığın satırlar sonraki tekrarlarda daha sık gelir; doğru yaptıkça seyrekleşir.</p></div>
    <div class="row-btns"><button class="btn g" data-act="practice">Bir tur daha</button><button class="btn ghost" data-act="home">Patikaya dön</button></div></div>`;
  S = null; window.scrollTo(0, 0); announce(fresh);
}
function practiceCardHtml() {
  const done = ALL.filter(l => P.done[l.id]).length, g = P.goal || 20, x = dayXp(), wk = weakCount();
  return `<section class="pcard"><div class="pc-text"><div class="tag">Günlük tekrar</div><h2>${done ? 'Unutmadan önce tekrar et' : 'İlk dersi bitirince açılır'}</h2>
    <p>${done ? `Bitirdiğin ${done} dersten karışık alıştırmalar: satırları sırala, boşluğu doldur, hatayı bul, açıklamadan yaz.${wk ? ` Zorlandığın ${wk} satır daha sık gelir.` : ''}` : 'Tekrar oturumu bitirdiğin derslerden alıştırma üretir ve zorlandığın satırları daha sık sorar.'}</p></div>
    <div class="pc-side"><div class="ringwrap"><svg viewBox="0 0 44 44" class="ring" aria-hidden="true"><circle cx="22" cy="22" r="18" class="rb"/><circle cx="22" cy="22" r="18" class="rf" stroke-dasharray="${(Math.min(1, x / g) * 113.1).toFixed(1)} 113.1"/></svg><span class="rt" aria-label="Günlük hedef">${x}/${g}</span></div>
    <button class="btn" data-act="practice" ${done ? '' : 'disabled'}>Tekrara başla</button></div></section>`;
}

/* ---------- Kaynaklar sayfası ---------- */
const YT = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const RES = [
  ['Açık kaynak banka backend projeleri', 'Kod okuma alıştırması için. Kopyalama; paket yapısına, isimlendirmeye ve kuralların nerede durduğuna bak.', [
    ['apache/fineract', 'https://github.com/apache/fineract', 'Gerçek ölçekte açık kaynak core banking. Spring Boot ile tek jar olarak çalışır; muhasebe, kredi, tasarruf modülleri.'],
    ['brtacer/BankofMars', 'https://github.com/brtacer/BankofMars', 'Mikroservis banka: Account, Transaction, Card, Customer, Auth servisleri, API Gateway ve Config Server. Transfer RabbitMQ mesajıyla AccountService\'e gider. Lisans dosyası yok: sadece okuma için.'],
    ['radek203/MiniBankProject', 'https://github.com/radek203/MiniBankProject', 'Dağıtık banka simülasyonu: Java 21, Spring Boot 3, Kafka.'],
    ['kartik1502/Spring-Boot-Microservices-Banking-Application', 'https://github.com/kartik1502/Spring-Boot-Microservices-Banking-Application', 'Spring Data JPA, Spring Cloud ve Spring Security ile mikroservis banka.'],
    ['spring-projects/spring-petclinic', 'https://github.com/spring-projects/spring-petclinic', 'Banka değil ama Spring\'in referans uygulaması: en temiz başlangıç.'],
    ['Java Guides: Banking Application using Spring Boot', 'https://www.javaguides.net/2023/08/banking-application-using-spring-boot.html', 'Yazılı adım adım banka REST API rehberi (JPA, MySQL).']]],
  ['React Native banka ve fintech uygulamaları', 'Ekran akışları, klasör yapısı ve form/doğrulama kalıpları için.', [
    ['edrickleong/smartbank', 'https://github.com/edrickleong/smartbank', 'Expo Router grupları: (onboarding) ve (unauthenticated); react-hook-form + zod; Supabase. Lisans dosyası yok: sadece okuma için.'],
    ['obytes/react-native-template-obytes', 'https://github.com/obytes/react-native-template-obytes', 'MIT. src/lib/api: axios istemcisi ve React Query sağlayıcısı; env.ts ile zod doğrulamalı ortam değişkenleri.'],
    ['FreeAppSource/bank-finance-app', 'https://github.com/FreeAppSource/bank-finance-app', 'Expo Router; her ekran bir dosya.'],
    ['codingwithashu/spendy-react-native', 'https://github.com/codingwithashu/spendy-react-native', 'API katmanı ekranlardan ayrı (src/lib/api).'],
    ['dluismendezpy/coop-bank-app', 'https://github.com/dluismendezpy/coop-bank-app', 'Apache-2.0 lisanslı React Native banka uygulaması.'],
    ['SiddharthSsb11/rn-fintech', 'https://github.com/SiddharthSsb11/rn-fintech', 'Expo Go ile çalışan fintech arayüzü.'],
    ['ReactNativeNews/React-Native-Apps', 'https://github.com/ReactNativeNews/React-Native-Apps', 'Açık kaynak React Native uygulamaları listesi.']]],
  ['Türkçe eğitmenler ve kurslar', 'Bir kavram oturmadığında önce Türkçe anlatımla zemini tazele, sonra derse dön.', [
    ['Enes Bayram', YT('Enes Bayram Spring Boot'), 'Java ve Spring Boot konu anlatımları.'],
    ['Engin Demiroğ', YT('Engin Demiroğ Java Spring'), 'Java, Spring ve yazılım mimarisi; BTK Akademi eğitmeni.'],
    ['Sadık Turan', YT('Sadık Turan React'), 'React ve JavaScript anlatımları.'],
    ['BTK Akademi', 'https://www.btkakademi.gov.tr', 'Ücretsiz Türkçe Java, Spring, Git, Docker kursları.'],
    ['Techcareer: React Native Eğitimi', 'https://www.techcareer.net/courses/react-native-egitimi', 'Ücretsiz, Türkçe, 28 derslik React Native kursu.']]],
  ['Spring ve Java uzmanları', 'Konunun en iyilerinden derinleşmek için.', [
    ['Josh Long', 'https://spring.io/authors/joshlong', 'Spring Developer Advocate, Java Champion; "This Week in Spring".'],
    ['Dan Vega', 'https://www.danvega.dev', 'Spring Boot ve Spring Security üzerine kısa, güncel videolar.'],
    ['Vlad Mihalcea', 'https://vladmihalcea.com', 'JPA ve Hibernate performansı; N+1, kilitleme, transaction.'],
    ['Laur Spilca', YT('Laur Spilca Spring Security'), '"Spring Security in Action" kitabının yazarı.'],
    ['Amigoscode', YT('Amigoscode Spring Boot full course'), 'Spring Boot tam kurs anlatımları.'],
    ['Baeldung', 'https://www.baeldung.com', 'Neredeyse her Spring sorusunun yazılı cevabı.'],
    ['Spring Guides', 'https://spring.io/guides', 'Resmi, kısa, çalışır örnekler.']]],
  ['React ve React Native uzmanları', 'Mobil tarafta derinleşmek için.', [
    ['TkDodo (Dominik Dorfmeister)', 'https://tkdodo.eu/blog/', 'React Query bakımcısı; sunucu durumu üzerine en iyi yazılar.'],
    ['Kent C. Dodds', 'https://kentcdodds.com/blog', 'React testleri ve Testing Library.'],
    ['William Candillon', YT('William Candillon Can it be done in React Native'), 'React Native animasyon ve performans.'],
    ['notJust.dev', YT('notJust dev React Native'), 'Uçtan uca React Native uygulama yapımları.'],
    ['Expo belgeleri', 'https://docs.expo.dev', 'Expo Router, SecureStore, EAS Build.'],
    ['react.dev', 'https://react.dev/learn', 'React\'in resmi öğrenme yolu.']]],
  ['Türkiye\'de bankacılık', 'Türk banka uygulamalarının kaynak kodu kapalıdır; ama uydukları kurallar ve bazı istemciler açıktır. Ünite 21 bunlardan yazıldı.', [
    ['ÖHVPS API İlke ve Kuralları', 'https://ohvps.github.io/', 'BKM\'nin açık bankacılık standardı: HBH, ÖBH, rıza akışı, X-Request-ID gibi zorunlu başlıklar. Aktif sürüm 2.0.1.'],
    ['BKM: Ödeme Hizmetleri Veri Paylaşım Servisleri', 'https://bkm.com.tr/urunler-ve-hizmetler/odeme-hizmetleri-veri-paylasim-servisleri/', 'Katılımcı bankalar ve hizmetlerin tanımı.'],
    ['TCMB: FAST ve EFT', 'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Temel+Faaliyetler/Odeme+Sistemleri/Turkiyedeki+Odeme+Sistemleri/Elektronik+Fon+Transfer+%28EFT%29+Sistemi', '7/24 anlık ödeme sistemi FAST\'in resmi tanımı.'],
    ['BKM: Kolay Adres', 'https://bkm.com.tr/urunler-ve-hizmetler/kolay-adres/', 'Telefon, e-posta, TCKN ile para gönderme; en fazla 5 tanım.'],
    ['iyzico/iyzipay-java', 'https://github.com/iyzico/iyzipay-java', 'MIT. Türk ödeme kuruluşunun Java istemcisi: HMAC-SHA256 imzalama, BigDecimal tutarlar.'],
    ['Vikipedi: IBAN', 'https://tr.wikipedia.org/wiki/IBAN', 'TR IBAN 26 hane: TR + 2 kontrol + 5 banka kodu + 1 rezerv + 16 hesap; mod 97 doğrulama.']]],
  ['Bu sitenin öğrenme yöntemi', 'Alıştırma türlerinin dayandığı araştırmalar.', [
    ['Parsons Problems and Beyond (sistematik literatür taraması)', 'https://acris.aalto.fi/ws/portalfiles/portal/131069230/Parsons_Problems_and_Beyond_-_Systematic_Literature_Review_and_Empirical_Study_Designs_.pdf', 'Satır sıralama alıştırmalarının etkisi üzerine yapılan çalışmaların derlemesi.'],
    ['Parsons problemleri ve öz yeterlik (arXiv)', 'https://arxiv.org/abs/2311.18115', 'Satır sıralamanın, sıfırdan kod yazmaya göre daha az bilişsel yük getirdiğini tartışan çalışma.']]],
];
/* ---------- İlerlemeyi taşı (her adres ve tarayıcı ayrı saklar) ---------- */
function backupHtml() {
  return `<div class="card"><h3>İlerlemeni taşı</h3><p style="margin:0 0 8px">İlerleme her tarayıcıda ve her adreste ayrı saklanır. Başka bir cihaza ya da adrese geçerken kodu kopyala, orada yapıştır.</p>
    <div class="links"><button class="chip" data-act="bk-copy">Kodu kopyala</button><button class="chip" data-act="bk-open">Kod yapıştır</button></div>
    <div id="bk" hidden><textarea id="bk-text" class="bk-text" rows="3" spellcheck="false" aria-label="İlerleme kodu"></textarea><button class="chip" data-act="bk-load">Yükle</button></div></div>`;
}
const encodeP = () => btoa(unescape(encodeURIComponent(JSON.stringify(P))));
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'bk-copy') {
    const code = encodeP();
    const show = () => { $('#bk').hidden = false; const t = $('#bk-text'); t.value = code; t.select(); toast('Kodu seçtim; Ctrl+C ile kopyala.'); };
    try { navigator.clipboard.writeText(code).then(() => toast('İlerleme kodu kopyalandı.'), show); } catch (err) { show(); }
  }
  if (a === 'bk-open') { $('#bk').hidden = false; $('#bk-text').focus(); }
  if (a === 'bk-load') {
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob($('#bk-text').value.trim()))));
      if (!d || typeof d.done !== 'object') throw new Error('biçim');
      P = Object.assign({ done: {}, count: {}, xp: 0, streak: 0, last: null }, d);
      save(); renderHome(); toast('İlerleme yüklendi.');
    } catch (err) { toast('Kod okunamadı. Tamamını kopyaladığından emin ol.'); }
  }
});

/* ---------- Gerçek kodu oku ---------- */
function readHtml(s) {
  const lines = s.code.split('\n'), at = {};
  s.notes.forEach(([n], k) => { at[n] = (at[n] ? at[n] + ',' : '') + (k + 1); });
  return `<h2>${esc(s.title)}</h2><p class="intro">${s.intro}</p>
  <div class="vsc"><div class="vsc-title"><span class="logo"></span><span class="t">${esc(s.src.path.split('/').pop())} · ${esc(s.src.repo)}</span></div>
    <div class="crumb">${esc(s.src.path)}</div>
    <div class="rlines">${lines.map((t, i) => `<div class="rl${at[i + 1] ? ' mark' : ''}"><span class="g">${at[i + 1] ? `<b>${at[i + 1]}</b>` : i + 1}</span><span class="ro">${esc(t) || ' '}</span></div>`).join('')}</div></div>
  <ol class="rnotes">${s.notes.map(([, t]) => `<li>${t}</li>`).join('')}</ol>
  <p class="small">Kaynak: <a href="${s.src.url}" target="_blank" rel="noopener">${esc(s.src.repo)} / ${esc(s.src.path)}</a> · Lisans: ${esc(s.src.license)} · Öğrenme amaçlı kısa alıntı.</p>`;
}

function renderResources() {
  S = null; renderStats();
  main.innerHTML = `<div class="res"><div class="eyebrow">Kaynaklar</div><h1 class="res-h">Banka projeleri, eğitmenler ve uzmanlar</h1>
    <p class="intro">Dersler bu kaynaklardaki kalıplardan beslenir. Videolar için bağlantılar YouTube aramasına gider; güncel olanı seç.</p>
    ${RES.map(([h, d, items]) => `<section class="card"><h3>${esc(h)}</h3><p style="margin:0 0 8px">${esc(d)}</p>${items.map(([n, u, w]) => `<div class="repo"><a href="${u}" target="_blank" rel="noopener">${esc(n)}</a><span>${esc(w)}</span></div>`).join('')}</section>`).join('')}
    <div class="row-btns"><button class="btn ghost" data-act="home">Patikaya dön</button></div></div>`;
  window.scrollTo(0, 0);
}
