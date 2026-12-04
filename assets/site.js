// Click any project image to view it larger. Arrow keys move between images; Esc closes.
{
  const links = [...document.querySelectorAll('a.zoom')];
  if (links.length && typeof HTMLDialogElement === 'function') {
    const dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Image viewer');
    dlg.innerHTML =
      '<div class="lb-bar"><span class="lb-count"></span><button type="button" class="lb-btn" data-act="close">Close</button></div>' +
      '<div class="lb-stage"><img alt=""></div>' +
      '<div class="lb-foot"><p class="lb-cap"></p><div class="lb-nav">' +
      '<button type="button" class="lb-btn" data-act="prev">Previous</button>' +
      '<button type="button" class="lb-btn" data-act="next">Next</button></div></div>';
    document.body.appendChild(dlg);
    const img = dlg.querySelector('img');
    const cap = dlg.querySelector('.lb-cap');
    const count = dlg.querySelector('.lb-count');
    const navBtns = dlg.querySelector('.lb-nav');
    let i = 0;

    const show = (n) => {
      i = (n + links.length) % links.length;
      const a = links[i];
      const thumb = a.querySelector('img');
      img.src = a.getAttribute('href');
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = a.dataset.caption || (thumb ? thumb.alt : '');
      count.textContent = (i + 1) + ' of ' + links.length;
    };

    links.forEach((a, n) => {
      a.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        show(n);
        dlg.showModal();
      });
    });

    if (links.length < 2) navBtns.hidden = true;

    dlg.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'close') dlg.close();
      else if (act === 'prev') show(i - 1);
      else if (act === 'next') show(i + 1);
      else if (e.target === dlg || e.target.classList.contains('lb-stage')) dlg.close();
    });

    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); }
    });

    dlg.addEventListener('close', () => { links[i]?.focus(); });
  }
}
