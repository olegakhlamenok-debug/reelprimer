(function() {
  'use strict';
  var isLoginPage = (window.location.pathname || '').indexOf('login.html') !== -1;
  var base = typeof AUTH_BASE !== 'undefined' ? AUTH_BASE : '';

  if (isLoginPage) {
    if (sessionStorage.getItem('reelprimer_user')) {
      window.location.replace('index.html');
    }
    return;
  }

  if (!sessionStorage.getItem('reelprimer_user')) {
    window.location.replace(base + 'login.html');
    return;
  }

  function updateHeader() {
    var actions = document.querySelector('.header-actions');
    if (!actions) return;
    var logoutUrl = base + 'login.html';
    actions.innerHTML = '<a href="#" id="auth-logout" class="btn btn-ghost btn-sm">Log out</a>';
    var logoutEl = document.getElementById('auth-logout');
    if (logoutEl) {
      logoutEl.addEventListener('click', function(e) {
        e.preventDefault();
        sessionStorage.removeItem('reelprimer_user');
        window.location.href = logoutUrl;
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateHeader);
  } else {
    updateHeader();
  }
})();
