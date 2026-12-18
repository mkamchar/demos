// Airpark Construction site draft: menu, gallery lightbox, quote form
(function () {
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Gallery lightbox
  var box = document.getElementById('lightbox');
  if (box && typeof box.showModal === 'function') {
    var boxImg = box.querySelector('img');
    var boxCap = box.querySelector('p');
    document.querySelectorAll('.gallery figure').forEach(function (fig) {
      fig.tabIndex = 0;
      var open = function () {
        var img = fig.querySelector('img');
        boxImg.src = img.src;
        boxImg.alt = img.alt;
        boxCap.textContent = fig.querySelector('figcaption').textContent;
        box.showModal();
      };
      fig.addEventListener('click', open);
      fig.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.tagName === 'BUTTON') box.close();
    });
  }

  // Buttons that pre-pick a project type
  document.querySelectorAll('[data-project]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sel = document.getElementById('f-type');
      if (sel) sel.value = btn.getAttribute('data-project');
    });
  });

  // Quote form: opens the visitor's email app with the details filled in.
  // To receive submissions directly instead, point the form at a form service
  // (see README.md) and remove this handler.
  var form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      if (!f.name.value.trim() || !f.phone.value.trim()) {
        (f.name.value.trim() ? f.phone : f.name).focus();
        alert('Please add your name and phone number so we can reach you.');
        return;
      }
      var lines = [
        'Name: ' + f.name.value,
        'Phone: ' + f.phone.value,
        'Email: ' + f.email.value,
        'Project type: ' + f.type.value,
        'Project address or area: ' + f.where.value,
        '',
        f.details.value
      ];
      var subject = 'Quote request: ' + f.type.value + ' (' + f.name.value + ')';
      window.location.href = 'mailto:contact@airparkconst.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }
})();
