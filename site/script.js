(function () {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const CATS = { all:'الكل', engagement:'خطوبة', henna:'حنّة', fatha:'فتحة', birthday:'أعياد ميلاد', sebou:'سبوع', favors:'توزيعات', decor:'ديكورات' };
  const wa = (text) => `https://wa.me/${S.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : '');

  // روابط التواصل
  ['#floatWa', '#fWa', '#waDirect'].forEach(s => { const a = $(s); if (a) a.href = wa(); });
  $('#fIg').href = `https://www.instagram.com/${S.instagram}/`;
  if (S.tiktok) { const t = $('#fTt'); t.href = `https://www.tiktok.com/@${S.tiktok}`; t.hidden = false; }
  if (S.areas) { const a = $('#areas'); a.textContent = 'بنخدم: ' + S.areas; a.hidden = false; }
  $('#y').textContent = new Date().getFullYear();

  // المعرض
  const wall = $('#wall'), filters = $('#filters');
  const used = Object.keys(CATS).filter(c => c === 'all' || S.photos.some(p => p.cat === c));
  filters.innerHTML = used.map(c => `<button data-f="${c}" class="${c === 'all' ? 'on' : ''}">${CATS[c]}</button>`).join('');
  wall.innerHTML = S.photos.map((p, i) =>
    `<figure data-c="${p.cat}" data-i="${i}"><img src="images/${p.f}" alt="${p.t}" loading="lazy"><figcaption>${p.t}</figcaption></figure>`).join('');

  let current = 'all';
  function setFilter(f) {
    current = f;
    filters.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.f === f));
    wall.querySelectorAll('figure').forEach(el => el.hidden = !(f === 'all' || el.dataset.c === f));
  }
  filters.onclick = e => { if (e.target.dataset.f) setFilter(e.target.dataset.f); };
  $('#serviceList').onclick = e => {
    const b = e.target.closest('button[data-go]');
    if (!b) return;
    setFilter(b.dataset.go);
    $('#gallery').scrollIntoView();
  };

  // Lightbox مع تنقّل
  const lb = $('#lb'), lbImg = $('img', lb), lbCap = $('figcaption', lb);
  let idx = 0;
  const visible = () => [...wall.querySelectorAll('figure')].filter(f => !f.hidden);
  function show(i) {
    const v = visible(); if (!v.length) return;
    idx = (i + v.length) % v.length;
    const f = v[idx], im = $('img', f);
    lbImg.src = im.src; lbImg.alt = im.alt; lbCap.textContent = im.alt;
  }
  wall.onclick = e => {
    const f = e.target.closest('figure'); if (!f) return;
    show(visible().indexOf(f)); lb.hidden = false; document.body.style.overflow = 'hidden';
  };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  $('.x', lb).onclick = close;
  $('.prev', lb).onclick = () => show(idx + 1);  // RTL: السهم الأيمن = التالي
  $('.next', lb).onclick = () => show(idx - 1);
  lb.onclick = e => { if (e.target === lb) close(); };
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  // فيديوهات
  if (S.videos.length) {
    $('#vwrap').innerHTML = S.videos.map(v => `<video src="${v.src}" ${v.poster ? `poster="${v.poster}"` : ''} controls playsinline preload="none"></video>`).join('');
    $('#videos').hidden = false;
  }
  // آراء
  if (S.reviews.length) {
    $('#rlist').innerHTML = S.reviews.map(r => `<blockquote>«${r.text}»<cite>${r.name}${r.event ? ' · ' + r.event : ''}</cite></blockquote>`).join('');
    $('#reviews').hidden = false;
  }

  // فورم الحجز
  $('#form').onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    if (!d.name.trim() || !d.type) { $('#err').textContent = 'اكتبي اسمك واختاري نوع المناسبة.'; return; }
    $('#err').textContent = '';
    const msg = ['السلام عليكم، حابة أحجز مع MOMENTS by Hager',
      `الاسم: ${d.name}`, `المناسبة: ${d.type}`,
      `التاريخ: ${d.date || 'لسه مش محدد'}`, `المكان: ${d.place || '—'}`,
      d.notes ? `الفكرة: ${d.notes}` : ''].filter(Boolean).join('\n');
    window.open(wa(msg), '_blank', 'noopener');
  };
})();
