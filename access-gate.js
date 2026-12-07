/* Portal navigation gate only; destination sites must enforce their own access control. */
(function () {
  'use strict';
  const paths = new Set(['2026gumsa-r','grade5-compass','daep-compass','gyeongil-admissions-compass']);
  function protectedUrl(value) {
    try {
      const u = new URL(value, location.href);
      return u.hostname.toLowerCase() === 'mathlhk15-glitch.github.io' && paths.has(u.pathname.split('/')[1].toLowerCase());
    } catch (_) { return false; }
  }
  window.wsAuthorize = function (url) {
    if (!protectedUrl(url)) return true;
    const answer = window.prompt('비밀번호를 입력하세요.');
    if (answer === null) return false;
    if (answer === '9431') return true;
    window.alert('비밀번호가 일치하지 않습니다.');
    return false;
  };
  function intercept(e) {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || !protectedUrl(a.href)) return;
    if (!window.wsAuthorize(a.href)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }
  document.addEventListener('click', intercept, true);
  document.addEventListener('auxclick', intercept, true);
})();
