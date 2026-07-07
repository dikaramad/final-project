(function () {
  var STORAGE_KEY = 'trailrunid-theme';

  function applyStoredTheme() {
    try {
      var pref = window.__trTheme || null;
      if (pref === 'dark') document.body.classList.add('dark-mode');
    } catch (e) {}
  }

  window.toggleTheme = function () {
    document.body.classList.toggle('dark-mode');
    window.__trTheme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    var btn = document.getElementById('themeToggleBtn');
    if (btn) btn.textContent = window.__trTheme === 'dark' ? '☀ Light Mode' : '🌙 Dark Mode';
  };

  document.addEventListener('DOMContentLoaded', applyStoredTheme);
})();
