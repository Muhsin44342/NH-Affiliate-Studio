(function () {
  'use strict';
  var LANGKAH = [
    { nama: 'Produk', ikon: '🛍️' },
    { nama: 'Gambar Adegan', ikon: '🖼️' },
    { nama: 'Narasi', ikon: '🎙️' },
    { nama: 'Buat Video', ikon: '🎬' }
  ];
  var aktif = 0, seksi = [], navBtn = [], barIsi = null, btnKembali = null, btnLanjut = null;

  function el(tag, cls, teks) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (teks) e.textContent = teks;
    return e;
  }
  function $(id) { return document.getElementById(id); }

  var css = document.createElement('style');
  css.textContent = [
    'body{font-size:18px;padding-bottom:96px}',
    'header{padding:16px 20px 10px}header h1{font-size:26px}',
    'header p{font-size:16px}',
    '#navLangkah{position:sticky;top:0;z-index:50;background:#07222ee8;backdrop-filter:blur(4px);padding:10px 12px 8px}',
    '#navLangkah .baris{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:900px;margin:auto}',
    '#navLangkah button{min-height:64px;border-radius:16px;border:2px solid #ffffff33;background:#0d3a44;color:#fff8eb;font-size:16px;font-weight:700;cursor:pointer;padding:8px 4px;line-height:1.25}',
    '#navLangkah button .no{display:block;font-size:13px;color:#5eead4;font-weight:800}',
    '#navLangkah button.on{border-color:#ff8c28;background:#ff8c28;color:#fff}',
    '#navLangkah button.on .no{color:#fff}',
    '#navLangkah button.selesai{border-color:#14b8a6}',
    '#progres{height:8px;background:#ffffff22;border-radius:99px;max-width:900px;margin:10px auto 2px;overflow:hidden}',
    '#progresIsi{height:100%;background:#14b8a6;border-radius:99px;transition:width .35s}',
    '.card h2{font-size:26px}',
    '.big{min-height:62px;font-size:20px;margin-top:12px}',
    'input,select,textarea{font-size:18px;padding:15px}',
    'label{font-size:17px;margin-top:16px}',
    '.seg button{min-height:64px;font-size:17px}',
    'details.lanjutan,details.jelas{margin-top:18px;border:1px solid #ffffff2a;border-radius:16px;padding:6px 14px;background:#07222e66}',
    'details.lanjutan>summary,details.jelas>summary{cursor:pointer;font-weight:700;font-size:17px;padding:14px 2px;min-height:52px}',
    '#navBawah{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#07222ef2;padding:12px;display:flex;gap:12px;justify-content:center}',
    '#navBawah button{min-height:64px;border-radius:16px;border:0;font-size:20px;font-weight:800;cursor:pointer;padding:0 28px}',
    '#btnKembali{background:#0d3a44;color:#fff8eb;border:2px solid #ffffff33;flex:0 1 220px}',
    '#btnLanjut{background:#ff8c28;color:#fff;flex:0 1 420px}',
    '#btnKembali:disabled{opacity:.35}',
    '.sembunyiLangkah{display:none!important}',
    'body{background:#050505;color:#f5ead2}',
    'header{background:linear-gradient(160deg,#1a1508,#050505 65%);border-bottom:1px solid #d4af3755}',
    'header h1{color:#f6e27a;letter-spacing:.5px;display:flex;align-items:center;gap:14px}',
    'header p{color:#d8c9a3}',
    '#logoNH{width:64px;height:64px;border-radius:16px;border:1px solid #d4af3788;object-fit:cover}',
    '.badge{background:#d4af3722;border-color:#d4af37;color:#f6e27a}',
    '.card{background:#141210;border:1px solid #d4af3744;box-shadow:0 8px 30px #00000088}',
    '.card h2{color:#f6e27a}',
    'input,select,textarea{background:#0a0908;border-color:#d4af3755;color:#fff8eb}',
    'input:focus,select:focus,textarea:focus{outline:2px solid #d4af37;border-color:#d4af37}',
    '.big{background:linear-gradient(135deg,#f6e27a,#d4af37 55%,#aa771c);color:#171106}',
    '.ghost{background:#1c1913!important;color:#f6e27a!important;border:2px solid #d4af37!important}',
    '.seg button{background:#0a0908;border-color:#d4af3744;color:#f5ead2}',
    '.seg button.on{border-color:#f6e27a;background:#d4af3733}',
    '.seg button small{color:#d8c9a3}',
    '.note{background:#d4af3714;border-color:#d4af3755;color:#f5ead2}',
    'small{color:#d8c9a3}',
    'details.lanjutan,details.jelas{background:#0a0908;border-color:#d4af3744}',
    'details.lanjutan>summary,details.jelas>summary{color:#f6e27a}',
    '#navLangkah{background:#050505ee}',
    '#navLangkah button{background:#141210;border-color:#d4af3744;color:#f5ead2}',
    '#navLangkah button .no{color:#d4af37}',
    '#navLangkah button.on{background:linear-gradient(135deg,#f6e27a,#d4af37);border-color:#f6e27a;color:#171106}',
    '#navLangkah button.on .no{color:#171106}',
    '#navLangkah button.selesai{border-color:#d4af37}',
    '#progres{background:#ffffff1c}#progresIsi{background:linear-gradient(90deg,#aa771c,#f6e27a)}',
    '#navBawah{background:#050505f5;border-top:1px solid #d4af3744}',
    '#btnKembali{background:#141210;color:#f6e27a;border-color:#d4af3755}',
    '#btnLanjut{background:linear-gradient(135deg,#f6e27a,#d4af37 55%,#aa771c);color:#171106}',
    'a.dl{background:linear-gradient(135deg,#f6e27a,#d4af37);color:#171106}',
    '.draf{background:#0a0908;border-color:#d4af3744}',
    '.hist a{color:#f6e27a}',
    'pre{background:#0a0908;border:1px solid #d4af3733}'
  ].join('\n');
  document.head.appendChild(css);

  var GANTI = [
    [/character lock/gi, 'tokoh tetap sama'],
    [/Beat /g, 'Adegan '], [/ beat /g, ' adegan '], [/beat/g, 'adegan'],
    [/Storyboard/g, 'Susunan Adegan'], [/storyboard/g, 'susunan adegan'],
    [/Render di Browser Ini \(Mandiri\)/g, 'Buat Video Sekarang'],
    [/Mesin Render Browser Mandiri \(tanpa server\)/g, 'Buat Video Sekarang'],
    [/Render Video 9:16 \+ QC Frame Ketat/g, 'Buat Video Kualitas Penuh (server)'],
    [/Render & QC/g, 'Buat Video'], [/Render/g, 'Buat Video'], [/render/g, 'buat video'],
    [/OCR/g, 'baca screenshot'],
    [/Hook pembuka/g, 'Kalimat pembuka'], [/Hook/g, 'Kalimat pembuka'], [/hook/g, 'kalimat pembuka'],
    [/CTA penutup/g, 'Ajakan beli penutup'], [/CTA/g, 'ajakan beli'],
    [/disclosure afiliasi/g, 'keterangan iklan afiliasi'], [/Disclosure/g, 'Keterangan iklan'],
    [/caption/g, 'tulisan posting'], [/Caption/g, 'Tulisan posting'],
    [/Upload/g, 'Unggah'], [/upload/g, 'unggah'],
    [/presenter/gi, 'model'], [/Presenter/g, 'Model'],
    [/QC frame ketat/g, 'periksa hasil'], [/QC/g, 'periksa hasil'],
    [/Mode visual adegan \(kartun cerita\)/g, 'Pilih cara membuat gambar adegan'],
    [/Adegan Gambar AI/g, 'Gambar AI'], [/Kartun Kode/g, 'Kartun Bawaan'],
    [/kartun kode/g, 'kartun bawaan'],
    [/Buat Gambar Baru Semua Adegan/g, 'Buat Semua Gambar Adegan'],
    [/Buat Gambar Baru Otomatis \(aplikasi jalan sendiri\)/g, 'Buat Gambar Otomatis'],
    [/Upload Gambar Mandiri — NH Affiliate yang Merakit/g, 'Unggah Gambar Sendiri'],
    [/Impor dari Screenshot Listing \(baca screenshot di browser ini, gratis\)/g, 'Baca Screenshot Produk'],
    [/Impor dari Link Toko \(prototipe\)/g, 'Link Produk'],
    [/Mode Hemat Kuota: AKTIF — semua lokal, tanpa API berbayar/g, 'Gratis, tanpa kartu'],
    [/NH Affiliate Studio v2/g, 'NH Affiliate']
  ];
  function sederhanakanTeks(akar) {
    var jalan = document.createTreeWalker(akar, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = jalan.nextNode())) {
      var t = n.nodeValue, asli = t;
      for (var i = 0; i < GANTI.length; i++) t = t.replace(GANTI[i][0], GANTI[i][1]);
      if (t !== asli) n.nodeValue = t;
    }
  }

  function lanjutan(seksiEl) {
    var d = seksiEl.querySelector(':scope > details.lanjutan');
    if (!d) {
      d = el('details', 'lanjutan');
      d.appendChild(el('summary', '', '⚙️ Pengaturan lanjutan'));
      seksiEl.appendChild(d);
    }
    return d;
  }
  function pindahKe(node, tujuan) { if (node && tujuan) tujuan.appendChild(node); }
  function pindahDenganLabel(id, tujuan) {
    var e = $(id); if (!e) return;
    var prev = e.previousElementSibling;
    if (prev && prev.tagName === 'LABEL') tujuan.appendChild(prev);
    tujuan.appendChild(e);
  }

  function lipatPenjelasan() {
    document.querySelectorAll('.note').forEach(function (note) {
      if (note.id) return; // status dinamis jangan dilipat
      if (note.querySelector('input,button,textarea,select')) {
        var anak = Array.prototype.slice.call(note.childNodes);
        var teks = [], berhenti = false;
        anak.forEach(function (n) {
          if (berhenti) return;
          if (n.nodeType === 1 && /^(LABEL|INPUT|BUTTON|TEXTAREA|SELECT)$/.test(n.tagName)) { berhenti = true; return; }
          teks.push(n);
        });
        var panjang = teks.map(function (n) { return n.textContent || ''; }).join('').trim().length;
        if (panjang > 170 && teks.length) {
          var d0 = el('details', 'jelas');
          d0.appendChild(el('summary', '', 'Lihat penjelasan'));
          note.insertBefore(d0, teks[0]);
          teks.forEach(function (n) { d0.appendChild(n); });
        }
        return;
      }
      if ((note.textContent || '').trim().length < 170) return;
      var d = el('details', 'jelas');
      d.appendChild(el('summary', '', 'Lihat penjelasan'));
      note.parentNode.insertBefore(d, note);
      d.appendChild(note);
    });
    document.querySelectorAll('section.card p > small').forEach(function (sm) {
      if ((sm.textContent || '').trim().length < 220) return;
      var p = sm.parentNode;
      if (p.querySelector('input,button,textarea,select')) return;
      var d = el('details', 'jelas');
      d.appendChild(el('summary', '', 'Lihat penjelasan'));
      p.parentNode.insertBefore(d, p);
      d.appendChild(p);
    });
  }

  function tampilLangkah(i) {
    aktif = Math.max(0, Math.min(3, i));
    seksi.forEach(function (s, j) { s.classList.toggle('sembunyiLangkah', j !== aktif); });
    navBtn.forEach(function (b, j) {
      b.classList.toggle('on', j === aktif);
      b.classList.toggle('selesai', j < aktif);
    });
    if (barIsi) barIsi.style.width = ((aktif + 1) / 4 * 100) + '%';
    if (btnKembali) btnKembali.disabled = aktif === 0;
    if (btnLanjut) btnLanjut.textContent = aktif === 3 ? '✓ Selesai — Kembali ke Produk' : 'Lanjut: ' + LANGKAH[aktif + 1].nama + ' →';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function bangun() {
    var main = document.querySelector('main');
    var semua = Array.prototype.slice.call(main.querySelectorAll(':scope > section.card'));
    if (semua.length < 4) return;
    var secProduk = semua[0], secGambar = semua[1], secNarasi = semua[2];
    var secGaya = semua.length > 4 ? semua[3] : null;
    var secVideo = semua[semua.length - 1];
    seksi = [secProduk, secGambar, secNarasi, secVideo];

    var judul = ['1. Produk', '2. Gambar Adegan', '3. Narasi', '4. Buat Video'];
    seksi.forEach(function (s, i) {
      var h = s.querySelector('h2'); if (h) h.textContent = judul[i];
    });

    var lan1 = lanjutan(secProduk);
    ['cta', 'catatan', 'hashtags'].forEach(function (id) { pindahDenganLabel(id, lan1); });
    var fiturJudul = Array.prototype.find.call(secProduk.querySelectorAll('h3'), function (h) { return /fitur/i.test(h.textContent); });
    if (fiturJudul) lan1.appendChild(fiturJudul);
    pindahKe($('fitur'), lan1);
    var hookLabel = null;
    secProduk.querySelectorAll('label').forEach(function (l) { if (/kalimat pembuka|hook/i.test(l.textContent)) hookLabel = l; });

    var adeganBox = $('adeganAiBox');
    var karakterBox = $('karakterBox');
    if (adeganBox && karakterBox && adeganBox.parentNode === karakterBox) {
      secGambar.insertBefore(adeganBox, secGambar.children[1] || null);
    }
    if (karakterBox) karakterBox.style.display = '';
    var lan2 = lanjutan(secGambar);
    Array.prototype.slice.call(secGambar.children).forEach(function (anak) {
      if (anak.tagName === 'H2' || anak === adeganBox || anak === lan2) return;
      lan2.appendChild(anak);
    });
    var detail = $('gambarAiDetail');
    if (detail) {
      Array.prototype.slice.call(detail.querySelectorAll(':scope > details')).forEach(function (d) { lan2.appendChild(d); });
    }
    var lan4 = lanjutan(secVideo);
    var srvJudul = Array.prototype.find.call(document.querySelectorAll('h3'), function (h) { return /Server Pendamping/i.test(h.textContent); });
    if (srvJudul) {
      var simpul = srvJudul, kumpul = [];
      while (simpul && kumpul.length < 6) {
        kumpul.push(simpul);
        if (simpul.id === 'modeAktif') break;
        simpul = simpul.nextElementSibling;
      }
      kumpul.forEach(function (n) { lan4.appendChild(n); });
    }
    var btnBrowser = $('btnRenderBrowser'), hasilBrowser = $('hasilBrowser');
    var renderJudul = Array.prototype.find.call(document.querySelectorAll('h3'), function (h) { return /Buat Video Sekarang|Mesin Render/i.test(h.textContent); });
    if (renderJudul) {
      var p = renderJudul.nextElementSibling;
      secVideo.insertBefore(renderJudul, secVideo.children[1] || null);
      if (p && p.classList.contains('note')) secVideo.insertBefore(p, renderJudul.nextSibling);
    }
    if (btnBrowser) secVideo.insertBefore(btnBrowser, (renderJudul ? renderJudul.nextSibling.nextSibling : secVideo.children[1]) || null);
    if (hasilBrowser && btnBrowser) secVideo.insertBefore(hasilBrowser, btnBrowser.nextSibling);
    var btnServer = $('btnRender');
    if (btnServer) { btnServer.classList.add('ghost'); lan4.appendChild(btnServer); }
    var status = $('status'), hasil = $('hasil');
    if (status && hasilBrowser) secVideo.insertBefore(status, hasilBrowser.nextSibling);
    if (hasil && status) secVideo.insertBefore(hasil, status.nextSibling);
    var histJudul = Array.prototype.find.call(secVideo.querySelectorAll('h3'), function (h) { return /Riwayat/i.test(h.textContent); });
    if (histJudul) lan4.appendChild(histJudul);
    pindahKe($('history'), lan4);

    if (hookLabel) secNarasi.insertBefore(hookLabel, secNarasi.children[1] || null);
    ['hook', 'btnHook', 'hookOptions'].forEach(function (id) {
      var e = $(id);
      if (e && hookLabel) secNarasi.insertBefore(e, hookLabel.nextSibling && hookLabel.nextSibling.nextSibling ? hookLabel.nextSibling.nextSibling : null);
    });
    var lan3 = lanjutan(secNarasi);
    ['gayaSuara', 'gayaSubtitle'].forEach(function (id) { pindahDenganLabel(id, lan3); });
    if (secGaya) { // gaya referensi = lanjutan langkah 3
      var hGaya = secGaya.querySelector('h2');
      if (hGaya) { var h3 = el('h3', '', 'Gaya dari video contoh (opsional)'); secGaya.replaceChild(h3, hGaya); }
      lan3.appendChild(secGaya);
      secGaya.classList.remove('card');
    }

    var h1 = document.querySelector('header h1');
    if (h1 && !$('logoNH')) {
      var logo = document.createElement('img');
      logo.id = 'logoNH'; logo.alt = 'Logo NH Affiliate';
      logo.src = 'icon.svg';
      logo.onerror = function () { logo.src = 'logo.webp'; };
      h1.insertBefore(logo, h1.firstChild);
    }
    if (!document.querySelector('link[rel="icon"]')) {
      var fav = document.createElement('link');
      fav.rel = 'icon'; fav.type = 'image/svg+xml'; fav.href = 'icon.svg';
      document.head.appendChild(fav);
    }
    var metaTema = document.querySelector('meta[name="theme-color"]');
    if (metaTema) metaTema.setAttribute('content', '#050505');
    var hp = document.querySelector('header p');
    if (hp) hp.textContent = 'Buat video jualan affiliate dalam 4 langkah mudah. Gratis, langsung dari perangkat ini.';
    var badge = $('modeBadge');
    if (badge) {
      var rapikanBadge = function () {
        if (/Pages Mandiri/.test(badge.textContent)) badge.textContent = '📱 Mode Mandiri';
        else if (/Mode server/.test(badge.textContent)) badge.textContent = '🖥️ Terhubung ke server pendamping';
      };
      rapikanBadge();
      new MutationObserver(rapikanBadge).observe(badge, { childList: true, characterData: true, subtree: true });
    }

    var nav = el('nav'); nav.id = 'navLangkah';
    var baris = el('div', 'baris');
    LANGKAH.forEach(function (l, i) {
      var b = el('button');
      b.type = 'button';
      b.innerHTML = '<span class="no">LANGKAH ' + (i + 1) + '</span>' + l.ikon + ' ' + l.nama;
      b.onclick = function () { tampilLangkah(i); };
      navBtn.push(b); baris.appendChild(b);
    });
    nav.appendChild(baris);
    var progres = el('div'); progres.id = 'progres';
    barIsi = el('div'); barIsi.id = 'progresIsi';
    progres.appendChild(barIsi); nav.appendChild(progres);
    main.parentNode.insertBefore(nav, main);

    var bawah = el('div'); bawah.id = 'navBawah';
    btnKembali = el('button', '', '← Kembali'); btnKembali.id = 'btnKembali'; btnKembali.type = 'button';
    btnLanjut = el('button', '', 'Lanjut →'); btnLanjut.id = 'btnLanjut'; btnLanjut.type = 'button';
    btnKembali.onclick = function () { tampilLangkah(aktif - 1); };
    btnLanjut.onclick = function () { tampilLangkah(aktif === 3 ? 0 : aktif + 1); };
    bawah.appendChild(btnKembali); bawah.appendChild(btnLanjut);
    document.body.appendChild(bawah);

    lipatPenjelasan();
    sederhanakanTeks(document.body);
    var antre = null;
    new MutationObserver(function () {
      if (antre) return;
      antre = setTimeout(function () { antre = null; sederhanakanTeks(document.body); }, 250);
    }).observe(document.body, { childList: true, subtree: true });

    var btnAi = document.querySelector('#modeVisual button[data-v="rig"]') ||
      document.querySelector('#modeVisual button[data-v="adegan_ai"]');
    if (btnAi && !btnAi.classList.contains('on')) btnAi.click();
    tampilLangkah(0);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bangun);
  else bangun();
})();
