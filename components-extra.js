/* Components library: every component in every state (generated so the matrices stay consistent) */
(function () {
  var I = {
    chev: '<path d="M9 6l6 6-6 6"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', plus: '<path d="M12 5v14M5 12h14"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    warn: '<path d="M12 4l9 16H3zM12 10v4M12 17h.01"/>', bell: '<path d="M6 17V11a6 6 0 1112 0v6l1.5 2h-15zM10 21h4"/>', home: '<path d="M4 11l8-7 8 7v9H4z"/>',
    chat: '<path d="M21 12a8 8 0 01-11.6 7.1L3 21l1.9-6.4A8 8 0 1121 12z"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    pill: '<path d="M10.5 20.5a4.95 4.95 0 01-7-7l9-9a4.95 4.95 0 017 7z"/><path d="M8.5 8.5l7 7"/>', up: '<path d="M12 16V4m0 0l-4 4m4-4l4 4M5 20h14"/>', pulse: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    wifi: '<path d="M2 8.5a15 15 0 0120 0M5 12a10 10 0 0114 0M8.5 15.5a5 5 0 017 0M12 19h.01"/>', star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>', wave: '<path d="M2 14c3-6 5-6 8 0s5 6 8 0"/>', heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
    speaker: '<path d="M11 5L6 9H3v6h3l5 4zM16 9a4 4 0 010 6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 8l9 6 9-6"/>'
  };
  function ic(n, s, w) { return '<svg width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>'; }
  var out = [], navs = [];
  function sec(id, nav, title, desc, body) { navs.push('<a href="#' + id + '">' + nav + '</a>'); out.push('<section id="' + id + '"><h2>' + title + '</h2><p class="d">' + desc + '</p>' + body + '</section>'); }
  function table(cols, rows) {
    return '<div class="mxw"><table class="mx"><thead><tr><th></th>' + cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td class="rl">' + r[0] + '</td>' + r[1].map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function cell(t, body, note) { return '<div class="cell"><h3>' + t + '</h3>' + body + (note ? '<small>' + note + '</small>' : '') + '</div>'; }
  function stage(inner, over) { return '<div class="stage"><div class="sb"><span>9:41</span><span>●●●</span></div><div class="app"><div class="sk" style="width:52%;margin-top:6px"></div><div class="sk"></div><div class="sk" style="width:68%"></div></div>' + (over === false ? '' : '<div class="scrim"></div>') + inner + '</div>'; }
  function dlg(icon, tone, h, p, body) {
    var ico = icon ? '<div class="hi" style="' + (tone ? 'background:var(--' + tone + '-t);color:var(--' + tone + ')' : '') + '">' + ic(icon, 30) + '</div>' : '';
    return '<div class="dlg">' + ico + '<h4>' + h + '</h4>' + (p ? '<p>' + p + '</p>' : '') + (body || '') + '</div>';
  }
  function whats(items) { return '<ul class="rl">' + items.map(function (i) { return '<li>' + i[2] + '</li>'; }).join('') + '</ul>'; }

  var NAVI = {
    home: ['<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>', '<path d="M11.1 3.3a1.4 1.4 0 0 1 1.8 0l7.4 6A1.4 1.4 0 0 1 20.8 10.4V19.2A1.8 1.8 0 0 1 19 21h-4a.9.9 0 0 1-.9-.9V15.5h-4.2v4.6a.9.9 0 0 1-.9.9H5A1.8 1.8 0 0 1 3.2 19.2V10.4A1.4 1.4 0 0 1 3.7 9.3z"/>'],
    community: ['<path d="M12 4C7.6 4 4 7.1 4 11c0 2 .9 3.7 2.4 5L5.8 20l3.9-1.8c.7.2 1.5.3 2.3.3 4.4 0 8-3.1 8-7S16.4 4 12 4z"/>', '<path d="M12 3C6.9 3 3 6.6 3 11c0 2.2 1 4.2 2.6 5.6L5 21l4.2-2c.9.2 1.8.4 2.8.4 5.1 0 9-3.6 9-8S17.1 3 12 3z"/>'],
    progress: ['<rect x="4" y="11" width="4" height="9" rx="1.2"/><rect x="10" y="4" width="4" height="16" rx="1.2"/><rect x="16" y="8" width="4" height="12" rx="1.2"/>', '<rect x="3.5" y="10.5" width="5" height="10" rx="1.6"/><rect x="9.5" y="3.5" width="5" height="17" rx="1.6"/><rect x="15.5" y="7.5" width="5" height="13" rx="1.6"/>'],
    wallet: ['<path d="M5 8V7a2 2 0 0 1 2-2h9.5A1.5 1.5 0 0 1 18 6.5V8"/><rect x="3.5" y="8" width="17" height="11.5" rx="2.5"/><path d="M20.5 12.5h-3.75a1.75 1.75 0 0 0 0 3.5h3.75"/>', '<path fill-rule="evenodd" d="M7 4.5A2.5 2.5 0 0 0 4.5 7v.2A3 3 0 0 0 3 9.8v7.7A2.5 2.5 0 0 0 5.5 20h13a2.5 2.5 0 0 0 2.5-2.5V9.8A2.5 2.5 0 0 0 18.5 7.3V6.5A2 2 0 0 0 16.5 4.5zM16.75 12a2 2 0 1 0 0 4H21v-4z"/>']
  };
  /* the app's real bottom bar: line icon when idle, filled when active, raised coral Help button */
  function apnav(active, o) {
    o = o || {};
    function tab(id, label) {
      var on = id === active, cls = (on ? 'on ' : '') + (o.press === id ? 'press ' : '') + (o.focus === id ? 'focus ' : '') + (o.dis === id ? 'dis ' : '');
      var svg = on ? '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">' + NAVI[id][1] + '</svg>' : '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + NAVI[id][0] + '</svg>';
      var bd = o.dot === id ? '<em class="bdot"></em>' : (o.cnt && o.cnt[0] === id ? '<em class="bcnt">' + o.cnt[1] + '</em>' : '');
      return '<button class="' + cls + '"><i class="nic">' + svg + bd + '</i><span>' + label + '</span></button>';
    }
    return '<div class="apnav">' + tab('home', 'Home') + tab('community', 'Community') + '<button class="ahelp' + (o.helpPress ? ' press' : '') + (o.helpFocus ? ' focus' : '') + '"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span>HELP</span></button>' + tab('progress', 'Progress') + tab('wallet', 'Rewards') + '</div>';
  }
  function e2(tone, icn, h, p, btn, small) {
    return '<div class="empty2' + (small ? ' sm' : '') + '" style="--pt:var(--' + tone + '-t)"><div class="eart" style="--t:var(--' + tone + ');--tt:var(--' + tone + '-t)"><i></i><i></i><span>' + ic(icn, small ? 26 : 34, 1.7) + '</span></div><h4>' + h + '</h4><p>' + p + '</p><button class="b sm">' + btn + '</button></div>';
  }
  function vfield(label, val, state, icn, msg) {
    return '<div class="vf"><label>' + label + '</label><input class="inp' + (state ? ' ' + state : '') + '" value="' + val + '" placeholder="' + label + '"><span class="vm ' + (state || 'h') + '">' + ic(icn, 16, 2.2) + msg + '</span></div>';
  }
  /* the app's form field: stacked tiles, small label above, icon + 20px text, grouped corners */
  function ff(pos, label, val, icn, state, help) {
    return '<div class="ffld ' + pos + (state ? ' ' + state : '') + '"><label>' + label + '</label><div class="ffi"><span class="fic">' + ic(icn, 22, 1.7) + '</span><input value="' + val + '" placeholder="' + label + '"' + (state === 'dis' ? ' disabled' : '') + '></div></div>' + (help ? '<span class="vm ' + (state === 'err' ? 'err' : 'h') + '" style="margin:6px 0 4px 8px">' + ic(state === 'err' ? 'warn' : 'info', 16, 2.2) + help + '</span>' : '');
  }
  /* full-screen in-app call, one function for every state */
  function callScr(state) {
    var cfg = { call: ['Calling…', '', 'call'], conn: ['Connected', '0:42', 'conn'], mute: ['Connected', '1:08', 'mute'], end: ['Call ended', 'Duration 4:12', 'end'], fail: ['Couldn’t connect', 'Dr. Rivera isn’t available', 'fail'] }[state];
    var tone = state === 'fail' ? 'coral' : 'sage', ended = state === 'end' || state === 'fail';
    var ctl = ended ? '<div class="ccx"><button class="b">' + (state === 'fail' ? 'Try again' : 'Call again') + '</button><button class="b ghostw">Send a message</button></div>' :
      '<div class="cctl"><button class="cb' + (state === 'mute' ? ' on' : '') + '"><span>' + ic('speaker', 22, 1.8) + '</span>' + (state === 'mute' ? 'Unmute' : 'Mute') + '</button><button class="cb"><span>' + ic('wave', 22, 1.8) + '</span>Speaker</button><button class="cb"><span>' + ic('chat', 22, 1.8) + '</span>Message</button></div><button class="cend" aria-label="End call">' + ic('phone', 28, 2) + '</button>';
    return '<div class="stage"><div class="sb" style="color:#fff"><span>9:41</span><span>●●●</span></div><div class="ccscr' + (state === 'fail' ? ' bad' : state === 'end' ? ' end' : '') + '"><span class="ccst">' + cfg[0] + '</span><div class="ccwho"><span class="av l' + (state === 'call' ? ' pulse' : '') + '" style="background:var(--' + tone + '-t);color:var(--' + tone + ')">Dr</span><h4>Dr. Rivera</h4><p>' + (ended ? '' : 'MOUD Prescriber') + '</p><b class="cctm">' + cfg[1] + '</b></div>' + ctl + '</div></div>';
  }
  /* phone / email field with country code, as on the sign-in screen */
  function ffcc(state, val, label) {
    return '<div class="ffld solo' + (state ? ' ' + state : '') + '"><label>' + label + '</label><div class="ffi"><span class="fcc"><b>🇺🇸</b><em>+1</em>' + ic('chev', 16, 2).replace('M9 6l6 6-6 6', 'M6 9l6 6 6-6') + '</span><i class="fdiv"></i><input value="' + val + '" placeholder="' + label + '"' + (state === 'dis' ? ' disabled' : '') + '></div></div>' + (state === 'err' ? '<span class="vm err" style="margin:6px 0 4px 8px">' + ic('warn', 16, 2.2) + 'Enter a valid mobile number or email</span>' : '');
  }
  var stars = function (n) { var s = ''; for (var i = 1; i <= 5; i++) s += '<button class="' + (i <= n ? 'on' : '') + '">★</button>'; return '<div class="stars">' + s + '</div>'; };
  function btn(kind, state, label) {
    var cls = 'b ' + ({ pri: '', sec: 'sec', out: 'out', gh: 'ghost', dng: 'dng', txt: 'txt' }[kind] || '');
    var extra = { hover: ' is-hover', press: ' is-press', focus: ' is-focus', dis: ' dis', load: '', ok: '' }[state] || '';
    var c = label;
    if (state === 'load') c = '<span class="sp"></span>Saving…';
    if (state === 'ok') { cls = cls.replace(/sec|out|ghost|dng|txt/, '').trim() + ' ok'; c = ic('check', 18, 2.6) + 'Saved'; }
    if (state === 'dis' && kind !== 'txt') cls = 'b dis';
    return '<button class="' + cls + extra + '" style="width:100%">' + c + '</button>';
  }
  function field(state, lab) {
    var cls = 'inp', val = '', ph = 'First name', help = 'Shown on your profile', hc = 'h', dis = '', ro = '';
    if (state === 'focus') cls += ' is-focus'; if (state === 'filled') val = 'John'; if (state === 'focus') val = 'Joh';
    if (state === 'err') { cls += ' err'; val = 'J0hn#'; help = 'Use letters only'; hc = 'h e'; }
    if (state === 'ok') { cls += ' ok'; val = 'John'; help = 'Looks good'; hc = 'h o'; }
    if (state === 'dis') { dis = ' disabled'; val = 'John'; help = 'Can’t be changed'; }
    if (state === 'ro') { ro = ' readonly'; val = 'john@rudra.org'; help = 'Set by your clinic'; }
    return '<div class="fld"><label>' + lab + '</label><input class="' + cls + ' sm" value="' + val + '" placeholder="' + ph + '"' + dis + ro + '><span class="' + hc + '">' + help + '</span></div>';
  }
  var P = {
    pri: 'Continue', sec: 'Add', out: 'Edit', gh: 'Cancel', dng: 'Delete', txt: 'Skip'
  };

  /* 1 - buttons */
  var bStates = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Loading', 'Success'], bk = ['default', 'hover', 'press', 'focus', 'dis', 'load', 'ok'];
  sec('st-buttons', 'Button states', 'Buttons · all states', 'Every button style in every state. Hover, pressed and focus are real too: try them on the page.',
    table(bStates, [['Primary', bk.map(function (s) { return btn('pri', s, P.pri); })], ['Secondary', bk.map(function (s) { return btn('sec', s, P.sec); })], ['Outline', bk.map(function (s) { return btn('out', s, P.out); })],
      ['Ghost', bk.map(function (s) { return btn('gh', s, P.gh); })], ['Destructive', bk.map(function (s) { return btn('dng', s, P.dng); })], ['Text link', bk.map(function (s) { return btn('txt', s, P.txt); })],
      ['Icon', ['', ' is-hover', ' is-press', ' is-focus', '" disabled="', '', ''].map(function (c, i) { return i > 4 ? '<span class="ib" style="background:' + (i === 6 ? 'var(--sage-t)' : 'var(--fill)') + '">' + (i === 6 ? ic('check', 20, 2.6) : '<span class="spn" style="width:18px;height:18px"></span>') + '</span>' : '<button class="ib' + c + '">' + ic('plus', 20) + '</button>'; })],
      ['Help (FAB)', ['', ' is-hover', ' is-press', ' is-focus', '', '', ''].map(function (c, i) { return i > 3 ? '<span class="small" style="font-size:12px;color:var(--mute)">n/a</span>' : '<button class="fab' + c + '" style="width:64px;height:64px">' + ic('plus', 20, 2.4) + 'HELP</button>'; })]]));

  /* 2 - fields */
  var fStates = [['Default', ''], ['Focus', 'focus'], ['Filled', 'filled'], ['Error', 'err'], ['Success', 'ok'], ['Disabled', 'dis'], ['Read-only', 'ro']];
  sec('st-fields', 'Field states', 'Text fields · all states', 'Labels sit above the field, with one line of help text under it.',
    '<h3 class="sub" style="margin-top:6px">Form fields · onboarding & profile (grouped)</h3><div class="grid w" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">' +
    cell('Grouped (as in the app)', '<div class="fgrp">' + ff('first', 'First Name (Preferred)', 'John', 'user') + ff('mid', 'Last name', '', 'user') + ff('last', 'Email', '', 'mail') + '</div>', 'Stacked tiles: only the first and last have the big corners.') +
    cell('Focus · filled', '<div class="fgrp">' + ff('solo', 'First Name (Preferred)', 'Jo', 'user', 'focus') + '</div><div class="fgrp">' + ff('solo', 'Email', 'john@rudra.org', 'mail') + '</div>', 'Focus turns the label blue.') +
    cell('Sign-in: phone or email', '<div class="fgrp">' + ffcc('', '', 'Mobile number or email') + '</div><div class="fgrp">' + ffcc('focus', '(310) 555-0142', 'Mobile number or email') + '</div>', 'Country code picker, divider, then the number or email. Left: empty. Right: focused.') +
    cell('Sign-in: error · disabled', '<div class="fgrp">' + ffcc('err', '(310) 555-01', 'Mobile number or email') + '</div><div class="fgrp">' + ffcc('dis', '(310) 555-0142', 'Mobile number or email') + '</div>') +
    cell('Error · disabled', '<div class="fgrp">' + ff('solo', 'Email', 'john@rudra', 'mail', 'err', 'Enter a valid email address') + '</div><div class="fgrp">' + ff('solo', 'Email', 'john@rudra.org', 'mail', 'dis') + '</div>') + '</div>' +
    '<h3 class="sub">Standalone fields · sheets & search</h3>' +
        '<div class="mxw" style="padding:16px"><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">' + fStates.map(function (f) { return '<div><h3 style="margin:0 0 8px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--mute)">' + f[0] + '</h3>' + field(f[1], 'First name (Preferred)') + '</div>'; }).join('') + '</div></div>' +
    '<h3 class="sub">Field types</h3><div class="grid w">' +
    cell('Search', '<div class="ifl lead"><span class="ad">' + ic('search', 18) + '</span><input class="inp sm" placeholder="Search meetings"></div>') +
    cell('Password (hidden / shown)', '<div class="ifl"><input class="inp sm" type="password" value="secret123"><span class="ad">' + ic('eye', 18) + '</span></div><div class="ifl"><input class="inp sm" value="secret123"><span class="ad" style="color:var(--blue-d)">' + ic('eye', 18) + '</span></div>') +
    cell('With clear button', '<div class="ifl"><input class="inp sm" value="Suboxone"><span class="ad">' + ic('x', 16) + '</span></div>') +
    cell('Select', '<div class="ifl"><input class="inp sm" value="8:00 AM" readonly><span class="ad">' + ic('chev', 16) + '</span></div>', 'Opens a list or wheel') +
    cell('Verification code', '<div class="otp"><span></span><span></span><span></span><span></span></div><div class="otp"><span>4</span><span>2</span><span class="on"></span><span></span></div><div class="otp err"><span>4</span><span>2</span><span>7</span><span>1</span></div><div class="fld"><span class="h e">That code didn’t match. Try again.</span></div>', 'Empty · typing · error') +
    cell('Message box (counter)', '<textarea class="inp" placeholder="Share a win, a question or a hard moment"></textarea><div style="text-align:right;font-size:12px;color:var(--mute)">0 / 500</div>') + '</div>');

  /* 3 - toggle / checkbox / radio */
  var tStates = ['Off', 'On', 'Pressed', 'Focus', 'Disabled off', 'Disabled on'];
  sec('st-toggles', 'Selection controls', 'Toggle, checkbox & radio · all states', 'Controls for yes/no and pick-one choices.',
    table(tStates, [
      ['Toggle', ['<button class="sw"><i></i></button>', '<button class="sw on"><i></i></button>', '<button class="sw is-press"><i></i></button>', '<button class="sw on is-focus"><i></i></button>', '<button class="sw dis"><i></i></button>', '<button class="sw on dis"><i></i></button>']],
      ['Checkbox', ['<button class="cbx"></button>', '<button class="cbx on"></button>', '<button class="cbx is-focus"></button>', '<button class="cbx on is-focus"></button>', '<button class="cbx dis"></button>', '<button class="cbx on dis"></button>']],
      ['Radio', ['<button class="rdo"></button>', '<button class="rdo on"></button>', '<button class="rdo is-focus"></button>', '<button class="rdo on is-focus"></button>', '<button class="rdo dis"></button>', '<button class="rdo on dis"></button>']],
      ['Checkbox error', ['<button class="cbx err"></button>', '<span class="msg" style="font-size:12px">Required</span>', '', '', '', '']]]));

  /* 4 - option cards, chips, segmented */
  var oStates = [['Default', ''], ['Hover', 'is-hover'], ['Pressed', 'is-press'], ['Selected', 'sel'], ['Error', 'err'], ['Disabled', 'dis']];
  function opt(c, label) { return '<button class="opt ' + c + '"><span class="oi">' + ic('home', 24, 1.8) + '</span>' + label + '</button>'; }
  sec('st-options', 'Option states', 'Option cards, chips & segmented · all states', 'Used on every question screen. The selected card shows a blue outline, like in the app.',
    '<div class="mxw" style="padding:18px"><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px 16px">' + oStates.map(function (o) { return '<div class="col" style="gap:8px"><h3 style="margin:0;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--mute)">' + o[0] + '</h3>' + opt(o[1], 'My home') + '</div>'; }).join('') + '</div>' +
    '<h3 style="margin:22px 0 8px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--mute)">Longer text wraps inside the card</h3><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px"><button class="opt"><span class="oi">' + ic('pill', 24, 1.8) + '</span>Buprenorphine film/tablet (e.g., Suboxone, Zubsolv, “strips”, “subs”)</button><button class="opt sel"><span class="oi">' + ic('pill', 24, 1.8) + '</span>Naltrexone pill (e.g., generic naltrexone, Revia)</button></div></div>' +
    '<div style="height:12px"></div>' + table(['Default', 'Hover', 'Selected', 'Focus', 'With count', 'Disabled'], [['Chip', ['<button class="chip">All</button>', '<button class="chip is-hover">All</button>', '<button class="chip on">All</button>', '<button class="chip is-focus">All</button>', '<button class="chip">Pending<span class="n">2</span></button>', '<button class="chip dis">All</button>']]]) +
    '<h3 class="sub">Segmented control</h3><div class="row"><div class="tabs"><button class="on">W</button><button>M</button><button>6M</button><button>Y</button></div><div class="row"><button class="chip on">All</button><button class="chip">Completed</button><button class="chip">Pending</button></div></div>');

  /* 5 - slider levels */
  var labs = ['None', 'Mild', 'Moderate', 'Considerable', 'Extreme'];
  sec('st-slider', 'Slider states', 'Slider · every level', 'The colour moves from calm to intense as the value rises.',
    '<div class="grid w">' + labs.map(function (l, i) { return cell('Level ' + (i + 1), '<input class="rng lv' + i + '" type="range" min="1" max="5" value="' + (i + 1) + '" style="--p:' + i * 25 + '%"><b style="text-align:center">' + l + '</b>'); }).join('') +
    cell('Disabled', '<input class="rng dis" type="range" min="1" max="5" value="3" style="--p:50%"><b style="text-align:center;color:var(--mute)">Moderate</b>') + '</div>');

  /* 6 - cards & lists */
  function srow(tone, icn, t, s, right) { return '<div class="srow"><span class="ic" style="background:var(--' + tone + '-t);color:var(--' + tone + ')">' + ic(icn, 20) + '</span><div><b>' + t + '</b><small>' + s + '</small></div>' + right + '</div>'; }
  sec('st-cards', 'Card states', 'Cards, tiles & list rows · all states', 'Same card, different situations.',
    '<div class="mxw" style="padding:18px"><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px 16px">' + [['Default', ''], ['Pressed', 'is-press'], ['Selected', 'sel'], ['Disabled', 'dis'], ['Error', 'err'], ['Loading', 'ld']].map(function (o) {
      var body = o[1] === 'ld' ? '<span class="sk" style="width:46px;height:46px;border-radius:15px;flex:none"></span><div style="flex:1"><div class="sk" style="width:55%"></div><div class="sk" style="width:35%;margin-top:9px"></div></div>' :
        '<span class="ic" style="background:var(--' + (o[1] === 'err' ? 'coral' : 'sage') + '-t);color:var(--' + (o[1] === 'err' ? 'coral' : 'sage') + ')">' + (o[1] === 'err' ? ic('warn', 22, 1.8) : ic('heart', 22, 1.8)) + '</span><div><b>Care team</b><small' + (o[1] === 'err' ? ' style="color:var(--coral)"' : '') + '>' + (o[1] === 'err' ? 'Couldn’t load. Tap to retry' : o[1] === 'dis' ? 'Connect your clinic first' : '3 people') + '</small></div><span class="ch">' + ic('chev', 18) + '</span>';
      return '<div class="col" style="gap:8px"><h3 style="margin:0;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--mute)">' + o[0] + '</h3><div class="crd rowc ' + o[1] + '">' + body + '</div></div>';
    }).join('') + '</div></div>' +
    '<h3 class="sub">Community tiles (tones)</h3><div class="row"><div class="tile" style="background:var(--blue-t);color:var(--blue-d)"><span class="tc">' + ic('home', 22) + '</span>Meetings</div><div class="tile" style="background:var(--coral-t);color:var(--coral)"><span class="tc">' + ic('heart', 22) + '</span>1:1 Support</div><div class="tile" style="background:var(--sage-t);color:var(--sage)"><span class="tc">' + ic('cal', 22) + '</span>Events</div><div class="tile" style="background:var(--gold-t);color:var(--gold)"><span class="tc">' + ic('star', 22) + '</span>Resources</div></div>' +
    '<h3 class="sub">List rows</h3><div class="grid w">' +
    cell('With chevron', srow('blue', 'cal', 'Appointments', 'Next: Thu 2:00 PM', '<span class="ch">' + ic('chev', 18) + '</span>') + srow('sage', 'pill', 'Medication', 'Buprenorphine', '<span class="ch">' + ic('chev', 18) + '</span>')) +
    cell('With toggle', srow('blue', 'bell', 'Daily reminders', 'Enabled', '<button class="sw on"><i></i></button>') + srow('gold', 'clock', 'Reminder time', '8:00 AM CT', '<span class="tag b1">8:00 AM</span>')) +
    cell('With status', srow('sage', 'check', 'Building Confidence', 'Today', '<span class="tag b2">Completed</span>') + srow('gold', 'clock', 'Staying Safe', '11/17/26', '<span class="tag b3">Pending</span>')) + '</div>');

  /* 7 - feedback */
  sec('st-feedback', 'Feedback states', 'Banners, toasts, progress & loading · all states', 'Everything the app uses to say what is happening.',
    '<div class="grid w">' +
    cell('Banners (dismissible, with action)', '<div class="al i"><div><b>New insight ready</b>Your daily summary is in Insights.<span class="a">View insight</span></div><span class="x">×</span></div><div class="al s"><div><b>Reflection saved</b>+$1.00 earned.</div><span class="x">×</span></div><div class="al w"><div><b>You’re offline</b>We’ll sync when you’re back.</div></div><div class="al e"><div><b>Couldn’t save</b>Check your connection.<span class="a">Try again</span></div></div>') +
    cell('Toasts', '<span class="toast">Reflection time set to 8:00 AM CT</span><span class="toast ok">' + ic('check', 16, 2.6) + 'Saved</span><span class="toast er">' + ic('warn', 16) + 'Couldn’t send</span><span class="toast">Message deleted<span class="u">Undo</span></span>') +
    cell('Progress bar', '<div class="bar"><i style="--w:0%"></i></div><div class="bar"><i style="--w:45%"></i></div><div class="bar ok"><i style="--w:100%"></i></div><div class="bar er"><i style="--w:60%"></i></div><div class="bar ind"><i></i></div>', '0% · 45% · complete · failed · indeterminate') +
    cell('Spinners & rings', '<div class="row" style="gap:18px"><span class="spn" style="width:18px;height:18px"></span><span class="spn" style="width:28px;height:28px"></span><span class="spn" style="width:44px;height:44px;border-width:4px"></span><span class="ring" style="--a:25%"><span>25</span></span><span class="ring" style="--a:75%"><span>75</span></span></div>') +
    cell('Skeletons', '<div class="crd"><div class="sk" style="width:45%"></div><div class="sk" style="margin-top:10px"></div><div class="sk" style="width:70%;margin-top:10px"></div></div><div class="row"><span class="sk" style="width:46px;height:46px;border-radius:15px"></span><div style="flex:1"><div class="sk" style="width:60%"></div><div class="sk" style="width:40%;margin-top:8px"></div></div></div>') +
    cell('Empty states', e2('sage', 'check', 'No activities yet', 'Finish an activity and it will show up here.', 'Start an activity', 1) + e2('gold', 'search', 'No results', 'Check the spelling or try another word.', 'Clear search', 1)) +
    cell('Error states', e2('coral', 'warn', 'Something went wrong', 'We couldn’t load this. It isn’t your fault.', 'Try again')) +
    cell('Inline validation', vfield('Email', 'john@rudra', 'err', 'warn', 'Enter a valid email address') + vfield('Phone', '(310) 555-0142', 'ok', 'check', 'Verified') + vfield('Password', '', '', 'info', '8–40 characters, with one number')) + '</div>');

  /* 8 - update window states */
  var verRow = '<div class="vers"><span>v3.2</span><span>→</span><span class="n">v3.3</span></div>';
  sec('st-update', 'Update window states', 'App update · all states', 'From “new version” to “up to date”, including failure.',
    '<div class="stagegrid">' +
    cell('1 · Available (optional)', stage('<div class="dlg upd"><div class="uart"><i></i><i></i><span>' + ic('up', 30, 2.2) + '</span></div><h4>Update available</h4><p>Version 3.3 is ready. It takes about a minute.</p><button class="b">Update now</button><button class="lk">Remind me later</button></div>')) +
    cell('2 · Required (forced)', stage(dlg('warn', 'coral', 'Please update to continue', 'This version is no longer supported.', '<button class="b">Update now</button>')).replace('class="scrim"', 'class="scrim" style="background:rgba(15,20,26,.75)"')) +
    cell('3 · Downloading', stage(dlg('up', '', 'Downloading update', 'Keep the app open.', '<div class="bar"><i style="--w:62%"></i></div><div class="pct">62% · 18 MB of 29 MB</div><button class="b ghost" style="width:100%;height:42px">Cancel</button>'))) +
    cell('4 · Installing', stage(dlg('', '', 'Installing…', 'Almost done. This takes a moment.', '<div class="bar ind"><i></i></div>'))) +
    cell('5 · Update failed', stage(dlg('warn', 'coral', 'Update didn’t finish', 'Check your connection and try again.', '<button class="b">Try again</button><button class="lk">Not now</button>'))) +
    cell('6 · Updated (what’s new)', stage('<div class="dlg upd"><div class="uart" style="--t:var(--gold);--tt:var(--gold-t)"><i></i><i></i><span>' + ic('star', 30, 2) + '</span></div><h4>What’s new in v3.3</h4><p>Call and chat with your care team, plus a new dark mode.</p><button class="b">Got it</button></div>')) +
    cell('7 · Already up to date', stage('<div class="toast" style="position:absolute;left:50%;bottom:90px;transform:translateX(-50%);z-index:3">You’re up to date · v3.3</div>', false)) + '</div>');

  /* 9 - rating flow */
  sec('st-review', 'Review capture states', 'Rate the app · full flow', 'Happy ratings are invited to the store. Lower ratings go to private feedback.',
    '<div class="stagegrid">' +
    cell('1 · Ask', stage('<div class="sheet"><div class="gr"></div><h4 style="text-align:center">Enjoying Rudra?</h4><p style="text-align:center">Tap a star to rate your experience.</p>' + stars(0) + '<button class="b dis full">Submit</button><button class="lk" style="display:block;width:100%;margin-top:8px;border:0;background:none;color:var(--sub);font-weight:600">Not now</button></div>')) +
    cell('2 · Happy (5 stars)', stage(dlg('star', 'gold', 'We’re glad!', 'Would you share that on the App Store?', stars(5) + '<div class="store"><span class="sic">' + ic('pulse', 22) + '</span><div><b>Rudra Health</b><small>Rate on the App Store</small></div></div><button class="b">Rate on the App Store</button><button class="lk">Maybe later</button>'))) +
    cell('3 · Not happy (2 stars)', stage('<div class="sheet"><div class="gr"></div><h4 style="text-align:center">Sorry to hear that</h4><p style="text-align:center">What went wrong?</p>' + stars(2) + '<div class="chiprow"><button class="chip on">Too many questions</button><button class="chip">Bugs</button><button class="chip">Hard to use</button></div><textarea class="inp" placeholder="Tell us more (optional)"></textarea><button class="b full">Send feedback</button></div>')) +
    cell('4 · Sending', stage(dlg('', '', 'Sending…', '', '<div class="bar ind"><i></i></div>'))) +
    cell('5 · Thank you', stage(dlg('check', 'sage', 'Thank you!', 'Your feedback helps us improve Rudra for everyone.', '<button class="b">Done</button>'))) +
    cell('6 · Couldn’t send', stage(dlg('warn', 'coral', 'Couldn’t send feedback', 'We’ll keep it and try again when you’re online.', '<button class="b">OK</button>'))) + '</div>');

  /* 10 - dialogs & sheets */
  sec('st-dialogs', 'Dialogs', 'Alerts, confirmations & sheets · all variants', 'Pick the lightest one that fits.',
    '<div class="stagegrid">' +
    cell('Alert (one button)', stage(dlg('info', '', 'Heads up', 'Your reminder time changed to 8:00 AM.', '<button class="b">OK</button>'))) +
    cell('Confirm (two buttons)', stage(dlg('info', '', 'Save changes?', 'Your preferences will update on this device.', '<div class="cfrow"><button class="b ghost">Cancel</button><button class="b">Save</button></div>').replace('class="dlg"', 'class="dlg cf"'))) +
    cell('Destructive confirm', stage(dlg('warn', 'coral', 'Delete this message?', 'This can’t be undone.', '<div class="cfrow"><button class="b ghost">Cancel</button><button class="b dng">Delete</button></div>').replace('class="dlg"', 'class="dlg cf"'))) +
    cell('Input sheet', stage('<div class="sheet asheet"><div class="gr"></div><h4>Add a person</h4><p>They’ll show in My People so you can call or text in one tap.</p><div class="vf"><label>Name</label><input class="inp" placeholder="Name"></div><div class="vf"><label>Phone</label><input class="inp" placeholder="(310) 555-0142"></div><button class="b full">Add person</button></div>')) +
    cell('Action sheet', stage('<div class="sheet asheet"><div class="gr"></div><div class="ahead"><span class="av m" style="background:var(--sage-t);color:var(--sage)">Dr</span><div><b>Dr. Rivera</b><small>MOUD Prescriber</small></div></div><div class="alist"><div class="arow"><span class="ic" style="background:var(--sage-t);color:var(--sage)">' + ic('phone', 20, 1.8) + '</span><b>Call</b><span class="ch">' + ic('chev', 18) + '</span></div><div class="arow"><span class="ic" style="background:var(--blue-t);color:var(--blue-d)">' + ic('chat', 20, 1.8) + '</span><b>Chat</b><span class="ch">' + ic('chev', 18) + '</span></div><div class="arow"><span class="ic" style="background:var(--coral-t);color:var(--coral)">' + ic('x', 20, 2) + '</span><b style="color:var(--coral)">Remove from care team</b></div></div><button class="b ghost full">Cancel</button></div>')) +
    cell('Bottom sheet with form', stage('<div class="sheet asheet"><div class="gr"></div><h4>Add a medication</h4><p>Type the name of a medication you take.</p><input class="inp" placeholder="Type a medication…"><button class="b full">Add</button></div>')) +
    cell('Session expired', stage(dlg('clock', 'gold', 'You were signed out', 'For your privacy we sign you out after a while.', '<button class="b">Sign in</button>'))) +
    cell('Offline', stage('<div class="al w" style="position:absolute;left:14px;right:14px;top:56px;z-index:3"><div><b>You’re offline</b>Some features need internet.</div></div>', false)) +
    cell('Maintenance', stage(dlg('', '', 'We’ll be right back', 'Rudra is getting a quick update. Try again in a few minutes.', '<button class="b ghost" style="width:100%;height:42px">Check again</button>'))) + '</div>');

  /* 11 - notifications */
  function push(color, icn, app, time, title, body, extra) { return '<div class="push" style="position:static"><span class="ai"><i class="bdg" style="background:var(--' + color + ');color:var(--card)">' + ic(icn, 11, 2.6) + '</i></span><span class="tx"><span class="hd"><span>' + app + '</span><span>' + time + '</span></span><b>' + title + '</b>' + (body ? '<p>' + body + '</p>' : '') + (extra || '') + '</span></div>'; }
  var blue = 'blue', green = 'sage', gold = 'gold', coral = 'coral', lav = 'lav';
  sec('st-push', 'Notification states', 'Push notifications · all states', 'Every kind of notification, how it looks collapsed, expanded and grouped, and where people control it.',
    '<div class="stagegrid">' +
    cell('Collapsed banner', '<div class="pushx">' + push(blue, 'pulse', 'RUDRA', 'now', 'Time for your daily reflection', 'It takes about 2 minutes.') + '</div>') +
    cell('Expanded with actions', '<div class="pushx">' + push(blue, 'pulse', 'RUDRA', 'now', 'Time for your daily reflection', 'It takes about 2 minutes. Earn $1.00.', '<span class="acts"><span>Start now</span><span>Later</span></span>') + '</div>') +
    cell('Message with reply', '<div class="pushx">' + push(coral, 'chat', 'MESSAGE', '12m', 'Dr. Rivera', 'Thanks for checking in. See you Thursday.', '<span class="acts"><span>Reply</span><span>Read</span></span>') + '</div>') +
    cell('Grouped (stacked)', '<div class="stack">' + push(blue, 'pulse', 'RUDRA', '8:00 AM', 'Time for your daily reflection', '') + '</div><small>3 more from Rudra</small>') +
    cell('Success / reward', '<div class="pushx">' + push(green, 'check', 'REWARD', '2m', 'You earned $3.00', 'Reflection + activity complete.') + '</div>') +
    cell('Appointment reminder', '<div class="pushx">' + push(lav, 'cal', 'APPOINTMENT', '1h', 'Visit with Dr. Chen tomorrow, 2:00 PM', '', '<span class="acts"><span>Confirm</span><span>Reschedule</span></span>') + '</div>') +
    cell('Streak / milestone', '<div class="pushx">' + push(gold, 'star', 'MILESTONE', '3h', '7-day streak!', 'You’ve checked in 7 days in a row.') + '</div>') +
    cell('Gentle nudge (missed)', '<div class="pushx">' + push(blue, 'heart', 'RUDRA', 'Yesterday', 'We missed you', 'No pressure. Your reflection is here when you’re ready.') + '</div>') +
    cell('Crisis follow-up (private)', '<div class="pushx">' + push(coral, 'heart', 'RUDRA', 'now', 'Thinking of you', 'Tap if you’d like to talk to someone.') + '</div>', 'Content hidden on lock screen until unlocked') + '</div>' +
    '<h3 class="sub">Notification settings</h3><div class="grid w">' +
    cell('Settings list', srow('blue', 'bell', 'Daily reflection', '8:00 AM CT', '<button class="sw on"><i></i></button>') + srow('gold', 'star', 'Rewards & streaks', 'On', '<button class="sw on"><i></i></button>') + srow('coral', 'chat', 'Messages', 'Care team', '<button class="sw on"><i></i></button>') + srow('lav', 'cal', 'Appointments', 'Off', '<button class="sw"><i></i></button>')) +
    cell('Permission denied', '<div class="al w"><div><b>Notifications are off</b>Turn them on in Settings to get your reminder.<span class="a">Open Settings</span></div></div>') +
    cell('Quiet hours', srow('blue', 'clock', 'Quiet hours', '10:00 PM – 7:00 AM', '<button class="sw on"><i></i></button>')) +
    cell('Badge states', '<div class="row" style="gap:26px"><span class="appicon dot"></span><span class="appicon" style="position:relative"><span class="cnt" style="position:absolute;top:-8px;right:-8px">2</span></span><span class="appicon" style="position:relative"><span class="cnt" style="position:absolute;top:-8px;right:-12px">12</span></span></div>', 'Dot · count · two digits') + '</div>');

  /* 12 - permissions */
  sec('st-perms', 'Permission states', 'Permissions · all states', 'Plain-words pre-prompt, system prompt, denied and granted.',
    '<div class="stagegrid">' +
    cell('1 · Pre-prompt', stage(dlg('bell', '', 'Stay on track with reminders', 'One gentle reminder a day, at the time you choose.', '<button class="b">Turn on reminders</button><button class="lk">Not now</button>'))) +
    cell('2 · System prompt', stage('<div class="dlg sys" style="padding:20px 0 0;border-radius:20px"><h4 style="font:600 17px var(--f-ui);padding:0 18px">“Rudra” Would Like to Send You Notifications</h4><p style="padding:0 18px;font-size:13px">Notifications may include alerts, sounds and icon badges.</p><div style="display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line)"><button class="lk" style="margin:0;padding:14px;border-right:1px solid var(--line)">Don’t Allow</button><button class="lk" style="margin:0;padding:14px;color:var(--blue-d)">Allow</button></div></div>')) +
    cell('3 · Denied (go to Settings)', stage(dlg('lock', 'gold', 'Notifications are off', 'You can turn them on in your phone’s Settings.', '<button class="b">Open Settings</button><button class="lk">Not now</button>'))) +
    cell('4 · Granted', stage('<div class="toast ok" style="position:absolute;left:50%;bottom:90px;transform:translateX(-50%);z-index:3">' + ic('check', 16, 2.6) + 'Reminders on</div>', false)) +
    cell('Location (while using)', stage('<div class="sheet"><div class="gr"></div><h4>Use your location?</h4><p>Rudra notices places you spend time. Your location stays private.</p><button class="b full">Allow while using the app</button><button class="b ghost full" style="margin-top:8px">Not now</button></div>')) +
    cell('Location denied', stage(dlg('pin', 'gold', 'Location is off', 'Turn it on to get place questions.', '<button class="b">Open Settings</button><button class="lk">Skip</button>'))) +
    cell('Microphone / camera', stage(dlg('lock', '', 'Allow microphone?', 'Needed for calls with your care team.', '<button class="b">Allow</button><button class="lk">Not now</button>'))) + '</div>');

  /* 13 - navigation */
  sec('st-nav', 'Navigation states', 'Navigation · all states', 'Tab bar, back button and steppers.',
    '<div class="grid w">' +
    '<div class="navstates">' +
    cell('Home active', apnav('home')) + cell('Community active', apnav('community')) + cell('Progress active', apnav('progress')) + cell('Rewards active', apnav('wallet')) +
    ''+
    '</div>' +
    cell('Top bar', '<div class="row" style="justify-content:space-between"><button class="ib">' + ic('chev', 20).replace('M9 6l6 6-6 6', 'M15 6l-6 6 6 6') + '</button><b style="font:500 18px var(--f-disp)">Daily Reflection <small style="color:var(--mute);font:600 12px var(--f-ui)">3/12</small></b><button class="ib">' + ic('bell', 20) + '</button></div><div class="bar"><i style="--w:25%"></i></div>') +
    cell('Step dots', '<div class="dots"><i class="on"></i><i></i><i></i><i></i></div><div class="dots"><i></i><i></i><i class="on"></i><i></i></div>') + '</div>');

  /* 14 - chat & call states */
  sec('st-chat', 'Chat & call states', 'Chat messages and calls · all states', 'What a message and a call look like at each step.',
    '<div class="grid w">' +
    cell('Message states', '<div class="col"><div class="bub them">How are you feeling today?</div><div class="bub me">Better, thanks</div><div class="meta" style="align-self:flex-end">Sent · 2:34 PM</div><div class="bub me">Talk later?</div><div class="meta" style="align-self:flex-end">Delivered ✓✓</div><div class="bub me fail">Can you call me?</div><div class="meta e" style="align-self:flex-end">Not sent · Tap to retry</div><div class="bub them" style="display:flex;gap:5px;padding:14px"><i class="spn" style="width:8px;height:8px;border-width:2px"></i><i class="spn" style="width:8px;height:8px;border-width:2px"></i><i class="spn" style="width:8px;height:8px;border-width:2px"></i></div><div class="sysm">Dr. Rivera replies within a few hours</div></div>') +
    '</div>' +
    '<h3 class="sub">Calls (full screen in the app)</h3><div class="stagegrid">' +
    cell('Calling', callScr('call')) + cell('Connected', callScr('conn')) + cell('Muted', callScr('mute')) + cell('Call ended', callScr('end')) + cell('Couldn’t connect', callScr('fail')) + '</div>');

  /* 15 - charts & scores */
  function gauge(v, color) { var off = 220 * (1 - v / 100); return '<div class="gauge"><svg width="170" height="98" viewBox="0 0 180 100"><path d="M20 90A70 70 0 0 1 160 90" fill="none" stroke="var(--fill)" stroke-width="14" stroke-linecap="round"/><path d="M20 90A70 70 0 0 1 160 90" fill="none" stroke="' + color + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="220" stroke-dashoffset="' + off + '"/><text x="90" y="86" text-anchor="middle" font-family="Fraunces,serif" font-size="28" fill="currentColor">' + v + '</text></svg></div>'; }
  sec('st-data', 'Data states', 'Scores, charts & trackers · all states', 'Recovery score at different levels and chart states.',
    '<div class="grid w">' + cell('Score: low', gauge(28, '#D4736A')) + cell('Score: medium', gauge(55, '#D8B15E')) + cell('Score: high', gauge(88, '#5E9A73')) + cell('Score: no data', '<div class="gauge"><svg width="170" height="98" viewBox="0 0 180 100"><path d="M20 90A70 70 0 0 1 160 90" fill="none" stroke="var(--fill)" stroke-width="14" stroke-linecap="round" stroke-dasharray="3 9"/><text x="90" y="86" text-anchor="middle" font-size="26" fill="var(--mute)">–</text></svg></div>') +
    cell('Chart: data', '<div class="chart"><svg viewBox="0 0 200 110" preserveAspectRatio="none"><path d="M0 70 C30 60 50 40 80 45 S130 70 160 50 S190 40 200 40" fill="none" stroke="var(--blue)" stroke-width="2.5"/></svg></div><div class="legend"><span><i style="background:var(--blue)"></i>Recovery Health</span></div>') +
    cell('Chart: loading', '<div class="chart"><div class="sk" style="position:absolute;inset:0;border-radius:14px"></div></div>') +
    cell('Chart: empty', '<div class="chart"><div class="empty" style="padding-top:26px"><small>Your trend builds here</small></div></div>') +
    cell('Week tracker (all days)', '<div class="row" style="gap:10px"><span style="width:30px;height:30px;border-radius:50%;background:var(--blue)"></span><span style="width:30px;height:30px;border-radius:50%;background:linear-gradient(90deg,var(--blue) 50%,var(--fill) 50%)"></span><span style="width:30px;height:30px;border-radius:50%;background:var(--fill)"></span><span style="width:30px;height:30px;border-radius:50%;border:2px dotted var(--mute)"></span></div><small>Full · half · missed · upcoming</small>') + '</div>');

  /* 16 - avatars & tags */
  sec('st-misc', 'Avatars & tags', 'Avatars, tags & badges · all variants', 'Sizes and tones.',
    '<div class="grid w">' + cell('Avatars', '<div class="row"><span class="av s" style="background:var(--sage-t);color:var(--sage)">Dr</span><span class="av m" style="background:var(--lav-t);color:var(--lav)">Th</span><span class="av l" style="background:var(--coral-t);color:var(--coral)">Sp</span><span class="av m r" style="background:var(--blue-t);color:var(--blue-d)">JP</span></div><small>Small · medium · large · round</small>') +
    cell('Tags', '<div class="row"><span class="tag b1">Level 4</span><span class="tag b2">Completed</span><span class="tag b3">Pending</span><span class="tag b4">Urgent</span><span class="tag b5">New</span></div>') +
    cell('Counts', '<div class="row"><span class="cnt">2</span><span class="cnt">12</span><span class="cnt">99+</span></div>') + '</div>');


  /* 17 - empty screens (full-screen empty states, one per place that can be empty) */

  /* flat, soft illustrations for the empty screens (same palette as the app) */
  var ILLK = { 'Home': 'sun', 'Insights': 'bulb', 'Progress': 'chart', 'Rewards': 'coin', 'Past activities': 'list', 'This week': 'cal', 'Community Room': 'chat', 'Find a meeting': 'pin', 'Events': 'cal', 'Saved': 'bookmark', 'Search': 'search', '1:1 Support': 'heart', 'Care Team': 'heart', 'My People': 'people', 'What helps me': 'star', 'Medication': 'pill', 'Appointments': 'cal', 'Dr. Rivera': 'chat', 'Notifications': 'bell', 'Places': 'pin', 'Resources': 'book', 'Rudra': 'gear', 'Welcome back': 'lock' };
  var ILLI = { wifi: 1, warn: 1, lock: 1, gear: 1, bell: 1, pill: 1, search: 1, pin: 1, cal: 1, chat: 1, heart: 1 };
  var W = 'fill="var(--card)"', T = 'stroke="var(--t)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  var blob = '<ellipse cx="100" cy="86" rx="82" ry="54" fill="var(--tt)"/><ellipse cx="100" cy="86" rx="58" ry="38" fill="var(--tt)" opacity=".7"/>';
  var spark = '<g fill="var(--t)" opacity=".5"><circle cx="34" cy="40" r="3"/><circle cx="170" cy="34" r="2.5"/><circle cx="162" cy="118" r="3"/><circle cx="40" cy="112" r="2.2"/></g><path d="M158 56l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="var(--t)" opacity=".7"/>';
  var ILL = {
    sun: '<circle cx="100" cy="62" r="26" fill="var(--t)" opacity=".9"/><g ' + T + ' opacity=".6"><path d="M100 22v8M100 98v8M58 64h8M134 64h8M70 34l6 6M124 88l6 6M130 34l-6 6M76 88l-6 6"/></g><path d="M18 118c30-26 64-26 82-8 18-18 52-18 82 8v14H18z" fill="var(--t)" opacity=".28"/><path d="M18 128c34-18 66-14 82-2 16-12 48-16 82 2v8H18z" fill="var(--t)" opacity=".5"/><circle cx="100" cy="64" r="12" fill="#fff" opacity=".55"/>',
    bulb: '<path d="M100 28a34 34 0 0 0-20 61c4 3 6 7 6 12v4h28v-4c0-5 2-9 6-12a34 34 0 0 0-20-61z" ' + W + ' ' + T.replace('fill="none"', '') + '/><path d="M88 112h24M92 122h16" ' + T + '/><path d="M92 60l8 10 8-10" ' + T + '/><path d="M100 70v22" ' + T + '/>',
    chart: '<rect x="34" y="30" width="132" height="88" rx="16" ' + W + '/><path d="M52 98l26-20 22 12 34-36" ' + T + ' stroke-dasharray="1 8"/><circle cx="134" cy="54" r="7" fill="var(--t)"/><g fill="var(--t)" opacity=".35"><rect x="54" y="88" width="12" height="18" rx="4"/><rect x="82" y="76" width="12" height="30" rx="4"/><rect x="110" y="66" width="12" height="40" rx="4"/></g>',
    coin: '<ellipse cx="100" cy="112" rx="46" ry="12" fill="var(--t)" opacity=".35"/><circle cx="100" cy="64" r="38" ' + W + ' ' + T.replace('fill="none"', '') + '/><circle cx="100" cy="64" r="26" fill="var(--tt)"/><path d="M100 48l5.2 10.6 11.8 1.7-8.5 8.3 2 11.7L100 74.8 89.5 80.3l2-11.7-8.5-8.3 11.8-1.7z" fill="var(--t)"/>',
    list: '<rect x="56" y="26" width="88" height="104" rx="16" ' + W + ' ' + T.replace('fill="none"', '') + '/><rect x="84" y="20" width="32" height="14" rx="7" fill="var(--t)"/><g ' + T + ' stroke-width="3.2"><path d="M72 62l6 6 10-12M72 90l6 6 10-12"/></g><g stroke="var(--t)" stroke-width="3" stroke-linecap="round" opacity=".45"><path d="M98 62h30M98 90h30"/></g>',
    cal: '<rect x="46" y="34" width="108" height="92" rx="16" ' + W + ' ' + T.replace('fill="none"', '') + '/><path d="M46 62h108" ' + T + '/><path d="M74 26v16M126 26v16" ' + T + '/><g fill="var(--t)" opacity=".4"><circle cx="72" cy="84" r="5"/><circle cx="100" cy="84" r="5"/><circle cx="128" cy="84" r="5"/><circle cx="72" cy="106" r="5"/></g><circle cx="100" cy="106" r="7" fill="var(--t)"/>',
    chat: '<path d="M44 40h72a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14H80l-18 16v-16h-18a14 14 0 0 1-14-14V54a14 14 0 0 1 14-14z" ' + W + ' ' + T.replace('fill="none"', '') + '/><g stroke="var(--t)" stroke-width="3" stroke-linecap="round" opacity=".5"><path d="M50 62h56M50 78h34"/></g><path d="M136 70h24a12 12 0 0 1 12 12v22a12 12 0 0 1-12 12h-6v12l-14-12h-4a12 12 0 0 1-12-12V82" fill="var(--t)" opacity=".85"/>',
    pin: '<rect x="30" y="40" width="140" height="84" rx="16" ' + W + '/><g stroke="var(--t)" stroke-width="3" stroke-linecap="round" opacity=".28"><path d="M30 76h140M78 40v84M128 40v84"/></g><path d="M100 28c-16 0-28 12-28 27 0 20 28 44 28 44s28-24 28-44c0-15-12-27-28-27z" fill="var(--t)"/><circle cx="100" cy="55" r="10" fill="var(--card)"/><ellipse cx="100" cy="112" rx="16" ry="5" fill="var(--t)" opacity=".3"/>',
    bookmark: '<path d="M64 24h72a8 8 0 0 1 8 8v100l-44-26-44 26V32a8 8 0 0 1 8-8z" ' + W + ' ' + T.replace('fill="none"', '') + '/><path d="M100 48l5 10.2 11.2 1.6-8.1 7.9 1.9 11.2-10-5.3-10 5.3 1.9-11.2-8.1-7.9L95 58.2z" fill="var(--t)"/>',
    search: '<circle cx="90" cy="68" r="34" ' + W + ' ' + T.replace('fill="none"', '') + '/><path d="M116 94l32 32" ' + T + ' stroke-width="8"/><g stroke="var(--t)" stroke-width="3" stroke-linecap="round" opacity=".45"><path d="M74 62h32M74 76h20"/></g>',
    heart: '<path d="M100 120S50 90 50 58a26 26 0 0 1 50-9 26 26 0 0 1 50 9c0 32-50 62-50 62z" ' + W + ' ' + T.replace('fill="none"', '') + '/><circle cx="58" cy="108" r="10" fill="var(--t)" opacity=".5"/><circle cx="142" cy="108" r="10" fill="var(--t)" opacity=".5"/><path d="M92 62l8 10 8-10" ' + T + ' opacity="0"/>',
    people: '<circle cx="76" cy="56" r="18" ' + W + ' ' + T.replace('fill="none"', '') + '/><path d="M40 118c0-20 16-32 36-32s36 12 36 32" ' + W + ' ' + T.replace('fill="none"', '') + '/><circle cx="132" cy="64" r="14" fill="var(--t)" opacity=".6"/><path d="M110 118c2-14 12-24 24-24s20 8 24 24z" fill="var(--t)" opacity=".6"/>',
    star: '<path d="M100 24l17 35 38 5.4-27.5 26.8 6.5 38L100 111.4 66 129.2l6.5-38L45 64.4 83 59z" ' + W + ' ' + T.replace('fill="none"', '') + '/><circle cx="100" cy="76" r="10" fill="var(--tt)"/>',
    pill: '<g transform="rotate(-35 100 76)"><rect x="52" y="52" width="96" height="48" rx="24" ' + W + ' ' + T.replace('fill="none"', '') + '/><path d="M100 52v48" ' + T + '/><path d="M76 52h24v48H76a24 24 0 0 1 0-48z" fill="var(--t)" opacity=".85"/></g><circle cx="160" cy="112" r="10" fill="var(--t)" opacity=".4"/>',
    bell: '<path d="M62 94V70a38 38 0 0 1 76 0v24l10 14H52z" ' + W + ' ' + T.replace('fill="none"', '') + '/><path d="M88 122a12 12 0 0 0 24 0" ' + T + '/><circle cx="136" cy="42" r="10" fill="var(--t)"/>',
    wifi: '<g ' + T + ' stroke-width="7" opacity=".9"><path d="M36 72a90 90 0 0 1 128 0"/><path d="M58 94a58 58 0 0 1 84 0"/><path d="M80 114a28 28 0 0 1 40 0"/></g><circle cx="100" cy="130" r="8" fill="var(--t)"/><path d="M52 38l96 96" stroke="var(--card)" stroke-width="12" stroke-linecap="round"/><path d="M52 38l96 96" ' + T + ' stroke-width="5"/>',
    warn: '<path d="M100 26l66 108H34z" ' + W + ' ' + T.replace('fill="none"', '') + ' stroke-width="4"/><path d="M100 64v34" ' + T + ' stroke-width="6"/><circle cx="100" cy="116" r="5" fill="var(--t)"/>',
    lock: '<rect x="54" y="68" width="92" height="64" rx="16" ' + W + ' ' + T.replace('fill="none"', '') + '/><path d="M72 68V54a28 28 0 0 1 56 0v14" ' + T + ' stroke-width="4"/><circle cx="100" cy="98" r="8" fill="var(--t)"/><path d="M100 104v12" ' + T + '/>',
    gear: '<circle cx="100" cy="76" r="34" ' + W + ' ' + T.replace('fill="none"', '') + '/><circle cx="100" cy="76" r="12" fill="var(--t)" opacity=".85"/><g ' + T + ' stroke-width="8"><path d="M100 24v10M100 118v10M48 76h10M142 76h10M63 39l7 7M130 106l7 7M137 39l-7 7M70 106l-7 7"/></g>',
    book: '<path d="M30 40c26-6 50-4 70 10v76c-20-14-44-16-70-10z" ' + W + ' ' + T.replace('fill="none"', '') + '/><path d="M170 40c-26-6-50-4-70 10v76c20-14 44-16 70-10z" fill="var(--tt)" ' + T.replace('fill="none"', '') + '/>'
  };
  function ill(kind) { return '<svg class="ill" viewBox="0 0 200 150" aria-hidden="true">' + blob + spark + (ILL[kind] || ILL.star) + '</svg>'; }
  function art(tone, icn, title) { var kind = ILLI[icn] ? icn : (ILLK[title] || 'star'); return '<div class="ill-wrap" style="--t:var(--' + tone + ');--tt:var(--' + tone + '-t)">' + ill(kind) + '</div>'; }
  function scr(title, tone, icn, h, p, ctas, extra, back) {
    return '<div class="stage"><div class="sb"><span>9:41</span><span>●●●</span></div><div class="scr"><div class="hd">' + (back ? '<button class="ib" style="width:36px;height:36px">' + ic('chev', 18).replace('M9 6l6 6-6 6', 'M15 6l-6 6 6 6') + '</button>' : '') + '<h2>' + title + '</h2></div>' + (extra && extra.top ? extra.top : '') +
      '<div class="mid">' + art(tone, icn, title) + '<h3>' + h + '</h3><p>' + p + '</p>' + (ctas || '') + '</div>' + (extra && extra.bottom ? extra.bottom : '') + '</div></div>';
  }
  var cta1 = function (t) { return '<button class="b" style="margin-top:14px;height:46px;font-size:15px">' + t + '</button>'; };
  var cta2 = function (t, u) { return cta1(t) + '<button class="lk" style="margin-top:8px;border:0;background:none;color:var(--sub);font-weight:600;font-size:14px">' + u + '</button>'; };
  var chipsTop = '<div class="row" style="gap:8px;margin:6px 0 0"><button class="chip on">All</button><button class="chip dis">Completed</button><button class="chip dis">Pending</button></div>';
  var tabsBot = '<div class="nbm" style="min-width:0;width:100%;height:60px;border-radius:24px"><span class="on"><i class="ic" style="width:20px;height:20px"></i>Home</span><span><i class="ic" style="width:20px;height:20px"></i>Community</span><span></span><span><i class="ic" style="width:20px;height:20px"></i>Progress</span><span><i class="ic" style="width:20px;height:20px"></i>Rewards</span></div>';
  var composer = '<div class="row" style="flex-wrap:nowrap;gap:8px"><input class="inp sm" placeholder="Message Dr. Rivera…" style="flex:1"><span class="ib" style="background:var(--blue);color:#fff;flex:none">' + ic('chev', 18) + '</span></div>';
  var searchTop = '<div class="ifl lead" style="margin-top:6px"><span class="ad">' + ic('search', 18) + '</span><input class="inp sm" value="kratom"></div>';
  sec('st-empty', 'Empty screens', 'Empty screens · every place that can be empty', 'Full-screen empty states: what the person sees before there is anything to show, with one clear next step.',
    '<h3 class="sub">First-time & progress</h3><div class="stagegrid">' +
    cell('Insights · nothing yet', scr('Insights', 'lav', 'pulse', 'Your first insight is on its way', 'After a few reflections, Rudra shows what is helping and what could use care.', cta1('Start a reflection'), { bottom: tabsBot })) +
    cell('Progress · no data', '<div class="stage"><div class="sb"><span>9:41</span><span>●●●</span></div><div class="scr"><div class="hd"><h2>Progress</h2></div><p style="margin:2px 0 14px;font-size:14px;line-height:1.45;color:var(--sub)">See how your recovery health and daily factors trend over time.</p><div style="background:var(--card);border-radius:24px;box-shadow:0 0 0 1px rgba(31,42,55,.06),0 8px 22px rgba(63,110,153,.07);padding:16px 16px 14px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><span style="font:500 19px/1.2 Fraunces,Georgia,serif;color:#3E5E8E">Recovery Health</span><span style="width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #B7C3D3;display:grid;place-items:center;font-size:12px;color:#8A94A0;font-weight:600">i</span></div><div style="display:flex;gap:8px;margin-bottom:10px"><span style="flex:1;text-align:center;padding:8px 0;border-radius:99px;background:#7BA3D1;color:#fff;font-weight:600;font-size:13px">W</span><span style="flex:1;text-align:center;padding:8px 0;border-radius:99px;box-shadow:inset 0 0 0 1px #DCE2EA;font-size:13px;color:var(--sub)">M</span><span style="flex:1;text-align:center;padding:8px 0;border-radius:99px;box-shadow:inset 0 0 0 1px #DCE2EA;font-size:13px;color:var(--sub)">6M</span><span style="flex:1;text-align:center;padding:8px 0;border-radius:99px;box-shadow:inset 0 0 0 1px #DCE2EA;font-size:13px;color:var(--sub)">Y</span></div><div style="flex:1;text-align:center;padding:8px 0;border-radius:99px;box-shadow:inset 0 0 0 1px #DCE2EA;font-size:13px;color:var(--sub);margin-bottom:12px;flex:none">This week</div><svg viewBox="0 0 300 110" width="100%" height="92" aria-hidden="true"><line x1="0" y1="10" x2="300" y2="10" stroke="#DDE4EC" stroke-width="1" stroke-dasharray="3 5"/><line x1="0" y1="40" x2="300" y2="40" stroke="#DDE4EC" stroke-width="1" stroke-dasharray="3 5"/><line x1="0" y1="70" x2="300" y2="70" stroke="#DDE4EC" stroke-width="1" stroke-dasharray="3 5"/><line x1="0" y1="100" x2="300" y2="100" stroke="#DDE4EC" stroke-width="1" stroke-dasharray="3 5"/><path d="M14 86H286" stroke="#BFD0E4" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/><circle cx="14" cy="86" r="4.2" fill="var(--card)" stroke="#9DB7D6" stroke-width="2" stroke-dasharray="2 2.4"/><circle cx="61" cy="86" r="4.2" fill="var(--card)" stroke="#9DB7D6" stroke-width="2" stroke-dasharray="2 2.4"/><circle cx="108" cy="86" r="4.2" fill="var(--card)" stroke="#9DB7D6" stroke-width="2" stroke-dasharray="2 2.4"/><circle cx="155" cy="86" r="4.2" fill="var(--card)" stroke="#9DB7D6" stroke-width="2" stroke-dasharray="2 2.4"/><circle cx="202" cy="86" r="4.2" fill="var(--card)" stroke="#9DB7D6" stroke-width="2" stroke-dasharray="2 2.4"/><circle cx="249" cy="86" r="4.2" fill="var(--card)" stroke="#9DB7D6" stroke-width="2" stroke-dasharray="2 2.4"/><circle cx="286" cy="86" r="4.2" fill="var(--card)" stroke="#9DB7D6" stroke-width="2" stroke-dasharray="2 2.4"/></svg><div style="display:flex;justify-content:space-between;margin-top:4px;font-size:11px;color:var(--sub)"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div><div class="mid" style="gap:0;padding:0 0 14px"><div style="transform:scale(.8);margin:-8px 0 -14px">' + art('blue', 'chart', 'Progress') + '</div><h3>Your trend builds here</h3><p>Complete a few reflections and your recovery health shows up as a chart.</p><button class="b" style="margin-top:12px;height:54px;font-size:16px;width:100%;max-width:260px">Start a reflection</button></div>' + tabsBot + '</div></div>') +
    cell('Past activities · none', scr('Past activities', 'sage', 'check', 'No activities yet', 'Finish an activity and it will show up here.', cta1('Start an activity'), { top: chipsTop }, true)) +
    cell('Home · registered mid-week (starts Monday)', '<div class="stage"><div class="sb"><span>9:41</span><span>●●●</span></div><div class="scr"><div class="row" style="flex-wrap:nowrap;align-items:center;gap:10px;margin:2px 0 10px"><span class="ib" style="width:42px;height:42px;flex:none;background:var(--card);box-shadow:0 0 0 1px rgba(31,42,55,.06)">' + ic('user', 20) + '</span><img src="assets/logo.webp" alt="RudraHealth.ai" style="height:26px;width:auto;display:block"><span style="margin-left:auto;font:600 16px Inter,sans-serif;color:#B8584C">Help</span></div><div class="hd"><h2>Hey, Alex</h2></div><div style="margin-top:12px;background:#fff;border-radius:26px;padding:26px 18px 24px;text-align:center;box-shadow:0 0 0 1px rgba(31,42,55,.06),0 10px 28px rgba(63,110,153,.08)"><div style="transform:scale(.85);margin:-8px 0 0">' + art('blue', 'cal', 'Home') + '</div><h3 style="font:500 25px/1.2 Fraunces,Georgia,serif;color:var(--ink);margin:14px 0 10px">You’re all set</h3><p style="margin:0 auto;max-width:250px;font-size:14px;line-height:1.6;color:var(--sub)">Your daily check-in and activity begin on Monday. Nothing to do until then.</p><div style="display:flex;justify-content:space-between;gap:2px;margin-top:26px"><span style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><small style="font-size:10px;font-weight:600;color:#3F6E99">M</small><i style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:600;background:linear-gradient(160deg,#7BA3D1,#4F83BA);color:#fff;box-shadow:0 0 0 3px #E3EDF9,0 4px 10px rgba(63,110,153,.3)">14</i></span><span style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><small style="font-size:10px;font-weight:600;color:var(--mute)">T</small><i style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:600;color:var(--mute);background:#fff;box-shadow:inset 0 0 0 1.5px #DCE2EA">15</i></span><span style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><small style="font-size:10px;font-weight:600;color:var(--mute)">W</small><i style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:600;color:var(--mute);background:#fff;box-shadow:inset 0 0 0 1.5px #DCE2EA">16</i></span><span style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><small style="font-size:10px;font-weight:600;color:var(--mute)">T</small><i style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:600;color:var(--mute);background:#fff;box-shadow:inset 0 0 0 1.5px #DCE2EA">17</i></span><span style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><small style="font-size:10px;font-weight:600;color:var(--mute)">F</small><i style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:600;color:var(--mute);background:#fff;box-shadow:inset 0 0 0 1.5px #DCE2EA">18</i></span><span style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><small style="font-size:10px;font-weight:600;color:var(--mute)">S</small><i style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:600;color:var(--mute);background:#fff;box-shadow:inset 0 0 0 1.5px #DCE2EA">19</i></span><span style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><small style="font-size:10px;font-weight:600;color:var(--mute)">S</small><i style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:600;color:var(--mute);background:#fff;box-shadow:inset 0 0 0 1.5px #DCE2EA">20</i></span></div><div style="margin-top:16px;font-size:13px;font-weight:600;color:#3F6E99">Starts Monday, Dec 14</div><div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-top:24px;padding-top:20px;border-top:1px solid #EEF1F5;font-size:13px;color:var(--sub)"><span>Reflection <b style="margin-left:3px;color:var(--ink)">+$1.00</b></span><i style="width:4px;height:4px;border-radius:50%;background:#C9D1DB"></i><span>Activity <b style="margin-left:3px;color:var(--ink)">+$2.00</b></span></div></div></div></div>') +
    '</div>' +
    '<h3 class="sub">Community & resources</h3><div class="stagegrid">' +
    cell('Community room · no posts', scr('Community Room', 'coral', 'chat', 'Be the first to post', 'Share a win, a question or a hard moment. Posts are moderated.', cta1('Write a post'), { bottom: tabsBot })) +
    cell('Meetings · none nearby', scr('Find a meeting', 'blue', 'pin', 'No meetings found nearby', 'Try online meetings, or widen your search.', cta2('Find online meetings', 'Change location'), null, true)) +
    cell('Events · none this month', scr('Events', 'sage', 'cal', 'No events this month', 'Check back soon, or browse resources in the meantime.', cta1('Browse resources'), null, true)) +
    cell('Saved · nothing saved', scr('Saved', 'lav', 'star', 'Nothing saved yet', 'Tap the bookmark on any article to keep it here.', cta1('Browse resources'), null, true)) +
    cell('Search · no results', scr('Search', 'gold', 'search', 'No results for “kratom”', 'Check the spelling or try a different word.', cta1('Clear search'), { top: searchTop }, true)) +
    cell('1:1 support · none available', scr('1:1 Support', 'coral', 'heart', 'No coaches available right now', 'You can still reach the 24/7 helplines any time.', cta2('See helplines', 'Notify me'), null, true)) + '</div>' +
    '<h3 class="sub">Profile & care</h3><div class="stagegrid">' +
    cell('Care team · not connected', scr('Care Team', 'blue', 'heart', 'Connect your care team', 'Link your clinic to sync appointments and your treatment plan.', cta2('Connect clinic', 'Skip for now'), null, true)) +
    cell('My people · none added', scr('My People', 'sage', 'heart', 'Add someone you trust', 'Call or text anyone in one tap when things get hard.', cta1('Add a person'), null, true)) +
    cell('What helps me · none picked', scr('What helps me', 'gold', 'star', 'Pick what helps you', 'Choose a few things you can turn to in a hard moment.', cta1('Choose'), null, true)) +
    cell('Medications · none added', scr('Medication', 'blue', 'pill', 'No medications added', 'Add what you take so reminders match your day.', cta1('Add medication'), null, true)) +
    cell('Appointments · none upcoming', scr('Appointments', 'lav', 'cal', 'No upcoming appointments', 'When your clinic schedules a visit, it shows here.', cta1('Message my care team'), null, true)) +
    cell('Messages · no conversation', scr('Dr. Rivera', 'coral', 'chat', 'Say hello', 'Start a conversation with your care team. They reply within a few hours.', '', { bottom: composer }, true)) + '</div>' +
    '<h3 class="sub">Notifications & location</h3><div class="stagegrid">' +
    cell('Notifications · all caught up', scr('Notifications', 'sage', 'bell', 'You’re all caught up', 'New reminders and messages will show up here.', '', null, true)) +
    cell('Notifications · turned off', scr('Notifications', 'gold', 'bell', 'Notifications are off', 'Turn them on in Settings to get your daily reminder.', cta2('Open Settings', 'Not now'), null, true)) +
    cell('Location · nothing to review', scr('Places', 'blue', 'pin', 'No places to review today', 'We’ll ask a few quick questions when you spend time somewhere new.', '', null, true)) +
    cell('Location · permission off', scr('Places', 'gold', 'pin', 'Location is off', 'Turn on location to get questions about places you visit.', cta2('Open Settings', 'Skip'), null, true)) + '</div>' +
    '<h3 class="sub">Errors & system screens</h3><div class="stagegrid">' +
    cell('No connection', scr('Home', 'gold', 'wifi', 'Can’t load right now', 'Check your connection and try again.', cta1('Try again'), { bottom: tabsBot })) +
    cell('Something went wrong', scr('Rewards', 'coral', 'warn', 'Something went wrong', 'We couldn’t load this. It isn’t your fault.', cta2('Try again', 'Contact support'), null, true)) +
    cell('Not available for your clinic', scr('Resources', 'lav', 'lock', 'Not available yet', 'This feature isn’t turned on for your clinic.', cta1('Back to Home'), null, true)) +
    cell('Maintenance', scr('Rudra', 'blue', 'gear', 'We’ll be right back', 'Rudra is getting a quick update. Try again in a few minutes.', cta1('Check again'))) +
    cell('Loading (full screen)', '<div class="stage"><div class="sb"><span>9:41</span><span>●●●</span></div><div class="scr"><div class="hd"><h2>Progress</h2></div><div class="col" style="margin-top:12px"><div class="sk" style="width:55%"></div><div class="sk" style="height:120px;border-radius:20px"></div><div class="sk" style="width:80%"></div><div class="sk" style="width:60%"></div><div class="sk" style="height:60px;border-radius:20px"></div></div></div></div>') +
    cell('Signed out', scr('Welcome back', 'blue', 'lock', 'You were signed out', 'For your privacy we sign you out after a while.', cta1('Sign in'))) + '</div>');

  var host = document.getElementById('extra');
  if (host) host.innerHTML = out.join('');
  var nav = document.getElementById('nav');
  if (nav) nav.insertAdjacentHTML('beforeend', navs.join(''));
})();
