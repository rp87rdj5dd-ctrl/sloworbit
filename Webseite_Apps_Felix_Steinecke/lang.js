// Sprachumschaltung Deutsch/Englisch. Reihenfolge: ?lang=, #en (alte Links), Browsersprache.
(() => {
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang') || (location.hash === '#en' ? 'en' : '') ||
             ((navigator.language || 'de').toLowerCase().startsWith('de') ? 'de' : 'en');
  lang = lang.toLowerCase().startsWith('de') ? 'de' : 'en';
  function show(code, write) {
    document.documentElement.lang = code;
    document.querySelectorAll('[data-lang]').forEach(el => { el.hidden = el.dataset.lang !== code; });
    document.querySelectorAll('.langswitch button').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === code));
    const t = document.querySelector(`meta[name="title-${code}"]`);
    if (t) document.title = t.content;
    if (write) { const u = new URL(location.href); u.searchParams.set('lang', code); u.hash = ''; history.replaceState(null, '', u); }
  }
  document.querySelectorAll('.langswitch button').forEach(b => b.addEventListener('click', () => show(b.dataset.set, true)));
  show(lang, false);
})();
