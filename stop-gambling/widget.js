(function () {
  'use strict';

  // Determine correct base path for /stop-gambling/ links
  // Works regardless of depth (root or subdirectory pages)
  function getBase() {
    var path = window.location.pathname;
    var depth = (path.match(/\//g) || []).length - 1;
    if (depth <= 0) return '/stop-gambling/';
    var prefix = '';
    for (var i = 0; i < depth; i++) prefix += '../';
    return prefix + 'stop-gambling/';
  }

  var base = getBase();

  // --- Floating Action Button ---
  var fab = document.createElement('a');
  fab.href = base;
  fab.className = 'sg-fab';
  fab.setAttribute('aria-label', 'Stop Gambling — Get Help');
  fab.title = 'Stop Gambling — Get Help';
  fab.innerHTML = '<span class="sg-fab__icon">🛑</span><span class="sg-fab__label">STOP</span>';
  document.body.appendChild(fab);

  // --- Footer Warning Banner ---
  var dismissed = sessionStorage.getItem('sg-banner-dismissed');
  if (!dismissed) {
    var banner = document.createElement('div');
    banner.className = 'sg-banner';
    banner.setAttribute('role', 'complementary');
    banner.setAttribute('aria-label', 'Responsible gambling notice');
    banner.innerHTML =
      '<span class="sg-banner__text">Gambling can be addictive. Play responsibly.</span>' +
      '<div class="sg-banner__actions">' +
        '<a href="' + base + '" class="sg-banner__btn">Get Help</a>' +
        '<button class="sg-banner__close" aria-label="Dismiss">&times;</button>' +
      '</div>';

    document.body.appendChild(banner);
    document.body.classList.add('sg-banner-visible');

    banner.querySelector('.sg-banner__close').addEventListener('click', function () {
      banner.classList.add('sg-banner--hidden');
      document.body.classList.remove('sg-banner-visible');
      sessionStorage.setItem('sg-banner-dismissed', '1');
    });
  }
})();
