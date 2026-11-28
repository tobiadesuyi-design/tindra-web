/* TINDRA live layer.
   Turns the prototype's simulated booking step into Semble's real booking form,
   fills "next available" from the next-slots function, and posts the contact form.
   Config comes from window.TINDRA_CONFIG, written at build time by scripts/build.mjs. */
(function () {
  'use strict';
  var DOCID = {};
  var C = window.TINDRA_CONFIG || { forms: {}, iframeBase: '', allowedOrigin: '' };
  var T = window.TINDRA;
  if (!T) return;
  var S = T.S;
  var PHONE = '01708 946 095';

  function $(q, r) { return (r || document).querySelector(q); }
  function track(step) {
    try { if (window.plausible) window.plausible('booking_step', { props: { step: step, form: currentKey() || 'none' } }); } catch (e) {}
  }

  /* Which Semble form fits what the patient chose on step 1 */
  var PEEL = { 'The Perfect Peel': 'peel-perfect', 'Obagi Blue Peel Radiance': 'peel-obagi', 'Neostrata Peel': 'peel-neostrata' };
  function currentKey() {
    var doc = S.doctor === 'tt' || S.doctor === 'ps' ? S.doctor : 'any';
    if (S.reason === 'peel') return (S.treat && PEEL[S.treat.n]) || null;
    if (S.reason === 'skin') return 'skin-' + doc;
    var len = S.length === '60' ? '60' : '30';
    var fmt = S.format === 'remote' ? 'video' : 'clinic';
    return 'gp' + len + '-' + fmt + '-' + doc;
  }

  /* Step 2: swap the simulated day and time picker for Semble's form */
  var panel = $('#sReady');
  var frameWrap, timer;
  function hideSim() {
    if (!panel) return;
    ['#days', '#times', '#payBtn'].forEach(function (q) {
      var el = $(q, panel); if (!el) return;
      var sec = el.closest('section') || el; sec.hidden = true;
    });
    var cks = $('#c-emerg', panel); if (cks) { var s = cks.closest('section'); if (s) s.hidden = true; }
    var fine = panel.querySelector('.tiny'); if (fine && /prototype/i.test(fine.textContent)) fine.hidden = true;
  }
  function showFrame() {
    if (!panel) return;
    var tt = document.getElementById('timeTitle');
    if (tt) tt.textContent = DOCNAME[S.doctor] ? 'Choose a time with ' + DOCNAME[S.doctor] : 'Choose your doctor and time';
    hideSim();
    if (!frameWrap) { frameWrap = document.createElement('section'); frameWrap.className = 'semble'; panel.appendChild(frameWrap); }
    var key = currentKey(), token = key && C.forms[key];
    clearTimeout(timer);
    if (!token) {
      frameWrap.innerHTML = '<p class="field-note">Online booking for this appointment opens soon. Call us on <a href="tel:01708946095">' + PHONE + '</a> and we will book you in.</p>';
      return;
    }
    var fkey = key + ':' + ((S.doctor === 'ps' || S.doctor === 'tt') && DOCID[S.doctor] || '');
    if (frameWrap.dataset.key === fkey) return;
    frameWrap.dataset.key = fkey;
    frameWrap.innerHTML = '<p class="field-note" data-loading>Loading secure booking…</p>';
    var f = document.createElement('iframe');
    var did = (S.doctor === 'ps' || S.doctor === 'tt') && DOCID[S.doctor];
    f.src = C.iframeBase + encodeURIComponent(token) + (did ? '&doctorId=' + encodeURIComponent(did) : '');
    f.title = 'Secure booking and payment';
    f.setAttribute('allow', 'payment');
    f.style.cssText = 'width:100%;border:0;min-height:' + (innerWidth < 700 ? 1200 : 960) + 'px';
    f.onload = function () { clearTimeout(timer); var l = $('[data-loading]', frameWrap); if (l) l.remove(); };
    timer = setTimeout(function () {
      var l = $('[data-loading]', frameWrap);
      if (l) l.innerHTML = 'Booking is taking a while to load. Call us on <a href="tel:01708946095">' + PHONE + '</a>.';
    }, 12000);
    frameWrap.appendChild(f);
    track('frame');
  }
  var orig = T.renderSemble;
  T.renderSemble = function () { orig.apply(this, arguments); showFrame(); };
  window.addEventListener('hashchange', function () { if (location.hash === '#book-time') setTimeout(showFrame, 0); });
  if (location.hash === '#book-time') setTimeout(showFrame, 0);

  /* Messages from Semble's form */
  window.addEventListener('message', function (e) {
    if (e.origin !== C.allowedOrigin) return;
    var d = e.data || {}; var st = d.bookingStatus || (d.data && d.data.bookingStatus);
    if (!st) return;
    track(st);
    if (st === 'booked') {
      try { sessionStorage.setItem('tindra.booked', JSON.stringify({ start: d.bookingStart || (d.data && d.data.bookingStart) || null, doctor: S.doctor })); } catch (x) {}
      location.hash = 'booked';
    }
  });

  /* Semble's redirect lands on /booked?f=key, sometimes inside the frame */
  if (location.pathname.replace(/\/$/, '') === '/booked') {
    if (window.top !== window.self) { try { window.top.location.href = location.href; } catch (x) {} }
    else { history.replaceState(null, '', '/#booked'); T.show(); }
  }

  /* Next available. Real times from /api/next-slots; until Semble answers, no invented times. */
  var NEXT = null;
  var DOCNAME = { ps: 'Dr Sekaran', tt: 'Dr Tuyindi' };
  /* Slot times arrive as clinic local time, e.g. 2026-12-01T09:30. Read them as written. */
  function toD(s) { return new Date(String(s).slice(0, 16) + ':00Z'); }
  function fmtTime(d) {
    var h = d.getUTCHours(), m = d.getUTCMinutes();
    return (h % 12 || 12) + '.' + (m < 10 ? '0' : '') + m + (h < 12 ? 'am' : 'pm');
  }
  function applyNext() {
    var box = $('#heroSlots'), long = document.querySelectorAll('[data-next-long]'), short = document.querySelectorAll('[data-next-short]');
    if (NEXT && NEXT.slots && NEXT.slots.length) {
      var first = toD(NEXT.slots[0].start);
      var dayLong = first.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
      var dayShort = first.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
      long.forEach(function (e) { e.textContent = dayLong; });
      short.forEach(function (e) { e.textContent = dayShort; });
      var groups = [];
      NEXT.slots.forEach(function (s) {
        var k = s.start.slice(0, 10); var g = groups[groups.length - 1];
        if (!g || g.k !== k) { g = { k: k, items: [] }; groups.push(g); }
        var t = g.items.filter(function (x) { return x.start === s.start; })[0];
        if (t) { if (t.docs.indexOf(s.doctor) < 0) t.docs.push(s.doctor); } else g.items.push({ start: s.start, docs: [s.doctor] });
      });
      var first = true;
      if (box) box.innerHTML = groups.map(function (g) {
        var dd = toD(g.items[0].start);
        var head = first ? '' : '<p class="slotday">' + dd.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }) + '</p>';
        first = false;
        return head + '<div class="slotgrp">' + g.items.map(function (s) {
          var d = toD(s.start), both = s.docs.length > 1, n = both ? '' : (DOCNAME[s.docs[0]] || '');
          var dl = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
          return '<button type="button" class="slot" data-go="book" data-doc="' + (both ? 'any' : s.docs[0]) + '" aria-label="Book ' + fmtTime(d) + ' on ' + dl + ' with ' + (both ? 'either doctor' : n) + '">' + fmtTime(d) + (n ? '<small>' + n + '</small>' : '') + '</button>';
        }).join('') + '</div>';
      }).join('');
    } else {
      long.forEach(function (e) { e.textContent = 'Tuesday, Thursday and Saturday'; });
      short.forEach(function (e) { e.textContent = 'Tue, Thu, Sat'; });
      if (box) box.innerHTML = '<a class="slot more" href="#book">See times and book</a>';
    }
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-go="book"]'); if (!b) return; if (b.dataset.doc) { S.doctor = b.dataset.doc; S.prefDoctor = b.dataset.doc === 'any' ? null : b.dataset.doc; } S.wantTime = (b.getAttribute('aria-label') || '').replace(/^Book /, '').replace(/ with either doctor$/, ''); location.hash = 'book'; });
  var origPaint = T.paint;
  if (typeof origPaint === 'function') T.paint = function () { var r = origPaint.apply(this, arguments); applyNext(); return r; };
  window.addEventListener('hashchange', function () { setTimeout(applyNext, 0); });
  /* A time tapped on the home page cannot be passed to Semble, so step 3 reminds them which one. */
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href="#book"],[data-reason],[data-treat],[data-preset]'); if (a && !a.closest('.slot,#v-book,#v-book-details,#v-book-time')) S.wantTime = null; }, true);
  function wantNote() { var n = document.getElementById('wantNote'); if (!n) return; var on = location.hash === '#book-time' && S.wantTime; n.hidden = !on; if (on) n.textContent = 'You chose ' + S.wantTime + '. Pick it again below to book it.'; }
  window.addEventListener('hashchange', function () { setTimeout(wantNote, 0); }); wantNote();
  applyNext();
  if (C.nextSlotsUrl) {
    fetch(C.nextSlotsUrl).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { NEXT = j; ((j && j.slots) || []).forEach(function (x) { if (x.doctorId) DOCID[x.doctor] = x.doctorId; }); applyNext(); }).catch(function () {});
  }

  /* Contact form */
  var enq = $('[data-enq]');
  if (enq && C.contactUrl) {
    enq.addEventListener('submit', function (e) {
      e.preventDefault(); e.stopImmediatePropagation();
      var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var c = v('enq-contact');
      var body = { name: v('enq-name'), message: v('enq-msg'), topic: 'other' };
      if (c.indexOf('@') > 0) body.email = c; else body.phone = c;
      var btn = enq.querySelector('[type=submit]'); if (btn) btn.disabled = true;
      fetch(C.contactUrl, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) {
          var msg = r.ok ? 'Thank you. We will reply within one working day.' : 'That did not send. Please call ' + PHONE + '.';
          var p = document.createElement('p'); p.className = 'field-note'; p.setAttribute('role', 'status'); p.textContent = msg; enq.appendChild(p);
          if (r.ok) enq.reset();
        })
        .catch(function () { var p = document.createElement('p'); p.className = 'field-note'; p.setAttribute('role', 'status'); p.textContent = 'That did not send. Please call ' + PHONE + '.'; enq.appendChild(p); })
        .finally(function () { if (btn) btn.disabled = false; });
    }, true);
  }
})();
