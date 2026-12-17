/* سكاكر — ديمو الطبقات. JS صغير: بيحدّث متغير واحد لكل قسم + ترتيب كروت الرف. */
(function () {
  var hero = document.getElementById('hero');
  var shelf = document.getElementById('shelf');
  var track = shelf.querySelector('.track');
  var stage = shelf.querySelector('.shelf__stage');
  var cards = Array.prototype.slice.call(track.querySelectorAll('.card'));
  var levelEl = shelf.querySelector('.shelf__level');
  var numEl = shelf.querySelector('.shelf__levelnum');
  var LEVELS = ['خفيف', 'متوسط', 'حار', 'حار جداً', 'أقصى حرارة'];

  var shift = 0, baseLeft = 0, vw = 0, vh = 0;

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  var chromeEl = document.querySelector('.chrome');
  function setChrome() {
    if (chromeEl) document.documentElement.style.setProperty('--chrome', chromeEl.offsetHeight + 'px');
  }

  function measure() {
    setChrome();
    vw = window.innerWidth;
    vh = window.innerHeight;
    var cs = getComputedStyle(track);
    var padLeft = parseFloat(cs.paddingLeft) || 0;
    baseLeft = stage.getBoundingClientRect().left + padLeft;
    var last = cards[cards.length - 1];
    shift = Math.max(0, -last.offsetLeft);
  }

  function frame() {
    // هيرو: تقدّم 0 → 1 خلال طول القسم
    var hRect = hero.getBoundingClientRect();
    var hLen = hero.offsetHeight - vh;
    var hp = hLen > 0 ? clamp01(-hRect.top / hLen) : 0;
    hero.style.setProperty('--p', hp.toFixed(4));

    // رف الحرارة
    var sRect = shelf.getBoundingClientRect();
    var sLen = shelf.offsetHeight - vh;
    var sp = sLen > 0 ? clamp01(-sRect.top / sLen) : 0;
    shelf.style.setProperty('--heat', sp.toFixed(4));
    track.style.transform = 'translate3d(' + (shift * sp).toFixed(2) + 'px,0,0)';

    // كل كارت داخل من العمق حسب بعده عن نص الشاشة
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var cx = baseLeft + c.offsetLeft + c.offsetWidth / 2 + shift * sp;
      var dx = (cx - vw / 2) / (vw * 0.62);
      var d = clamp01(Math.abs(dx));
      var dir = dx > 0 ? -1 : 1;
      c.style.transform =
        'translate3d(0,' + (d * 44).toFixed(1) + 'px,' + (-d * 460).toFixed(0) + 'px)' +
        ' rotateY(' + (dir * d * 15).toFixed(1) + 'deg)';
      c.style.opacity = (1 - d * 0.62).toFixed(3);
      c.style.zIndex = String(120 - Math.round(d * 100));
    }

    var idx = Math.min(LEVELS.length - 1, Math.floor(sp * LEVELS.length));
    if (levelEl.dataset.i !== String(idx)) {
      levelEl.dataset.i = String(idx);
      levelEl.textContent = LEVELS[idx];
      numEl.textContent = '0' + (idx + 1) + ' / 05';
    }
  }

  var ticking = false;
  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () { frame(); ticking = false; });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); frame(); });
  window.addEventListener('load', function () { measure(); frame(); });
  measure();
  frame();
})();
