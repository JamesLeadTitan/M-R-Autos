/* M&R Autos - Christmas banner and snowflakes (Dec 2026).
   Turns itself off at 8.30am on Monday 4 January 2027 (UK time).
   To remove early: delete this file and the xmas.js script tag on each page. */
(function () {
  var END = new Date('2027-01-04T08:30:00Z'); // UK is on GMT in January
  if (new Date() >= END) return;

  /* ---------- styles ---------- */
  var css = '' +
    '.xmas-bar{position:relative;z-index:61;background:#A8101A;color:#fff;font-family:var(--font-body,"Barlow",sans-serif);' +
    'background-image:linear-gradient(90deg,#8E0D16 0%,#B8131E 50%,#8E0D16 100%);border-bottom:3px solid #FD6701}' +
    '.xmas-bar__inner{max-width:1200px;margin:0 auto;padding:10px 52px 10px 16px;display:flex;align-items:center;justify-content:center;gap:12px;text-align:center}' +
    '.xmas-bar__text{font-size:16px;line-height:1.45;margin:0}' +
    '.xmas-bar__text strong{font-family:var(--font-display,"Barlow Condensed",sans-serif);font-size:19px;letter-spacing:.04em;text-transform:uppercase;display:block}' +
    '.xmas-bar__flake{flex:0 0 auto;width:26px;height:26px;opacity:.9}' +
    '.xmas-bar__close{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:44px;height:44px;border:0;background:transparent;color:#fff;font-size:26px;line-height:1;cursor:pointer;opacity:.85}' +
    '.xmas-bar__short{display:none}' +
    '.xmas-bar__close:hover,.xmas-bar__close:focus{opacity:1}' +
    '@media (max-width:600px){.xmas-bar__long{display:none}.xmas-bar__short{display:block}.xmas-bar__flake{display:none}.xmas-bar__inner{padding:10px 48px 10px 14px}.xmas-bar__text strong{font-size:18px}}' +
    '.xmas-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:55}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- banner ---------- */
  var flake = '<svg class="xmas-bar__flake" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round">' +
    '<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/>' +
    '<path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2M4.1 10.6l3.1.9-.6-3.2M19.9 13.4l-3.1-.9.6 3.2M4.1 13.4l3.1-.9-.6 3.2M19.9 10.6l-3.1.9.6-3.2"/></svg>';

  var closed = false;
  try { closed = sessionStorage.getItem('xmasBarClosed') === '1'; } catch (e) {}

  if (!closed) {
    var bar = document.createElement('div');
    bar.className = 'xmas-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Christmas opening times');
    bar.innerHTML = '<div class="xmas-bar__inner">' + flake +
      '<p class="xmas-bar__text xmas-bar__long"><strong>Merry Christmas from M&amp;R Autos</strong>' +
      'We close for Christmas on Wednesday 23rd December. We open again at 8.30am on Monday 4th January. ' +
      'Thank you for all your support this year. Happy New Year!</p>' +
      '<p class="xmas-bar__text xmas-bar__short"><strong>Merry Christmas!</strong>' +
      'We close on Wed 23rd Dec. We open again at 8.30am on Mon 4th Jan. Thank you for your support!</p>' + flake +
      '</div><button class="xmas-bar__close" type="button" aria-label="Close this message">&times;</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    bar.querySelector('.xmas-bar__close').addEventListener('click', function () {
      bar.parentNode.removeChild(bar);
      try { sessionStorage.setItem('xmasBarClosed', '1'); } catch (e) {}
    });
  }

  /* ---------- snowflakes ---------- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var cv = document.createElement('canvas');
  cv.className = 'xmas-snow';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d');
  if (!ctx) return;

  var W, H, dpr, flakes = [];
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function make(top) {
    var r = 3 + Math.random() * 6;
    return {
      x: Math.random() * W,
      y: top ? -20 - Math.random() * H : Math.random() * H,
      r: r,
      vy: 0.35 + r * 0.09 + Math.random() * 0.3,
      sway: 0.4 + Math.random() * 0.8,
      ph: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.01,
      a: 0.75 + Math.random() * 0.25
    };
  }
  function count() { return W < 600 ? 22 : 45; }
  size();
  for (var i = 0; i < count(); i++) flakes.push(make(false));
  window.addEventListener('resize', function () {
    size();
    var n = count();
    while (flakes.length < n) flakes.push(make(true));
    if (flakes.length > n) flakes.length = n;
  });

  function drawFlake(f) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    ctx.globalAlpha = f.a;
    ctx.beginPath();
    for (var k = 0; k < 6; k++) {
      var ang = k * Math.PI / 3, cx = Math.cos(ang), sy = Math.sin(ang);
      ctx.moveTo(0, 0);
      ctx.lineTo(cx * f.r, sy * f.r);
      var bx = cx * f.r * 0.55, by = sy * f.r * 0.55, b = f.r * 0.32;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(ang + 0.7) * b, by + Math.sin(ang + 0.7) * b);
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(ang - 0.7) * b, by + Math.sin(ang - 0.7) * b);
    }
    ctx.stroke();
    ctx.restore();
  }

  var t = 0;
  function tick() {
    t += 0.016;
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#ffffff';
    ctx.shadowColor = 'rgba(40,70,110,0.55)'; // keeps white flakes visible on white sections
    ctx.shadowBlur = 2;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy;
      f.x += Math.sin(t * f.sway + f.ph) * 0.35;
      f.rot += f.vr;
      if (f.y > H + 15) { flakes[i] = make(true); flakes[i].y = -15; }
      drawFlake(f);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
