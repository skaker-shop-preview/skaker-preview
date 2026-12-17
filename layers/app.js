/* سكاكر — ديمو الطبقات. JS صغير: بيحدّث متغير واحد لكل قسم + ترتيب كروت الرف. */
(function () {
  var hero = document.getElementById('hero');
  var boxEl = document.querySelector('.box3d__inner');
  var lidEl = boxEl ? boxEl.querySelector('.boxlid') : null;
  var wraps = boxEl ? Array.prototype.slice.call(boxEl.querySelectorAll('.prodwrap')) : [];
  var imgs = wraps.map(function (w) { return w.querySelector('.prod'); });
  var shs = wraps.map(function (w) { return w.querySelector('.sh'); });
  var boxW = boxEl ? boxEl.clientWidth : 340;
  var PERSP = 1100;
  var PERSP = 1100;
  var PERSP = 1100;
  var PROD = [
    { t0: 0.14, td: 0.34, tx: -0.508, ty: -0.574, dz: 300, rz: -17, sc: 1.06, mtx: 0.13, mty: -0.67, mdz: 240, mrz: -14 },
    { t0: 0.24, td: 0.34, tx: -0.174, ty: -0.459, dz: 150, rz: 13, sc: 1.03, mtx: 0.245, mty: -0.805, mdz: 130, mrz: 11 },
    { t0: 0.34, td: 0.34, tx: 0.266, ty: -0.807, dz: 360, rz: -9, sc: 1.08, mtx: 0.47, mty: -1.04, mdz: 280, mrz: -7 },
    { t0: 0.44, td: 0.34, tx: 0.869, ty: -0.328, dz: -170, rz: 15, sc: 0.94, mtx: 0.865, mty: -0.65, mdz: -140, mrz: 13 },
    { t0: 0.54, td: 0.34, tx: 1.264, ty: -0.320, dz: 90, rz: -13, sc: 1.02, mtx: 1.028, mty: -0.45, mdz: 80, mrz: -11 }
  ];


  var REST = [[0.155,0.05],[0.315,0.09],[0.475,0.03],[0.635,0.07],[0.805,0.04]];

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

    // بوكس 3D: الغطا يتفك ويبعد، والمنتجات الخمسة تطلع واحدة واحدة
    var ft = clamp01((hp - 0.02) / 0.30);
    if (lidEl) {
      lidEl.style.transform = 'translateZ(' + (-30 - 95 * ft).toFixed(1) + 'px)' +
        ' rotateX(' + (4 * ft).toFixed(2) + 'deg) rotateZ(' + (0.6 * ft).toFixed(2) + 'deg)';
      lidEl.style.opacity = (1 - 0.18 * ft).toFixed(2);
    }
    var mob = vw < 720;
    for (var k = 0; k < wraps.length; k++) {
      var P = PROD[k];
      var raw = clamp01((hp - P.t0) / P.td);
      var e = ease(raw);
      var dzv = mob ? P.mdz : P.dz;
      var tX = (mob ? P.mtx : P.tx) * boxW;
      var tY = (mob ? P.mty : P.ty) * boxW;
      var comp = (PERSP - dzv) / PERSP;
      var dxv = (tX - REST[k][0] * boxW) * comp;
      var dyv = (tY - REST[k][1] * boxW) * comp;
      var rzv = mob ? P.mrz : P.rz;
      var tz = 8 + (dzv - 8) * e;
      wraps[k].style.transform =
        'translate3d(' + (dxv * e).toFixed(1) + 'px,' + (dyv * e).toFixed(1) + 'px,' + tz.toFixed(1) + 'px)' +
        ' rotate(' + (rzv * e).toFixed(1) + 'deg) scale(' + (1 + (P.sc - 1) * e).toFixed(3) + ')';
      wraps[k].style.zIndex = String(10 + k);
      var br = 0.90 + 0.10 * e;
      imgs[k].style.filter = 'brightness(' + br.toFixed(3) + ') drop-shadow(0 18px 26px rgba(0,0,0,.55))';
      var shp = clamp01((raw - 0.02) / 0.45);
      shs[k].style.opacity = (shp * (1 - 0.35 * e)).toFixed(2);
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
