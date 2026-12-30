(function () {
  var root = document.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stages = [].slice.call(document.querySelectorAll('[data-stage]'));
  var links = [].slice.call(document.querySelectorAll('.bar nav a'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var queued = false;
  if (!calm) root.classList.add('js');

  function update() {
    queued = false;
    if (!calm) stages.forEach(function (s) {
      var r = s.getBoundingClientRect();
      var room = r.height - s.firstElementChild.offsetHeight;
      var p = Math.min(1, Math.max(0, (64 - r.top) / room));
      s.style.setProperty('--p', p.toFixed(4));
      var steps = s.querySelectorAll('.steps li');
      var at = Math.min(steps.length - 1, Math.floor(p * steps.length));
      steps.forEach(function (li, i) { li.classList.toggle('on', i <= at); });
    });
    var current = -1;
    targets.forEach(function (t, i) { if (t.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === current); });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();

  var picks = [].slice.call(document.querySelectorAll('[data-poster]'));
  picks.forEach(function (b) {
    b.addEventListener('click', function () {
      picks.forEach(function (o) {
        o.setAttribute('aria-pressed', o === b);
        document.getElementById('p-' + o.dataset.poster).hidden = o !== b;
      });
    });
  });
})();
