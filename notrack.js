/* "Don't count me" switch for Google Analytics. Must load before the gtag snippet.
   Visit any page with ?notrack=1 to stop counting this browser, ?notrack=0 to undo. */
(function () {
  var KEY = 'spb-notrack';
  var choice = new URLSearchParams(window.location.search).get('notrack');
  var off = choice === '1';
  var saved = true;

  try {
    if (choice === '1') localStorage.setItem(KEY, '1');
    if (choice === '0') localStorage.removeItem(KEY);
    off = localStorage.getItem(KEY) === '1';
  } catch (e) {
    saved = false; // storage blocked: the switch only covers this page view
  }

  if (off) window['ga-disable-G-KSQ064FQ5T'] = true;

  if (choice !== '1' && choice !== '0') return;
  document.addEventListener('DOMContentLoaded', function () {
    var note = document.createElement('div');
    note.setAttribute('role', 'status');
    note.textContent = !off ? 'Analytics is on for this browser.'
      : saved ? 'Analytics is off for this browser.'
      : 'Analytics is off for this page only: this browser blocks storage.';
    note.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;' +
      'width:max-content;max-width:90vw;box-sizing:border-box;padding:12px 18px;border-radius:12px;' +
      'background:#0b1f33;color:#fff;font:600 15px/1.4 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)';
    document.body.appendChild(note);
    setTimeout(function () { note.remove(); }, 6000);
  });
})();
