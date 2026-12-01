(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  window.addEventListener('pageshow', function (e) { if (e.persisted) { root.classList.remove('pg-leave', 'pg-cover'); } });
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('a, button, .tab, [role=tab]');
    if (!t) return;
    if (!reduce && t.matches('.btn, .tab, [role=tab]')) {
      var r = t.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
      if (!t.classList.contains('rp-host')) {
        var pos = getComputedStyle(t).position;
        if (pos === 'static') t.style.position = 'relative';
        t.classList.add('rp-host');
      }
      var s = document.createElement('span'); s.className = 'rp';
      s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
      t.appendChild(s); setTimeout(function () { s.remove(); }, 650);
    }
    // fade out before opening another page
    if (t.tagName === 'A' && !reduce && !e.defaultPrevented && e.button === 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey && !t.target) {
      var u; try { u = new URL(t.href, location.href); } catch (_) { return; }
      if (!('PageRevealEvent' in window) && u.origin === location.origin && u.pathname !== location.pathname && !t.hasAttribute('download')) {
        e.preventDefault();
        root.classList.add('pg-leave');
        setTimeout(function () { location.href = u.href; }, 250);
      }
    }
  });
})();
(function () {
  var bar = document.createElement('div'); bar.className = 'sp-bar'; bar.setAttribute('aria-hidden', 'true');
  var up = document.createElement('button'); up.className = 'to-top'; up.type = 'button'; up.setAttribute('aria-label', 'Back to top');
  up.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(bar); document.body.appendChild(up);
  var hdr = document.querySelector('header.top'), tick = false;
  function upd() {
    var h = document.documentElement, max = h.scrollHeight - innerHeight, y = window.scrollY;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (hdr) hdr.classList.toggle('scrolled', y > 10);
    up.classList.toggle('show', y > 500); tick = false;
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  up.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  upd();
})();
(function () {
  var a = document.createElement('a');
  a.className = 'wa-float'; a.target = '_blank'; a.rel = 'noopener';
  a.href = 'https://wa.me/917057727090?text=' + encodeURIComponent('Hello HYPERTECH ENGINEERING, I would like to know more about your services.');
  a.setAttribute('aria-label', 'Chat on WhatsApp');
  a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a8.6 8.6 0 1 1-4.2 16.1L3.4 20.6l1.4-4.3A8.6 8.6 0 0 1 12 3.2z"/></svg>';
  document.body.appendChild(a);
  var tick = false;
  function upd() { a.classList.toggle('show', window.scrollY > 80); tick = false; }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();
})();
