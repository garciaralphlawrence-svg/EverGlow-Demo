(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const peso = n => '₱' + Math.round(n).toLocaleString('en-PH');
  const MSGR = 'https://m.me/everglowaestheticsph';
  const PHONE = '09564322888';

  /* ============ MENU (EverGlow Aesthetics PH updated service menu, Feb 2026) ============ */
  // [name, details, price, from?]
  const MENU = [
    { id: 'facial', name: 'Facial Services', pk: '4 + 1', items: [
      ['Basic Facial', 'Cleansing, exfoliation, extraction, cold hammer & high frequency', 495],
      ['Basic Facial with Diamond Peel', 'Basic facial plus diamond peel exfoliation', 595],
      ['EverGlow Signature Facial', 'Basic facial + facial massage, collagen mask & PDT light', 795],
      ['Anti-Aging Facial', 'Basic facial + massage, 24k gold mask & PDT light', 995],
      ['Anti-Acne Facial', 'Basic facial + seaweed mask & PDT light', 995],
      ['Whitening Facial', 'Basic facial + whitening mask & PDT light', 995],
      ['HydraFacial', 'Cleansing, exfoliation, hydrating serums & PDT light', 1295],
      ['Korean Glass Skin Facial', 'HydraFacial + oxygen & nourishing serums, PDT light', 1495]]},
    { id: 'addons', name: 'Facial Add-ons', items: [
      ['PDT Light (10 mins)', 'LED light therapy add-on', 95],
      ['Diamond Peel', 'Add-on exfoliation', 145],
      ['Skin Tag Removal', 'Per piece', 495],
      ['Milia Removal', 'Per 10 pieces', 495],
      ['Warts Removal', 'Unlimited, per area', 995]]},
    { id: 'pico', name: 'Pico Glow Whitening', pk: '8 + 2', items: [
      ['Pico Glow · Lips', 'Brighter, more even-looking lips', 295],
      ['Pico Glow · Nape / Underarms / Elbows / Knees', 'Per area', 495],
      ['Pico Glow · Face / Bikini / Lower Butt', 'Per area', 795],
      ['Pico Glow · Face & Lips / Face & Neck / Full Butt / Half-Arms', 'Per area', 995],
      ['Pico Glow · Half-Back', '', 1295],
      ['Pico Glow · Full-Arms', '', 1495],
      ['Pico Glow · Half-Legs', '', 1495],
      ['Pico Glow · Full-Back', '', 1795],
      ['Pico Glow · Full-Legs', '', 1995]]},
    { id: 'carbon', name: 'Carbon Black Doll', pk: '8 + 2', items: [
      ['Carbon · Nape / Underarms / Elbows / Knees', 'Carbon mask + laser, per area', 595],
      ['Carbon · Face / Bikini / Lower Butt', 'Less shine, smoother skin', 895],
      ['Carbon · Face & Neck', '', 1095],
      ['Carbon · Full Butt', '', 1095],
      ['Carbon · Half-Back', '', 1395],
      ['Carbon · Full-Back', '', 1895]]},
    { id: 'laser', name: 'Laser Hair Removal', pk: '8 + 2', note: 'Ice Diode · OPT', items: [
      ['Laser · Upper & Lower Lips', '', 495],
      ['Laser · Underarms', '', 495],
      ['Laser · Bikini Line', '', 795],
      ['Laser · Face', '', 795],
      ['Laser · Brazilian', '', 995],
      ['Laser · Half-Arms', '', 995],
      ['Laser · Full-Arms', '', 1295],
      ['Laser · Half-Legs', '', 1295],
      ['Laser · Full-Legs', '', 1495],
      ['Laser · Chest', '', 1495],
      ['Laser · Back', '', 1495]]},
    { id: 'drip', name: 'Gluta IV Drip & Push', pk: '4 + 1', items: [
      ['Skin Essentials Drip', 'Glutathione, vitamin C & collagen', 995],
      ['SlimFit Drip', 'Glutathione, vitamin C, collagen & L-carnitine', 1295],
      ['Age Reset Drip', 'Glutathione, vitamin C, collagen & stem cell', 1295],
      ['EverGlow Signature Drip', 'Glutathione, vitamin C, collagen, L-carnitine & stem cell', 1495],
      ['EverGlow Express Push', 'Gluta IV push: glutathione & vitamin C', 495]]},
    { id: 'gluta-add', name: 'Gluta Add-ons', items: [
      ['Add-on · Vitamin C', '', 95],
      ['Add-on · Collagen', '', 195],
      ['Add-on · L-Carnitine', '', 295],
      ['Add-on · Stem Cell', '', 295],
      ['Add-on · Premium Glutathione Upgrade', '', 295],
      ['Add-on · Regular Glutathione', '', 295],
      ['Add-on · Premium Glutathione', '', 495]]},
    { id: 'botox', name: 'Botox', note: 'Assessed & administered by a licensed medical doctor', items: [
      ['Botox', 'First 100 units · ₱95 per additional unit', 4995, 1],
      ['Jawtox', 'First 100 units · ₱95 per additional unit', 4995, 1],
      ['Sweatox', 'First 200 units', 6995, 1]]},
    { id: 'micro', name: 'Microneedling', pk: '4 + 1', note: 'Collagen induction therapy', items: [
      ['Microneedling · For Whitening', '', 1995],
      ['Microneedling · For Acne-Prone Skin', '', 2295],
      ['Microneedling · For Hair Regrowth', 'Scalp microneedling', 2495],
      ['Microneedling · Exosomes', '', 2995],
      ['Microneedling · For Acne Scars', '', 3495]]},
    { id: 'hifu', name: '12D HIFU', items: [
      ['12D HIFU · Face & Neck', 'Non-invasive lifting & tightening', 3495],
      ['12D HIFU · Arms', '', 4995],
      ['12D HIFU · Tummy', '', 4995],
      ['12D HIFU · Back', '', 4995],
      ['12D HIFU · Thighs', '', 4995],
      ['12D HIFU · Add-on Booster', '', 1495]]},
    { id: 'exilift', name: 'Exilift', pk: '8 + 2', note: 'Radiofrequency skin tightening', items: [
      ['Exilift · Face & Neck', '', 995],
      ['Exilift · Arms', '', 1495],
      ['Exilift · Tummy', '', 1495],
      ['Exilift · Back', '', 1495],
      ['Exilift · Chest', '', 1495],
      ['Exilift · Thighs', '', 1495]]},
    { id: 'mesolipo', name: 'Mesolipo', pk: '4 + 1', note: 'Every session includes a FREE 30-min Exilift', items: [
      ['Mesolipo · Face & Neck', 'Fat-dissolving injections + free 30-min Exilift', 3495],
      ['Mesolipo · Arms', '+ free 30-min Exilift', 2995],
      ['Mesolipo · Tummy', '+ free 30-min Exilift', 2995],
      ['Mesolipo · Back', '+ free 30-min Exilift', 2995],
      ['Mesolipo · Thighs', '+ free 30-min Exilift', 2995]]},
    { id: 'products', name: 'Take-home', items: [
      ['Anti-Inflammatory Cream (10 g)', 'Soothes visible redness and calms irritated skin', 145]]}
  ];
  const ALL = [];
  MENU.forEach(c => c.items.forEach(([n, d, p, from]) => ALL.push({ n, d, p, from: !!from, cat: c.id, catName: c.name, pk: c.pk })));
  const byName = n => ALL.find(x => x.n === n);
  const priceTxt = it => (it.from ? 'from ' : '') + peso(it.p);

  /* ============ NAV ============ */
  const nav = $('#nav'), bar = $('.progress span'), burger = $('#burger'), links = $('#links');
  const onScroll = () => {
    nav.classList.toggle('solid', scrollY > 30);
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const closeNav = () => { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
  burger.addEventListener('click', () => {
    const open = !links.classList.contains('open');
    links.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('a, button', links).forEach(a => a.addEventListener('click', closeNav));

  /* ============ MARQUEE ============ */
  const mq = ['Korean Glass Skin Facial', 'Pico Glow Whitening', 'Carbon Black Doll', 'Ice Diode Laser', 'Gluta IV Drip', 'Jawtox', 'Microneedling with Exosomes', '12D HIFU', 'Mesolipo', 'Exilift', 'HydraFacial'];
  $('#marquee').innerHTML = [...mq, ...mq].map(t => `<span>${esc(t)}</span>`).join('');

  /* ============ RITUALS ============ */
  const RIT = [
    ['signature', 'Most-loved facial', 'EverGlow Signature Facial', 'Cleansing, exfoliation, extraction, facial massage, collagen mask and PDT light — the complete facial.', 'EverGlow Signature Facial'],
    ['glow', 'Brighter skin', 'Pico Glow Whitening', 'Laser that helps even out dark spots and dullness on face, underarms, nape, elbows and more.', 'Pico Glow · Face / Bikini / Lower Butt'],
    ['carbon', 'Pore refresh', 'Carbon Black Doll', 'A purifying carbon mask paired with laser to deep-clean pores and refresh tired skin.', 'Carbon · Face / Bikini / Lower Butt'],
    ['laser', 'Smooth skin starts here', 'Laser Hair Removal', 'Ice Diode and OPT laser for underarms, legs, Brazilian and more — 8 + 2 packages.', 'Laser · Underarms'],
    ['micro', 'Collagen induction', 'Microneedling', 'Fine micro-channels that boost your skin’s own collagen — for whitening, acne, scars, hair regrowth or with exosomes.', 'Microneedling · For Whitening'],
    ['mesolipo', 'Contouring', 'Mesolipo + Exilift', 'Targets stubborn fat on arms, tummy, back and thighs. Every session comes with a free 30-minute Exilift.', 'Mesolipo · Tummy']
  ];
  $('#ritualCards').innerHTML = RIT.map(([img, tag, title, desc, ref]) => {
    const it = byName(ref);
    return `<article class="ritual reveal"><div class="arch"><img src="assets/img/${img}.webp" alt="${esc(title)}" loading="lazy"><span class="tag">${esc(tag)}</span></div>
      <h3>${esc(title)}</h3><p>${esc(desc)}</p>
      <div class="row"><span class="price"><small>from</small>${peso(it.p)}</span><button class="mini-btn" data-book="${esc(title)}">Book this</button></div></article>`;
  }).join('');

  /* ============ PLAN TRAY ============ */
  const plan = new Map();
  const tray = $('#tray');
  const syncAdds = () => $$('[data-add]').forEach(b => { const on = plan.has(b.dataset.add); b.classList.toggle('on', on); b.textContent = on ? '✓' : '+'; b.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + b.dataset.add + (on ? ' from' : ' to') + ' my glow plan'); });
  const renderTray = () => {
    tray.hidden = plan.size === 0;
    let total = 0; plan.forEach(it => total += it.p);
    $('#trayCount').textContent = plan.size;
    $('#trayTotal').textContent = peso(total);
    $('#trayBody').innerHTML = [...plan.values()].map(it => `<div class="tray-row"><span>${esc(it.n)}<br><small class="muted">${priceTxt(it)}</small></span><button data-rm="${esc(it.n)}" aria-label="Remove ${esc(it.n)}">×</button></div>`).join('') +
      `<div class="tray-foot"><small>Estimated total for one session each. Ask about ${'4 + 1'} / 8 + 2 packages when you book.</small><button class="btn btn-dark" data-book-plan>Book these</button></div>`;
    syncAdds();
  };
  const toggle = n => { plan.has(n) ? plan.delete(n) : plan.set(n, byName(n)); renderTray(); };
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) { toggle(a.dataset.add); return; }
    const r = e.target.closest('[data-rm]'); if (r) { plan.delete(r.dataset.rm); renderTray(); }
  });
  $('#trayToggle').addEventListener('click', () => { const o = tray.classList.toggle('open'); $('#trayToggle').setAttribute('aria-expanded', String(o)); });

  /* ============ GLOW FINDER ============ */
  const CON = [
    ['Dull, uneven skin', 'Brighten and even out your tone.', ['Whitening Facial', 'Pico Glow · Face / Bikini / Lower Butt', 'Skin Essentials Drip', 'Microneedling · For Whitening']],
    ['Acne & breakouts', 'Calm active breakouts and keep pores clear.', ['Anti-Acne Facial', 'Carbon · Face / Bikini / Lower Butt', 'Microneedling · For Acne-Prone Skin', 'Anti-Inflammatory Cream (10 g)']],
    ['Acne scars & texture', 'Smoother, more refined-looking skin.', ['Microneedling · For Acne Scars', 'Microneedling · Exosomes', 'Basic Facial with Diamond Peel']],
    ['Dark underarms, nape, knees', 'Targeted brightening for body areas.', ['Pico Glow · Nape / Underarms / Elbows / Knees', 'Carbon · Nape / Underarms / Elbows / Knees']],
    ['Unwanted hair', 'Smooth skin with fewer razor days.', ['Laser · Underarms', 'Laser · Brazilian', 'Laser · Full-Legs', 'Laser · Upper & Lower Lips']],
    ['Fine lines & wrinkles', 'Softer lines, fresher look — dosage set by a licensed doctor.', ['Botox', 'Anti-Aging Facial', 'Age Reset Drip', '12D HIFU · Face & Neck']],
    ['Wide jaw / face shape', 'A slimmer-looking jawline.', ['Jawtox', '12D HIFU · Face & Neck', 'Mesolipo · Face & Neck']],
    ['Stubborn fat & loose skin', 'Contour and tighten body areas.', ['Mesolipo · Tummy', 'Exilift · Tummy', '12D HIFU · Tummy', 'SlimFit Drip']],
    ['Dry, dehydrated skin', 'Deep hydration for that glass-skin finish.', ['HydraFacial', 'Korean Glass Skin Facial', 'EverGlow Signature Facial']],
    ['Thinning hair', 'Support hair regrowth from the scalp.', ['Microneedling · For Hair Regrowth']],
    ['Excessive sweating', 'Stay fresh and dry for longer.', ['Sweatox']],
    ['Tired, need a boost', 'Glow from the inside out.', ['EverGlow Signature Drip', 'EverGlow Express Push', 'Skin Essentials Drip']],
    ['Skin tags, milia, warts', 'Quick, clean removal.', ['Skin Tag Removal', 'Milia Removal', 'Warts Removal']]
  ];
  const out = $('#finderOut');
  const emptyFinder = () => { out.innerHTML = `<div class="empty"><img src="assets/img/mark-light.png" alt="">Choose a concern to see your matches.</div>`; };
  $('#concerns').innerHTML = CON.map((c, i) => `<button class="concern" aria-pressed="false" data-c="${i}">${esc(c[0])}</button>`).join('');
  $('#concerns').addEventListener('click', e => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    const was = b.getAttribute('aria-pressed') === 'true';
    $$('.concern').forEach(x => x.setAttribute('aria-pressed', 'false'));
    if (was) { emptyFinder(); return; }
    b.setAttribute('aria-pressed', 'true');
    const [t, why, refs] = CON[+b.dataset.c];
    out.innerHTML = `<h3>${esc(t)}</h3><p class="why">${esc(why)}</p>` + refs.map(byName).map(it =>
      `<div class="pick"><div><b>${esc(it.n)}</b><small>${esc(it.d || it.catName)}${it.pk ? ' · packages of ' + it.pk : ''}</small></div><span class="p">${priceTxt(it)}</span><button class="add" data-add="${esc(it.n)}">+</button></div>`).join('') +
      `<p class="note">Suggestions only — EverGlow assesses your skin first and recommends what fits.</p>`;
    syncAdds();
  });
  emptyFinder();

  /* ============ MENU ============ */
  let tab = 'all';
  const tabs = $('#tabs'), list = $('#menuList'), q = $('#q');
  tabs.innerHTML = [['all', 'All']].concat(MENU.map(c => [c.id, c.name])).map(([id, n]) => `<button class="tab" role="tab" aria-selected="${id === tab}" data-t="${id}">${esc(n)}</button>`).join('');
  const hl = (s, k) => { const e = esc(s); if (!k) return e; const i = s.toLowerCase().indexOf(k); return i < 0 ? e : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + k.length)) + '</mark>' + esc(s.slice(i + k.length)); };
  const renderMenu = () => {
    const k = q.value.trim().toLowerCase();
    const cats = MENU.filter(c => tab === 'all' || c.id === tab).map(c => ({ c, items: c.items.filter(([n, d]) => !k || (n + ' ' + d + ' ' + c.name).toLowerCase().includes(k)) })).filter(x => x.items.length);
    list.innerHTML = cats.length ? cats.map(({ c, items }) => `<div class="cat"><div class="cat-h"><div><h3>${esc(c.name)}</h3>${c.note ? `<small>${esc(c.note)}</small>` : ''}</div>${c.pk ? `<span class="pk">Packages ${esc(c.pk)}</span>` : ''}</div>` +
      items.map(([n, d, p, from]) => `<div class="item"><div><b>${hl(n, k)}</b>${d ? `<small>${hl(d, k)}</small>` : ''}</div><span class="p">${from ? '<i>from</i>' : ''}${peso(p)}</span><button class="add" data-add="${esc(n)}">+</button></div>`).join('') + '</div>').join('')
      : `<p class="noresult">No treatment matches “${esc(q.value)}”. Try “facial”, “laser” or “drip” — or <button class="mini-btn" data-chat>ask us</button>.</p>`;
    syncAdds();
  };
  tabs.addEventListener('click', e => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    tab = b.dataset.t; $$('.tab').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    renderMenu();
  });
  q.addEventListener('input', () => { if (q.value && tab !== 'all') { tab = 'all'; $$('.tab').forEach(x => x.setAttribute('aria-selected', String(x.dataset.t === 'all'))); } renderMenu(); });
  renderMenu();

  /* ============ REVIEWS (initials only) ============ */
  const RV = [
    ['A.D.', 'Facebook review', 'This place is highly, highly, highly recommended! My go-to aesthetics clinic! The place is serene and inviting.'],
    ['R.P.', 'Signature Facial', 'Sobrang na-relax, na-refresh, and na-pamper ako! Their aesthetician was thorough sa pag assess sa needs ng skin ko. The facial left my skin smooth, hydrated, and glowing!'],
    ['M.C.', 'HydraFacial', 'Amazing experience at EverGlow! I got HydraFacial, and super natuwa ako sa results! My skin feels smooth, glowing, and refreshed! I’ll definitely be coming back!'],
    ['J.S.', 'Facebook review', 'Ganda ng place and ang galing ng mga aestheticians. Very accommodating staff and receptionists! My girlfriend and I also met the owners and they’re very nice. Will definitely go back!'],
    ['R.V.', 'Facial', 'Service was excellent and staff was accommodating. The facial itself was amazing. I was able to see the results after a few days. My friends told me I was glowing.'],
    ['E.D.', 'Warts removal', 'The clinic has a clean and pleasant ambiance. The staff was friendly and professional. I availed the warts removal procedure. It was quick and virtually painless.'],
    ['C.A.', 'Radiant Reviews', 'The staff is incredibly friendly and attentive, ensuring a pleasant experience from start to finish. Services are offered at very affordable prices without compromising quality.'],
    ['J.N.', 'Anti-Acne Facial', 'Very nice and accommodating staff. I had my anti acne facial and the staff who assisted me always making sure to check on me time to time.'],
    ['M.R.', 'Gluta drip', 'Highly recommended! The ambiance is really calming. I will surely return for my drip sessions. Thank you EverGlow Team!'],
    ['K.G.', 'Radiant Reviews', 'Very accommodating and clean environment. Asking for the level of pain that the client can tolerate. Thanks a lot!'],
    ['N.A.', 'Radiant Reviews', 'Great customer service. Very comfortable atmosphere. And very sulit yung promos!!! Will definitely go back for more treatments in the future!'],
    ['D.M.', 'Facebook review', 'Premium services and customer service. 100% would recommend!']
  ];
  const rt = $('#reviewTrack');
  rt.innerHTML = RV.map(([i, t, s]) => `<article class="rv"><span class="stars" aria-label="5 stars">★★★★★</span><q>${esc(s)}</q><div class="who"><span class="av">${esc(i.replace(/\./g, ''))}</span><div><b>${esc(i)}</b><small>${esc(t)}</small></div></div></article>`).join('');
  const step = () => (rt.firstElementChild?.offsetWidth || 300) + 22;
  $('#rvPrev').addEventListener('click', () => rt.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#rvNext').addEventListener('click', () => rt.scrollBy({ left: rt.scrollLeft + rt.clientWidth >= rt.scrollWidth - 5 ? -rt.scrollWidth : step(), behavior: 'smooth' }));

  /* ============ REVEAL ============ */
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(el => io.observe(el));
  } else $$('.reveal').forEach(el => el.classList.add('in'));

  /* ============ BOOKING ============ */
  const modal = $('#book'), svc = $('#bkSvc');
  svc.innerHTML = '<option value="">Choose a treatment…</option><option>Consultation / skin assessment</option>' +
    MENU.map(c => `<optgroup label="${esc(c.name)}">` + c.items.map(([n, , p, f]) => `<option value="${esc(n)}">${esc(n)} — ${f ? 'from ' : ''}${peso(p)}</option>`).join('') + '</optgroup>').join('');
  let cur = 0, date = null, time = null, viewM = new Date(); viewM.setDate(1);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const maxD = new Date(today); maxD.setDate(maxD.getDate() + 60);
  const SLOTS = ['11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'];
  const fmtD = d => d.toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const renderCal = () => {
    const y = viewM.getFullYear(), m = viewM.getMonth();
    const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    const prevOk = new Date(y, m, 1) > today, nextOk = new Date(y, m + 1, 1) <= maxD;
    let h = `<div class="cal-h"><button data-m="-1" ${prevOk ? '' : 'disabled'} aria-label="Previous month">‹</button>${viewM.toLocaleDateString('en-PH', { month: 'long', year: 'numeric' })}<button data-m="1" ${nextOk ? '' : 'disabled'} aria-label="Next month">›</button></div><div class="cal-g">`;
    h += ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<span>${d}</span>`).join('') + '<i></i>'.repeat(first);
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, m, d), off = dt < today || dt > maxD;
      h += `<button data-d="${d}" ${off ? 'disabled' : ''} class="${date && +dt === +date ? 'sel' : ''}" aria-label="${fmtD(dt)}">${d}</button>`;
    }
    $('#cal').innerHTML = h + '</div>';
  };
  $('#cal').addEventListener('click', e => {
    const m = e.target.closest('[data-m]'); if (m && !m.disabled) { viewM.setMonth(viewM.getMonth() + +m.dataset.m); renderCal(); return; }
    const d = e.target.closest('[data-d]'); if (d && !d.disabled) { date = new Date(viewM.getFullYear(), viewM.getMonth(), +d.dataset.d); renderCal(); clearErr(); }
  });
  $('#slots').innerHTML = SLOTS.map(s => `<button data-s="${s}">${s}</button>`).join('');
  $('#slots').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; time = b.dataset.s; $$('#slots button').forEach(x => x.classList.toggle('sel', x === b)); clearErr(); });
  const clearErr = () => $$('.err', modal).forEach(x => x.remove());
  const err = (el, t) => { clearErr(); const p = document.createElement('p'); p.className = 'err'; p.textContent = t; el.after(p); };
  const msgText = () => {
    const lines = ['Hi EverGlow! I’d like to book a visit.', '', 'Treatment: ' + svc.value];
    if (date) lines.push('Preferred date: ' + fmtD(date));
    if (time) lines.push('Preferred time: ' + time);
    lines.push('Name: ' + $('#bkName').value.trim(), 'Mobile: ' + $('#bkPhone').value.trim());
    const n = $('#bkNote').value.trim(); if (n) lines.push('Note: ' + n);
    lines.push('', 'Please confirm if this schedule is available. Thank you!');
    return lines.join('\n');
  };
  const show = i => {
    cur = i;
    $$('.step', modal).forEach(s => s.hidden = +s.dataset.step !== i);
    $$('#dots li').forEach((l, k) => l.classList.toggle('on', k <= i));
    $('#bkBack').style.visibility = i ? 'visible' : 'hidden';
    $('#bkNext').style.display = i === 3 ? 'none' : '';
    $('#bkNext').textContent = i === 2 ? 'Review' : 'Next';
    if (i === 1) renderCal();
    if (i === 3) {
      const t = msgText(); $('#bkMsg').textContent = t;
      $('#sendSms').href = 'sms:' + PHONE + '?&body=' + encodeURIComponent(t);
      $('#sendMail').href = 'mailto:everglowaestheticsph@gmail.com?subject=' + encodeURIComponent('Booking request – ' + svc.value) + '&body=' + encodeURIComponent(t);
      $('#copied').textContent = '';
    }
  };
  $('#bkNext').addEventListener('click', () => {
    if (cur === 0 && !svc.value) return err(svc.parentElement, 'Please choose a treatment (or “Consultation”).');
    if (cur === 1 && (!date || !time)) return err($('#slots'), 'Please pick a date and a time.');
    if (cur === 2) {
      if ($('#bkName').value.trim().length < 2) return err($('#bkName').parentElement, 'Please enter your name.');
      if (!/^[0-9+()\s-]{7,20}$/.test($('#bkPhone').value.trim())) return err($('#bkPhone').parentElement, 'Please enter a valid mobile number.');
    }
    clearErr(); show(cur + 1);
  });
  $('#bkBack').addEventListener('click', () => { clearErr(); show(Math.max(0, cur - 1)); });
  $('#sendMsgr').addEventListener('click', async () => {
    const t = msgText();
    try { await navigator.clipboard.writeText(t); $('#copied').textContent = 'Copied! Paste it in the Messenger chat that just opened.'; }
    catch { $('#copied').textContent = 'Opening Messenger — copy the message above and paste it there.'; }
    window.open(MSGR, '_blank', 'noopener');
  });
  $('#sendIcs').addEventListener('click', () => {
    if (!date || !time) return;
    const [hm, ap] = time.split(' '); let [hh] = hm.split(':').map(Number); if (ap === 'PM' && hh !== 12) hh += 12;
    const p = n => String(n).padStart(2, '0');
    const d = `${date.getFullYear()}${p(date.getMonth() + 1)}${p(date.getDate())}`;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//EverGlow Aesthetics//Booking//EN', 'BEGIN:VEVENT',
      'UID:' + Date.now() + '@everglow', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      `DTSTART;TZID=Asia/Manila:${d}T${p(hh)}0000`, `DTEND;TZID=Asia/Manila:${d}T${p(hh + 1)}0000`,
      'SUMMARY:EverGlow Aesthetics – ' + svc.value.replace(/[,;]/g, ' '),
      'LOCATION:2nd Floor\\, 61 Kamuning Road\\, Kamuning\\, Quezon City',
      'DESCRIPTION:Requested schedule – wait for EverGlow to confirm. 0956 432 2888', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'everglow-visit.ics'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  let lastFocus = null;
  const openBook = pre => {
    lastFocus = document.activeElement; closeChat();
    if (pre) {
      const opt = [...svc.options].find(o => o.value === pre) || [...svc.options].find(o => o.value && o.value.toLowerCase().includes(pre.toLowerCase()));
      if (opt) svc.value = opt.value;
    }
    modal.hidden = false; document.body.style.overflow = 'hidden'; show(0); svc.focus();
  };
  const closeBook = () => { modal.hidden = true; document.body.style.overflow = ''; lastFocus?.focus?.(); };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book]'); if (b) { openBook(b.dataset.book); return; }
    if (e.target.closest('[data-book-plan]')) {
      const items = [...plan.values()];
      openBook(items[0]?.n);
      if (items.length > 1) $('#bkNote').value = 'Also interested in: ' + items.slice(1).map(i => i.n).join(', ');
    }
  });
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeBook(); });

  /* ============ ASK EVERGLOW (keyword assistant) ============ */
  const chat = $('#chat'), log = $('#chatLog');
  const say = (h, who = 'bot') => { const d = document.createElement('div'); d.className = 'bub ' + who; if (who === 'me') d.textContent = h; else d.innerHTML = h; log.appendChild(d); log.scrollTop = log.scrollHeight; };
  const list3 = cat => MENU.find(c => c.id === cat).items.map(([n, , p, f]) => `${esc(n.replace(/^[^·]+·\s*/, ''))} — ${f ? 'from ' : ''}${peso(p)}`).join('<br>');
  const BOOK = ` <a href="#" data-book>Book a visit</a> or message us on <a href="${MSGR}" target="_blank" rel="noopener">Messenger</a>.`;
  const KB = [
    [/hour|open|close|time|schedule|bukas|sarado|anong oras/, () => `We're open <b>11:00 AM – 8:00 PM</b>. Holiday schedules are posted on our Facebook page — it's best to message us before visiting.`],
    [/where|address|location|saan|map|direction|kamuning|park/, () => `We're at <b>2nd Floor, 61 Kamuning Road, Barangay Kamuning, Quezon City</b>. <a href="https://maps.google.com/?q=61+Kamuning+Road,+Kamuning,+Quezon+City" target="_blank" rel="noopener">Open in Google Maps</a>.`],
    [/contact|phone|number|call|\btext\b|email|\big\b|instagram|messenger/, () => `Call or text <a href="tel:+639564322888">0956 432 2888</a>, email <a href="mailto:everglowaestheticsph@gmail.com">everglowaestheticsph@gmail.com</a>, or message us on Facebook or Instagram (@everglowaestheticsph).`],
    [/book|appoint|reserve|sched|pa-book/, () => `Easy! Pick a treatment, date and time and we'll prepare the message for you.` + BOOK],
    [/jaw|sweat|botox|wrinkle|lines|units?/, () => `Botox and Jawtox start at <b>₱4,995</b> (first 100 units, ₱95 per additional unit). Sweatox starts at <b>₱6,995</b> (first 200 units). A licensed medical doctor assesses you first and recommends a personalized dose.` + BOOK],
    [/glass|hydra|korean/, () => `HydraFacial is <b>₱1,295</b> and our Korean Glass Skin Facial (HydraFacial + oxygen & nourishing serums) is <b>₱1,495</b>. Both include PDT light.`],
    [/facial|acne|pimple|whiten|anti.?aging|gold/, () => `Our facials (packages of 4 + 1):<br>${list3('facial')}`],
    [/pico|dark|underarm|kili|nape|knee|elbow|singit|bikini/, () => `Pico Glow Whitening (8 + 2 packages):<br>${list3('pico')}`],
    [/carbon|black doll|pore|oily/, () => `Carbon Black Doll (8 + 2 packages):<br>${list3('carbon')}`],
    [/hair removal|laser|diode|brazilian|shave|buhok/, () => `Laser Hair Removal, Ice Diode / OPT (8 + 2 packages):<br>${list3('laser')}`],
    [/drip|gluta|\biv\b|push|vitamin|collagen|stem/, () => `Gluta IV Drip & Push (4 + 1 packages):<br>${list3('drip')}<br><br>Add-ons start at ₱95 (vitamin C).`],
    [/micro|needl|scar|exosome|hair (loss|regrowth)|scalp|thinning/, () => `Microneedling (4 + 1 packages):<br>${list3('micro')}`],
    [/hifu|lift|tight|sagging/, () => `12D HIFU:<br>${list3('hifu')}<br><br>Exilift (radiofrequency tightening) starts at ₱995 for face & neck.`],
    [/meso|fat|slim|tummy|belly|contour|exilift|taba/, () => `Mesolipo (4 + 1 packages) — every session includes a FREE 30-min Exilift:<br>${list3('mesolipo')}`],
    [/wart|tag|milia|kulugo/, () => `Skin Tag Removal ₱495 per piece · Milia Removal ₱495 per 10 pieces · Warts Removal ₱995 (unlimited per area).`],
    [/package|promo|4 ?\+ ?1|8 ?\+ ?2|discount|sale|cheap|mura/, () => `Many treatments come in packages: <b>4 + 1</b> (facials, drips, microneedling, mesolipo) and <b>8 + 2</b> (Pico Glow, Carbon, Laser Hair Removal, Exilift). Message us for current promos.`],
    [/price|how much|magkano|cost|rate|menu/, () => `Facials start at <b>₱495</b>, Pico Glow at ₱295, laser hair removal at ₱495, gluta drips at ₱995 and Botox from ₱4,995. <a href="#menu" data-close-chat>See the full menu</a>.`],
    [/doctor|derma|safe|licensed|nurse/, () => `Botox, Jawtox and Sweatox are assessed and administered by a licensed medical doctor. Every treatment plan starts with an assessment of your skin and goals.`],
    [/pain|masakit|hurt|downtime/, () => `Clients describe procedures like warts removal as "quick and virtually painless", and our team asks for the level of pain you can tolerate. Downtime depends on the treatment — we'll explain during your assessment.`],
    [/servic|serbisyo|offer|treatment|procedure|anong? meron|what do you do|specializ/, () => `Here's what we offer at EverGlow:<br>${MENU.filter(c => !['gluta-add', 'products'].includes(c.id)).map(c => c.id === 'addons' ? 'Skin Tag, Milia &amp; Warts Removal' : esc(c.name)).join(' · ')}<br><br>Ask me about any of them for prices, or <a href="#menu" data-close-chat>see the full menu</a>.` + BOOK],
    [/hi|hello|good|kumusta|hey/, () => `Hi! 😊 Ask me about prices, treatments, hours or how to book.`]
  ];
  const QUICK = ['Prices', 'Hours', 'Location', 'Botox', 'Glass skin facial', 'Packages', 'Book'];
  $('#chatQuick').innerHTML = QUICK.map(t => `<button data-q="${t}">${t}</button>`).join('');
  const answer = t => {
    say(t, 'me');
    const s = t.toLowerCase();
    const hit = KB.find(([re]) => re.test(s));
    setTimeout(() => say(hit ? hit[1]() : `I'm not sure about that one — our team can answer on <a href="${MSGR}" target="_blank" rel="noopener">Messenger</a> or at <a href="tel:+639564322888">0956 432 2888</a>.`), 350);
  };
  let greeted = false;
  const openChat = () => { chat.hidden = false; if (!greeted) { greeted = true; say('Hi, welcome to EverGlow! ✨ I can help with prices, treatments, hours and booking.'); } $('#chatIn').focus(); };
  function closeChat() { chat.hidden = true; }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-chat]')) { e.preventDefault(); openChat(); return; }
    if (e.target.closest('[data-close-chat]')) closeChat();
  });
  chat.addEventListener('click', e => {
    if (e.target.closest('.x')) closeChat();
    const b = e.target.closest('[data-q]'); if (b) answer(b.dataset.q);
    const bk = e.target.closest('a[data-book]'); if (bk) e.preventDefault();
  });
  $('#chatForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#chatIn').value.trim(); if (!v) return; $('#chatIn').value = ''; answer(v); });

  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!modal.hidden) closeBook(); else if (!chat.hidden) closeChat(); else closeNav(); } });
})();
