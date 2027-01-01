(function () {
  // Lightbox for project images
  var dlg = document.querySelector('.lightbox');
  if (dlg && typeof dlg.showModal === 'function') {
    var big = dlg.querySelector('img');
    var cap = dlg.querySelector('.lb-cap');
    document.querySelectorAll('.zoom').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var im = btn.querySelector('img');
        big.src = im.currentSrc || im.src;
        big.alt = im.alt;
        cap.textContent = im.alt;
        dlg.showModal();
      });
    });
    dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  // Copy email button (status is announced to screen readers)
  var status = document.createElement('span');
  status.className = 'sr';
  status.setAttribute('role', 'status');
  document.body.appendChild(status);
  var showCopied = function (el) {
    if (el.classList.contains('done')) return;
    var label = el.textContent;
    el.style.minWidth = el.offsetWidth + 'px';
    el.textContent = 'Email copied';
    el.classList.add('done');
    status.textContent = 'Email address copied';
    setTimeout(function () { el.textContent = label; el.style.minWidth = ''; el.classList.remove('done'); status.textContent = ''; }, 2200);
  };
  var canCopy = navigator.clipboard && window.isSecureContext;
  document.querySelectorAll('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var openMail = function () { window.location.href = 'mailto:' + text; };
      if (canCopy) navigator.clipboard.writeText(text).then(function () { showCopied(btn); }, openMail);
      else openMail();
    });
  });

  // "Email me" links open the mail app and also copy the address,
  // because nothing opens on computers without a mail app set up
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (!canCopy) return;
      var text = link.getAttribute('href').slice(7);
      navigator.clipboard.writeText(text).then(function () { showCopied(link); }, function () {});
    });
  });
})();
