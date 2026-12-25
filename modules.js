/* Help, Progress and Community modules - ported from Patient Dashboard Version 2.0 */
Object.assign(P, {
  mic: '<path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.2-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6M18 14.8c2 .7 3.2 2.5 3.5 5.2"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  stetho: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v2a4 4 0 0 0 8 0v-1"/><circle cx="18" cy="12" r="2"/>',
  sofa: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 12a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v5H3z"/>',
  hands: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  left: '<path d="M15 6l-6 6 6 6"/>',
  pencil: '<path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M14 7l3 3"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.500 6-3v-4.500"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',
  out: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
});

const mdHead = t => `<div class="layer-top fin-head md-head"><button class="plain-btn" data-act="close-layer" aria-label="Back">${ic('back', 22)}</button><span class="fh-t">${t}</span><span class="md-sp"></span></div>`;
const mdLayer = (title, body, cls = '') => pushLayer(`${mdHead(title)}<div class="layer-body md-body">${body}</div>`, 'md-layer ' + cls);

/* ═════════ HELP ═════════ */
const CONTACTS = {
  crisis: [
    ['#C97B6F', '988', '988 Suicide & Crisis Lifeline', 'Free & confidential · 24/7 · call or text', '', [['call', 'tel:988'], ['text', 'sms:988']]],
    ['#4A6D9A', 'chat', 'Crisis Text Line', 'Text HOME to 741741 · 24/7', '', [['text', 'sms:741741&body=HOME']]]
  ],
  team: [
    ['#6E9E80', 'headset', 'Daniel Ruiz', 'Your recovery coach', '(310) 555-0142', [['call', 'tel:3105550142'], ['text', 'sms:3105550142']]],
    ['#4A90D9', 'hands', 'Tasha Brooks', 'Your recovery coach', '(310) 555-0188', [['call', 'tel:3105550188'], ['text', 'sms:3105550188']]],
    ['#C97B6F', 'compass', 'Mike R.', 'Sponsor', '(323) 555-0117', [['call', 'tel:3235550117'], ['text', 'sms:3235550117']]]
  ],
  support: [
    ['#C0504A', 'heart', 'Mom (Linda)', 'Family', '(562) 555-0193', [['call', 'tel:5625550193'], ['text', 'sms:5625550193']]],
    ['#E0A93C', 'smile', 'Jack P.', 'Supportive friend', '(213) 555-0175', [['call', 'tel:2135550175'], ['text', 'sms:2135550175']]],
    ['#C97B8A', 'heart', 'Sam', 'Loved one', '(310) 555-0151', [['call', 'tel:3105550151'], ['text', 'sms:3105550151']]],
    ['#C97B6F', 'compass', 'Mike R.', 'Sponsor', '(323) 555-0117', [['call', 'tel:3235550117'], ['text', 'sms:3235550117']]],
    ['#6E9E80', 'headset', 'Daniel Ruiz', 'Your recovery coach', '(310) 555-0142', [['call', 'tel:3105550142'], ['text', 'sms:3105550142']]],
    ['#4A90D9', 'hands', 'Tasha Brooks', 'Your recovery coach', '(310) 555-0188', [['call', 'tel:3105550188'], ['text', 'sms:3105550188']]],
    ['#8A6FB0', 'sofa', 'Dr. Elena Rivera', 'Therapist · LCSW', '', [['email', 'mailto:e.rivera@clinic.example']]],
    ['#4FA3A3', 'stetho', 'Dr. Sarah Okafor', 'Your doctor · MD', '', [['email', 'mailto:s.okafor@clinic.example']]]
  ]
};
const ctRow = ([bg, icon, name, role, num, btns]) => `<div class="ct-row"><span class="ct-av" style="background:${bg}">${/^\d+$/.test(icon) ? icon : ic(icon, 20, 1.8)}</span>
  <div class="ct-main"><b>${name}</b><small>${role}</small>${num ? `<em>${num}</em>` : ''}</div>
  <div class="ct-btns">${btns.map(([k, h]) => `<a class="ct-btn ${k}" href="${h}">${ic(k === 'call' ? 'phone' : k === 'email' ? 'mail' : 'sms', 15, 2)}${k[0].toUpperCase() + k.slice(1)}</a>`).join('')}</div></div>`;
const call911 = () => `<a class="md-911" href="tel:911"><span class="md-911-ic">${ic('phone', 22, 1.8)}</span><div><b>Call 911</b><small>Overdose or medical emergency - call now</small></div><span class="md-go">${ic('chev', 16, 2.2)}</span></a>`;
const mdOpt = (act, tone, icon, t, d) => `<button class="md-opt t-${tone}" data-act="${act}"><span class="md-opt-ic">${ic(icon, 22, 1.8)}</span><div><b>${t}</b><small>${d}</small></div><span class="md-go">${ic('chev', 16, 2.2)}</span></button>`;

function helpSheet() {
  mdLayer('Help', `${call911()}
    <div class="eyebrow md-eb">What's going on?</div>
    ${mdOpt('md-crisis', 'r', 'pulse', 'I’m in crisis', '988 Lifeline, crisis text line &amp; naloxone help')}
    ${mdOpt('md-urge', 'a', 'wave', 'I’m having cravings', 'Ride it out - breathing, grounding &amp; your people')}
    ${mdOpt('md-team', 'g', 'hands', 'Reach my support team', 'Family, friends, sponsor, coach, peer, therapist &amp; doctor')}
    <div class="eyebrow md-eb">New to the app?</div>
    ${mdOpt('md-guide', 'b', 'sparkle', 'App Help Guide', 'A quick tour of the app’s main features')}
    <div class="md-reassure">${ic('heart', 16, 1.8)}<span>Help is always one tap away, any time of day.</span></div>`);
}
function crisisScreen() {
  mdLayer('Crisis support', `${call911()}
    <div class="md-note"><b>Possible overdose?</b> Signs: can't wake them, slow or stopped breathing, blue lips or fingertips. <b>Call 911, give naloxone, stay with them.</b></div>
    <button class="ct-row ct-tap" data-act="md-nalox"><span class="ct-av" style="background:#7BA47E">${ic('pill', 20, 1.8)}</span><div class="ct-main"><b>Find naloxone near me</b><small>Pharmacies &amp; free distribution points</small></div>${ic('chev', 18, 2)}</button>
    <div class="eyebrow md-eb">More ways to get help right now</div>${CONTACTS.crisis.map(ctRow).join('')}
    <div class="eyebrow md-eb">Reach a person on your team</div>${CONTACTS.team.map(ctRow).join('')}
    <div class="md-foot"><span>${ic('leaf', 22, 1.7)}</span><b>This moment is not the whole story.</b><small>You've made it through hard moments before. You can make it through this one too.</small></div>`);
}
const soonScreen = (title, icon, t, d) => mdLayer(title, `<div class="empty-card"><span class="empty-ic">${ic(icon, 30, 1.5)}</span><h3>${t}</h3><p>${d}</p></div>`);

/* ═════════ PROGRESS ═════════ */
function _gen(n, from, to, lo, hi, seed) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = n > 1 ? i / (n - 1) : 0, base = from + (to - from) * t, w = Math.sin((i + seed) * 1.7) * (hi - lo) * .11 + Math.sin((i + seed) * .6) * (hi - lo) * .07;
    out.push(Math.max(lo, Math.min(hi, Math.round((base + w) * 10) / 10)));
  }
  return out;
}
const PG_DATA = {
  health: { label: 'Recovery Health', hex: '#455B8A', lo: 0, hi: 100, daily: _gen(84, 60, 78, 42, 92, 7), monthly: _gen(12, 56, 80, 42, 92, 17) },
  urge: { label: 'Urge', hex: '#D4736A', lo: 1, hi: 5, daily: _gen(84, 4.1, 2.4, 1, 5, 1), monthly: _gen(12, 4.3, 2.2, 1, 5, 11) },
  pain: { label: 'Pain', hex: '#C9A84C', lo: 1, hi: 5, daily: _gen(84, 3.8, 2.3, 1, 5, 2), monthly: _gen(12, 4.0, 2.1, 1, 5, 12) },
  stress: { label: 'Stressful Events', hex: '#8B7EC8', lo: 1, hi: 5, daily: _gen(84, 4.2, 2.2, 1, 5, 3), monthly: _gen(12, 4.4, 2.0, 1, 5, 13) },
  pleasant: { label: 'Pleasant Events', hex: '#4A7E5C', lo: 1, hi: 5, daily: _gen(84, 1.8, 3.7, 1, 5, 4), monthly: _gen(12, 1.6, 3.9, 1, 5, 14) },
  risky: { label: 'Risky Situations', hex: '#D4612A', lo: 1, hi: 5, daily: _gen(84, 4.5, 2.1, 1, 5, 5), monthly: _gen(12, 4.6, 1.9, 1, 5, 15) },
  sleep: { label: 'Sleep Quality', hex: '#4A90D9', lo: 1, hi: 5, daily: _gen(84, 2.0, 3.8, 1, 5, 6), monthly: _gen(12, 1.9, 4.0, 1, 5, 16) }
};
const PG_EMO = { health: '💙', urge: '⚡', pain: '🩹', stress: '😟', pleasant: '😊', risky: '⚠️', sleep: '🌙' };
const PG = { items: ['health'], tf: 'W', off: 0 };
const _DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], _MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function tfSeries(d, m, tf, off) {
  if (tf === 'W') { const end = d.length - 7 * off, start = Math.max(0, end - 7); return { data: d.slice(start, end), labels: _DOW.slice(0, end - start) }; }
  if (tf === 'M') { const x = d.slice(-28); return { data: x, labels: x.map((_, i) => i % 7 === 3 ? 'Wk ' + (Math.floor(i / 7) + 1) : '') }; }
  if (tf === '6M') return { data: m.slice(0, 6), labels: _MON.slice(0, 6) };
  return { data: m.slice(0, 12), labels: _MON.slice(0, 12) };
}
const PG_MAXOFF = 11;
function pgSmooth(xy) { return xy.map((q, i) => { if (!i) return `M${q[0].toFixed(1)} ${q[1].toFixed(1)}`; const p = xy[i - 1], mx = ((p[0] + q[0]) / 2).toFixed(1); return `C${mx} ${p[1].toFixed(1)} ${mx} ${q[1].toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join(' '); }
function pgChart() {
  const keys = PG.items, W = 330, H = 190, L = 34, T = 12, B = 26;
  const mixed = keys.length > 1 && keys.includes('health'), rightPad = mixed ? 34 : 10;
  const iw = W - L - rightPad, ih = H - T - B;
  const axis = (k, x, anchor) => { const d = PG_DATA[k], ticks = d.hi === 100 ? [0, 20, 40, 60, 80, 100] : [1, 2, 3, 4, 5]; return ticks.map(v => `<text x="${x}" y="${(T + ih - (v - d.lo) / (d.hi - d.lo) * ih + 3).toFixed(1)}" font-size="9" text-anchor="${anchor}" fill="${d.hex}">${v}</text>`).join(''); };
  let grid = `<line x1="${L}" x2="${L}" y1="${T}" y2="${T + ih}" stroke="rgba(31,42,55,.10)"/>`, lines = '', xl = '';
  (PG_DATA[keys[0]].hi === 100 ? [0, .2, .4, .6, .8, 1] : [0, .25, .5, .75, 1]).forEach(f => { grid += `<line x1="${L}" x2="${W - rightPad}" y1="${(T + ih * f).toFixed(1)}" y2="${(T + ih * f).toFixed(1)}" stroke="rgba(31,42,55,.06)"/>`; });
  keys.forEach((k, ki) => {
    const d = PG_DATA[k], s = tfSeries(d.daily, d.monthly, PG.tf, PG.off), n = s.data.length;
    const xy = s.data.map((v, i) => [L + (n > 1 ? i * iw / (n - 1) : iw / 2), T + ih - (v - d.lo) / (d.hi - d.lo) * ih]);
    if (ki === 0) xl = s.labels.map((t, i) => t ? `<text x="${xy[i][0].toFixed(1)}" y="${H - 8}" font-size="9" text-anchor="middle" fill="#8F9AA5">${t}</text>` : '').join('');
    const id = 'pgf' + ki;
    if (keys.length === 1) lines += `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d.hex}" stop-opacity=".26"/><stop offset="1" stop-color="${d.hex}" stop-opacity=".02"/></linearGradient></defs><path d="${pgSmooth(xy)} L${xy[n - 1][0].toFixed(1)} ${T + ih} L${xy[0][0].toFixed(1)} ${T + ih}z" fill="url(#${id})"/>`;
    lines += `<path d="${pgSmooth(xy)}" fill="none" stroke="${d.hex}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (n <= 14) lines += xy.map(q => `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3.4" fill="#fff" stroke="${d.hex}" stroke-width="2"/>`).join('');
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Trend chart">${grid}${axis(keys[0], L - 6, 'end')}${mixed ? axis(keys.find(k => k !== 'health'), W - rightPad + 6, 'start') : ''}${lines}${xl}</svg>`;
}
function pgStats() {
  const f = (d, v) => d.hi === 100 ? Math.round(v) : v.toFixed(1);
  return PG.items.map(k => {
    const d = PG_DATA[k], a = tfSeries(d.daily, d.monthly, PG.tf, PG.off).data, last = a[a.length - 1], first = a[0], avg = a.reduce((x, y) => x + y, 0) / a.length, dl = last - first, up = dl >= 0;
    const good = (d.hi === 100 || ['pleasant', 'sleep'].includes(k)) ? up : !up;
    return `<div class="pg-stat" style="--c:${d.hex}"><span class="pg-sl"><i></i>${d.label}</span><b>${f(d, last)}</b><span class="pg-sd ${good ? 'good' : 'warn'}">${up ? '▲' : '▼'} ${f(d, Math.abs(dl))}</span><small>avg ${f(d, avg)} · ${f(d, Math.min(...a))}–${f(d, Math.max(...a))}</small></div>`;
  }).join('');
}
function pgSpark(k) {
  const d = PG_DATA[k], a = d.daily.slice(-14), mn = Math.min(...a), mx = Math.max(...a), w = 64, h = 22;
  const xy = a.map((v, i) => [i * w / (a.length - 1), h - 3 - (v - mn) / ((mx - mn) || 1) * (h - 6)]);
  return `<svg class="pg-sp" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${pgSmooth(xy)}" fill="none" stroke="${d.hex}" stroke-width="2" stroke-linecap="round"/></svg>`;
}
function pgTitle() { const k = PG.items; return k.map(x => `<span style="color:${PG_DATA[x].hex}">${PG_DATA[x].label}</span>`).join('<span class="pg-vs"> vs </span>'); }
function pgPaint() {
  const v = $('#v-progress'); if (!v) return;
  $('#pg-title', v).innerHTML = pgTitle(); $('#pg-chart', v).innerHTML = pgChart();
  $$('.pg-tf button', v).forEach(b => b.classList.toggle('on', b.dataset.tf === PG.tf));
  const nav = $('#pg-nav', v); nav.hidden = PG.tf !== 'W';
  $('#pg-wk', v).textContent = PG.off === 0 ? 'This week' : PG.off === 1 ? 'Last week' : PG.off + ' weeks ago';
  $('#pg-prev', v).disabled = PG.off >= PG_MAXOFF; $('#pg-next', v).disabled = PG.off <= 0;
  $$('.pg-item', v).forEach(b => b.classList.toggle('on', PG.items.includes(b.dataset.k)));
  const hint = $('.pg-hint', v); if (hint) hint.textContent = PG.items.length >= 2 ? '2 of 2 selected. Tap one to swap it.' : PG.items.length + ' of 2 selected. Pick one more to compare.';
  $('#pg-legend', v).innerHTML = PG.items.map(k => `<span><svg width="30" height="10" viewBox="0 0 30 10"><path d="M0 5h30" stroke="${PG_DATA[k].hex}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="7 14" stroke-dashoffset="-1"/><circle cx="15" cy="5" r="4.2" fill="${PG_DATA[k].hex}"/></svg>${PG_DATA[k].label}</span>`).join('');
}
function renderProgress() {
  $('#v-progress').innerHTML = `<div class="wal-top"><h1>Progress</h1><p class="md-sub">See how your recovery health and daily factors trend over time.</p></div>
  <div class="pad"><div class="pg-card2"><div class="pg-h2"><b id="pg-title" class="pg-t"></b><button class="pg-info" data-act="pg-info" aria-label="About this chart">${ic('info', 22, 1.8)}</button></div><div class="pg-tf">${['W', 'M', '6M', 'Y'].map(t => `<button data-act="pg-tf" data-tf="${t}">${t}</button>`).join('')}</div>
    <div class="pg-nav" id="pg-nav"><button id="pg-prev" data-act="pg-wk" data-d="1" aria-label="Previous week">${ic('left', 18, 2)}</button><span id="pg-wk">This week</span><button id="pg-next" data-act="pg-wk" data-d="-1" aria-label="Next week">${ic('chev', 18, 2)}</button></div>
    <div id="pg-chart"></div><div class="pg-legend" id="pg-legend"></div></div>
  <div class="pg-card2"><b class="pg-t2">Compare factors</b><p class="pg-hint">Pick up to 2 to see them side by side.</p>
    <div class="pg-grid">${Object.keys(PG_DATA).map(k => `<button class="pg-item" style="--cat:${PG_DATA[k].hex}" data-act="pg-item" data-k="${k}"><span class="pg-n">${PG_DATA[k].label}</span></button>`).join('')}</div></div></div>`;
  pgPaint();
}

/* ═════════ COMMUNITY ═════════ */
const ROOMS = { community: ['💬', 'Community Room', '#4E7FA8'] };
const TINT = { blue: '#DEEAF4', sage: '#E1ECE2', gold: '#FAEFD6', coral: '#F8E5E2' };
const REACT = [['heart', 'heart', 'Been there', 'hearts', '#C56A5E'], ['support', 'sparkle', 'Proud of you', 'supports', '#C9973B'], ['strong', 'dumbbell', 'Stay strong', 'strong', '#4B77A6'], ['pray', 'shield', 'Holding you', 'pray', '#1F9D63']];
const mk = (id, user, tint, channel, time, text, hearts, supports, replies = [], extra = {}) => ({ id, user, tint, channel, time, text, hearts, supports, strong: 0, pray: 0, replies, ...extra });
const POSTS = [
  mk(9, 'northstar', 'gold', 'community', '12m ago', 'If today’s your first day back after a hard stretch - that’s not a demotion. Recovery isn’t linear for anyone in here. Proud of you for showing up.', 41, 19),
  mk(8, 'tidewalker', 'blue', 'community', '38m ago', 'Anyone else awake at 2am white-knuckling it? Just needed to say it somewhere.', 27, 8, [{ user: 'riverbend', text: 'Here. Not going anywhere. What’s the loudest thought right now?' }]),
  mk(104, 'stepbystep', 'blue', 'community', '40m ago', '90 days today. Working Step 4 with my sponsor this week - the searching-and-fearless part is no joke. Anyone got a gentle way to think about the resentment list?', 52, 31, [{ user: 'Marcus T.', text: 'Recovery coach here - a lot of people write the resentment first and the “my part” column last, on a different day. You don’t have to do it all in one sitting.' }]),
  mk(7, 'Denise R.', 'blue', 'community', '1h ago', 'Question from a few of you this week: yes, it’s normal for cravings to spike around custody visits. It’s a trigger, not a setback. Plan the hour before and the hour after, not just the visit itself.', 63, 22),
  mk(103, 'toolbox', 'gold', 'community', '1h ago', 'Used the SMART cost-benefit worksheet on my 5pm craving instead of just white-knuckling. Writing down what using would actually cost me tomorrow killed most of the urge.', 38, 16),
  mk(6, 'emberly', 'coral', 'community', '2h ago', 'Does buprenorphine make anyone else feel foggy in the mornings, or is that just me still adjusting?', 9, 4, [{ user: 'James O.', text: 'Common in the first few weeks - worth mentioning your dose timing to your prescriber. Mine moved mine to bedtime and it helped a lot.' }]),
  mk(102, 'stillwater', 'sage', 'community', '2h ago', 'Reminder for anyone sitting with a craving right now: you can watch it rise and pass without acting on it. It’s a wave, not a command. Ten slow breaths - I’ll sit with you.', 74, 29),
  mk(5, 'quietpine', 'sage', 'community', '3h ago', 'Took my kid to school again this morning. Eight years ago I couldn’t have named her teacher. Small, but it’s mine.', 118, 54),
  mk(101, 'dawnlight', 'blue', 'community', '3h ago', 'Faith is the thing that gets me to my morning meeting some days. Not preaching to anyone - just grateful there’s a room here where I can say that without it being weird. What keeps you grounded?', 61, 24),
  mk(4, 'riverbend', 'sage', 'community', '5h ago', 'Nearest meeting is two counties over and today’s harder than usual. Anyone from a rural area have tips for the in-between days?', 14, 11),
  mk(256, 'tendergrief', 'blue', 'community', '1d ago', 'Grief and recovery both ask me to feel things. Taking it one breath at a time.', 68, 47),
  mk(257, 'slowtrust', 'sage', 'community', '1d ago', 'Rebuilding trust with my partner is slow. We agreed on weekly reflections and it’s helping.', 93, 7),
  mk(260, 'sunnyside', 'blue', 'community', '3d ago', 'Tried a pottery class last night. Terrible bowl, great time, zero cravings.', 81, 46)
];
const CM = { room: 'community', open: false, pick: 'community', draft: '', replying: new Set(), flagged: new Set(), support: 0 };
const cmRank = () => { const s = CM.support + 4 * 5; return s >= 400 ? 'Anchor' : s >= 180 ? 'Encourager' : s >= 60 ? 'Regular' : 'Neighbor'; };
const roomTag = c => { const r = ROOMS[c] || ['💬', 'Community', '#8A7D75']; return `<span class="croom" style="--rc:${r[2]}"><i>${r[0]}</i>${r[1]}</span>`; };
const AV_SKIN = ['#F2C9A5', '#E3A982', '#C98B63', '#A8714E', '#F7D6BC'], AV_HAIR = ['#2E2A29', '#5A3A29', '#8A5A3B', '#C9973B', '#3B4A5E', '#6B5DB0'];
const avHash = t => { let h = 7; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
function avatar(user, tint, size = 40) {
  const h = avHash(user), skin = AV_SKIN[h % 5], hair = AV_HAIR[(h >> 3) % 6], style = (h >> 6) % 4, bg = TINT[tint] || '#DEEAF4', top = AV_HAIR[(h >> 9) % 6];
  const hairBack = style === 1 ? `<path d="M10 24c-2-10 4-17 10-17s12 7 10 17c-1 5-3 8-3 8H13s-2-3-3-8z" fill="${hair}"/>` : '';
  const hairTop = [`<path d="M11 19c0-7 4-10 9-10s9 3 9 10c-3-3-6-4-9-4s-6 1-9 4z" fill="${hair}"/>`,
    `<path d="M11 20c0-8 4-11 9-11s9 3 9 11c-2-4-5-6-9-6s-7 2-9 6z" fill="${hair}"/>`,
    `<circle cx="20" cy="11" r="3.4" fill="${hair}"/><path d="M11 19c0-6 4-9 9-9s9 3 9 9c-3-3-6-4-9-4s-6 1-9 4z" fill="${hair}"/>`,
    `<path d="M11.5 18c1-6 4-8.5 8.5-8.5S27.500 12 28.500 18c-4-1-7-3-8.500-5-1.500 3-4 4.500-8.500 5z" fill="${hair}"/>`][style];
  return `<svg class="av-img" width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="${bg}"/>${hairBack}<path d="M5 40c1-8 7-11 15-11s14 3 15 11z" fill="${top}" opacity=".9"/><rect x="17" y="24" width="6" height="6" rx="2" fill="${skin}"/><ellipse cx="20" cy="19" rx="7.500" ry="8.500" fill="${skin}"/>${hairTop}<circle cx="17.200" cy="19.500" r=".9" fill="#2E2A29"/><circle cx="22.800" cy="19.500" r=".9" fill="#2E2A29"/><path d="M17.500 23c1.500 1.500 3.500 1.500 5 0" stroke="#2E2A29" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`;
}
function cmPostHTML(p) {
  const total = REACT.reduce((a, r) => a + (p[r[3]] || 0), 0);
  return `<article class="cpost" data-pid="${p.id}"><div class="cp-top"><span class="cp-av photo">${avatar(p.user, p.tint)}</span>
    <div class="cp-who"><b>${esc(p.user)}</b><small>${p.time}</small></div>
    <button class="cp-flag${CM.flagged.has(p.id) ? ' on' : ''}" data-act="cm-flag" data-id="${p.id}" aria-label="Flag this post for review">${ic('flag', 16, 1.8)}</button></div>
    <p class="cp-text">${esc(p.text)}</p>
    <div class="cp-react">${REACT.map(r => `<button class="${p['r_' + r[0]] ? 'on' : ''}" data-act="cm-react" data-id="${p.id}" data-r="${r[0]}" aria-label="${r[2]}" title="${r[2]}" style="--rc:${r[4]}">${ic(r[1], 18, 1.8)}<span>${p[r[3]] || 0}</span></button>`).join('')}
      <button class="rt" data-act="cm-comments" data-id="${p.id}" aria-label="Comments">${ic('chat', 18, 1.8)}<span>${p.replies.length || ''}</span></button></div>
  </article>`;
}
function csList(p) {
  return p.replies.length ? p.replies.map(r => `<div class="cs-item"><span class="cp-av photo sm">${avatar(r.user, 'blue', 36)}</span><div class="cs-bub"><b>${esc(r.user)}</b><p>${esc(r.text)}</p></div></div>`).join('') : '<div class="cm-empty"><b>No comments yet.</b>Be the first to leave some kind words.</div>';
}
function commentsSheet(id) {
  const p = POSTS.find(x => x.id == id); if (!p) return;
  const l = pushLayer(`<div class="sheet cs-sheet" data-pid="${p.id}"><span class="grab"></span>
    <h2>Comments <em id="cs-n">${p.replies.length}</em></h2>
    <div class="cs-list" id="cs-list">${csList(p)}</div>
    <div class="cp-quick">${['Proud of you 🙌', 'Been there. You’ve got this.', 'Same here 🫂', 'Here with you.'].map(t => `<button data-act="cm-quick" data-id="${p.id}" data-t="${t}">${t.replace(/ [🙌🫂]$/u, '').replace('Been there. You’ve got this.', 'Been there')}</button>`).join('')}</div>
    <div class="cs-box"><span class="cp-av photo sm">${avatar('you', 'blue', 36)}</span><input placeholder="Write a comment…" id="rp-${p.id}"><button data-act="cm-send" data-id="${p.id}" aria-label="Send">${ic('chev', 18, 2.4)}</button></div></div>`, 'sheet-wrap');
  l.addEventListener('click', e => { if (e.target === l) popLayer(l); });
}
function csRefresh(p) {
  const list = $('#cs-list'); if (list) { list.innerHTML = csList(p); list.scrollTop = list.scrollHeight; } const n = $('#cs-n'); if (n) n.textContent = p.replies.length;
  const i = $('#rp-' + p.id); if (i) i.value = ''; cmFeed();
}
function cmFeed() {
  const box = $('#cm-feed'); if (!box) return;
  const list = POSTS;
  box.innerHTML = (list.length ? list.map(cmPostHTML).join('') : '<div class="cm-empty"><b>Quiet in this room right now.</b>Be the first to say something - someone will see it.</div>');
    const st = $('#cm-sup'); if (st) st.textContent = CM.support; const rk = $('#cm-rank'); if (rk) rk.textContent = cmRank();
}
function composeSheet() {
  const l = pushLayer(`<div class="sheet cmp-sheet"><span class="grab"></span>
    <div class="cmp-top"><span class="cb-av">${esc((S.name || 'You').charAt(0).toUpperCase())}</span><div class="cmp-who"><b>Share with the community</b><small>Posting as you</small></div><button class="cmp-x" data-act="close-layer" aria-label="Close">${ic('x', 18, 2)}</button></div>
    <div class="cmp-box"><textarea id="cm-text" rows="5" placeholder="What’s on your mind? Even one line counts.">${esc(CM.draft)}</textarea><span class="cmp-count" id="cm-count">${CM.draft.length ? CM.draft.length + ' characters' : ''}</span></div>
    <button class="btn cmp-send" id="cm-post" data-act="cm-submit"${CM.draft.trim() ? '' : ' disabled'}>Post anonymously</button></div>`, 'sheet-wrap');
  l.addEventListener('click', e => { if (e.target === l) popLayer(l); });
  setTimeout(() => { const t = $('#cm-text'); if (t) t.focus(); }, 320);
}
function renderCommunity() {
  const me = esc((S.name || 'You').charAt(0).toUpperCase());
  $('#v-community').innerHTML = `<div class="wal-top"><h1>Community</h1><p class="md-sub">Connect, share &amp; find support</p></div>
  <div class="pad cm">
    <div class="hub-card"><div class="hub-head"><span class="hub-ic" style="background:linear-gradient(145deg,#7FB0DC,#3F6E99)">${ic('shield', 22, 1.8)}</span><div><b>A safe place, always anonymous</b><small>Support whenever you need it</small></div></div>
      <div class="hub-opts sp">
        <button class="sp-card g" data-act="cm-soon" data-t="1:1 support"><span class="sp-ic">${ic('hands', 22, 1.8)}</span><b>Want 1:1 support?</b><small>A recovery coach, privately</small><span class="sp-go">${ic('chev', 16, 2.2)}</span></button>
        <button class="sp-card c" data-act="cm-soon" data-t="Find a meeting"><span class="sp-ic">${ic('compass', 22, 1.8)}</span><b>Find a Meeting</b><small>In-person, virtual &amp; hybrid</small><span class="sp-go">${ic('chev', 16, 2.2)}</span></button></div></div>
    <div class="hub-card"><div class="hub-head"><span class="hub-ic" style="background:#5B92CE">${ic('chat', 22, 1.8)}</span><div><b>Find your people</b><small>Join the conversation</small></div></div>
      <button class="cr-room" data-act="cm-room"><span class="cr-ic">${ic('users', 24, 1.8)}</span><span class="cr-tx"><b>Community Room</b><small>One shared space for everyone</small><span class="cr-live"><span class="cr-av"><i style="background:#7FB0DC">N</i><i style="background:#8FBF9F">T</i><i style="background:#E0B25C">R</i></span><em><u></u>214 here today</em></span></span><span class="cr-go">${ic('chev', 18, 2.2)}</span></button></div>
    <button class="compose-bar" id="cm-bar" data-act="cm-open"><span class="cb-av">${me}</span><span class="cb-tx"><b>What’s on your mind?</b><small>Share, ask, or just say you’re here</small></span><span class="cb-go">${ic('mic', 18, 1.8)}</span></button>
    <div id="cm-feed"></div></div>`;
  cmFeed();
}
function roomsSheet() {
  const cnt = k => POSTS.filter(p => k === 'all' || p.channel === k).length;
  const l = pushLayer(`<div class="sheet rooms-sheet"><span class="grab"></span><h2>All Rooms</h2><p class="muted" style="font-size:16px;line-height:1.45">Browse every room and jump into the one that fits. Every room is watched over by a certified recovery coach.</p>
    <div class="ar-list">${[['all', ['🌐', 'All Rooms', '#5B7FD6']], ...Object.entries(ROOMS)].map(([k, r]) => `<button class="ar-row${CM.room === k ? ' on' : ''}" data-act="cm-room" data-r="${k}"><i style="--rc:${r[2]}">${r[0]}</i><b>${r[1]}</b><em>${cnt(k)}</em></button>`).join('')}</div>
    <button class="btn ghost" style="margin-top:12px" data-act="close-layer">Close</button></div>`, 'sheet-wrap');
  l.addEventListener('click', e => { if (e.target === l) popLayer(l); });
}


/* ═════════ PROFILE (Me) - content ported from Patient Dashboard Version 2.0 ═════════ */
const PF_PEOPLE = [
  ['#4A90D9', 'DR', 'Daniel Ruiz', 'Recovery coach', '(310) 555-0142'],
  ['#D8AD63', 'MS', 'Mom (Sarah M.)', 'Family', '(562) 555-0193'], ['#1F9D63', 'JP', 'Jack P.', 'Supportive friend', '(213) 555-0175']
];
/* "What helps me": the options a person can pick from, and which are chosen */
const HELP_OPTS = [
  { id: 'walk', i: 'run', c: 'g', t: 'Go for a walk' }, { id: 'call', i: 'phone', c: 'b', t: 'Call someone I trust' },
  { id: 'music', i: 'music', c: 'a', t: 'Listen to music' }, { id: 'breath', i: 'wind', c: 'r', t: 'Breathing exercise' },
  { id: 'shower', i: 'shower', c: 'b', t: 'Take a shower' }, { id: 'nature', i: 'leaf', c: 'g', t: 'Spend time in nature' },
  { id: 'sun', i: 'sun', c: 'a', t: 'Get some sunlight' }, { id: 'water', i: 'drop', c: 'b', t: 'Drink a glass of water' },
  { id: 'journal', i: 'book', c: 'a', t: 'Write in a journal' }, { id: 'game', i: 'game', c: 'r', t: 'Play a game' },
  { id: 'pet', i: 'paw', c: 'g', t: 'Spend time with a pet' }, { id: 'rest', i: 'moon', c: 'b', t: 'Rest or take a nap' },
  { id: 'move', i: 'dumbbell', c: 'r', t: 'Stretch or work out' }, { id: 'meeting', i: 'pin', c: 'g', t: 'Go to a meeting' }];
const HELP_DEFAULT = ['walk', 'call', 'music', 'breath'];
const helpIds = () => Array.isArray(S.helps) ? S.helps : HELP_DEFAULT;
const helpSel = () => helpIds().map(id => HELP_OPTS.find(o => o.id === id)).filter(Boolean);
function helpsEdit() {
  let draft = helpIds().slice();
  const row = (o, on) => `<button class="hpc hp-${o.c} ${on ? 'sel' : ''}" data-hid="${o.id}"><span class="hpc-ic">${ic(o.i, 24, 1.7)}</span><b>${o.t}</b><i>${ic('check', 14, 3)}</i></button>`;
  const draw = () => {
    const sel = draft.map(id => HELP_OPTS.find(o => o.id === id)).filter(Boolean), more = HELP_OPTS.filter(o => !draft.includes(o.id));
    $('#hp-body', l).innerHTML = `<h3 class="pa-h">Your choices</h3>${sel.length ? `<div class="hp-grid">${sel.map(o => row(o, true)).join('')}</div>` : '<p class="step-p">Nothing picked yet. Choose a few below.</p>'}
      ${more.length ? `<h3 class="pa-h">More ideas</h3><div class="hp-grid">${more.map(o => row(o, false)).join('')}</div>` : ''}`;
  };
  const l = pushLayer(`<div class="layer-top"><button class="icon-btn" data-act="close-layer" aria-label="Back">${ic('back', 20)}</button></div><div class="pad"><div class="wal-top" style="padding:0 0 6px"><h1>What helps me</h1></div>
    <p class="step-p" style="margin:0 0 4px">Pick the things that help when things get hard. They show on your profile.</p><div id="hp-body"></div></div>
    <div class="ci-foot"><button class="btn" id="hp-done">Done</button></div>`, 'pa-layer hp-layer');
  draw();
  l.addEventListener('click', e => {
    const b = e.target.closest('[data-hid]');
    if (b) { const id = b.dataset.hid, i = draft.indexOf(id); if (i >= 0) draft.splice(i, 1); else draft.push(id); draw(); return; }
    if (e.target.closest('#hp-done')) { S.helps = draft; save(); popLayer(l); renderMe(); toast('Saved'); }
  });
}
/* Care team: in-app call and chat (prototype: simulated connection and replies) */
const CARE_REPLIES = ['Thanks for telling me. I’m glad you reached out.', 'That sounds like a lot. Want to talk it through at our next visit?', 'Proud of you for checking in. One step at a time.', 'I hear you. If it gets heavy, tap Help any time.'];
function careCall(el) {
  const { n, i, r, t } = el.dataset; let secs = 0, tick = null, muted = false, spk = false;
  const l = pushLayer(`<div class="cc-call"><div class="cc-top"><span class="cc-st" id="cc-st">Calling…</span></div>
    <div class="cc-who"><span class="pf-ic ${t} cc-av">${i}</span><h2>${esc(n)}</h2><p>${esc(r)}</p><b class="cc-time" id="cc-time">&nbsp;</b></div>
    <div class="cc-ctl"><button class="cc-b" data-cc="mute"><span>${ic('speaker', 22, 1.8)}</span>Mute</button><button class="cc-b" data-cc="spk"><span>${ic('wave', 22, 1.8)}</span>Speaker</button><button class="cc-b" data-cc="chat"><span>${ic('sms', 22, 1.8)}</span>Message</button></div>
    <button class="cc-end" data-cc="end" aria-label="End call">${ic('phone', 28, 2)}</button></div>`, 'care-layer cc-layer');
  const fmt = x => Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0');
  const go = setTimeout(() => { const st = $('#cc-st', l); if (!st) return; st.textContent = 'Connected'; tick = setInterval(() => { secs++; const tm = $('#cc-time', l); if (tm) tm.textContent = fmt(secs); }, 1000); }, 2200);
  l._cleanup = () => { clearTimeout(go); clearInterval(tick); };
  l.addEventListener('click', e => {
    const b = e.target.closest('[data-cc]'); if (!b) return; const k = b.dataset.cc;
    if (k === 'mute') { muted = !muted; b.classList.toggle('on', muted); }
    else if (k === 'spk') { spk = !spk; b.classList.toggle('on', spk); }
    else if (k === 'chat') { popLayer(l); setTimeout(() => careChat(el), 280); }
    else if (k === 'end') { const took = secs; popLayer(l); toast(took ? 'Call ended · ' + fmt(took) : 'Call ended'); }
  });
}
function careVideo(el) {
  const { n, i, r, t } = el.dataset; let secs = 0, tick = null, mic = true, cam = true, stream = null, ctl = true, hideT = null;
  const svgCam = (w, off) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.500" y="6" width="13" height="12" rx="3"/><path d="M15.500 10.500l6-3.500v10l-6-3.500"/>${off ? '<path d="M3 3l18 18"/>' : ''}</svg>`;
  const l = pushLayer(`<div class="cc-call cv-call"><div class="cv-remote"><i class="cv-blob a"></i><i class="cv-blob b"></i>
      <div class="cv-peer" id="cv-peer"><span class="cv-ring"></span><span class="cv-ring r2"></span><span class="pf-ic ${t} cc-av">${i}</span></div></div>
    <div class="cv-top"><b>${esc(n)}</b><span id="cc-st">Connecting video…</span></div>
    <div class="cv-self" id="cv-self"><video id="cv-vid" autoplay muted playsinline></video><em id="cv-off">Camera off</em><span>You</span></div>
    <div class="cv-bar" id="cv-bar"><div class="cc-ctl"><button class="cc-b" data-cc="mic"><span id="cv-mic">${ic('speaker', 22, 1.8)}</span><u>Mute</u></button><button class="cc-b" data-cc="cam"><span id="cv-cam">${svgCam(22, false)}</span><u>Camera</u></button><button class="cc-b" data-cc="chat"><span>${ic('sms', 22, 1.8)}</span><u>Chat</u></button></div>
      <button class="cc-end" data-cc="end" aria-label="End call">${ic('phone', 28, 2)}</button></div></div>`, 'care-layer cc-layer');
  const fmt = x => Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0');
  const vid = $('#cv-vid', l), self = $('#cv-self', l), bar = $('#cv-bar', l);
  const camOff = msg => { self.classList.add('off'); $('#cv-off', l).textContent = msg || 'Camera off'; };
  const startCam = () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { camOff('Camera unavailable'); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false }).then(s => {
      if (!l.isConnected) { s.getTracks().forEach(x => x.stop()); return; }
      stream = s; vid.srcObject = s; self.classList.remove('off');
    }).catch(() => camOff('Camera unavailable'));
  };
  const stopCam = () => { if (stream) { stream.getTracks().forEach(x => x.stop()); stream = null; } vid.srcObject = null; };
  startCam();
  const go = setTimeout(() => { const st = $('#cc-st', l); if (!st) return; st.textContent = '0:00'; l.classList.add('live'); tick = setInterval(() => { secs++; const x = $('#cc-st', l); if (x) x.textContent = fmt(secs); }, 1000); }, 2200);
  const peek = () => { bar.classList.remove('hide'); clearTimeout(hideT); hideT = setTimeout(() => { if (l.classList.contains('live')) bar.classList.add('hide'); }, 4500); };
  hideT = setTimeout(peek, 2300);
  /* drag the self view */
  let dr = null;
  self.addEventListener('pointerdown', e => { const pr = l.getBoundingClientRect(), sr = self.getBoundingClientRect(); dr = { dx: e.clientX - sr.left, dy: e.clientY - sr.top, pr }; self.setPointerCapture(e.pointerId); self.classList.add('drag'); e.stopPropagation(); });
  self.addEventListener('pointermove', e => { if (!dr) return; const w = self.offsetWidth, h = self.offsetHeight; const x = Math.min(Math.max(8, e.clientX - dr.pr.left - dr.dx), dr.pr.width - w - 8), y = Math.min(Math.max(8, e.clientY - dr.pr.top - dr.dy), dr.pr.height - h - 8); self.style.left = x + 'px'; self.style.top = y + 'px'; self.style.right = 'auto'; });
  self.addEventListener('pointerup', () => { dr = null; self.classList.remove('drag'); });
  l._cleanup = () => { clearTimeout(go); clearInterval(tick); clearTimeout(hideT); stopCam(); };
  l.addEventListener('click', e => {
    const b = e.target.closest('[data-cc]');
    if (!b) { if (!e.target.closest('.cv-self')) { bar.classList.contains('hide') ? peek() : bar.classList.add('hide'); } return; }
    peek(); const k = b.dataset.cc;
    if (k === 'mic') { mic = !mic; b.classList.toggle('on', !mic); $('u', b).textContent = mic ? 'Mute' : 'Unmute'; $('#cv-mic', b).innerHTML = ic('speaker', 22, 1.8) + (mic ? '' : '<svg class="cv-slash" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4l16 16"/></svg>'); l.classList.toggle('muted', !mic); }
    else if (k === 'cam') { cam = !cam; b.classList.toggle('on', !cam); $('u', b).textContent = cam ? 'Camera' : 'Camera off'; $('#cv-cam', b).innerHTML = svgCam(22, !cam); if (cam) startCam(); else { stopCam(); camOff('Camera off'); } }
    else if (k === 'chat') { popLayer(l); setTimeout(() => careChat(el), 280); }
    else if (k === 'end') { const took = secs; popLayer(l); toast(took ? 'Video call ended · ' + fmt(took) : 'Video call ended'); }
  });
}
/* ═════════ messages: doctors and peers the patient chats with (sample threads) ═════════ */
const MSG_PEOPLE = [
  { n: 'Dr. Rivera', i: 'Dr', r: 'MOUD Prescriber', k: 'doc', c: '#1F9D63', t: 'sage' },
  { n: 'Dr. Chen', i: 'Th', r: 'Therapist · CBT', k: 'doc', c: '#8A6FB0', t: 'purple' },
  { n: 'Mike R.', i: 'MR', r: 'Sponsor · CPRS', k: 'peer', c: '#C97B6F', t: 'rose' },
  ...['daniel', 'marcus', 'priya', 'aisha', 'luis', 'tasha'].map(id => ({ id }))];
const msgPeople = () => MSG_PEOPLE.map(p => { if (!p.id) return p; const c = PK_COACHES.find(x => x.id === p.id); return { n: c.n, i: c.i, r: c.r, k: 'peer', c: c.c, t: 'sage' }; });
/* stock portraits standing in for the sample care team and peers */
const MSG_PHOTOS = ['Dr. Rivera', 'Dr. Chen', 'Mike R.', 'Daniel Ruiz', 'Marcus T.', 'Priya S.', 'Aisha K.', 'Luis G.', 'Tasha Brooks'];
const msgFace = (n, t, size) => MSG_PHOTOS.includes(n) ? `<img src="assets/people/${n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '')}.jpg" width="${size}" height="${size}" alt="">` : avatar(n, t, size);
let MSG_TAB = 'all';
/* first visit: a few sample conversations so the list has something to show */
function msgSeed() {
  if (S.msgSeeded === 2) return;
  S.chats = S.chats || {}; S.chatRead = S.chatRead || {};
  const now = Date.now(), min = 6e4, day = 864e5;
  const add = (n, unread, list) => {
    if (S.chats[n]) return;
    S.chats[n] = list.map(([me, x, ago]) => ({ me: !!me, x, ts: now - ago }));
    if (!unread) S.chatRead[n] = now;
  };
  add('Dr. Rivera', true, [[1, 'I took my dose this morning. Feeling a bit tired.', 70 * min], [0, 'Thanks for telling me. Some tiredness can happen. Let’s talk about it at your next visit.', 12 * min]]);
  add('Daniel Ruiz', true, [[0, 'How did the meeting go last night?', 3 * 60 * min]]);
  add('Dr. Chen', false, [[0, 'Try the breathing exercise before bed this week.', day + 60 * min], [1, 'Okay, I will try it tonight.', day]]);
  add('Priya S.', false, [[1, 'Can we talk about family stuff next time?', 3 * day + 30 * min], [0, 'Of course. We’ll go at your pace.', 3 * day]]);
  add('Mike R.', true, [[0, 'Proud of you for showing up today.', 2 * 60 * min], [0, 'Call me if tonight gets hard.', 118 * min]]);
  add('Marcus T.', false, [[1, 'Is the Thursday meeting still on?', day + 5 * 60 * min], [0, 'Yes, 6 PM at the community center. I’ll save you a seat.', day + 4 * 60 * min]]);
  add('Aisha K.', false, [[0, 'How are the kids doing this week?', 2 * day + 90 * min], [1, 'Better. We had a calm weekend.', 2 * day]]);
  add('Luis G.', false, [[1, 'I had a rough day but I stayed on track.', 4 * day + 20 * min], [0, 'That’s a real win. One day at a time.', 4 * day]]);
  add('Tasha Brooks', false, [[0, 'Your benefits form is ready to sign.', 6 * day]]);
  S.msgSeeded = 2; save();
}
const msgWhen = ts => {
  const d = new Date(ts), days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(ts).setHours(0, 0, 0, 0)) / 864e5);
  return days === 0 ? d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : days === 1 ? 'Yesterday' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
const msgTicks = read => `<svg class="msg-tk${read ? ' read' : ''}" width="17" height="11" viewBox="0 0 17 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-label="${read ? 'Read' : 'Sent'}"><path d="M1 6l3 3 6-7.5"/><path d="M7.5 8.2l.8.8 6.5-7.5"/></svg>`;
function renderMessages() {
  msgSeed();
  const all = msgPeople().filter(p => S.chats && S.chats[p.n] && S.chats[p.n].length)
    .map(p => { const th = S.chats[p.n], last = th[th.length - 1], seen = (S.chatRead || {})[p.n] || 0; return { ...p, last, unread: th.filter(x => !x.me && x.ts > seen).length }; })
    .sort((a, b) => b.last.ts - a.last.ts);
  const list = all.filter(p => MSG_TAB === 'all' || (MSG_TAB === 'unread' ? p.unread : p.k === MSG_TAB));
  const unread = all.filter(p => p.unread).length;
  $('#v-messages').innerHTML = `<div class="tools-head zcm-head"><button class="back-c" data-act="tab" data-v="community" aria-label="Back to Community">${ic('back', 20)}</button><h1>Chats</h1></div>
    <label class="msg-search">${ic('search', 16, 2)}<input id="msg-q" type="search" placeholder="Search" aria-label="Search chats" autocomplete="off"></label>
    <div class="msg-tabs" role="tablist">${[['all', 'All'], ['unread', unread ? 'Unread ' + unread : 'Unread'], ['doc', 'Doctors'], ['peer', 'Peers']].map(([k, l]) => `<button role="tab" aria-selected="${MSG_TAB === k}" class="${MSG_TAB === k ? 'on' : ''}" data-act="msg-tab" data-k="${k}">${l}</button>`).join('')}</div>
    <div class="msg-list">${list.map(p => `<button class="msg-row${p.unread ? ' new' : ''}" data-act="care-chat" data-n="${p.n}" data-i="${p.i}" data-r="${p.r}" data-t="${p.t}">
      <span class="msg-av">${msgFace(p.n, p.t, 52)}</span>
      <span class="msg-tx"><span class="msg-l1"><b>${p.n}</b><time>${msgWhen(p.last.ts)}</time></span>
        <span class="msg-l2"><span>${p.last.me ? msgTicks(false) : ''}${esc(p.last.x)}</span>${p.unread ? `<i aria-label="${p.unread} unread">${p.unread}</i>` : ''}</span></span></button>`).join('')}</div>
    <p class="msg-none"${list.length ? ' hidden' : ''}>${MSG_TAB === 'unread' ? 'No unread chats' : 'No chats yet'}</p>`;
}
document.addEventListener('input', e => {
  if (e.target.id !== 'msg-q') return;
  const q = e.target.value.trim().toLowerCase(); let n = 0;
  $$('#v-messages .msg-row').forEach(r => { const hit = !q || r.textContent.toLowerCase().includes(q); r.hidden = !hit; if (hit) n++; });
  const none = $('#v-messages .msg-none'); none.hidden = n > 0; none.textContent = 'No chats found';
});
/* chat media: small files are kept with the thread, larger ones only until the page reloads */
const MSG_MEDIA = {};
const msgSrc = m => m.src || MSG_MEDIA[m.ts] || '';
const msgKeep = src => { const used = Object.values(S.chats || {}).flat().reduce((n, m) => n + (m.src ? m.src.length : 0), 0); return src.length < 400000 && used + src.length < 1500000; };
const msgClock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const msgSize = b => b < 1048576 ? Math.max(1, Math.round(b / 1024)) + ' KB' : (b / 1048576).toFixed(1) + ' MB';
const MSG_SVG = {
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  trash: '<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.8 12a2 2 0 0 0 2 1.8h5.4a2 2 0 0 0 2-1.8l.8-12"/>',
  camera: '<path d="M4 8.5a2 2 0 0 1 2-2h1.6L9 4.5h6l1.4 2H18a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.8" r="3.4"/>',
  photo: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m5 17.5 4.5-4.5 3 3 3-3.500 4 4.500"/>',
  file: '<path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M8.5 13h7M8.5 16.500h5"/>' };
const msgSvg = (k, z = 22) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MSG_SVG[k]}</svg>`;
function msgBody(m, playing) {
  const src = msgSrc(m);
  if (m.type === 'audio') {
    const bars = Array.from({ length: 26 }, (_, k) => `<i style="height:${6 + (Math.floor(m.ts / (k + 3)) + k * 7) % 17}px"></i>`).join('');
    return `<span class="cch-audio${playing ? ' on' : ''}" data-ts="${m.ts}"><button type="button" data-cc="play" data-ts="${m.ts}"${src ? '' : ' disabled'} aria-label="${playing ? 'Pause' : 'Play'} voice message">${ic(playing ? 'pause' : 'play', 18, 2)}</button><span class="cch-wave">${bars}</span><em>${src ? msgClock(m.dur) : 'Not saved'}</em></span>`;
  }
  if (m.type === 'image') return (src ? `<img class="cch-img" src="${src}" alt="Photo">` : `<span class="cch-gone">${msgSvg('photo', 18)}Photo not saved on this device</span>`) + (m.caption ? `<span class="cch-cap">${esc(m.caption)}</span>` : '');
  if (m.type === 'file') return `<${src ? `a href="${src}" download="${esc(m.name)}"` : 'span'} class="cch-file">${msgSvg('file', 24)}<span><b>${esc(m.name)}</b><small>${msgSize(m.size)}</small></span></${src ? 'a' : 'span'}>` + (m.caption ? `<span class="cch-cap">${esc(m.caption)}</span>` : '');
  return esc(m.x);
}
function careChat(el) {
  const { n, i, r, t } = el.dataset; S.chats = S.chats || {};
  const th = S.chats[n] || (S.chats[n] = [{ me: false, x: 'Hi, how are you feeling today? I’m here if you want to talk.', ts: Date.now() - 36e5 }]);
  const who = n.split(' ')[0] === 'Dr.' ? n : n.split(' ')[0];
  const l = pushLayer(`<div class="cch"><div class="cch-top"><button class="icon-btn" data-act="close-layer" aria-label="Back">${ic('back', 20)}</button><span class="cch-av">${msgFace(n, t, 40)}</span><div><b>${esc(n)}</b><small>${esc(r)}</small></div><span class="cch-acts"><button data-act="care-video" data-n="${esc(n)}" data-i="${i}" data-r="${esc(r)}" data-t="${t}" aria-label="Video call"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="6" width="12.5" height="12" rx="3"/><path d="M15.5 10.5 21 7.5v9l-5.5-3"/></svg></button><button data-act="care-call" data-n="${esc(n)}" data-i="${i}" data-r="${esc(r)}" data-t="${t}" aria-label="Call">${ic('phone', 21, 1.8)}</button></span></div>
    <div class="cch-body" id="cch-body"></div>
    <form class="cch-in" id="cch-form" autocomplete="off"><button class="cch-plus" type="button" data-cc="attach" aria-label="Add attachment">${ic('plus', 24, 2)}</button><input id="cch-msg" placeholder="Message ${esc(who)}…" aria-label="Message"><button class="cch-send cch-mic" type="button" data-cc="rec" aria-label="Record voice message">${msgSvg('mic')}</button><button class="cch-send cch-go" type="submit" aria-label="Send" hidden>${ic('next', 20, 2.4)}</button></form>
    <div class="cch-in cch-rec" hidden><button class="cch-plus" type="button" data-cc="rec-cancel" aria-label="Delete recording">${msgSvg('trash')}</button><span class="cch-time" role="status"><i></i><b id="cch-secs">0:00</b>Recording…</span><button class="cch-send" type="button" data-cc="rec-send" aria-label="Send voice message">${ic('next', 20, 2.4)}</button></div>
    <div class="cch-sheet" hidden></div>
    <input type="file" accept="image/*" capture="environment" data-pick="camera" hidden><input type="file" accept="image/*" data-pick="photo" hidden><input type="file" accept=".pdf,.doc,.docx,.txt" data-pick="file" hidden></div>`, 'care-layer cch-layer');
  const time = ts => new Date(ts).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const msg = $('#cch-msg', l), sheet = $('.cch-sheet', l);
  let player = null, rec = null, pending = null, asking = false;
  const draw = typing => { const b = $('#cch-body', l); if (!b) return; let day = ''; b.innerHTML = th.map((m, k) => { const d = new Date(m.ts).toDateString(), sep = d === day ? '' : `<div class="cch-day">${d === new Date().toDateString() ? 'Today' : new Date(m.ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>`; day = d; return sep + `<div class="cch-m ${m.me ? 'me' : 'them'}${m.type ? ' has-' + m.type : ''}"><p>${msgBody(m, player && player.ts === m.ts)}</p><small>${time(m.ts)}${m.me ? msgTicks(th.slice(k + 1).some(x => !x.me)) : ''}</small></div>`; }).join('') + (typing ? `<div class="cch-m them"><p class="cch-typing"><i></i><i></i><i></i></p></div>` : ''); b.scrollTop = b.scrollHeight; (S.chatRead = S.chatRead || {})[n] = Date.now(); save(); if (tab === 'messages') renderMessages(); };
  draw(false);
  const send = m => {
    th.push({ me: true, ts: Date.now(), ...m }); save(); draw(true);
    setTimeout(() => { th.push({ me: false, x: CARE_REPLIES[th.length % CARE_REPLIES.length], ts: Date.now() }); save(); if (l.isConnected) draw(false); }, 1700);
  };
  const sendMedia = m => { const ts = Date.now(), src = m.src; if (!msgKeep(src)) { MSG_MEDIA[ts] = src; delete m.src; } send({ ...m, ts }); };
  const toggle = () => { const has = !!msg.value.trim(); $('.cch-mic', l).hidden = has; $('.cch-go', l).hidden = !has; };
  msg.addEventListener('input', toggle);
  $('#cch-form', l).addEventListener('submit', e => { e.preventDefault(); const v = msg.value.trim(); if (!v) return; msg.value = ''; toggle(); send({ x: v }); });

  /* voice messages */
  const recBar = on => { $('.cch-rec', l).hidden = !on; $('#cch-form', l).hidden = on; };
  const stopRec = keep => {
    if (!rec) return; const cur = rec; rec = null; clearInterval(cur.tick); recBar(false);
    cur.keep = keep; cur.dur = Math.max(1, Math.round((Date.now() - cur.t0) / 1000));
    if (cur.mr.state !== 'inactive') cur.mr.stop();
  };
  const startRec = async () => {
    if (rec || asking) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('Voice messages aren’t supported in this browser'); return; }
    asking = true; let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { asking = false; toast('Allow microphone access to send voice messages'); return; }
    asking = false;
    if (!l.isConnected) { stream.getTracks().forEach(x => x.stop()); return; }
    const mr = new MediaRecorder(stream, { audioBitsPerSecond: 24000 }), parts = [], cur = { mr, t0: Date.now() };
    mr.ondataavailable = e => parts.push(e.data);
    mr.onstop = () => {
      stream.getTracks().forEach(x => x.stop()); if (!cur.keep) return;
      const fr = new FileReader(); fr.onload = () => sendMedia({ type: 'audio', x: 'Voice message · ' + msgClock(cur.dur), dur: cur.dur, src: fr.result });
      fr.readAsDataURL(new Blob(parts, { type: mr.mimeType }));
    };
    mr.start(); rec = cur; recBar(true); $('#cch-secs', l).textContent = '0:00';
    cur.tick = setInterval(() => { const s = (Date.now() - cur.t0) / 1000; $('#cch-secs', l).textContent = msgClock(s); if (s >= 60) stopRec(true); }, 250);
  };
  const stopPlay = () => { if (!player) return; player.a.pause(); player = null; };
  const play = ts => {
    const m = th.find(x => x.ts === ts), same = player && player.ts === ts; stopPlay();
    if (!same && m && msgSrc(m)) {
      const a = new Audio(msgSrc(m)); player = { ts, a };
      a.ontimeupdate = () => { const bars = $$(`.cch-audio[data-ts="${ts}"] .cch-wave i`, l), upto = a.currentTime / m.dur * bars.length; bars.forEach((x, k) => x.classList.toggle('done', k < upto)); };
      a.onended = () => { player = null; draw(false); };
      a.play().catch(() => { player = null; draw(false); toast('Couldn’t play this message'); });
    }
    draw(false);
  };

  /* attachments */
  const closeSheet = () => { sheet.hidden = true; sheet.innerHTML = ''; pending = null; };
  const openMenu = () => { sheet.hidden = false; sheet.innerHTML = `<button class="cch-dim" type="button" data-cc="close" aria-label="Close"></button><div class="cch-card"><div class="cch-opts">${[['camera', 'Camera'], ['photo', 'Photo'], ['file', 'Document']].map(([k, lb]) => `<button type="button" data-cc="pick" data-k="${k}"><span>${msgSvg(k, 26)}</span>${lb}</button>`).join('')}</div></div>`; };
  const preview = () => { sheet.hidden = false; sheet.innerHTML = `<button class="cch-dim" type="button" data-cc="close" aria-label="Close"></button><div class="cch-card">${pending.type === 'image' ? `<img class="cch-prev" src="${pending.src}" alt="Selected photo">` : `<span class="cch-file">${msgSvg('file', 28)}<span><b>${esc(pending.name)}</b><small>${msgSize(pending.size)}</small></span></span>`}
    <input id="cch-cap" placeholder="Add a caption…" aria-label="Caption"><div class="cch-row"><button type="button" class="cch-cancel" data-cc="close">Cancel</button><button type="button" class="cch-ok" data-cc="media-send">Send to ${esc(who)}</button></div></div>`; };
  const picked = (file, kind) => {
    if (!file) return;
    if (file.size > 10485760) { toast('Choose a file under 10 MB'); return; }
    const fr = new FileReader();
    fr.onload = () => {
      if (kind === 'file') { pending = { type: 'file', name: file.name, size: file.size, src: fr.result }; preview(); return; }
      const img = new Image();
      img.onload = () => { const s = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); pending = { type: 'image', src: c.toDataURL('image/jpeg', .7) }; preview(); };
      img.onerror = () => toast('That photo couldn’t be opened');
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  };
  /* swipe the sheet down to close it */
  let dragY = null;
  sheet.addEventListener('pointerdown', e => { dragY = e.target.closest('.cch-card') ? e.clientY : null; });
  sheet.addEventListener('pointerup', e => { if (dragY !== null && e.clientY - dragY > 50) closeSheet(); dragY = null; });
  $$('[data-pick]', l).forEach(inp => inp.addEventListener('change', () => { picked(inp.files[0], inp.dataset.pick); inp.value = ''; }));
  l.addEventListener('click', e => {
    const b = e.target.closest('[data-cc]'); if (!b) return; const k = b.dataset.cc;
    if (k === 'attach') openMenu();
    else if (k === 'close') closeSheet();
    else if (k === 'pick') { const kind = b.dataset.k; closeSheet(); $(`[data-pick="${kind}"]`, l).click(); }
    else if (k === 'media-send' && pending) { const cap = $('#cch-cap', l).value.trim(), m = pending; closeSheet(); sendMedia({ ...m, caption: cap, x: cap || (m.type === 'image' ? 'Photo' : m.name) }); }
    else if (k === 'rec') startRec();
    else if (k === 'rec-cancel') stopRec(false);
    else if (k === 'rec-send') stopRec(true);
    else if (k === 'play') play(+b.dataset.ts);
  });
  l._cleanup = () => { stopRec(false); stopPlay(); };
  setTimeout(() => { msg.focus({ preventScroll: true }); }, 350);
}
let PF_SETTINGS = false, PF_PRIVACY = false, PF_HELP = false, PF_GROUP = '';
/* Peer support booking (saved on this device only; sample availability) */
const PK_COACHES = [
  { id: 'daniel', i: 'DR', c: '#4B77A6', n: 'Daniel Ruiz', r: 'Your recovery coach', yrs: 6, lang: 'English, Spanish', tags: ['Cravings', 'Medication support', 'Work'], about: 'In recovery since 2018. I help you build a routine that holds up on hard days.' },
  { id: 'marcus', i: 'MT', c: '#1F9D63', n: 'Marcus T.', r: 'Peer recovery coach', yrs: 4, lang: 'English', tags: ['Housing', 'Meetings', 'Fatherhood'], about: 'I’ve rebuilt work and family life in recovery, and I’m glad to walk through it with you.' },
  { id: 'priya', i: 'PS', c: '#6B5BA8', n: 'Priya S.', r: 'Peer support specialist', yrs: 5, lang: 'English, Hindi', tags: ['Anxiety', 'Family', 'Mindfulness'], about: 'Calm, practical support for stress, family conversations and building new habits.' },
  { id: 'aisha', i: 'AK', c: '#9A7A2E', n: 'Aisha K.', r: 'Peer support specialist', yrs: 3, lang: 'English, Arabic', tags: ['Women’s support', 'Parenting', 'Cravings'], about: 'I support parents and women who are balancing recovery with everything else.' },
  { id: 'luis', i: 'LG', c: '#B8584C', n: 'Luis G.', r: 'Peer recovery coach', yrs: 8, lang: 'Spanish, English', tags: ['Relapse recovery', 'Legal matters', 'Housing'], about: 'A slip is not the end. I help people get back on track without shame.' },
  { id: 'tasha', i: 'TB', c: '#2F7C78', n: 'Tasha Brooks', r: 'Recovery coach', yrs: 7, lang: 'English', tags: ['Appointments', 'Benefits', 'Sleep'], about: 'I help with the practical side: appointments, benefits and daily structure.' }];
const PK_TIMES = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];
const PK_TYPES = [['video', 'Video'], ['phone', 'Phone'], ['person', 'In person']];
const PK_REMIND = [['15', '15 min before'], ['60', '1 hour before'], ['1440', '1 day before'], ['0', 'No reminder']];
const pkRemind = a => (PK_REMIND.find(r => r[0] === a.remind) || PK_REMIND[1])[1];
let PF_BOOK = null, PK_ASK = '', PF_APPTS = false, PK_TAB = 'up';
const pkKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const pkDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const pkCoach = id => PK_COACHES.find(c => c.id === id) || PK_COACHES[0];
const pkAv = c => `<span class="pk-av" style="background:color-mix(in srgb,${c.c} 16%,#fff);color:${c.c}">${c.i}</span>`;
/* a slot is gone once its time today has passed */
const pkPassed = (k, t) => { const now = new Date(); if (k !== pkKey(now)) return false; const [, h, m, ap] = t.match(/(\d+):(\d+) (AM|PM)/); return (+h % 12 + (ap === 'PM' ? 12 : 0)) * 60 + +m <= now.getHours() * 60 + now.getMinutes(); };
/* today, or the next weekday that still has a free time */
const pkFirstDay = () => { const d = new Date(); while (d.getDay() === 0 || d.getDay() === 6 || PK_TIMES.every(t => pkPassed(pkKey(d), t))) d.setDate(d.getDate() + 1); return d; };
/* booked sessions; an older single booking is carried into the list */
function pkList() {
  if (!S.appts) S.appts = [];
  if (S.appt) { S.appts.push({ id: 'a' + Date.now(), ...S.appt }); delete S.appt; save(); }
  return S.appts;
}
const pkAt = a => { const [, h, m, ap] = a.time.match(/(\d+):(\d+) (AM|PM)/), d = pkDate(a.date); d.setHours(+h % 12 + (ap === 'PM' ? 12 : 0), +m); return d; };
/* a request is pending until the peer accepts or declines; sessions run one hour */
const pkState = a => a.status || 'accepted';
const pkRange = t => { const [, h, m, ap] = t.match(/(\d+):(\d+) (AM|PM)/), end = +h % 12 + (ap === 'PM' ? 12 : 0) + 1, ap2 = end >= 12 ? 'PM' : 'AM'; return `${h}:${m}${ap === ap2 ? '' : ' ' + ap} – ${end % 12 || 12}:${m} ${ap2}`; };
/* why a time can't be picked: the patient already holds it, or this peer declined it */
function pkHold(b, t) {
  const same = pkList().filter(a => a.date === b.date && a.time === t);
  const mine = same.find(a => a.id !== b.id && pkState(a) !== 'declined');
  if (mine) return pkState(mine) === 'accepted' ? 'Booked' : 'Requested';
  return same.some(a => a.coach === b.coach && pkState(a) === 'declined') ? 'Unavailable' : '';
}
const PK_BELL = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9"/><path d="M10 20a2.3 2.3 0 0 0 4 0"/></svg>';
const pkBell = () => { const n = (S.notes || []).filter(x => !x.read).length; return `<button class="pk-bell" data-act="pk-notes" aria-label="Notifications${n ? `, ${n} new` : ''}">${PK_BELL}${n ? `<em>${n}</em>` : ''}</button>`; };
let pkBannerT;
function pkBanner(note) {
  $('#phone .pk-banner')?.remove();
  const el = document.createElement('button'); el.className = 'pk-banner ' + note.kind; el.setAttribute('role', 'status');
  el.innerHTML = `<span>${pkNoteIcon(note.kind)}</span><div><b>${note.title}</b><small>${note.body}</small></div>`;
  el.addEventListener('click', () => { el.remove(); note.read = true; save(); PK_TAB = 'up'; PF_GROUP = ''; go('me'); ACT['pk-appts'](); });
  $('#phone').appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  clearTimeout(pkBannerT); pkBannerT = setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.remove(), 320); }, 6000);
}
/* the peer's reply. In this preview it is triggered from the pending card. */
function pkRespond(id, ok) {
  const a = pkList().find(x => x.id === id); if (!a || pkState(a) !== 'pending') return;
  a.status = ok ? 'accepted' : 'declined';
  const c = pkCoach(a.coach), first = c.n.split(' ')[0], when = `${pkDate(a.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}, ${pkRange(a.time)} CT`;
  const note = { kind: a.status, read: false, title: ok ? `${first} accepted your request` : `${first} can’t make that time`, body: ok ? `${when} is now blocked for you and ${first}.` : `${when} was not booked. Pick another time.` };
  S.notes = [note, ...(S.notes || [])].slice(0, 20); save(); renderMe(); pkBanner(note);
}
const pkNoteIcon = k => ic(k === 'accepted' ? 'check' : k === 'reminder' ? 'clock' : 'x', 18, 3);
function pkDue() {
  const now = Date.now(), a = pkUpcoming().find(x => pkState(x) === 'accepted' && !x.reminded && x.remind && x.remind !== '0' && now >= pkAt(x) - x.remind * 60000);
  if (!a) return;
  a.reminded = true;
  const note = { kind: 'reminder', read: false, title: `Reminder: session with ${pkCoach(a.coach).n.split(' ')[0]}`, body: `${pkDate(a.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}, ${pkRange(a.time)} CT` };
  S.notes = [note, ...(S.notes || [])].slice(0, 20); save(); if (!$('#v-me').hidden && !PF_BOOK) renderMe(); pkBanner(note);
}
setInterval(pkDue, 30000);
function pkNotes() {
  const list = S.notes || [];
  const l = pushLayer(`<div class="sheet pk-done pk-inbox" role="dialog" aria-label="Notifications"><span class="grab"></span><h2>Notifications</h2>
    <div class="pk-feed">${list.map(n => `<button class="${n.kind}${n.read ? '' : ' new'}" data-k="note"><span>${pkNoteIcon(n.kind)}</span><div><b>${n.title}</b><small>${n.body}</small></div></button>`).join('') || '<p>No notifications yet.</p>'}</div>
    <button class="pk-ok" data-act="close-layer">Close</button></div>`, 'sheet-wrap');
  list.forEach(n => n.read = true); save(); renderMe();
  l.addEventListener('click', e => {
    if (e.target.closest('[data-k="note"]')) { popLayer(l); PK_TAB = 'up'; PF_GROUP = ''; ACT['pk-appts'](); }
    else if (e.target === l) popLayer(l);
  });
}
const pkUpcoming = () => pkList().filter(a => pkAt(a) > new Date()).sort((x, y) => pkAt(x) - pkAt(y));
/* sample history for the preview, plus any booking whose time has gone by */
function pkPast() {
  const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() - 1); return pkKey(d); };
  const sample = [{ id: 's1', coach: 'daniel', date: ago(7), time: '10:30 AM', type: 'video' }, { id: 's2', coach: 'priya', date: ago(18), time: '2:30 PM', type: 'phone' }];
  return [...pkList().filter(a => pkAt(a) <= new Date() && pkState(a) === 'accepted'), ...sample].sort((x, y) => pkAt(y) - pkAt(x));
}
function pkItem(a, past) {
  const c = pkCoach(a.coach), d = pkDate(a.date), type = (PK_TYPES.find(t => t[0] === a.type) || PK_TYPES[0])[1], st = pkState(a), first = c.n.split(' ')[0];
  const tag = past ? ['done', 'Completed'] : { pending: ['wait', 'Pending'], accepted: ['done', 'Confirmed'], declined: ['no', 'Declined'] }[st];
  const btns = st === 'declined'
    ? `<button data-act="pk-open" data-id="${a.id}">Pick another time</button><button class="del" data-act="pk-remove" data-id="${a.id}">Remove</button>`
    : `<button data-act="pk-open" data-id="${a.id}">Reschedule</button><button class="del" data-act="pk-cancel" data-id="${a.id}">Cancel</button>`;
  const icon = { pending: 'clock', accepted: 'check', declined: 'x' }[st];
  return `<div class="pk-card pk-appt${past ? ' past' : ''} is-${st}">
    <div class="pk-who">${pkAv(c)}<div><b>${c.n}</b><small>${type} · 1 hour</small></div><em class="pk-tag ${tag[0]}">${ic(past ? 'check' : icon, 12, 3)}${tag[1]}</em></div>
    <div class="pk-when"><div><span>${ic('calendar', 16, 2)}</span><p><small>Date</small><b>${d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</b></p></div><div><span>${ic('clock', 16, 2)}</span><p><small>Time · CT</small><b>${pkRange(a.time)}</b></p></div></div>
    ${!past && st !== 'declined' && a.remind !== '0' ? `<p class="pk-rem">${PK_BELL}Reminder ${pkRemind(a)}</p>` : ''}
    ${!past && st === 'declined' ? `<p class="pk-why">${first} can’t make this time.</p>` : ''}${past ? '' : `<div class="pk-btns">${btns}</div>`}
    ${!past && st === 'pending' ? `<div class="pk-demo"><span>Preview only · reply as ${first}</span><button data-act="pk-reply" data-id="${a.id}" data-ok="1">Accept</button><button data-act="pk-reply" data-id="${a.id}" data-ok="">Decline</button></div>` : ''}</div>`;
}
/* nothing booked: an invitation, then what happens after you ask */
function pkEmpty() {
  const art = '<svg class="pk-art" viewBox="0 0 200 120" aria-hidden="true"><circle cx="100" cy="62" r="56" fill="#DCE9F6"/><rect x="62" y="30" width="76" height="70" rx="14" fill="#fff"/><path d="M62 44a14 14 0 0 1 14-14h48a14 14 0 0 1 14 14v6H62z" fill="#6C9FCC"/><rect x="78" y="22" width="7" height="17" rx="3.5" fill="#3F6A93"/><rect x="115" y="22" width="7" height="17" rx="3.5" fill="#3F6A93"/><g fill="#E4EDF7"><rect x="73" y="60" width="13" height="11" rx="4"/><rect x="94" y="60" width="13" height="11" rx="4"/><rect x="115" y="60" width="13" height="11" rx="4"/><rect x="73" y="78" width="13" height="11" rx="4"/><rect x="115" y="78" width="13" height="11" rx="4"/></g><rect x="94" y="78" width="13" height="11" rx="4" fill="#C9973B"/><path d="M148 52c13 0 23 8 23 18s-10 18-23 18c-3 0-6-.4-8.500-1.200L130 92l3-10c-5-3-8-7.500-8-12 0-10 10-18 23-18z" fill="#F4D9D0"/><path d="M148 79c-7-4.500-10-8-10-11.500a5.200 5.200 0 0 1 10-2 5.200 5.200 0 0 1 10 2c0 3.500-3 7-10 11.500z" fill="#C9675A"/><circle cx="40" cy="44" r="5" fill="#F4E4BD"/><circle cx="48" cy="86" r="8" fill="#DDEBDF"/></svg>';
  const how = [['users', 'blue', 'Choose a peer', 'Someone who’s been there.'], ['calendar', 'gold', 'Pick a day and time', 'Video, phone or in person.'], ['check', 'sage', 'Get a reply', 'We’ll notify you when they accept.']];
  return `<section class="pk-hero">${art}<h3>Talk to someone who <em>gets it</em></h3><p>You have no upcoming sessions. Book one whenever you’re ready.</p>
      <button class="pk-main" data-act="pk-open">${ic('calendar', 18, 2)}Schedule an appointment</button></section>
    <h3 class="hl-h">How it works</h3>
    <ol class="pk-how">${how.map(([i, t, title, sub]) => `<li><span class="hl-ic ${t}">${ic(i, 19, 1.9)}</span><div><b>${title}</b><small>${sub}</small></div></li>`).join('')}</ol>`;
}
function pkApptScreen(top) {
  const list = PK_TAB === 'past' ? pkPast() : pkUpcoming();
  $('#v-me').innerHTML = `${top('Appointments', 'data-act="me-back"')}
    <div class="st-lang pf-seg pk-tabs">${[['up', 'Upcoming'], ['past', 'Past']].map(([k, l]) => `<button class="${PK_TAB === k ? 'on' : ''}" aria-pressed="${PK_TAB === k}" data-act="pk-tab" data-k="${k}">${l}</button>`).join('')}</div>
    ${list.length ? `<div class="pk-appts">${list.map(a => pkItem(a, PK_TAB === 'past')).join('')}</div>
    <button class="pk-main pk-new" data-act="pk-open">${ic('plus', 18, 2.4)}Schedule an appointment</button>` : pkEmpty()}`;
}
function pkScreen(top) {
  const b = PF_BOOK, now = new Date(), today = pkKey(now), y = b.month.getFullYear(), m = b.month.getMonth();
  const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
  const canPrev = y > now.getFullYear() || m > now.getMonth(), canNext = (y - now.getFullYear()) * 12 + m - now.getMonth() < 2;
  let cells = '<span></span>'.repeat(first);
  for (let n = 1; n <= days; n++) {
    const d = new Date(y, m, n), k = pkKey(d), off = k < today || d.getDay() === 0 || d.getDay() === 6 || PK_TIMES.every(t => pkPassed(k, t));
    cells += `<button class="${b.date === k ? 'on' : ''}${k === today ? ' now' : ''}" data-act="pk-day" data-k="${k}"${off ? ' disabled' : ''} aria-label="${d.toDateString()}" aria-pressed="${b.date === k}">${n}</button>`;
  }
  if (b.time && b.date && (pkPassed(b.date, b.time) || pkHold(b, b.time))) b.time = '';
  const peer = PK_COACHES.find(c => c.id === b.coach), ready = peer && b.date && b.time;
  const steps = k => `<div class="pk-head"><div class="step-head"><button class="back-c" data-act="me-back" aria-label="Back">${ic('back', 20)}</button><div class="step-bar" role="progressbar" aria-label="Step ${k} of 2" aria-valuenow="${k}" aria-valuemin="1" aria-valuemax="2"><i style="width:${k * 50}%"></i></div><span class="step-n"><b>${k}</b>/2</span></div></div>`;
  if (b.step !== 2 || !peer) {
    $('#v-me').innerHTML = `${steps(1)}
    <h1 class="step-h">Select a <em>peer</em></h1><p class="step-p">Choose who you’d like to talk with.</p>
    <label class="pk-search">${ic('search', 18, 2)}<input type="search" placeholder="Search by name or topic" aria-label="Search peers" autocomplete="off"></label>
    <div class="pk-list"></div>`;
    const input = $('#v-me .pk-search input'), draw = () => {
      const hits = PK_COACHES.filter(c => [c.n, c.r, c.lang, ...c.tags].join(' ').toLowerCase().includes((b.q || '').trim().toLowerCase()));
      $('#v-me .pk-list').innerHTML = hits.map(c => `<button class="${b.coach === c.id ? 'on' : ''}" data-act="pk-peer" data-k="${c.id}">${pkAv(c)}<span><b>${c.n}</b><small>${c.r}</small><small class="pk-about">${c.tags.join(' · ')}</small></span>${ic('chev', 16, 2.2)}</button>`).join('') || '<p class="pk-empty">No peers match your search.</p>';
    };
    input.value = b.q || ''; draw();
    input.addEventListener('input', () => { b.q = input.value; draw(); });
    return;
  }
  $('#v-me').innerHTML = `${steps(2)}
    <h1 class="step-h">Book your <em>session</em></h1><p class="step-p">Pick a day, a time and how to meet.</p>
    <button class="pk-select on" data-act="pk-change">${pkAv(peer)}<span><b>${peer.n}</b><small>${peer.r}</small></span><em>Change</em></button>
    <div class="pk-info" style="--pc:${peer.c}">
      <blockquote><i aria-hidden="true">“</i><p>${peer.about}</p></blockquote>
      <div class="pk-facts"><div><span>${ic('sparkle', 18, 1.9)}</span><b>${peer.yrs} years</b><small>Experience</small></div><div><span>${ic('chat', 18, 1.9)}</span><b>${peer.lang}</b><small>Speaks</small></div></div>
      <h4>Can help with</h4>
      <div class="pk-tags">${peer.tags.map(t => `<span>${ic('check', 12, 3)}${t}</span>`).join('')}</div></div>
    <h3 class="hl-h">Pick a day</h3>
    <div class="pk-cal"><div class="pk-mon"><button data-act="pk-month" data-k="-1" aria-label="Previous month"${canPrev ? '' : ' disabled'}>${ic('back', 16, 2.4)}</button><b>${b.month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</b><button class="next" data-act="pk-month" data-k="1" aria-label="Next month"${canNext ? '' : ' disabled'}>${ic('back', 16, 2.4)}</button></div>
      <div class="pk-grid">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(x => `<em>${x}</em>`).join('')}${cells}</div></div>
    <h3 class="hl-h">Pick a time <small>CT · 1 hour</small></h3>
    <div class="pk-times">${PK_TIMES.map(t => `<button class="${b.time === t ? 'on' : ''}" aria-pressed="${b.time === t}" data-act="pk-set" data-f="time" data-k="${t}"${pkPassed(b.date, t) || pkHold(b, t) ? ' disabled' : ''}>${t}${pkHold(b, t) ? `<small>${pkHold(b, t)}</small>` : ''}</button>`).join('')}</div>
    <h3 class="hl-h">How to meet</h3>
    <div class="pk-meet">${PK_TYPES.map(([k, l]) => `<button class="${b.type === k ? 'on' : ''}" aria-pressed="${b.type === k}" data-act="pk-set" data-f="type" data-k="${k}"><span>${k === 'video' ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M15.5 10.5l6-3.5v10l-6-3.5"/></svg>' : ic(k === 'phone' ? 'phone' : 'pin', 22, 1.9)}</span><b>${l}</b><em aria-hidden="true">${ic('check', 11, 3.4)}</em></button>`).join('')}</div>
    <h3 class="hl-h">Remind me</h3>
    <div class="pk-times pk-remind">${PK_REMIND.map(([k, l]) => `<button class="${b.remind === k ? 'on' : ''}" aria-pressed="${b.remind === k}" data-act="pk-set" data-f="remind" data-k="${k}">${l}</button>`).join('')}</div>
    <button class="pk-main pk-confirm" data-act="pk-confirm"${ready ? '' : ' disabled'}>${ready ? `Request ${pkDate(b.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at ${b.time}` : b.date ? 'Choose a time' : 'Choose a day and time'}</button>`;
}
function pkDone(a) {
  const c = pkCoach(a.coach), type = (PK_TYPES.find(t => t[0] === a.type) || PK_TYPES[0])[1];
  const row = (i, k, v) => `<div><span>${ic(i, 18, 1.9)}</span><small>${k}</small><b>${v}</b></div>`;
  const l = pushLayer(`<div class="sheet pk-done" role="dialog" aria-label="Request sent"><span class="grab"></span>
    <span class="pk-tick">${ic('check', 34, 3)}</span>
    <h2>Request sent!</h2><p>We’ll notify you when ${c.n} accepts or declines.</p>
    <div class="pk-sum">${row('calendar', 'Date', pkDate(a.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }))}${row('clock', 'Time', pkRange(a.time) + ' CT')}${row(a.type === 'person' ? 'pin' : a.type === 'phone' ? 'phone' : 'chat', 'Meeting', type)}${row('clock', 'Reminder', pkRemind(a))}</div>
    <button class="pk-ok" data-act="close-layer">Done</button>
    <button class="pk-edit-b" data-k="edit">Change booking</button><button class="pk-edit-b" data-k="list">View my appointments</button></div>`, 'sheet-wrap');
  l.addEventListener('click', e => {
    if (e.target.closest('[data-k="edit"]')) { popLayer(l); ACT['pk-open']({ dataset: { id: a.id } }); }
    else if (e.target.closest('[data-k="list"]')) { popLayer(l); PK_TAB = 'up'; PF_GROUP = ''; ACT['pk-appts'](); }
    else if (e.target === l) popLayer(l);
  });
}
function pkAskCancel(id) {
  const a = pkList().find(x => x.id === id); if (!a) return;
  const c = pkCoach(a.coach), when = pkDate(a.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const l = pushLayer(`<div class="sheet pk-done pk-ask" role="alertdialog" aria-label="Cancel appointment"><span class="grab"></span>
    <span class="pk-tick">${ic('calendar', 32, 1.9)}</span>
    <h2>Cancel appointment?</h2><p>This removes your session with ${c.n}.</p>
    <div class="pk-sum"><div><span>${ic('calendar', 18, 1.9)}</span><small>Date</small><b>${when}</b></div><div><span>${ic('clock', 18, 1.9)}</span><small>Time</small><b>${a.time} CT</b></div></div>
    <button class="pk-ok" data-act="close-layer">Keep appointment</button>
    <button class="pk-no" data-k="yes">Yes, cancel it</button></div>`, 'sheet-wrap');
  l.addEventListener('click', e => {
    if (e.target.closest('[data-k="yes"]')) { S.appts = pkList().filter(x => x.id !== id); save(); popLayer(l); pkRedraw(); toast('Appointment cancelled'); }
    else if (e.target === l) popLayer(l);
  });
}
function pkRedraw() { const v = $('#v-me'), y = v.scrollTop; renderMe(); v.scrollTop = y; }
function renderMe() {
  const lab = (title, extra = '') => `<div class="pf-lab"><span>${title}</span>${extra}</div>`;
  const top = (title, attrs) => `<div class="pf-top"><button ${attrs} aria-label="Back">${ic('back', 22)}</button><h2>${title}</h2>${title === 'My Profile' ? pkBell() : '<span></span>'}</div>`;
  if (PF_BOOK) { pkScreen(top); return; }
  if (PF_APPTS) { pkApptScreen(top); return; }
  if (PF_HELP) {
    const faq = [
      ['How do I earn rewards?', 'Finish your daily reflection and your activity. The amount for each is shown at the top of Home.'],
      ['Can I change my reminder time?', 'Yes. Open My Profile, then Settings, and pick a new reminder time.'],
      ['How do I add someone I trust?', 'Open My Profile, choose My People, then tap “Add a person”.'],
      ['Who can see my reflections?', 'Your care team. Open Privacy &amp; Data Sharing to see who can see what.'],
      ['What if I miss a day?', 'That’s okay. Open the app and pick up from today.']];
    const qi = [['coin', 'gold'], ['clock', 'sage'], ['users', 'blue'], ['shield', 'lav'], ['sun', 'coral']];
    $('#v-me').innerHTML = `${top('Help', 'data-act="me-back"')}
    <section class="hl-hero"><svg class="hl-art" viewBox="0 0 120 120" aria-hidden="true"><circle cx="62" cy="58" r="54" fill="#F4D9D0"/><circle cx="62" cy="58" r="38" fill="#F9E7E0"/><path d="M62 82C44 70 36 60 36 50a13.5 13.5 0 0 1 26-5 13.5 13.5 0 0 1 26 5c0 10-8 20-26 32z" fill="#E59A8C"/><path d="M45 56h9l5-9 7 17 5-8h9" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <h2>You’re not alone</h2><p>Call or text 988 any time. In an emergency, call 911.</p>
      <div><a class="hl-btn" href="tel:988">${ic('phone', 17, 2)}Call 988</a><a class="hl-btn alt" href="sms:988">${ic('sms', 17, 2)}Text 988</a></div></section>
    <h3 class="hl-h">Common questions</h3>${faq.map(([q, a], k) => `<details class="hl-q" name="hl-faq"><summary><span class="hl-ic ${qi[k][1]}">${ic(qi[k][0], 18, 1.9)}</span><b>${q}</b>${ic('chev', 16, 2.2)}</summary><p>${a}</p></details>`).join('')}
    <h3 class="hl-h">Still need help?</h3>
    <button class="hl-care" data-act="care-chat" data-n="Dr. Chen" data-i="Th" data-r="Therapist · CBT" data-t="purple"><span class="hl-av">Th</span><span><b>Message your care team</b><small>Dr. Chen · Therapist</small></span><i>${ic('sms', 18, 2)}</i></button>`;
    return;
  }
  if (PF_PRIVACY) {
    const pv = Object.assign({ people: true, name: true, improve: false }, S.privacy);
    const row = (t, i, b, sm) => `<div class="pf-row"><span class="pf-ic ${t}">${ic(i, 20, 1.8)}</span><div><b>${b}</b><small>${sm}</small></div></div>`;
    const sw = (k, b, sm) => `<div class="st-row"><div><b>${b}</b><small>${sm}</small></div><button class="st-sw${pv[k] ? ' on' : ''}" role="switch" aria-checked="${pv[k]}" aria-label="${b}" data-act="pv-toggle" data-k="${k}"><i></i></button></div>`;
    const go = (act, i, b) => `<button class="pf-mrow t-${act === 'pv-delete' ? 'r' : 'b'}" data-act="${act}"><span class="pf-mic">${ic(i, 20, 1.8)}</span><b>${b}</b>${ic('chev', 16, 2.2)}</button>`;
    $('#v-me').innerHTML = `${top('Privacy & Data', 'data-act="me-back"')}
    <div class="pf-card pv-intro"><span class="pf-ic blue">${ic('shield', 22, 1.8)}</span><div><b>Your information is protected</b><p>Your treatment records are protected under 42 CFR Part 2 and HIPAA. You control what is shared.</p></div></div>
    ${lab('Who can see my information')}<div class="pf-card">
      ${row('sage', 'user', 'Care team', 'Reflections, activities and medication, to support your treatment')}
      ${row('amber', 'users', 'My People', 'Only what you allow when you add them')}
      ${row('blue', 'chat', 'Community', 'Your first name and the posts you choose to share')}</div>
    ${lab('Your choices')}<div class="pf-card pv-choices">
      ${sw('people', 'Share my progress', 'People you added can see your progress')}
      ${sw('name', 'Show my first name', 'Turn off to post as “Member”')}
      ${sw('improve', 'Help improve the app', 'Share usage data without your name')}</div>
    ${lab('Your data')}<div class="pf-card pf-list">${go('pv-download', 'book', 'Request a copy of my data')}${go('pv-delete', 'x', 'Ask to delete my account')}</div>
    <p class="pv-note">Sample text for this preview. The final privacy policy will replace it.</p>`;
    return;
  }
  if (PF_SETTINGS) {
    const on = S.remindOn !== false, th = S.theme || 'light', lang = S.profile.lang || 'en';
    const cur = (S.remindTime || '').slice(0, 5) || ({ morning: '08:00', afternoon: '13:00', evening: '20:00' })[S.remind];
    const times = Array.from({ length: 17 }, (_, k) => k + 6).map(h => { const v = String(h).padStart(2, '0') + ':00'; return `<option value="${v}"${v === cur ? ' selected' : ''}>${h % 12 || 12}:00 ${h < 12 ? 'AM' : 'PM'}</option>`; }).join('');
    $('#v-me').innerHTML = `${top('Settings', 'data-act="me-back"')}
    <h3 class="hl-h">Reminders</h3>
    <div class="se-card"><span class="hl-ic blue">${ic('clock', 19, 1.9)}</span><div><b>Daily reminder</b><small>${on ? 'For your daily reflection' : 'Reminders are off'}</small></div><button class="st-sw${on ? ' on' : ''}" id="st-sw" role="switch" aria-checked="${on}" aria-label="Daily Reflection reminders" data-act="pf-rem-toggle"><i></i></button></div>
    <div class="se-card st-time${on ? '' : ' off'}" id="st-time"><span class="hl-ic gold">${ic('sun', 19, 1.9)}</span><div><b>Reminder time</b><small>${S.remindCustom ? 'Your time · CT' : 'Care team time · CT'}</small></div><select id="pf-time" aria-label="Daily Reflection time"${on ? '' : ' disabled'}>${times}</select></div>
    <h3 class="hl-h">Appearance</h3>
    <div class="se-themes">${[['light', 'Light', 'sun'], ['dark', 'Dark', 'moon']].map(([k, l, i]) => `<button class="se-theme ${k}${th === k ? ' on' : ''}" aria-pressed="${th === k}" data-act="pf-theme" data-k="${k}"><span class="se-prev"><i></i><i></i><i></i></span><span class="se-name">${ic(i, 16, 2)}${l}</span>${th === k ? `<em>${ic('check', 13, 3)}</em>` : ''}</button>`).join('')}</div>
    <h3 class="hl-h">Language</h3>
    <div class="st-lang pf-seg">${[['en', 'English'], ['es', 'Español']].map(([k, l]) => `<button class="${lang === k ? 'on' : ''}" aria-pressed="${lang === k}" data-act="pf-lang" data-k="${k}">${l}</button>`).join('')}</div>`;
    return;
  }
  const full = [S.name, S.last].filter(Boolean).join(' ') || 'Friend', name = esc(full);
  const since = fmtD(new Date(Date.now() - (Math.max(1, S.day || 1) - 1) * 864e5));
  const meds = S.meds && S.meds.length ? S.meds : ['Suboxone 8mg / 2mg'];
  const helps = helpSel().map(o => [o.i, o.c, o.t]);
  const care = [['sage', 'Dr', 'Dr. Rivera', 'MOUD Prescriber', '#1F9D63'], ['purple', 'Th', 'Dr. Chen', 'Therapist · CBT', '#8A6FB0'], ['rose', 'Sp', 'Mike R.', 'Sponsor · CPRS', '#C97B6F']];
  const av = (c, i) => `<span class="pf-av" style="background:color-mix(in srgb,${c} 20%,#fff);color:color-mix(in srgb,${c} 78%,#26323D)">${i}</span>`;
  const phones = [...PF_PEOPLE, ...(S.people || []).map(x => [x.c, x.i, x.n, x.r, x.p])];
  const face = (c, i) => `<span class="pf-av" style="background:color-mix(in srgb,${c} 20%,#fff);color:color-mix(in srgb,${c} 78%,#26323D)">${i}</span>`;
  const careRow = (t, i, n, r, c, mono) => `<div class="pf-row">${face(c, mono)}<div><b>${n}</b><small>${r}</small></div><span class="pf-btns"><button class="call" data-act="care-call" data-n="${n}" data-i="${i}" data-r="${r}" data-t="${t}" aria-label="Call ${n}">${ic('phone', 16, 2)}</button><button class="txt" data-act="care-chat" data-n="${n}" data-i="${i}" data-r="${r}" data-t="${t}" aria-label="Chat with ${n}">${ic('sms', 16, 2)}</button></span></div>`;
  if (PF_GROUP === 'people') {
    $('#v-me').innerHTML = `${top('My People', 'data-act="me-back"')}<div class="pf-card pf-people">${phones.map(([c, i, n, r, p]) => {
      const d = String(p || '').replace(/[^\d+]/g, '');
      return `<div class="pf-row">${face(c, i)}<div><b>${esc(n)}</b><small>${esc(r)}</small></div>${d ? `<span class="pf-btns"><a class="call" href="tel:${d}" aria-label="Call ${esc(n)}">${ic('phone', 16, 2)}</a><a class="txt" href="sms:${d}" aria-label="Text ${esc(n)}">${ic('sms', 16, 2)}</a></span>` : ''}</div>`;
    }).join('')}<button class="pf-addrow" data-act="pf-add">${ic('plus', 16, 2.4)}Add a person</button></div>`;
    return;
  }
  if (PF_GROUP === 'care') {
    $('#v-me').innerHTML = `${top('Care Team', 'data-act="me-back"')}<div class="pf-card pf-people">${care.map(([t, i, n, r, c]) => careRow(t, i, n, r, c, i === 'Sp' ? 'MR' : i)).join('')}</div>`;
    return;
  }
  if (PF_GROUP === 'peer') {
    $('#v-me').innerHTML = `${top('Peer Team', 'data-act="me-back"')}<div class="pf-card pf-people">${PK_COACHES.map(c => careRow('sage', c.i, c.n, c.r, c.c, c.i)).join('')}</div>`;
    return;
  }
  const next = pkUpcoming().find(a => pkState(a) !== 'declined');
  const tints = ['#4A90D9', '#D8AD63', '#1F9D63', '#8A6FB0'];
  const stack = list => `<span class="ps-faces" aria-hidden="true">${list.slice(0, 3).map(([c, t]) => face(c, t)).join('')}${list.length > 3 ? `<span class="pf-av ps-more">+${list.length - 3}</span>` : ''}</span>`;
  const groups = [['people', 'My People', 'Call family and friends', phones.map(([c, t]) => [c, t])],
    ['care', 'Care Team', 'Your doctor and therapist', care.map(([, i, , , c], k) => [c || tints[k], i === 'Sp' ? 'MR' : i])],
    ['peer', 'Peer Team', 'People who’ve been there', PK_COACHES.map(c => [c.c, c.i])]];
  const nextCard = next ? (() => {
    const c = pkCoach(next.coach), d = pkDate(next.date), ok = pkState(next) === 'accepted', first = c.n.split(' ')[0];
    const type = (PK_TYPES.find(t => t[0] === next.type) || PK_TYPES[0])[1];
    const days = Math.round((d - pkDate(pkKey(new Date()))) / 864e5);
    const day = days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' });
    return `<button class="ps-next ${ok ? 'ok' : 'wait'}" data-act="pk-appts">
      <span class="ps-top">${pkAv(c)}<span class="ps-txt"><b>${c.n}</b><small>${type} session · 1 hour</small></span><span class="ps-go">${ic('chev', 14, 2.6)}</span></span>
      <span class="ps-when"><span><i>${ic('calendar', 16, 2)}</i><span><small>${day}</small><b>${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</b></span></span><span><i>${ic('clock', 16, 2)}</i><span><small>Time · CT</small><b>${pkRange(next.time)}</b></span></span></span>
      <span class="ps-status">${ic(ok ? 'check' : 'clock', 14, 2.8)}${ok ? 'Confirmed. See you there.' : `Waiting for ${first} to reply`}</span></button>`;
  })() : `<div class="ps-book"><div class="ps-people" aria-hidden="true">${PK_COACHES.slice(0, 4).map(c => face(c.c, c.i)).join('')}<span class="pf-av ps-more">+${PK_COACHES.length - 4}</span></div>
    <b>Need someone to <em>talk to?</em></b><small>One-on-one with a peer who’s been there.</small><button class="pk-main" data-act="pk-open">${ic('calendar', 18, 2)}Book a session</button><button class="ps-link" data-act="pk-appts" data-tab="past">See past sessions${ic('chev', 13, 2.6)}</button></div>`;
  const menu = [['g', 'gear', 'Settings', 'me-settings', ''], ['b', 'shield', 'Privacy &amp; Data Sharing', 'me-privacy', ''], ['b', 'sparkle', 'Help', 'me-help', '']];
  $('#v-me').innerHTML = `${top('My Profile', 'data-act="tab" data-v="home"')}
    <div class="pf-hero"><span class="pf-hero-av">${avatar(full, 'blue', 104)}</span><h1>${name}</h1><p>Clean since ${since}</p>
      <div class="pf-tags"><span class="gold">Level 4 · Bloom</span></div></div>
    ${lab('Medication')}<div class="pf-card">${meds.map(m => `<div class="pf-row"><span class="pf-ic blue">${ic('pill', 20, 1.8)}</span><div><b>${esc(m)}</b><small>Daily · Sublingual · Prescribed by Dr. Rivera</small></div></div>`).join('')}</div>
    ${lab('What Helps Me', `<button class="pf-edit" data-act="pf-helps-edit" aria-label="Edit what helps me">${ic('pencil', 16, 1.8)}</button>`)}<div class="pf-card">
      <div class="pf-help">${helps.map(([i, c, t]) => `<div class="hp-${c}"><span>${ic(i, 24, 1.7)}</span><b>${t}</b></div>`).join('')}</div></div>
    ${lab(next ? 'Your next session' : 'Appointments')}${nextCard}
    ${lab('My Support')}<div class="ps-group">${groups.map(([k, title, sub, list]) => `<button data-act="pf-group" data-k="${k}"><span class="ps-txt"><b>${title}</b><small>${sub}</small></span>${stack(list)}${ic('chev', 16, 2.2)}</button>`).join('')}</div>
    ${lab('More')}<div class="pf-card pf-list pf-menu ps-menu">${menu.map(([t, i, l, a, d]) => `<button class="pf-mrow t-${t}" data-act="${a}" data-t="${d}"><span class="pf-mic">${ic(i, 18, 1.8)}</span><b>${l}</b>${ic('chev', 16, 2.2)}</button>`).join('')}
      <button class="pf-mrow t-r" data-act="me-logout"><span class="pf-mic">${ic('out', 20, 1.8)}</span><b>Log out</b></button></div>`;
}


/* ═════════ ADD TO MY PEOPLE ═════════ */
function openAddPerson() {
  const feats = [['home', 'home', 'Home Overview'], ['progress', 'bars', 'Progress'], ['rewards', 'coin', 'Rewards']];
  const l = pushLayer(`<div class="sheet ap-sheet"><span class="grab"></span>
    <div class="ap-head"><span class="ap-ic">${ic('users', 24, 1.7)}</span><div><h2>Add to My People</h2><p>They’ll appear in My People.</p></div><button class="cmp-x" data-act="close-layer" aria-label="Close">${ic('x', 18, 2)}</button></div>
    <div class="ap-body">
      <label class="ap-l" for="ap-name">Full name</label><input class="ap-in" id="ap-name" placeholder="e.g. Jordan Lee" autocomplete="off">
      <span class="ap-l">Relationship</span><div class="ap-seg" id="ap-rel"><button class="on" data-r="Friend">${ic('user', 18, 1.8)}Friend</button><button data-r="Family">${ic('users', 18, 1.8)}Family</button></div>
      <label class="ap-l" for="ap-phone">Contact number</label><input class="ap-in" id="ap-phone" inputmode="tel" placeholder="(555) 123-4567">
      <label class="ap-l" for="ap-email">Email</label><input class="ap-in" id="ap-email" inputmode="email" placeholder="name@email.com" autocomplete="off">
      <span class="ap-l">Give feature access</span><p class="ap-h">Choose what this person can see in your app.</p>
      ${feats.map(([k, i, t]) => `<div class="ap-feat"><span>${ic(i, 20, 1.7)}</span><b>${t}</b><button class="st-sw" role="switch" aria-checked="false" aria-label="${t}" data-act="ap-sw" data-k="${k}"><i></i></button></div>`).join('')}
    </div>
    <div class="ap-foot"><button class="btn ghost" data-act="close-layer">Cancel</button><button class="btn" id="ap-go" data-act="ap-save" disabled>Add person</button></div></div>`, 'sheet-wrap');
  l.addEventListener('click', e => { if (e.target === l) popLayer(l); });
  const chk = () => { const n = $('#ap-name').value.trim(), p = $('#ap-phone').value.replace(/\D/g, ''), m = $('#ap-email').value.trim(); $('#ap-go').disabled = !(n && (p.length >= 7 || /^\S+@\S+\.\S+$/.test(m))); };
  l.addEventListener('input', e => {
    if (e.target.id === 'ap-phone') { const d = e.target.value.replace(/\D/g, '').slice(0, 10); e.target.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d; }
    chk();
  });
}


/* ═════════ WALLET - bonuses ═════════ */
function bonusCard() {
  const week = S.history.filter(h => (Date.now() - new Date(h.date + 'T12:00:00').getTime()) < 7 * 864e5).length;
  const items = [
    ['r', 'flame', 'Streak bonus', 'Grows every day you reflect, up to ' + usd(5), clamp(S.streak, 0, 5) / 5, '+' + usd(clamp(S.streak + 1, 1, 5)) + ' today', S.streak >= 5],
    ['a', 'bolt', '7-day streak', 'Reflect 7 days in a row', clamp(S.streak, 0, 7) / 7, '+' + usd(20), S.streak >= 7],
    ['g', 'calendar', 'Weekly goal', '5 reflections in a week · ' + Math.min(week, 5) + ' of 5', Math.min(week, 5) / 5, '+' + usd(10), week >= 5],
    ['b', 'rocket', '30-day milestone', 'A full month of showing up', clamp(S.streak, 0, 30) / 30, '+' + usd(50), S.streak >= 30]
  ];
  return `<div class="sec"><div class="eyebrow" style="margin-bottom:12px">Bonuses</div><div class="bn-card">${items.map(([c, i, t, d, p, amt, done]) => `<div class="bn-row t-${c}"><span class="bn-ic">${ic(i, 22, 1.8)}</span><div class="bn-mid"><b>${t}</b><small>${d}</small><div class="bn-bar"><i style="width:${Math.round(p * 100)}%"></i></div></div><span class="bn-amt${done ? ' done' : ''}">${done ? ic('check', 14, 2.6) + 'Earned' : amt}</span></div>`).join('')}</div></div>`;
}


/* ═════════ REFLECTION RESULT - speedometer modal, then back to Home ═════════ */
function renderScore(root) {
  const vals = strengthVals(CI.a), overall = Math.round(finalPts());
  const pi = CI.saved ? S.history.length - 2 : S.history.length - 1, prev = pi >= 0 ? S.history[pi].overall : null;
  CI.res = { vals, overall, prev };
  if (!CI.saved) {
    CI.saved = true;
    const first = !checkedInToday();
    if (first) {
      S.streak = S.lastCheckin === daysAgo(1) ? S.streak + 1 : 1; S.lastCheckin = today();
      S.history.push({ date: today(), overall, vals, raw: JSON.parse(JSON.stringify(CI.a)) });
      S.loop = { date: today(), survey: 1, score: 1 };
    }
    save(); CI.first = first;
    const e = earnCalc(false);
    if (e.first) { earn(e.base, 'Daily Reflection', overall); if (e.st) earn(e.st, 'Streak bonus'); S.loop.earned = 1; save(); }
  }
  const layer = CI.layer; layer.classList.add('rd-layer');
  const day = Math.max(1, S.day || 1), dIn = ((day - 1) % 7) + 1, first = !!CI.first;
  const f = FOCUS[focusKey({ vals })], fin = S.focusDone === today();
  const e = earnCalc(false), got = e.base + e.st, srt = Q.map(q => ({ ...q, v: vals[q.k] })).sort((a, b) => b.v - a.v), hi = srt[0], lo = srt[srt.length - 1];
  const d = prev == null ? null : overall - prev;
  const side = d == null ? ['First', 'reflection'] : d > 0 ? ['▲ ' + d, 'from last time'] : d < 0 ? ['▼ ' + -d, 'from last time'] : ['Same', 'as last time'];
  const A = Math.PI * 70, off = A * (1 - clamp(overall / 100, 0, 1));
  root.innerHTML = `<div class="rd-welcome rd-result"><div class="rd-pad">
    <div class="rd-top rd-hdr"><span class="rd-wk">Week ${Math.ceil(day / 7)} · Day ${dIn}</span><button class="rd-help" data-act="help">Help</button></div>
    <div class="rd-prog"><div class="seg"><i class="on"></i><i></i></div><div class="lbl"><span class="ok">Reflection <b>+${usd(10)}</b></span><span>Activity <b>+${usd(20)}</b></span></div></div>
    <h1 class="rd-h1 rr-h1">${first && !prev ? 'Your first reflection is done.' : 'Your reflection is done.'}</h1>
    <div class="rr-score"><h3 class="rr-ttl">Recovery Health</h3><div class="rr-arc"><svg viewBox="0 0 180 100" aria-hidden="true"><defs><linearGradient id="rrg" x1="0" x2="1"><stop offset="0" stop-color="#BBD0E6"/><stop offset="1" stop-color="#4F82B0"/></linearGradient></defs>
        <path d="M20 90A70 70 0 0 1 160 90" fill="none" stroke="#E8EDF3" stroke-width="14" stroke-linecap="round"/>
        <path class="rr-fill" d="M20 90A70 70 0 0 1 160 90" fill="none" stroke="url(#rrg)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${A}" stroke-dashoffset="${A}" data-off="${off}"/></svg>
        <div class="rr-num"><b id="g-num" data-score="${overall}">0</b></div><small class="rr-cap">Today’s forecast</small></div>
      <div class="rr-side"><b>Trend</b>${d == null ? '' : `<span class="rr-delta">${side[0]} ${side[1]}</span>`}
        <div class="rr-trend">${rrTrend(S.history.map(h => h.overall).slice(-7), overall)}</div></div></div>
    <p class="rr-ins"><b class="hi">${hi.label}</b> is your strongest area today. <b class="lo">${lo.label}</b> could use a little care.</p>
    ${e.base ? `<div class="rr-earn"><span class="rr-eic">${ic('check', 18, 2.8)}</span><div><b>Reflection complete</b></div><strong>+${usd(e.base)}</strong></div>` : ''}
    <div class="rd-card rr-next"><div class="rr-nh"><span class="rr-nic t-${f.tone}">${ic(f.icon, 32, 1.7)}</span><div><h2>${f.page}</h2><p class="rr-why">${f.why}.</p></div></div>
      <div class="rr-meta"><span>${ic('check', 14, 2.4)}${f.steps.length} short steps</span></div>
      <button class="btn" data-act="${fin ? 'ci-later' : 'fpr-go'}" data-k="${focusKey({ vals })}">${fin ? 'Back to Home' : 'Start activity'} ${ic('next', 18, 2.4)}</button></div></div></div>`;
  setTimeout(() => {
    const p = $('.rr-fill', root); if (p) { p.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)'; p.style.strokeDashoffset = p.dataset.off; }
    const n = $('#g-num', root); if (n) countUp(n, overall, 1200, 0);
  }, 150);
  if (CI.first && !CI.resumed) setTimeout(confetti, 600);
  layer._cleanup = () => { CI = null; };
}


/* ═════════ HOME - Today's focus card + guided activity page ═════════ */
const FOCUS = {
  cravings: { name: 'Craving', icon: 'wave', tone: 'r', line: 'Cravings look like the biggest challenge today.', cta: 'Start Managing Cravings', mins: 4, page: 'Managing Cravings', hero: 'life', why: 'Surf the urge until it passes',
    steps: [['Name it and rate it', 'Say it plainly: “I’m having a craving.” Rate it 1–10. Naming it moves it from the driver’s seat to the passenger seat - you’re observing it now, not obeying it.'],
      ['Delay - set a 15-minute deal', 'You don’t have to promise forever, just 15 minutes. Tell yourself “I can revisit this in 15 minutes” and set an actual timer. Almost every craving loses its grip inside that window.'],
      ['Distance - change your surroundings', 'Leave the room, step outside, put physical space between you and the cue. Cravings feed on cues; starve this one.'],
      ['Distract - give your hands and mind a job', 'Splash cold water on your face, do 10 slow squats, play the number game, make tea. Strong sensation + simple task = the craving loses your attention.'],
      ['Dial - reach one person', 'Text or call someone from your support list, even just: “Rough moment, riding it out.” Saying it out loud cuts a craving’s intensity more than almost anything else.'],
      ['Decide and review', 'When the timer ends, re-rate it 1–10. Notice it dropped - that’s proof, not luck. Jot one line about what triggered it; every craving you outlast makes the next one weaker.']],
    works: 'Cravings rise and fall in waves and usually peak within 15–30 minutes. Delay, distance and distraction give the wave time to pass, while connection and review turn each one into evidence that you can outlast them.' },
  meds: { name: 'Medication', icon: 'pill', tone: 'b', line: 'Staying on track with your medication is today’s focus.', cta: 'Start Medication Check', mins: 3, page: 'Staying on Track', hero: 'pill', why: 'Make your medication routine easy',
    steps: [['Check your plan', 'Look at your dose and timing. If you’re unsure, write down the question for your prescriber.'], ['Pair it with a habit', 'Take it at the same moment as something you already do daily, like brushing your teeth or making coffee.'], ['Set a reminder', 'A phone alarm or pill box makes the routine automatic so you don’t have to rely on memory.'], ['Plan for a missed dose', 'Know what to do if you miss one, and who to call. A plan takes the panic out of the moment.'], ['Tell someone', 'Share your plan with one person on your team. Being known makes it easier to keep.']],
    works: 'Consistent medication keeps cravings steadier. Small routines and reminders do more than willpower.' },
  risk: { name: 'Staying Safe', icon: 'shield', tone: 'a', line: 'Risky moments look like the biggest challenge today.', cta: 'Start Staying Safe', mins: 4, page: 'Staying Safe', hero: 'shield', why: 'Get ahead of risky moments',
    steps: [['Name your riskiest cue', 'Which person, place or time of day is hardest? Write it down in one line.'], ['Make an if-then plan', '“If I’m near ___, then I will ___.” A ready plan beats deciding in the moment.'], ['Change the route', 'Take a different way, shorten the visit, or bring someone with you.'], ['Keep help close', 'Save one person to call, and keep naloxone where you can reach it.'], ['Review tonight', 'Notice what worked. Adjust the plan for tomorrow.']],
    works: 'Planning ahead for known triggers cuts the number of decisions you have to make under pressure.' },
  stress: { name: 'Stress', icon: 'wind', tone: 'b', line: 'Stress looks like the biggest challenge today.', cta: 'Start Managing Stress', mins: 4, page: 'Managing Stress', hero: 'wind', why: 'Bring your body back to calm',
    steps: [['Pause and notice', 'Stop for a moment. Name where you feel stress in your body.'], ['Breathe out longer', 'Breathe in for 4, out for 6. Repeat five times. A long exhale tells your body it’s safe.'], ['Drop your shoulders', 'Unclench your jaw and hands. Let your shoulders fall away from your ears.'], ['Shrink the task', 'Pick the one smallest thing you can do next. Ignore the rest for now.'], ['Reach out', 'Tell someone how you’re feeling, even in one line.']],
    works: 'Slow breathing activates the body’s calming response, and shrinking tasks makes stress feel manageable.' },
  emotions: { name: 'Emotions', icon: 'heart', tone: 'p', line: 'Big feelings look like the biggest challenge today.', cta: 'Start Steadying Emotions', mins: 4, page: 'Steadying Emotions', hero: 'smile', why: 'Let the feeling move through',
    steps: [['Name the feeling', 'Say what it is: sad, angry, anxious. Naming a feeling lowers its volume.'], ['Locate it', 'Notice where it sits in your body, and breathe into that spot.'], ['Let it be', 'You don’t have to fix it. Feelings rise and fall like waves.'], ['Do one kind thing', 'A walk, a shower, music, a warm drink. Pick the gentlest option.'], ['Share it', 'Tell someone you trust, or write one line in your own words.']],
    works: 'Feelings that are named and shared lose their intensity much faster than ones we push away.' },
  body: { name: 'Sleep & Body', icon: 'moon', tone: 'p', line: 'Sleep and your body need care today.', cta: 'Start Body Care', mins: 4, page: 'Caring for Your Body', hero: 'moon', why: 'Give your body what it needs',
    steps: [['Check in with your body', 'Scan from head to toe. Where do you feel tight, tired or sore?'], ['Move gently', 'Stretch or take a short walk. Gentle movement eases pain and tension.'], ['Drink and eat', 'Have water and something simple to eat. Your body needs fuel to recover.'], ['Plan your wind-down', 'Dim the lights, put away screens and keep the same bedtime tonight.'], ['Ask for help', 'If pain or poor sleep keeps up, tell your care team.']],
    works: 'Sleep and pain affect cravings and mood the next day, so small body-care steps protect tomorrow’s recovery.' },
  drive: { name: 'Motivation', icon: 'target', tone: 'g', line: 'Motivation and confidence need a boost today.', cta: 'Start Building Confidence', mins: 3, page: 'Building Confidence', hero: 'rocket', why: 'Remember why you started',
    steps: [['Name your why', 'Write one reason recovery matters to you today.'], ['Count a win', 'List one thing you’ve done well this week, however small.'], ['Picture tomorrow', 'Imagine a good day ahead. What does it look like?'], ['Pick one small step', 'Choose one thing you can do in the next hour to move forward.'], ['Tell someone', 'Share your win or your plan with someone on your team.']],
    works: 'Remembering your reasons and counting small wins builds confidence, which makes the next step easier.' }
};
/* every activity is three short steps: the first two, then the closing one */
Object.values(FOCUS).forEach(f => { if (f.steps.length > 3) f.steps = f.steps.slice(0, 2).concat(f.steps.slice(-1)); });
const FP = { done: new Set() };
function focusKey(h) { const q = Q.map(x => [x.k, h.vals[x.k]]).sort((a, b) => a[1] - b[1])[0]; return q[0]; }
function focusCard() {
  const last = S.history[S.history.length - 1], dn = checkedInToday() && last;
  if (!dn) return `<div class="fc-card"><div class="fc-top"><span class="fc-ic t-r">${ic('bolt', 26, 1.7)}</span><div><small>Today’s focus</small><b class="muted">Not ready yet</b></div></div>
    <p class="fc-note">Your focus and recovery activity for today show here after your daily reflection.</p>
    <button class="fc-btn" data-act="checkin">Complete today’s reflection ${ic('next', 18, 2.4)}</button><span class="fc-cap">About 1 minute · unlocks today’s score</span></div>`;
  const k = focusKey(last), f = FOCUS[k], fin = S.focusDone === today();
  return `<div class="fc-card"><div class="fc-top"><span class="fc-ic t-${f.tone}">${ic(f.icon, 26, 1.7)}</span><div><small>Today’s focus</small><b>${f.name}</b></div></div>
    <p class="fc-line">${f.line}</p>
    <button class="fc-btn" data-act="focus-open" data-k="${k}">${fin ? 'Review ' + f.page : f.cta} ${ic('next', 18, 2.4)}</button><span class="fc-cap">${fin ? 'Completed today ✓' : 'About ' + f.mins + ' minutes'}</span></div>`;
}
function focusPrompt() {
  const last = S.history[S.history.length - 1]; if (!last || S.focusDone === today() || $$('.layer').length) return;
  const k = focusKey(last), f = FOCUS[k];
  const l = pushLayer(`<div class="sheet cx-sheet fpr-sheet"><span class="grab"></span><span class="fpr-ic t-${f.tone}">${ic(f.icon, 28, 1.7)}</span>
    <h2>One more step for today</h2><p>Complete today’s personalized activity, <b>${f.page}</b>, to earn <b>${usd(20)}</b>.</p>
    <button class="btn" data-act="fpr-go" data-k="${k}">Start activity</button><button class="btn ghost" data-act="close-layer">Maybe later</button></div>`, 'sheet-wrap');
  l.addEventListener('click', e => { if (e.target === l) popLayer(l); });
}
const FP_MIN = 3;   // seconds each step stays locked, so the activity can't be tapped through
const FP_ICONS = { cravings: ['chat', 'clock', 'run', 'game', 'phone', 'target'], meds: ['book', 'shower', 'clock', 'shield', 'heart'], risk: ['pin', 'target', 'run', 'phone', 'moon'],
  stress: ['pause', 'wind', 'smile', 'target', 'chat'], emotions: ['chat', 'pulse', 'leaf', 'heart', 'send'], body: ['pulse', 'run', 'drop', 'moon', 'phone'], drive: ['bulb', 'sparkle', 'sun', 'rocket', 'chat'] };
/* step illustration: a calm landscape, each step in its own colour */
const FP_PAL = [['#E3EDF8', '#F4F8FD', '#A9C3E3', '#7FA3CF', '#4A6E96', '#35597D'], ['#E4F1E8', '#F5FAF6', '#B5D6BF', '#8DB89A', '#4F8062', '#3A6A4C'], ['#FCEBDD', '#FEF6EE', '#F2C6A6', '#E3A57F', '#B8704A', '#9A5A38'],
  ['#EAE6F7', '#F7F5FC', '#C5BDE6', '#A398D1', '#6C5FA8', '#54488C'], ['#DCF1F0', '#F2FAFA', '#A8D8D8', '#78BDBE', '#3C8A8C', '#2C7274'], ['#FBF1D9', '#FEF9EC', '#F1DB9E', '#E0BE6A', '#B08A2E', '#8E6D1E']];
/* step motifs: a small flat drawing that matches what each step asks the person to do */
const FP_MAP = { cravings: ['name', 'timer', 'door', 'tea', 'chat', 'trend'], meds: ['clipboard', 'tea', 'alarm', 'shield', 'chat'], risk: ['pin', 'branch', 'route', 'kit', 'moon'],
  stress: ['pause', 'breath', 'relax', 'small', 'chat'], emotions: ['faces', 'bodyspot', 'waves', 'tea', 'chat'], body: ['bodyspot', 'walk', 'glass', 'moon', 'chat'], drive: ['heart', 'trophy', 'sunrise', 'stairs', 'chat'] };
const FP_MOT = {
  name: (a, b, c) => `<rect x="8" y="6" width="84" height="40" rx="15" fill="#fff" stroke="${a}" stroke-width="4"/><path d="M28 45l-4 11l16-11z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><path d="M26 45h14" stroke="#fff" stroke-width="6"/><text x="26" y="40" font-size="38" font-weight="700" fill="${b}" font-family="Georgia,serif">&#8220;</text><text x="62" y="33" text-anchor="middle" font-size="17" font-weight="700" fill="${a}" font-family="Inter,sans-serif">1-10</text><g opacity=".55"><circle cx="22" cy="76" r="14" fill="none" stroke="${c}" stroke-width="5"/><circle cx="22" cy="76" r="4" fill="${c}"/><path d="M22 62v10M9 83l9-4M35 83l-9-4" stroke="${c}" stroke-width="4" stroke-linecap="round"/></g><path d="M46 76h14m-5-6l6 6l-6 6" stroke="${a}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="70" y="56" width="16" height="36" rx="7" fill="${b}" stroke="${a}" stroke-width="3.5"/><rect x="68" y="80" width="26" height="12" rx="5" fill="${b}" stroke="${a}" stroke-width="3.5"/>`,
  scale: (a, b, c) => `<rect x="8" y="44" width="84" height="12" rx="6" fill="${c}"/><rect x="8" y="44" width="56" height="12" rx="6" fill="${b}"/><g fill="${a}" opacity=".5"><circle cx="14" cy="70" r="2"/><circle cx="32" cy="70" r="2"/><circle cx="50" cy="70" r="2"/><circle cx="68" cy="70" r="2"/><circle cx="86" cy="70" r="2"/></g><circle cx="64" cy="50" r="15" fill="#fff" stroke="${a}" stroke-width="3.5"/><text x="64" y="56" text-anchor="middle" font-size="17" font-weight="700" fill="${a}" font-family="Inter,sans-serif">7</text><path d="M30 26q20-14 40 0" stroke="${b}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  timer: (a, b, c) => `<rect x="42" y="10" width="16" height="8" rx="3" fill="${a}"/><circle cx="50" cy="56" r="34" fill="#fff" stroke="${a}" stroke-width="4"/><path d="M50 56V28A28 28 0 0 1 78 56Z" fill="${b}" opacity=".85"/><path d="M50 56V32" stroke="${a}" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="56" r="4" fill="${a}"/><path d="M76 24l6-6" stroke="${a}" stroke-width="4" stroke-linecap="round"/>`,
  door: (a, b, c) => `<rect x="22" y="12" width="42" height="72" rx="4" fill="${c}" stroke="${a}" stroke-width="4"/><path d="M64 12l20 8v58l-20 6z" fill="${b}" stroke="${a}" stroke-width="3" stroke-linejoin="round"/><circle cx="72" cy="50" r="3" fill="#fff"/><path d="M6 92h30m-9-8l9 8l-9 8" stroke="${a}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  tea: (a, b, c) => `<path d="M20 42h50v16a25 25 0 0 1-25 25a25 25 0 0 1-25-25z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><path d="M22 48h46v10a23 23 0 0 1-23 21a23 23 0 0 1-23-21z" fill="${b}" opacity=".55"/><path d="M70 50h6a9 9 0 0 1 0 18h-8" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/><ellipse cx="45" cy="88" rx="30" ry="5" fill="${c}"/><g fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round"><path d="M34 32q-5-7 0-14"/><path d="M48 32q-5-7 0-14"/></g><path d="M82 12c6 8 10 12 10 18a10 10 0 0 1-20 0c0-6 4-10 10-18z" fill="${b}"/>`,
  chat: (a, b, c) => `<rect x="6" y="14" width="60" height="38" rx="13" fill="${b}"/><path d="M20 50l-3 16l18-14z" fill="${b}"/><rect x="32" y="42" width="60" height="40" rx="13" fill="#fff" stroke="${a}" stroke-width="4"/><path d="M76 80l5 14l-18-12z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><g fill="${a}"><circle cx="50" cy="62" r="4"/><circle cx="62" cy="62" r="4"/><circle cx="74" cy="62" r="4"/></g><rect x="18" y="28" width="30" height="5" rx="2.5" fill="#fff" opacity=".8"/>`,
  trend: (a, b, c) => `<path d="M10 14v76h82" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M16 26L38 42L58 54L84 74" stroke="${a}" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g fill="#fff" stroke="${a}" stroke-width="3.5"><circle cx="16" cy="26" r="5"/><circle cx="38" cy="42" r="5"/><circle cx="58" cy="54" r="5"/></g><circle cx="80" cy="28" r="14" fill="${b}"/><path d="M73 28l5 5l9-10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  clipboard: (a, b, c) => `<rect x="20" y="14" width="60" height="76" rx="9" fill="#fff" stroke="${a}" stroke-width="4"/><rect x="36" y="7" width="28" height="14" rx="6" fill="${a}"/><g fill="${c}"><rect x="42" y="36" width="28" height="6" rx="3"/><rect x="42" y="54" width="28" height="6" rx="3"/></g><circle cx="33" cy="39" r="4.5" fill="${b}"/><circle cx="33" cy="57" r="4.5" fill="${b}"/><g transform="rotate(-35 50 78)"><rect x="36" y="71" width="28" height="14" rx="7" fill="${c}" stroke="${a}" stroke-width="3"/><path d="M50 71h7a7 7 0 0 1 0 14h-7z" fill="${b}"/></g>`,
  alarm: (a, b, c) => `<circle cx="50" cy="12" r="4.5" fill="${a}"/><path d="M50 18c-16 0-23 12-23 28v13l-8 11h62l-8-11V46c0-16-7-28-23-28z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="82" r="7" fill="${b}"/><g fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round"><path d="M12 36q-5 11 0 22"/><path d="M88 36q5 11 0 22"/></g><path d="M50 32v16l10 6" stroke="${a}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  shield: (a, b, c) => `<path d="M50 8L84 21V48C84 68 69 83 50 92C31 83 16 68 16 48V21Z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><g transform="rotate(-35 50 50)"><rect x="28" y="40" width="44" height="21" rx="10.5" fill="${c}" stroke="${a}" stroke-width="3"/><path d="M50 40h11a10.5 10.5 0 0 1 0 21h-11z" fill="${b}"/></g>`,
  pin: (a, b, c) => `<ellipse cx="50" cy="90" rx="24" ry="5" fill="${c}"/><ellipse cx="50" cy="90" rx="12" ry="2.5" fill="${b}" opacity=".6"/><path d="M50 8c-17 0-27 12-27 27c0 21 27 52 27 52s27-31 27-52c0-15-10-27-27-27z" fill="${b}" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="35" r="11" fill="#fff"/>`,
  branch: (a, b, c) => `<circle cx="50" cy="86" r="7" fill="${a}"/><path d="M50 79V58M50 58C50 42 24 46 24 30M50 58C50 42 76 46 76 30" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="24" cy="22" r="11" fill="${c}" stroke="${a}" stroke-width="3.5"/><circle cx="76" cy="22" r="11" fill="${b}" stroke="${a}" stroke-width="3.5"/><path d="M70 22l4 4l8-9" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 17l10 10M29 17l-10 10" stroke="${a}" stroke-width="3" stroke-linecap="round"/>`,
  route: (a, b, c) => `<path d="M18 88C62 90 72 62 40 56C8 50 28 28 70 24" stroke="${c}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M18 88C62 90 72 62 40 56C8 50 28 28 70 24" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/><circle cx="18" cy="88" r="7" fill="${a}"/><path d="M72 6v32" stroke="${a}" stroke-width="4" stroke-linecap="round"/><path d="M72 8l22 7l-22 8z" fill="${b}" stroke="${a}" stroke-width="2.5" stroke-linejoin="round"/>`,
  kit: (a, b, c) => `<path d="M36 32v-8a7 7 0 0 1 7-7h14a7 7 0 0 1 7 7v8" stroke="${a}" stroke-width="4" fill="none"/><rect x="12" y="30" width="76" height="56" rx="11" fill="#fff" stroke="${a}" stroke-width="4"/><rect x="44" y="42" width="12" height="32" rx="3" fill="${b}"/><rect x="34" y="52" width="32" height="12" rx="3" fill="${b}"/>`,
  moon: (a, b, c) => `<path d="M60 10A40 40 0 1 0 90 66A32 32 0 0 1 60 10z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><path d="M52 24A30 30 0 0 0 28 58" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="${b}"><path d="M78 18l3 7l7 3l-7 3l-3 7l-3-7l-7-3l7-3z"/><path d="M88 46l2 4l4 2l-4 2l-2 4l-2-4l-4-2l4-2z"/></g>`,
  pause: (a, b, c) => `<circle cx="50" cy="50" r="46" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/><circle cx="50" cy="50" r="34" fill="#fff" stroke="${a}" stroke-width="4"/><rect x="36" y="34" width="10" height="32" rx="4" fill="${b}"/><rect x="54" y="34" width="10" height="32" rx="4" fill="${b}"/>`,
  breath: (a, b, c) => `<path d="M10 36H60a11 11 0 1 0-11-11" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M10 54H80a11 11 0 1 1-11 11" stroke="${b}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M10 72H46" stroke="${c}" stroke-width="5" stroke-linecap="round"/><g fill="${c}"><circle cx="78" cy="30" r="3.5"/><circle cx="88" cy="40" r="2.5"/></g>`,
  relax: (a, b, c) => `<circle cx="50" cy="22" r="13" fill="${b}"/><path d="M22 92C22 62 34 46 50 46C66 46 78 62 78 92Z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><g fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 36v18m-7-7l7 8l7-8"/><path d="M88 36v18m-7-7l7 8l7-8"/></g>`,
  small: (a, b, c) => `<rect x="14" y="14" width="72" height="16" rx="8" fill="${c}" opacity=".6"/><rect x="10" y="38" width="80" height="24" rx="12" fill="#fff" stroke="${a}" stroke-width="4"/><circle cx="26" cy="50" r="7" fill="${b}"/><path d="M22.5 50l3 3l5-6" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="40" y="46" width="38" height="8" rx="4" fill="${c}"/><rect x="14" y="70" width="72" height="16" rx="8" fill="${c}" opacity=".6"/>`,
  faces: (a, b, c) => `<circle cx="20" cy="56" r="16" fill="${c}"/><circle cx="50" cy="44" r="21" fill="#fff" stroke="${a}" stroke-width="4"/><circle cx="80" cy="56" r="16" fill="${b}"/><g fill="${a}"><circle cx="44" cy="40" r="2.6"/><circle cx="56" cy="40" r="2.6"/><circle cx="15" cy="52" r="2"/><circle cx="25" cy="52" r="2"/><circle cx="75" cy="52" r="2"/><circle cx="85" cy="52" r="2"/></g><g fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"><path d="M42 52q8 7 16 0"/><path d="M14 63q6-5 12 0"/><path d="M74 61q6 6 12 0"/></g>`,
  bodyspot: (a, b, c) => `<circle cx="50" cy="18" r="11" fill="${c}" stroke="${a}" stroke-width="3.5"/><path d="M26 92V50a13 13 0 0 1 13-13h22a13 13 0 0 1 13 13v42z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="58" r="20" fill="${b}" opacity=".28"/><circle cx="50" cy="58" r="12" fill="${b}" opacity=".45"/><circle cx="50" cy="58" r="6" fill="${b}"/>`,
  waves: (a, b, c) => `<circle cx="72" cy="24" r="11" fill="#fff" stroke="${a}" stroke-width="3.5"/><path d="M0 50q12-16 25 0t25 0t25 0t25 0V94H0z" fill="${c}"/><path d="M0 62q12-16 25 0t25 0t25 0t25 0V94H0z" fill="${b}"/><path d="M0 76q12-14 25 0t25 0t25 0t25 0V94H0z" fill="${a}" opacity=".85"/>`,
  walk: (a, b, c) => `<path d="M6 92h88" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="54" cy="16" r="10" fill="${a}"/><g fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M52 30L47 58L32 82"/><path d="M47 58L64 70L68 88"/><path d="M52 36L68 46"/><path d="M52 36L36 48"/></g><g fill="${b}"><circle cx="84" cy="40" r="4"/><circle cx="14" cy="34" r="3"/></g>`,
  glass: (a, b, c) => `<path d="M24 14h46l-6 72H30z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><path d="M27 40h40l-3 42H30z" fill="${b}" opacity=".7"/><path d="M34 48v22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><circle cx="76" cy="72" r="15" fill="#E58E80" stroke="${a}" stroke-width="3"/><path d="M76 58q1-8 6-10" stroke="${a}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M78 56q8-6 12 0q-6 5-12 0z" fill="#8DB89A"/>`,
  heart: (a, b, c) => `<circle cx="50" cy="52" r="42" fill="${c}" opacity=".45"/><path d="M50 84C14 60 14 26 34 22C44 20 50 28 50 33C50 28 56 20 66 22C86 26 86 60 50 84Z" fill="${b}" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><path d="M30 38q3-6 9-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="${a}"><path d="M86 14l2 5l5 2l-5 2l-2 5l-2-5l-5-2l5-2z"/></g>`,
  trophy: (a, b, c) => `<path d="M30 12h40v24a20 20 0 0 1-40 0z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><path d="M30 20H16v8a14 14 0 0 0 14 14M70 20h14v8a14 14 0 0 1-14 14" fill="none" stroke="${a}" stroke-width="4"/><rect x="44" y="56" width="12" height="16" fill="${a}"/><rect x="30" y="72" width="40" height="12" rx="4" fill="${b}"/><path d="M50 20l4 8l9 1l-7 6l2 9l-8-5l-8 5l2-9l-7-6l9-1z" fill="${b}"/>`,
  sunrise: (a, b, c) => `<path d="M24 66a26 26 0 0 1 52 0z" fill="${b}"/><g stroke="${a}" stroke-width="4" stroke-linecap="round"><path d="M50 22v-10"/><path d="M20 36l-7-7"/><path d="M80 36l7-7"/><path d="M8 58H4"/><path d="M92 58h4"/></g><path d="M4 66h92" stroke="${a}" stroke-width="4" stroke-linecap="round"/><g stroke="${c}" stroke-width="4" stroke-linecap="round"><path d="M20 78h60"/><path d="M32 90h36"/></g>`,
  stairs: (a, b, c) => `<path d="M8 90H32V70H52V50H72V30H92V90Z" fill="#fff" stroke="${a}" stroke-width="4" stroke-linejoin="round"/><circle cx="42" cy="58" r="8" fill="${b}"/><path d="M62 38v-20" stroke="${a}" stroke-width="3.5" stroke-linecap="round"/><path d="M62 18l16 5l-16 6z" fill="${b}"/>`
};
function fpArt(k, n) {
  const c = FP_PAL[n % 6], g = 'fpg' + n, ico = P[(FP_ICONS[k] || [])[n]] || P.sparkle;
  const sx = [232, 70, 236, 64, 228, 76][n % 6];   // sun moves a little from step to step
  const tree = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${col}"><path d="M0 -36 L9 -16 H5 L12 -2 H7 L15 12 H-15 L-7 -2 H-12 L-5 -16 H-9Z"/><rect x="-2" y="12" width="4" height="7" rx="1"/></g>`;
  const refl = [0, 1, 2, 3, 4].map(i => `<rect x="${sx - 14 + i * 2}" y="${158 + i * 9}" width="${28 - i * 4}" height="2.4" rx="1.2" fill="#fff" opacity="${.7 - i * .1}"/>`).join('');
  return `<svg viewBox="0 0 300 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[2]}" stop-opacity=".85"/><stop offset=".5" stop-color="${c[0]}"/><stop offset="1" stop-color="#fff"/></linearGradient>
    <radialGradient id="${g}s"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".35" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="${g}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>
    <linearGradient id="${g}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[3]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>
    <linearGradient id="${g}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[4]}"/><stop offset="1" stop-color="${c[5]}"/></linearGradient>
    <linearGradient id="${g}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".75"/></linearGradient></defs>
    <rect width="300" height="240" fill="url(#${g})"/>
    <circle cx="${sx}" cy="70" r="92" fill="url(#${g}s)"/><circle cx="${sx}" cy="70" r="26" fill="#fff"/><circle cx="${sx}" cy="70" r="19" fill="#fff"/>
    <g fill="#fff" opacity=".9"><rect x="30" y="46" width="60" height="13" rx="6.5"/><rect x="48" y="35" width="36" height="13" rx="6.5"/><rect x="${sx > 150 ? 70 : 196}" y="104" width="54" height="11" rx="5.5" opacity=".75"/></g>
    <g fill="none" stroke="${c[5]}" stroke-width="1.7" stroke-linecap="round" opacity=".5"><path d="M${sx > 150 ? 92 : 206} 86q5-6 10 0q5-6 10 0"/><path d="M${sx > 150 ? 118 : 232} 70q4-5 8 0q4-5 8 0"/></g>
    <path d="M-10 150 L38 100 L66 126 L104 84 L142 124 L176 98 L214 128 L250 96 L310 150Z" fill="url(#${g}m)" opacity=".75"/>
    <path d="M104 84 L92 98 L100 96 L106 104 L112 96 L120 99Z M250 96 L240 107 L246 105 L251 111 L257 105 L262 108Z" fill="#fff" opacity=".7"/>
    <path d="M-10 150 C40 128 84 124 130 138 S230 146 310 128 V160 H-10Z" fill="${c[3]}" opacity=".85"/>
    <rect y="120" width="300" height="48" fill="url(#${g}h)"/>
    <rect y="146" width="300" height="100" fill="url(#${g}l)"/>
    ${refl}
    <g fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".55"><path d="M40 176q14-5 28 0t28 0"/><path d="M170 190q16-5 32 0t32 0"/><path d="M92 206q12-4 24 0t24 0"/></g>
    <path d="M-10 212 C30 176 82 166 120 190 C138 202 124 232 100 250 H-10Z" fill="url(#${g}d)"/>
    <path d="M310 206 C272 174 224 170 190 192 C174 204 190 232 214 250 H310Z" fill="url(#${g}d)" opacity=".92"/>
    ${tree(26, 186, 1, c[5])}${tree(52, 196, .7, c[5])}${tree(274, 184, .95, c[5])}${tree(250, 194, .65, c[5])}
    <g fill="#fff" opacity=".85"><circle cx="40" cy="96" r="2.4"/><circle cx="262" cy="130" r="2"/><circle cx="118" cy="22" r="2.2"/><circle cx="170" cy="38" r="1.6"/><circle cx="12" cy="130" r="1.8"/></g>
    <g class="fx-badge"><circle cx="150" cy="112" r="78" fill="url(#${g}s)" opacity=".95"/><ellipse cx="150" cy="176" rx="52" ry="7" fill="${c[5]}" opacity=".16"/>
      <circle cx="150" cy="112" r="62" fill="#fff" opacity=".93"/><circle cx="150" cy="112" r="54" fill="${c[0]}"/>
      <g transform="translate(110 72) scale(.8)">${(FP_MOT[(FP_MAP[k] || [])[n]] || FP_MOT.heart)(c[5], c[3], c[2])}</g></g></svg>`;
}
function fpSteps(k) {
  const f = FOCUS[k], fin = S.focusDone === today(), tot = f.steps.length, n = Math.min(FP.step, tot - 1), st = f.steps[n], pct = Math.round(FP.max / tot * 100);
  const x = 46 + (tot > 1 ? n / (tot - 1) : 0) * 208, y = [122, 88, 116, 82, 110, 78][n % 6];
  return `<div class="fx-prog"><span>Step ${n + 1} of ${tot}</span><b>${pct}% done</b></div><div class="fx-seg">${f.steps.map((_, i) => `<i class="${i < FP.max ? 'done' : i === FP.max ? 'now' : ''}${i === n ? ' vw' : ''}${i <= FP.max ? ' go' : ''}"${i <= FP.max ? ` data-act="fp-goto" data-i="${i}" data-k="${k}" role="button" aria-label="Go to step ${i + 1}"` : ''}></i>`).join('')}</div>
    <div class="fx-art">${fpArt(k, n)}<span class="fx-time" id="fp-timer">0:00</span></div>
    <div class="fx-card"><span class="fx-num">${String(n + 1).padStart(2, '0')}</span><small class="fx-eye">${ic('sparkle', 14, 2)}${FP.step < FP.max || fin ? 'Review' : 'Do this now'}</small><h2 class="fx-st">${st[0]}</h2><p class="fx-sd">${st[1].replace(/ - /g, ' - ')}</p></div>
    <div class="fx-nav">${n > 0 ? `<button class="fx-back" data-act="fp-back" data-k="${k}" aria-label="Previous step">${ic('back', 22, 2.2)}</button>` : ''}<button class="btn fx-next" id="fp-next" data-act="fp-next" data-k="${k}" disabled>Next step</button></div>`;
}
function fpTick() {
  const b = $('#fp-next'); if (!b) return;
  const fin = S.focusDone === today(), left = fin || FP.step < FP.max ? 0 : Math.max(0, Math.ceil(FP_MIN - (Date.now() - FP.t0) / 1000)), f = FOCUS[b.dataset.k], last = FP.step === f.steps.length - 1;
  const locked = !fin && FP.step === FP.max;
  b.style.setProperty('--p', Math.min(100, (Date.now() - FP.t0) / (FP_MIN * 10)) + '%'); b.disabled = left > 0; b.textContent = left > 0 ? 'Next step · ' + left + 's' : last ? (fin ? 'Done' : FP.step === FP.max ? 'Finish activity' : 'Next step') : 'Next step';
  const t = $('#fp-timer'); if (t) { const s = Math.floor((Date.now() - FP.t00) / 1000); t.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
}
function focusPage(k) {
  const f = FOCUS[k]; if (!f) return; const fin = S.focusDone === today();
  S.inAct = fin ? null : k; save();
  FP.max = fin ? f.steps.length : (S.fpProg && S.fpProg.d === today() && S.fpProg.k === k ? S.fpProg.n : 0); FP.step = fin ? 0 : FP.max; FP.t0 = FP.t00 = Date.now();
  const day = Math.max(1, S.day || 1), dIn = ((day - 1) % 7) + 1;
  const l = pushLayer(`<div class="fx-wrap"><div class="fx-top"><button class="fx-x" data-act="close-layer" aria-label="Close">${ic('x', 20, 2.2)}</button><span class="fx-wk">Week ${Math.ceil(day / 7)} · Day ${dIn} · Activity</span><button class="fx-help" data-act="help">Help</button></div>
    <h1 class="fx-title">${f.page}</h1><div id="fp-steps">${fpSteps(k)}</div></div>`, 'fx-layer');
  const t = setInterval(fpTick, 500); l._cleanup = () => clearInterval(t); fpTick();
}
function fpComplete(k, layer) {
  if (S.focusDone !== today()) { S.focusDone = today(); S.activities++; earn(20, 'Activity: ' + FOCUS[k].page); }
  S.lastAct = k; S.fpProg = null; S.inAct = null; save(); popLayer(layer); if (tab === 'home') renderHome(); setTimeout(claimPopup, 400);
}
function claimPopup() {
  if ($$('.layer').length) return;
  const k = S.lastAct || Object.keys(FOCUS)[0], f = FOCUS[k] || FOCUS.cravings, now = Date.now();
  const wk = S.txns.filter(x => /^Activity/.test(x.t) && now - new Date(x.d).getTime() < 8 * 864e5).length, n = Math.min(wk, 6);
  const today$ = 10 + 20;   // reflection $1.00 + activity $2.00
  const day = Math.max(1, S.day || 1), dIn = ((day - 1) % 7) + 1;
  const bonusLine = wk >= 6 ? 'Weekly bonus unlocked · ' + usd(15) + ' added' : (6 - wk) + ' more ' + (6 - wk === 1 ? 'activity' : 'activities') + ' this week for the ' + usd(15) + ' bonus';
  pushLayer(`<div class="fx-wrap fx-done"><div class="fx-top"><span class="fx-wk">Week ${Math.ceil(day / 7)} · Day ${dIn} · Complete</span><button class="fx-help" data-act="help">Help</button></div>
    <div class="fx-steps2"><div><i></i><span>${ic('check', 14, 2.8)}Reflection done</span></div><div><i></i><span>${ic('check', 14, 2.8)}Activity done</span></div></div>
    <div class="fx-card2"><div class="fx-hero"><svg viewBox="0 0 220 150" aria-hidden="true"><circle cx="110" cy="75" r="72" fill="#E4EEE6"/><circle cx="110" cy="75" r="54" fill="#D3E4D7"/><circle class="fx-halo2" cx="110" cy="75" r="40" fill="#fff" opacity=".85"/><circle cx="110" cy="75" r="34" fill="#fff"/>
      <g transform="translate(84 49) scale(2.17)" fill="none" stroke="#17784C" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${P.checkc}</g>
      <g fill="#E0B454"><path d="M26 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" opacity=".9"/><path d="M190 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" opacity=".8"/><circle cx="184" cy="112" r="4" opacity=".7"/><circle cx="34" cy="108" r="3" opacity=".6"/></g></svg>
      <h1 class="fx-title">${k === 'cravings' ? 'You rode it out.' : 'Well done.'}</h1><p class="fx-sub">Today’s reflection and activity are complete.</p></div>
    <div class="fx-tiles"><div class="fx-tile"><span class="fx-tic">${ic('bolt', 18, 2)}</span><b>+${usd(20)}</b><span>Activity earnings</span></div></div></div>
    <div class="fx-bonus">${ic('coin', 16, 2)}<span>${bonusLine}</span></div>
    <button class="btn fx-next" data-act="fx-wallet">Go to Rewards</button></div>`, 'fx-layer');
  setTimeout(confetti, 300);
}

/* ═════════ WALLET - this week ═════════ */
function applyTheme(t) {
  S.theme = t === 'dark' ? 'dark' : 'light'; save();
  try { localStorage.setItem('rudra_theme', S.theme); } catch (e) { }
  document.documentElement.dataset.theme = S.theme;
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = S.theme === 'dark' ? '#0F1318' : '#F5F7F9';
}
applyTheme(S.theme || (function () { try { return localStorage.getItem('rudra_theme'); } catch (e) { return null; } })());
function weekLabel() {
  if (WK.back === 0) return 'This week'; if (WK.back === 1) return 'Last week';
  const d = weekDays(), f = x => fmtD(x);
  return f(d[0].d) + ' – ' + f(d[6].d);
}
function weekCard() {
  const days = weekDays(), n = days.filter(x => x.h).length, earned = days.reduce((a, x) => a + x.e, 0), need = Math.max(6 - n, 0);
  const chip = WK.back ? (need ? '' : '<span class="wk-chip">+1 Bonus</span>') : `<span class="wk-chip">${need ? need + ' to bonus' : '+1 Bonus'}</span>`;
  return `<div class="sec"><div class="wk-head"><div class="eyebrow">${weekLabel()}</div><div class="wk-nav"><button data-act="wk-nav" data-d="1" aria-label="Previous week">${ic('back', 16, 2.4)}</button><button data-act="wk-nav" data-d="-1" aria-label="Next week" ${WK.back ? '' : 'disabled'}>${ic('next', 16, 2.4)}</button></div></div><div class="wk-card">
    <div class="wk-tile"><small>Reflections</small><b>${n} of 7</b>${chip}</div>
    <div class="wk-tile"><small>Activities</small><b>${WK.back ? Math.max(n - 1, 0) : n + 2}</b></div>
    <div class="wk-tile"><small>Earned</small><b class="g">+${usd(earned)}</b></div></div></div>`;
}

/* ═════════ wiring ═════════ */
Object.assign(ACT, {
  help: () => helpSheet(),
  'pf-rem-toggle': () => { S.remindOn = S.remindOn === false; save(); renderMe(); toast(S.remindOn ? 'Daily reminders enabled' : 'Daily reminders disabled'); },
  'pf-theme': el => { applyTheme(el.dataset.k); renderMe(); },
  'pf-lang': el => { S.profile.lang = el.dataset.k; save(); renderMe(); toast(el.dataset.k === 'es' ? 'Idioma: Español' : 'Language: English'); },
  'ci-exit': () => {
    const l = pushLayer(`<div class="sheet cx-sheet"><span class="grab"></span><h2>Are you sure you want to close?</h2><p>Your answers for today’s reflection won’t be saved, and you’ll miss out on today’s reward.</p>
      <button class="btn" data-act="cx-stay">Keep going</button><button class="btn ghost cx-yes" data-act="cx-yes">Yes, close</button></div>`, 'sheet-wrap');
    l.addEventListener('click', e => { if (e.target === l) popLayer(l); });
  },
  'cx-stay': el => popLayer(layerOf(el)),
  'cx-yes': el => { popLayer(layerOf(el)); ACT['ci-close'](); },
  'wk-nav': el => { if (el.disabled) return; WK.back = Math.max(0, WK.back + +el.dataset.d); const y = $('#v-wallet').scrollTop; renderWallet(); $('#v-wallet').scrollTop = y; },
  'focus-open': el => focusPage(el.dataset.k),
  'ci-later': () => endCheckin('home'),
  'fx-wallet': () => { $$('.layer').forEach(popLayer); go('wallet'); },
  'fpr-go': el => { popLayer(layerOf(el)); focusPage(el.dataset.k); },
  'fp-next': el => {
    const k = el.dataset.k, f = FOCUS[k], fin = S.focusDone === today(), show = () => { $('#fp-steps').innerHTML = fpSteps(k); fpTick(); };
    if (el.disabled) return;
    if (fin) { FP.step++; if (FP.step >= f.steps.length) return popLayer(layerOf(el)); return show(); }
    if (FP.step < FP.max) { FP.step++; return show(); }       // revisiting an earlier step
    if ((Date.now() - FP.t0) / 1000 < FP_MIN) return;
    FP.step++; FP.max = FP.step; S.fpProg = { d: today(), k, n: FP.max }; save();
    if (FP.step >= f.steps.length) return fpComplete(k, layerOf(el));
    FP.t0 = Date.now(); show();
  },
  'fp-goto': el => { const i = +el.dataset.i; if (i <= FP.max && i !== FP.step) { FP.step = i; $('#fp-steps').innerHTML = fpSteps(el.dataset.k); fpTick(); } },
  'fp-back': el => { if (FP.step > 0) { FP.step--; $('#fp-steps').innerHTML = fpSteps(el.dataset.k); fpTick(); } },
  'fp-why': el => { const p = el.nextElementSibling; p.hidden = !p.hidden; el.classList.toggle('open', !p.hidden); },
  'fp-speak': el => { const f = FOCUS[el.dataset.k]; if (!window.speechSynthesis) return toast('Read-aloud isn’t supported on this device'); if (speechSynthesis.speaking) return speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(f.page + '. ' + f.why + '. ' + f.steps.map(x => x[0] + '. ' + x[1]).join(' ')); u.rate = .95; speechSynthesis.speak(u); },
  'pf-add': () => openAddPerson(),
  'pf-group': el => { PF_GROUP = el.dataset.k; renderMe(); $('#v-me').scrollTop = 0; },
  'me-settings': () => { PF_SETTINGS = true; renderMe(); $('#v-me').scrollTop = 0; },
  'pk-appts': el => { PK_TAB = el && el.dataset.tab || 'up'; PF_APPTS = true; PK_ASK = ''; renderMe(); $('#v-me').scrollTop = 0; },
  'pk-tab': el => { PK_TAB = el.dataset.k; PK_ASK = ''; pkRedraw(); },
  'pk-open': el => {
    const a = pkList().find(x => x.id === (el && el.dataset.id)) || null, d = a ? pkDate(a.date) : pkFirstDay();
    PK_ASK = '';
    PF_BOOK = { id: a ? a.id : '', step: a ? 2 : 1, coach: a ? a.coach : '', date: a ? a.date : pkKey(d), time: a && pkState(a) !== 'declined' ? a.time : '', type: a ? a.type : 'video', remind: a && a.remind || '60', month: new Date(d.getFullYear(), d.getMonth(), 1) };
    renderMe(); $('#v-me').scrollTop = 0;
  },
  'pk-peer': el => { PF_BOOK.coach = el.dataset.k; PF_BOOK.step = 2; renderMe(); $('#v-me').scrollTop = 0; },
  'pk-change': () => { PF_BOOK.step = 1; renderMe(); $('#v-me').scrollTop = 0; },
  'pk-set': el => { PF_BOOK[el.dataset.f] = el.dataset.k; pkRedraw(); },
  'pk-day': el => { PF_BOOK.date = el.dataset.k; if (PF_BOOK.time && pkPassed(PF_BOOK.date, PF_BOOK.time)) PF_BOOK.time = ''; pkRedraw(); },
  'pk-month': el => { PF_BOOK.month = new Date(PF_BOOK.month.getFullYear(), PF_BOOK.month.getMonth() + +el.dataset.k, 1); pkRedraw(); },
  'pk-confirm': () => {
    const { id, coach, date, time, type, remind } = PF_BOOK; if (!date || !time) return;
    const a = { id: id || 'a' + Date.now(), coach, date, time, type, remind, status: 'pending' };
    S.appts = [...pkList().filter(x => x.id !== a.id), a]; save(); PF_BOOK = null; PK_TAB = 'up'; renderMe(); $('#v-me').scrollTop = 0; pkDone(a);
  },
  'pk-cancel': el => pkAskCancel(el.dataset.id),
  'pk-remove': el => { S.appts = pkList().filter(x => x.id !== el.dataset.id); save(); pkRedraw(); },
  'pk-reply': el => pkRespond(el.dataset.id, !!el.dataset.ok),
  'pk-notes': () => pkNotes(),
  'me-help': () => { PF_HELP = true; renderMe(); $('#v-me').scrollTop = 0; },
  'me-privacy': () => { PF_PRIVACY = true; renderMe(); $('#v-me').scrollTop = 0; },
  'pv-toggle': el => { const v = $('#v-me'), y = v.scrollTop, k = el.dataset.k; S.privacy = Object.assign({ people: true, name: true, improve: false }, S.privacy); S.privacy[k] = !S.privacy[k]; save(); renderMe(); v.scrollTop = y; },
  'pv-download': () => toast('Demo only: no request was sent'),
  'pv-delete': () => toast('Demo only: nothing was deleted'),
  'me-back': () => { if (PF_BOOK && PF_BOOK.step === 2) { PF_BOOK.step = 1; renderMe(); $('#v-me').scrollTop = 0; return; } if (PF_BOOK) { PF_BOOK = null; renderMe(); $('#v-me').scrollTop = 0; return; } if (PF_APPTS && PF_GROUP) { PF_APPTS = false; renderMe(); $('#v-me').scrollTop = 0; return; } PF_APPTS = false; PF_GROUP = ''; PF_HELP = false; PF_PRIVACY = false; PF_SETTINGS = false; renderMe(); $('#v-me').scrollTop = 0; },
  'ap-sw': el => { const on = !el.classList.contains('on'); el.classList.toggle('on', on); el.setAttribute('aria-checked', on); },
  'ap-save': el => {
    const l = layerOf(el), n = $('#ap-name').value.trim(), rel = ($('#ap-rel .on') || {}).dataset.r || 'Friend', ph = $('#ap-phone').value.trim(), em = $('#ap-email').value.trim();
    const access = $$('.ap-feat .st-sw.on', l).map(b => b.dataset.k), cols = ['#4A90D9', '#6E9E80', '#C97B6F', '#8A6FB0', '#D8AD63', '#1F9D63'];
    S.people = [...(S.people || []), { n, r: rel, p: ph, e: em, access, i: n.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase(), c: cols[(S.people || []).length % cols.length] }]; save();
    popLayer(l); renderMe(); toast(n + ' added to My People');
  },
  'pf-helps-edit': () => helpsEdit(),
  'care-call': el => careCall(el),
  'care-chat': el => careChat(el),
  'msg-tab': el => { MSG_TAB = el.dataset.k; renderMessages(); },
  'care-video': el => careVideo(el),
  'pf-soon': el => soonScreen(el.dataset.t || 'Coming soon', 'gear', 'Coming soon', 'This part of your profile is on its way.'),
  'md-crisis': () => crisisScreen(),
  'md-urge': el => { $$('.md-layer').forEach(popLayer); setTimeout(() => openTool('urge'), 200); },
  'md-team': () => mdLayer('Reach my support team', CONTACTS.support.map(ctRow).join('')),
  'md-nalox': () => soonScreen('Find naloxone', 'pill', 'Naloxone finder coming soon', 'We’re building a map of pharmacies and free distribution points near you. In the meantime, call <b>988</b> or your pharmacy to ask where to get naloxone.'),
  'md-guide': () => { $$('.md-layer').forEach(popLayer); setTimeout(() => ACT['me-replay'](), 220); },
  'pg-info': () => toast('Tap factors below to compare how they move together'),
  'pg-tf': el => { PG.tf = el.dataset.tf; if (PG.tf === 'W') PG.off = 0; pgPaint(); },
  'pg-wk': el => { PG.off = Math.max(0, Math.min(PG_MAXOFF, PG.off + +el.dataset.d)); pgPaint(); },
  'pg-item': el => {
    const k = el.dataset.k, i = PG.items.indexOf(k);
    if (i >= 0) { if (PG.items.length > 1) PG.items.splice(i, 1); } else if (PG.items.length < 2) PG.items.push(k); else PG.items[1] = k;
    pgPaint();
  },
  'cm-open': () => composeSheet(),
  'cm-submit': () => {
    const t = CM.draft.trim(); if (!t) return;
    POSTS.unshift(mk(Date.now(), 'you', 'blue', 'community', 'just now', t, 0, 0, [], { mine: true }));
    CM.draft = ''; popLayer(layerOf($('#cm-text'))); cmFeed(); toast('Posted anonymously');
  },
  'cm-react': el => {
    const p = POSTS.find(x => x.id == el.dataset.id), r = REACT.find(x => x[0] === el.dataset.r), on = !p['r_' + r[0]];
    p['r_' + r[0]] = on; p[r[3]] = (p[r[3]] || 0) + (on ? 1 : -1); if (p.mine) CM.support += on ? 1 : -1; cmFeed();
  },
  'cm-flag': el => { const id = +el.dataset.id; CM.flagged.has(id) ? CM.flagged.delete(id) : (CM.flagged.add(id), toast('Flagged for review')); cmFeed(); },
  'cm-comments': el => commentsSheet(el.dataset.id),
  'cm-quick': el => { const p = POSTS.find(x => x.id == el.dataset.id); p.replies.push({ user: 'you', text: el.dataset.t }); csRefresh(p); },
  'cm-send': el => { const p = POSTS.find(x => x.id == el.dataset.id), i = $('#rp-' + p.id), t = i && i.value.trim(); if (!t) return; p.replies.push({ user: 'you', text: t }); csRefresh(p); },
  'cm-rooms': () => roomsSheet(),
  'cm-room': el => { CM.room = el.dataset.r; const l = layerOf(el); if (l && l.classList.contains('sheet-wrap')) popLayer(l); cmFeed(); const f = $('#cm-feed'); if (f) f.scrollIntoView({ block: 'start', behavior: 'smooth' }); },
  'cm-soon': el => soonScreen(el.dataset.t, 'users', 'Coming soon', 'This part of Community is on its way. For now you can share in the rooms below.')
});
document.addEventListener('input', e => { if (e.target.id === 'cm-text') { CM.draft = e.target.value; $('#cm-post').disabled = !CM.draft.trim(); $('#cm-count').textContent = CM.draft.length ? CM.draft.length + ' characters' : ''; } });

document.addEventListener('click', e => { const b = e.target.closest('#ap-rel button'); if (b) { $$('#ap-rel button').forEach(x => x.classList.toggle('on', x === b)); } });
document.addEventListener('change', e => {
  if (e.target.id !== 'pf-time') return;
  S.remindTime = e.target.value; S.remindCustom = true; const h = +e.target.value.slice(0, 2); S.remind = h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'; save(); renderMe(); toast('Reflection time set to ' + remindTime() + ' CT');
});


/* ═════════ Reflection welcome - full screen, replaces the "Time for your reflection" sheet ═════════ */
function triggerSheet() {
  if (waitingForMonday() || S.remindOn === false || checkedInToday() || $$('.layer').length) return;
  const first = !S.history.length, day = Math.max(1, S.day || 1), dIn = ((day - 1) % 7) + 1;
  pushLayer(`<div class="rd-welcome"><div class="rd-pad">
    <div class="rd-top rd-hdr"><span class="rd-wk">Week ${Math.ceil(day / 7)} · Day ${dIn}</span><button class="rd-help" data-act="help">Help</button></div>
    <div class="rd-prog"><div class="seg"><i></i><i></i></div>
      <div class="lbl"><span>Reflection <b>+${usd(10)}</b></span><span>Activity <b>+${usd(20)}</b></span></div></div>
    <h1 class="rd-h1"><span class="g">${first ? 'Welcome,' : greeting() + ','}</span> ${esc(S.name || 'friend')}</h1>
    <p class="rd-p">${first ? 'Your first week starts today.' : 'One minute for you, then one small step.'}</p>
        <div class="rd-card rd-cicard" data-act="trigger-go" role="button" tabindex="0" aria-label="Start reflection">
      <div class="rd-art rd-ci-art"><span class="rd-pulse p1"></span><span class="rd-pulse p2"></span><button class="rd-spin" data-act="trigger-go" aria-label="Start reflection">
        <svg class="rd-spin-ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round"/><circle cx="100" cy="8" r="6" fill="currentColor"/></svg>
        <span class="rd-spin-core"><b>Reflect</b></span></button><span class="rd-tap">Tap to begin</span></div>
      <h2 class="rd-cardh">${first ? 'Your first reflection. One question at a time, no right answers.' : 'How are you doing today?'}</h2>
      ${first ? '' : '<p class="rd-cardp">One question at a time. Take your time.</p>'}
      </div></div></div>`, 'rd-layer');
}



/* little line graph of recent recovery scores (last 7 reflections); a single score shows a dot with a dashed path ahead */
function rrTrend(prevs, cur) {
  /* this week, Monday to Sunday: past days (real or sample) as a line, today highlighted, days to come as empty rings */
  const nCount = (prevs.length && prevs[prevs.length - 1] === cur && CI && CI.saved ? prevs : prevs.concat(cur)).length;
  const days = typeof weekDays === 'function' ? weekDays(0) : [];
  const w = 132, h = 66, py = 10, px = 8, base = 54, st = (w - 2 * px) / 6;
  const vals = days.map(d => d.now ? cur : (d.h ? d.h.overall : null));
  const known = vals.filter(x => x != null);
  const mn = Math.max(0, Math.min(...known) - 10), mx = Math.min(100, Math.max(...known) + 10);
  const Y = x => py + (1 - (x - mn) / ((mx - mn) || 1)) * (base - py);
  const pts = vals.map((x, i) => x == null ? null : [px + i * st, Y(x)]);
  const solid = pts.filter(Boolean), nowI = days.findIndex(d => d.now);
  const d = solid.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const last = solid[solid.length - 1];
  const area = solid.length > 1 ? `<path d="${d} L${last[0].toFixed(1)} ${base} L${px} ${base}Z" fill="url(#rtg)"/>` : '';
  const dots = pts.map((p, i) => p ? (i === nowI ? '' : `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4" fill="#fff" stroke="#5B8FC0" stroke-width="2"/>`) : `<circle cx="${(px + i * st).toFixed(1)}" cy="${base}" r="3" fill="#fff" stroke="#C5D5E6" stroke-width="2" stroke-dasharray="2 2"/>`).join('');
  const now = nowI >= 0 && pts[nowI] ? `<circle cx="${pts[nowI][0].toFixed(1)}" cy="${pts[nowI][1].toFixed(1)}" r="9" fill="#6C9FCC" opacity=".18"/><circle cx="${pts[nowI][0].toFixed(1)}" cy="${pts[nowI][1].toFixed(1)}" r="5" fill="#5B8FC0" stroke="#fff" stroke-width="2"/>` : '';
  const labels = days.map((dy, i) => `<text x="${(px + i * st).toFixed(1)}" y="${h - 6}" text-anchor="middle" font-size="9" font-weight="${dy.now ? 700 : 500}" fill="${dy.now ? '#3E6E9E' : '#8A94A0'}" font-family="Inter,sans-serif">${dy.l}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" aria-hidden="true"><defs><linearGradient id="rtg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6C9FCC" stop-opacity=".26"/><stop offset="1" stop-color="#6C9FCC" stop-opacity="0"/></linearGradient></defs>${area}<path d="${d}" fill="none" stroke="#5B8FC0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${dots}${now}</svg><small>${nCount < 2 ? 'Your trend builds here' : 'Last ' + nCount + ' reflections'}</small>`;
}

/* ═════════ GATE - Home stays hidden until today's reflection and activity are done ═════════ */
const GATE_ON = false;   // Home is always open in this prototype
const gateOn = () => GATE_ON && !!S.onboarded && !waitingForMonday() && (!checkedInToday() || S.focusDone !== today());
const updGate = () => document.documentElement.classList.toggle('gated', gateOn());
function gateRoute() {
  updGate(); if (!gateOn() || $$('.layer').length) return false;
  if (!checkedInToday()) { S.remindOn = true; triggerSheet(); return true; }
  const last = S.history[S.history.length - 1];
  if (last) { focusPage(S.inAct || focusKey(last)); return true; }
  return false;
}
document.addEventListener('DOMContentLoaded', () => { gateRoute(); });
let gateIdle = 0;
setInterval(() => { updGate(); gateIdle = gateOn() && !$$('.layer').length ? gateIdle + 1 : 0; if (gateIdle >= 2) { gateIdle = 0; gateRoute(); } }, 350);

/* ── Location reflection (flow from Version 2.0): map + a short survey about a place Rudra noticed ── */
Object.assign(P, {
  building: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M17 14c2.5 0 4 2 4 5"/>',
  store: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0"/><path d="M5 12v8h14v-8"/>',
  hotel: '<path d="M3 19V7M3 14h18v5M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',
  helpc: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.01"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>',
  utensils: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 4.5-3 7h3v11"/>',
  cup: '<path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2 2 0 0 1 0 4H17M8 3v2M12 3v2"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  meh: '<circle cx="12" cy="12" r="9"/><path d="M8 15h8M9 9.5v.01M15 9.5v.01"/>',
  frown: '<circle cx="12" cy="12" r="9"/><path d="M8 16c1-1.5 2.5-2 4-2s3 .5 4 2M9 9.5v.01M15 9.5v.01"/>',
  minusc: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>'
});
const LC_Q = [
  { key: 'place', type: 'single', icons: ['home', 'building', 'users', 'store', 'hotel', 'helpc'], q: 'Which of the following best describes this place?', options: [
    { t: 'My home' }, { t: 'A shelter, group home, or other temporary residence' }, { t: 'Someone else’s home' },
    { t: 'A restaurant, business, public place, or other non-residential place' }, { t: 'A hotel or vacation rental', end: true }, { t: 'I do not recognize this location or was just passing by', end: true }] },
  { key: 'activities', type: 'multi', icons: ['briefcase', 'book', 'sparkle', 'heart', 'dumbbell', 'home', 'users', 'moon', 'utensils', 'beer', 'pill', 'users', 'bulb', 'pulse', 'x'], q: 'Which of the following best describes what you typically do here?', hint: 'Check all that apply.', options: [
    'Work', 'Take classes', 'Religious or spiritual activities', 'Volunteer or community service', 'Exercise or play sports', 'Visit family or friend(s) at their home', 'Socialize', 'Relax', 'Eat at restaurant/cafe',
    'Drink alcohol',
    'Get treatment to manage my recovery (e.g. counseling, talk therapy, medications)', 'Attend an NA/AA or other peer-led group to manage my recovery', 'Get general (beyond recovery) mental health care', 'Get physical health care', 'None of the above'] },
  { key: 'pleasant', type: 'slider', q: 'Visits to this location are', labels: ['Usually unpleasant', 'Sometimes unpleasant', 'Neutral', 'Sometimes pleasant', 'Usually pleasant'] },
  { key: 'support', type: 'slider', q: 'Visits to this location provide', labels: ['Strong risk', 'Some risk', 'Neutral', 'Some support', 'Strong support'] }
];
const LC = { step: 0, ans: {}, skip: false };
const lcT = o => typeof o === 'string' ? o : o.t;
const LC_PIN = c => `<svg viewBox="0 0 24 24" fill="${c}" aria-hidden="true"><path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7z"/><circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>`;
function lcMap() {
  return `<div class="lc-map"><svg class="lc-svg" viewBox="0 0 300 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="260" fill="#ECE7DE"/><rect width="300" height="16" fill="#C7DDE3"/>
    <path d="M0 150 Q45 132 90 148 T175 160 L175 260 L0 260 Z" fill="#CFE3B8"/><rect x="210" y="24" width="90" height="80" rx="6" fill="#CFE3B8"/><path d="M-10 220 Q120 205 310 224 L310 260 L-10 260 Z" fill="#DFE9CE"/>
    <g stroke="#fff" stroke-width="8" fill="none"><path d="M-10 74 L310 66"/><path d="M-10 182 L310 196"/><path d="M92 -10 L108 270"/><path d="M204 -10 L222 270"/></g><g stroke="#fff" stroke-width="4" fill="none"><path d="M-10 126 L310 120"/><path d="M150 -10 L150 270"/></g>
    <g fill="#D9D3C9"><rect x="26" y="86" width="54" height="60" rx="3"/><rect x="118" y="84" width="62" height="62" rx="3"/><rect x="232" y="130" width="58" height="46" rx="3"/><rect x="28" y="200" width="48" height="34" rx="3"/><rect x="120" y="196" width="60" height="40" rx="3"/></g></svg>
    <iframe class="lc-img lc-real" title="Map of this place" loading="lazy" tabindex="-1" referrerpolicy="no-referrer" src="https://www.openstreetmap.org/export/embed.html?bbox=-89.3870,43.0731,-89.3814,43.0763&amp;layer=mapnik"></iframe><span class="lc-attr">© OpenStreetMap</span>
    <span class="lc-pin lc-flag" style="top:50%;left:50%"><span class="lc-pulse"></span><span class="lc-time">30+ min</span>${LC_PIN('#C25445')}</span>
    ${[[33, 24], [64, 31], [42, 73], [72, 62]].map(([t, l]) => `<span class="lc-pin lc-alt" style="top:${t}%;left:${l}%">${LC_PIN('#6E9E80')}</span>`).join('')}</div>`;
}
function lcRender() {
  const it = LC_Q[LC.step], total = LC.skip ? 1 : LC_Q.length, sel = LC.ans[it.key], last = LC.skip || LC.step >= LC_Q.length - 1;
  const ok = it.type === 'slider' ? true : it.type === 'multi' ? Array.isArray(sel) && sel.length > 0 : !!sel, Lv = it.type === 'slider' ? (sel ? it.labels.indexOf(sel) + 1 : 3) : 0;
  { const sh = $('#lc-sheet'); if (sh && sh.parentElement) sh.parentElement.classList.toggle('lc-slide', it.type === 'slider'); }
  $('#lc-sheet').innerHTML = `<div class="lc-top">${LC.step > 0 ? `<button class="lc-bk" type="button" data-act="lc-back" aria-label="Previous question">${ic('back', 20, 2.4)}</button>` : ''}<div class="lc-bar"><i style="width:${Math.round((LC.step + 1) / total * 100)}%"></i></div><span class="lc-cnt"><b>${LC.step + 1}</b>/${total}</span></div>
    <div class="lc-content">${LC.step === 0 ? `<div class="lc-intro"><p>Rudra noticed you recently spent time here. A few quick questions about places you’ve visited more than once in the past 30 days.</p></div>` : ''}
    <h2 class="lc-q">${it.q}</h2>${it.hint ? `<p class="lc-hint">${it.hint}</p>` : ''}
    ${it.type === 'slider' ? `<div class="scard lc-scard"><div class="rq-mid">${rqArt(it.key === 'pleasant' ? 'pleasant' : 'confidence', Lv)}</div><div class="s-val" id="lc-sv">${it.labels[Lv - 1]}</div><div class="s-row"><input class="s-range lc-range" type="range" min="1" max="5" step="1" value="${Lv}" style="--p:${(Lv - 1) * 25}%" aria-label="${esc(it.q)}"></div><div class="s-lab"><span>${it.labels[0]}</span><span>${it.labels[4]}</span></div></div>` : `<div class="lc-opts">${it.options.map((o, i) => { const t = lcT(o), on = it.type === 'multi' ? Array.isArray(sel) && sel.includes(t) : sel === t;
      return `<button class="lc-opt${on ? ' on' : ''}" type="button" data-act="lc-pick" data-i="${i}"><span class="lc-oi">${ic((it.icons && it.icons[i]) || 'pin', 20, 1.8)}</span><span class="lc-ot">${esc(t)}</span><span class="lc-ck ${it.type === 'multi' ? 'sq' : ''}">${on ? ic('check', 14, 3.2) : ''}</span></button>`; }).join('')}</div>`}</div>
    <div class="lc-foot"><button class="btn lc-next" type="button" data-act="lc-next"${ok ? '' : ' disabled'}>${last ? 'Submit' : 'Next'}</button></div>`;
}
Object.assign(ACT, {
  'open-map': () => { LC.step = 0; LC.ans = {}; LC.skip = false; pushLayer(`<div class="lc-wrap"><button class="lc-exit" type="button" data-act="lc-exit" aria-label="Go back">${ic('back', 20, 2.4)}</button>${lcMap()}<div class="lc-sheet" id="lc-sheet"></div></div>`, 'lc-layer'); lcRender(); },
  'lc-pick': el => { const it = LC_Q[LC.step], t = lcT(it.options[+el.dataset.i]);
    if (it.type === 'multi') { let arr = LC.ans[it.key] || []; if (t === 'None of the above') arr = arr.includes(t) ? [] : [t]; else { arr = arr.filter(x => x !== 'None of the above'); const k = arr.indexOf(t); k >= 0 ? arr.splice(k, 1) : arr.push(t); } LC.ans[it.key] = arr; }
    else { LC.ans[it.key] = t; if (it.key === 'place') LC.skip = !!it.options[+el.dataset.i].end; }
    lcRender(); },
  'lc-next': el => { if (el.disabled) return; { const q = LC_Q[LC.step]; if (q && q.type === 'slider' && !LC.ans[q.key]) LC.ans[q.key] = q.labels[2]; } const last = LC.skip || LC.step >= LC_Q.length - 1;
    if (last) { S.locDone = today(); save(); $$('.lc-bdg').forEach(b => b.remove()); popLayer(layerOf(el)); toast('Location reflection complete'); return; }
    LC.step++; lcRender(); const l = $('.lc-layer'); if (l) l.scrollTop = 0; },
  'lc-exit': el => popLayer(layerOf(el)),
  'lc-back': el => { if (LC.step > 0) { LC.step--; if (LC.step === 0) LC.skip = false; lcRender(); } else popLayer(layerOf(el)); }
});

/* ── Log out: ask "Are you sure?" in a bottom sheet before signing out ── */
Object.assign(ACT, {
  'me-logout': () => {
    if ($('.lo-sheet')) return;
    const l = pushLayer(`<div class="sheet trig lo-sheet"><span class="grab"></span>
      <h2>Log out of Rudra?</h2>
      <p class="trig-p">Are you sure you want to log out?</p>
      <div class="lo-btns"><button class="btn ghost lo-cancel" data-act="close-layer">Cancel</button><button class="btn lo-yes" data-act="lo-yes">Yes, log out</button></div></div>`, 'sheet-wrap');
    l.addEventListener('click', e => { if (e.target === l) popLayer(l); });
  },
  'lo-yes': () => { const th = S.theme; try { localStorage.removeItem(KEY); } catch (e) { } S = DEFAULT(); applyTheme(th); $$('.layer').forEach(popLayer); renderOnb(); }
});

/* location sliders */
function lcSlide(el) {
  const it = LC_Q[LC.step]; if (!it || it.type !== 'slider') return;
  const L = +el.value; LC.ans[it.key] = it.labels[L - 1]; el.style.setProperty('--p', (L - 1) * 25 + '%');
  const qa = el.closest('.scard') && el.closest('.scard').querySelector('.rq-art'); if (qa && typeof ilVars === 'function') qa.setAttribute('style', ilVars(it.key === 'pleasant' ? 'pleasant' : 'confidence', L));
  const v = $('#lc-sv'); if (v) v.textContent = it.labels[L - 1]; const n = $('.lc-next'); if (n) n.disabled = false;
  const art = el.closest('.scard') && el.closest('.scard').querySelector('.rq-art');
  if (art && typeof ilVars === 'function') art.setAttribute('style', ilVars(it.key === 'pleasant' ? 'pleasant' : 'confidence', L));
}
document.addEventListener('input', e => { if (e.target.classList && e.target.classList.contains('lc-range')) lcSlide(e.target); });
document.addEventListener('pointerup', e => { if (e.target.classList && e.target.classList.contains('lc-range')) lcSlide(e.target); });

/* past activities */
Object.assign(ACT, {
  'past-acts': () => {
    const rows = S.txns.filter(x => /^Activity/.test(x.t));
    /* demo content: fill the list with earlier activities so the screen shows how it looks over time */
    const names = Object.values(FOCUS).map(f => f.page); let n = 0;
    while (rows.length < 8) { rows.push({ t: 'Activity: ' + names[n % names.length], d: daysAgo(n + 1) }); n++; }
    const items = (rows.map((x, i) => ({ st: i === 2 || i === 5 ? 'pend' : 'done', name: x.t.replace(/^Activity:\s*/, '') || 'Activity', when: x.d === today() ? 'Today' : x.d === daysAgo(1) ? 'Yesterday' : fmtD(x.d) })));
    const l = pushLayer(`<div class="layer-top"><button class="icon-btn" data-act="close-layer" aria-label="Back">${ic('back', 20)}</button></div><div class="pad"><div class="wal-top" style="padding:0 0 14px"><h1>Past activities</h1></div>
      <div class="pa-filter" role="tablist">${[['all', 'All'], ['done', 'Completed'], ['pend', 'Pending']].map(([k, t], i) => `<button class="pa-f ${i ? '' : 'on'}" data-f="${k}" role="tab">${t}</button>`).join('')}</div>
      <div class="pg-list pa-all">${items.map(x => `<div class="pg-row" data-st="${x.st}"><span class="pg-ic ${x.st === 'pend' ? 'pend' : ''}">${ic(x.st === 'pend' ? 'clock' : 'check', 18, 2.2)}</span><div><b>${esc(x.name)}</b><small>${x.when}</small></div><span class="pa-st ${x.st}">${x.st === 'pend' ? 'Pending' : 'Completed'}</span></div>`).join('')}</div></div>`, 'pa-layer');
    l.addEventListener('click', e => { const b = e.target.closest('.pa-f'); if (!b) return; $$('.pa-f', l).forEach(x => x.classList.toggle('on', x === b)); $$('.pa-all .pg-row', l).forEach(r => r.hidden = b.dataset.f !== 'all' && r.dataset.st !== b.dataset.f); });
  }
});

document.addEventListener('click', e => { if (e.target.closest('[data-act="tab"]')) { PF_SETTINGS = PF_PRIVACY = PF_HELP = PF_APPTS = false; PF_GROUP = ''; PK_ASK = ''; PF_BOOK = null; } }, true);
