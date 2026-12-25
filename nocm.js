/* "Mobile No CM" preview (index.html?nocm): the same app with no rewards or money anywhere.
   Does nothing without ?nocm, so Mobile, Tablet and Components stay as they are. */
'use strict';
(function () {
  if (!new URLSearchParams(location.search).has('nocm')) return;
  const root = document.documentElement, sw = document.getElementById('devsw');

  /* switcher: highlight this option; Mobile / Tablet lead back to the normal app */
  root.setAttribute('data-device', 'mobile'); dispatchEvent(new Event('resize'));
  root.setAttribute('data-nocm', '');
  sw.querySelectorAll('button').forEach(b => b.classList.remove('on'));
  sw.querySelector('.nocm-link').classList.add('on');
  sw.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    e.stopImmediatePropagation();
    try { localStorage.setItem('rudra_device', b.dataset.dev); } catch (err) {}
    const u = new URL(location.href); u.searchParams.delete('nocm'); location.href = u.href;
  }, true);

  const MONEY = /\$\s?\d|reward|wallet|bonus|\bearn/i;

  /* Chat takes the Rewards tab's place, and nothing can open the Rewards page */
  const BUB = 'M4 6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-3.5 3v-3H6a2 2 0 0 1-2-2z', BUB2 = 'M19 9a2 2 0 0 1 1.5 2v5a2 2 0 0 1-2 2H18v2.5L15 18h-4';
  const nav = renderNav; renderNav = function () {
    nav.apply(this, arguments);
    const bar = document.getElementById('nav'), on = tab === 'messages';
    bar.querySelector('[data-v="wallet"]')?.remove();
    bar.insertAdjacentHTML('beforeend', `<button data-act="tab" data-v="messages" class="${on ? 'on' : ''}" aria-label="Chat"${on ? ' aria-current="page"' : ''}><i class="nav-ic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${BUB}"${on ? ' fill="currentColor"' : ''}/><path d="${BUB2}"/></svg></i><span>Chat</span></button>`);
  };
  const goTo = go; go = function (t) {
    goTo.call(this, t === 'wallet' ? 'home' : t);
    if (t === 'messages') document.getElementById('nav').hidden = false;
  };

  /* onboarding: drop the "Earn real rewards" slide and the money line on the first one */
  ONB[0].p = 'Answer a few simple questions, there are no wrong answers.';
  ONB.splice(ONB.findIndex(o => o.i === 'coin'), 1);

  recapScreen = next => next();   // last week's earnings recap

  const say = toast; toast = msg => say(MONEY.test(msg) ? 'Nice work' : msg);

  /* end of a check-in: a plain "done" screen in place of the earnings screen */
  const finish = finishCheckinReward;
  finishCheckinReward = function () {
    finish.apply(this, arguments);
    const s = document.querySelector('.reward-screen'); if (!s) return;
    const next = s.querySelector('.next-trig').outerHTML;
    s.innerHTML = `<span class="nocm-tick">${ic('check', 34, 2.8)}</span><h2>Nice work</h2><p class="muted">Today’s check-in is complete.</p>${next}
      <div style="flex:1;min-height:14px"></div><button class="btn" data-act="ci-end">Back to today</button>`;
  };

  /* money shown inside other screens */
  const DROP = '.ns-earn,.wm-earn,.rw-panel,.rr-earn,.trig-earn,.rd-prog .lbl b,.fx-tiles,.fx-bonus';
  const REWORD = [
    [/Finish & collect reward/, 'Finish'], [/Done · collect reward/, 'Done'], [/ · collect \+\$[\d.]+/, ''],
    [/ and you’ll miss out on today’s reward/, ''], [/Go to Rewards/, 'Back to Home'],
    [/already earned today’s reward - /, 'finished today’s check-in - ']
  ];
  function clean(el) {
    el.querySelectorAll(DROP).forEach(x => x.remove());
    el.querySelectorAll('.hl-q, .ap-feat').forEach(x => { if (MONEY.test(x.textContent)) x.remove(); });
    el.querySelectorAll('.fpr-sheet p').forEach(p => { if (MONEY.test(p.textContent)) p.innerHTML = p.innerHTML.replace(/, to earn <b>[^<]*<\/b>/, ''); });
    el.querySelectorAll('.trend > div:last-child').forEach(x => { if (/\$|Unlocked/.test(x.textContent)) x.remove(); });
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) REWORD.forEach(([a, b]) => { if (a.test(n.data)) n.data = n.data.replace(a, b); });
  }
  const phone = document.getElementById('phone');
  const watch = new MutationObserver(() => { watch.disconnect(); clean(phone); start(); });
  const start = () => watch.observe(phone, { childList: true, subtree: true, characterData: true });
  clean(phone); start();
})();
