/* Prototype start: skip sign-up and the first reflection, so the app opens straight on Home */
(function () {
  try {
    if (!S.onboarded) { S.onboarded = true; S.name = S.name || 'John'; }
    if (!S.history || !S.history.length) S.history = [{ date: today(), overall: 57, vals: { meds: 7, cravings: 5, risk: 5, stress: 5, emotions: 5, body: 5, drive: 4 }, raw: {} }];
    if (S.lastCheckin !== today()) S.lastCheckin = today();
    S.firstMonday = null; save();
  } catch (e) { }
})();
/* belt and braces: these actions can never send the user back to sign-up */
window.addEventListener('DOMContentLoaded', function () { try { ['me-logout', 'me-reset', 'me-replay', 'lo-yes'].forEach(function (k) { ACT[k] = function () { }; }); } catch (e) { } });
