/* BASMA — language switch: two real languages only (ar / en). */
(function () {
  var KEY = 'basma_lang';
  var AR = {
    'index.html': 'index-en.html',
    'course.html': 'course-en.html',
    'lesson.html': 'lesson-en.html',
    'checkout.html': 'checkout-en.html',
    'certificate.html': 'certificate-en.html'
  };
  var EN = {};
  for (var k in AR) EN[AR[k]] = k;

  var file = (location.pathname.split('/').pop() || 'index.html');
  if (!AR[file] && !EN[file]) file = 'index.html';
  var isEn = !!EN[file];

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function remember(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  // First visit: follow the browser language. Afterwards: follow the saved choice.
  var choice = saved();
  if (!choice) {
    var nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    choice = nav.indexOf('ar') === 0 ? 'ar' : 'en';
    if (choice !== (isEn ? 'en' : 'ar')) {
      var target = isEn ? EN[file] : AR[file];
      location.replace(target + location.search + location.hash);
      return;
    }
  }

  function wire() {
    var links = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < links.length; i++) {
      (function (a) {
        var lang = a.getAttribute('data-lang');
        var same = (lang === 'en') === isEn;
        a.setAttribute('href', (same ? file : (lang === 'en' ? AR[file] : EN[file])) + location.search + location.hash);
        if ((lang === 'en') === isEn) a.classList.add('on');
        else a.classList.remove('on');
        a.addEventListener('click', function () { remember(lang); });
      })(links[i]);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
