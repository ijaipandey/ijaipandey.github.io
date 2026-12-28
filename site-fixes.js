(function () {
  function burger() { return document.querySelector('.pf-burger'); }
  function menu() { return document.getElementById('pf-menu'); }
  function isOpen() {
    var b = burger();
    return !!b && b.getAttribute('aria-expanded') === 'true';
  }
  function close() {
    if (!isOpen()) return;
    var b = burger();
    if (b) b.click();
  }
  document.addEventListener('pointerdown', function (e) {
    if (!isOpen()) return;
    var m = menu(), b = burger(), t = e.target;
    if (m && m.contains(t)) return;
    if (b && b.contains(t)) return;
    close();
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' && e.key !== 'Esc') return;
    if (!isOpen()) return;
    close();
    var b = burger();
    if (b) b.focus();
  }, true);
})();
