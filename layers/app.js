/* سكاكر — ديمو الطبقات. JS صغير: بيحدّث متغير واحد لكل قسم + ترتيب كروت الرف. */
(function () {
  var hero = document.getElementById('hero');
  var boxEl = document.querySelector('.box3d__inner');
  var flapEl = boxEl ? boxEl.querySelector('.flap') : null;
  var prods = boxEl ? Array.prototype.slice.call(boxEl.querySelectorAll('.prod')) : [];
  var boxW = boxEl ? boxEl.clientWidth : 340;
  var PROD = [
    { t0: 0.24, td: 0.30, dx: -20, dy: -35, mdx: 1, mdy: -74, dz: 340, rz: -19, bx: -4, by: 6,  br: -7, bz: 10 },
    { t0: 0.34, td: 0.30, dx: -30, dy: -23, mdx: -13, mdy: -41, dz: 200, rz: 13, bx: 2,  by: -4, br: 9,  bz: 8 },
    { t0: 0.44, td: 0.30, dx: -18, dy: -39, mdx: -6, mdy: -81, dz: 380, rz: -11, bx: 0, by: 2,  br: -4, bz: 14 },
    { t0: 0.54, td: 0.30, dx: 36, dy: -53, mdx: 31, mdy: -84, dz: -170, rz: 16, bx: 0, by: 8,  br: 11, bz: 6 },
    { t0: 0.64, td: 0.30, dx: 26, dy: -34, mdx: 34, mdy: -53, dz: 120, rz: -7, bx: 0, by: -6, br: -9, bz: 12 }
  ];
  function ease(x) { return 1 - Math.pow(1 - x, 3); }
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
    if (boxEl) boxW = boxEl.clientWidth;
  }

  function frame() {
    // هيرو: تقدّم 0 → 1 خلال طول القسم
    var hRect = hero.getBoundingClientRect();
    var hLen = hero.offsetHeight - vh;
    var hp = hLen > 0 ? clamp01(-hRect.top / hLen) : 0;
    hero.style.setProperty('--p', hp.toFixed(4));

    // بوكس 3D: الغطا يفتح ويبعد، والمنتجات تطلع واحدة واحدة
    var ft = clamp01((hp - 0.04) / 0.34);
    if (flapEl) {
      flapEl.style.transform = 'translateZ(' + (-90 * ft).toFixed(1) + 'px) rotateX(' + (-6 - 88 * ft).toFixed(1) + 'deg) rotateZ(' + (7 * ft).toFixed(1) + 'deg)';
      flapEl.style.opacity = String(1 - Math.max(0, (ft - 0.7) / 0.3));
    }
    for (var k = 0; k < prods.length; k++) {
      var P = PROD[k];
      var e = ease(clamp01((hp - P.t0) / P.td));
      var mx = (vw < 720 && P.mdx !== undefined) ? P.mdx : P.dx;
      var my = (vw < 720 && P.mdy !== undefined) ? P.mdy : P.dy;
      var dx = mx * boxW / 100, dy = my * boxW / 100;
      prods[k].style.transform =
        'translate3d(' + (P.bx + dx * e).toFixed(1) + 'px,' + (P.by + dy * e).toFixed(1) + 'px,' + (P.bz + (P.dz - P.bz) * e).toFixed(1) + 'px)' +
        ' rotate(' + (P.br + P.rz * e).toFixed(1) + 'deg) scale(' + (1 + 0.06 * e).toFixed(3) + ')';
    }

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
