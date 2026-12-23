// Airpark brand upgrade — presentation behaviour
(function () {
  var deck = document.querySelector('.deck');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var dots = document.querySelector('.dots');
  var counter = document.querySelector('.counter');
  var bar = document.querySelector('.progress span');
  var current = 0;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  slides.forEach(function (s, i) {
    var b = document.createElement('button');
    b.setAttribute('aria-label', 'Go to slide ' + (i + 1) + ': ' + (s.getAttribute('data-title') || ''));
    b.title = s.getAttribute('data-title') || '';
    b.addEventListener('click', function () { go(i); });
    dots.appendChild(b);
  });
  var dotEls = dots.querySelectorAll('button');

  function setActive(i) {
    current = i;
    slides.forEach(function (s, k) { if (k === i) s.classList.add('is-on'); });
    dotEls.forEach(function (d, k) { d.classList.toggle('on', k === i); });
    document.body.classList.toggle('on-light', slides[i].classList.contains('light'));
    counter.textContent = pad(i + 1) + ' / ' + pad(slides.length);
    bar.style.width = ((i + 1) / slides.length * 100) + '%';
    if (history.replaceState) history.replaceState(null, '', '#' + (slides[i].id || ''));
  }
  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides[i].scrollIntoView({ behavior: 'smooth' });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && e.intersectionRatio > 0.55) setActive(slides.indexOf(e.target));
    });
  }, { root: deck, threshold: [0.55] });
  slides.forEach(function (s) { io.observe(s); });

  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input, textarea, .viewport')) return;
    if (['ArrowDown', 'PageDown', ' ', 'ArrowRight'].indexOf(e.key) > -1) { e.preventDefault(); go(current + 1); }
    if (['ArrowUp', 'PageUp', 'ArrowLeft'].indexOf(e.key) > -1) { e.preventDefault(); go(current - 1); }
    if (e.key === 'Home') { e.preventDefault(); go(0); }
    if (e.key === 'End') { e.preventDefault(); go(slides.length - 1); }
  });
  document.querySelector('[data-prev]').addEventListener('click', function () { go(current - 1); });
  document.querySelector('[data-next]').addEventListener('click', function () { go(current + 1); });
  document.querySelectorAll('[data-goto]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = document.getElementById(b.getAttribute('data-goto'));
      if (t) go(slides.indexOf(t));
    });
  });

  // Start on the slide in the address bar, if any
  if (location.hash) {
    var start = document.getElementById(location.hash.slice(1));
    if (start) setTimeout(function () { start.scrollIntoView(); }, 50);
  }
  setActive(0);

  // Intro video: sound toggle
  var vid = document.getElementById('intro-video');
  var soundBtn = document.querySelector('.sound');
  if (vid && soundBtn) {
    soundBtn.addEventListener('click', function () {
      vid.muted = !vid.muted;
      if (!vid.muted) { vid.currentTime = 0; vid.play(); }
      soundBtn.querySelector('span').textContent = vid.muted ? 'Sound on' : 'Sound off';
    });
  }

  // Flyer and door hanger viewers: tabs pick the piece, view buttons pick mockup / front / back
  document.querySelectorAll('[data-showcase]').forEach(function (box) {
    var viewer = box.querySelector('.viewer');
    var why = box.querySelector('.why');
    var state = { item: box.getAttribute('data-start'), view: 'mock' };
    function render() {
      viewer.classList.toggle('mock', state.view === 'mock');
      viewer.classList.toggle('flat', state.view !== 'mock');
      viewer.querySelectorAll('img').forEach(function (img) {
        img.classList.toggle('on', img.getAttribute('data-item') === state.item && img.getAttribute('data-view') === state.view);
      });
      if (why) why.querySelectorAll('[data-item]').forEach(function (w) { w.hidden = w.getAttribute('data-item') !== state.item; });
      box.querySelectorAll('.tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-item') === state.item); });
      box.querySelectorAll('.views button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-view') === state.view); });
    }
    box.querySelectorAll('.tabs button').forEach(function (b) {
      b.addEventListener('click', function () { state.item = b.getAttribute('data-item'); render(); });
    });
    box.querySelectorAll('.views button').forEach(function (b) {
      b.addEventListener('click', function () { state.view = b.getAttribute('data-view'); render(); });
    });
    render();
  });

  // Audience tiles jump to the flyer showcase with that flyer picked
  document.querySelectorAll('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = document.querySelector('#flyers [data-showcase]');
      var tab = box.querySelector('.tabs button[data-item="' + b.getAttribute('data-pick') + '"]');
      if (tab) tab.click();
      go(slides.indexOf(document.getElementById('flyers')));
    });
  });

  // Business cards: style buttons pick the card set, people buttons pick whose card, click flips
  var card = document.querySelector('.card3d');
  var setsEl = document.getElementById('card-sets');
  if (card && setsEl) {
    var sets = JSON.parse(setsEl.textContent);
    var cs = { style: 'concrete', person: 'dave' };
    var wrap = card.closest('.card-wrap');
    var frontImg = card.querySelector('.front img'), backImg = card.querySelector('.back img');
    var mock = document.querySelector('[data-card-mockup] img');
    var setImg = function (img, d) { if (img.getAttribute('src') !== d.src) img.src = d.src; img.alt = d.alt; };
    var renderCard = function () {
      var set = sets[cs.style];
      wrap.classList.toggle('tall', !!set.tall);
      var person = set.people[cs.person];
      if (set.personSide === 'front') { setImg(frontImg, person); setImg(backImg, set.shared); }
      else { setImg(frontImg, set.shared); setImg(backImg, person); }
      if (mock) setImg(mock, set.mockup);
      document.querySelectorAll('.card-styles button').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-style') === cs.style); });
      document.querySelectorAll('.people button').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-person') === cs.person); });
    };
    card.addEventListener('click', function () { card.classList.toggle('flipped'); });
    document.querySelectorAll('.card-styles button').forEach(function (b) {
      b.addEventListener('click', function () { cs.style = b.getAttribute('data-style'); card.classList.remove('flipped'); renderCard(); });
    });
    document.querySelectorAll('.people button').forEach(function (b) {
      b.addEventListener('click', function () {
        cs.person = b.getAttribute('data-person');
        card.classList.toggle('flipped', sets[cs.style].personSide === 'back');
        renderCard();
      });
    });
    Object.keys(sets).forEach(function (k) {
      var st = sets[k]; [st.shared].concat(Object.keys(st.people).map(function (p) { return st.people[p]; })).forEach(function (d) { var i = new Image(); i.src = d.src; });
    });
    renderCard();
  }

  // Lightbox for zoomable images
  var lb = document.getElementById('lb');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = lb.querySelector('img');
    document.addEventListener('click', function (e) {
      var img = e.target.closest('.zoomable');
      if (!img) return;
      var src = img.tagName === 'IMG' ? img : img.querySelector('img.on') || img.querySelector('img');
      if (!src) return;
      lbImg.src = src.currentSrc || src.src; lbImg.alt = src.alt; lb.showModal();
    });
    lb.addEventListener('click', function () { lb.close(); });
  }
})();
