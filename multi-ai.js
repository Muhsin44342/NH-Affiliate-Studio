/* Gerbang Multi-AI + Login NH Affiliate (15 Des 2026).
   Jujur soal jalurnya:
   - Login utama: akun LOKAL di perangkat ini (email + kata sandi
     ter-hash PBKDF2, sesi 30 hari). Ini bukan akun cloud; data dan
     kunci tiap pengguna terpisah di perangkat ini saja.
   - Supabase Auth: opsional, hanya bila pengguna mengisi URL +
     anon key proyek Supabase miliknya sendiri (atau server
     pendamping menyediakannya). Tanpa itu tidak ada login palsu.
   - Kunci API (Gemini/Claude/ChatGPT/Pollinations/HuggingFace)
     dimasukkan sendiri oleh pengguna, disimpan TERENKRIPSI
     (AES-GCM, kunci turunan kata sandi akun lokal) di perangkat,
     hanya ujungnya yang tampil, bisa dihapus kapan saja. Kunci
     tidak pernah dikirim ke server aplikasi/chat; permintaan
     langsung dari browser ke provider pilihan pengguna.
   - Muse: bukan API key yang ditempel. Muse adalah asisten di
     chat yang membuat gambar adegan penting bersama pengguna;
     jalurnya unggah gambar Muse di langkah Gambar Adegan.
   - Tanpa kunci: fallback gratis lokal/Pollinations berlabel
     jelas. Tidak ada API berbayar yang dipaksa. */
(function () {
  'use strict';
  var LS = 'nh-multi-ai-v1';
  var SESI = 'nh-multi-ai-sesi';
  var PROVIDER = {
    otomatis: { nama: 'Otomatis (disarankan)', kunci: null },
    lokal: { nama: 'Gratis lokal (tanpa kunci)', kunci: null },
    gemini: { nama: 'Gemini (Google)', kunci: 'gemini' },
    claude: { nama: 'Claude (Anthropic)', kunci: 'claude' },
    chatgpt: { nama: 'ChatGPT (OpenAI)', kunci: 'chatgpt' },
    muse: { nama: 'Muse (bersama asisten di chat)', kunci: null },
    pollinations: { nama: 'Pollinations (gratis)', kunci: 'pollinations' }
  };
  var KEMAMPUAN = {
    teks: { label: '✍️ Kalimat pembuka & naskah', pilihan: ['otomatis', 'lokal', 'gemini', 'claude', 'chatgpt', 'pollinations'] },
    gambar: { label: '🖼️ Gambar adegan', pilihan: ['otomatis', 'pollinations', 'gemini', 'chatgpt', 'muse', 'lokal'] },
    suara: { label: '🎙️ Suara narasi', pilihan: ['otomatis', 'lokal', 'gemini', 'chatgpt'] }
  };
  var KUNCI_FIELD = [
    ['gemini', 'Kunci Gemini (Google AI Studio)'],
    ['claude', 'Kunci Claude (Anthropic)'],
    ['chatgpt', 'Kunci ChatGPT (OpenAI)'],
    ['pollinations', 'Kunci Pollinations (opsional, gratis)'],
    ['huggingface', 'Token HuggingFace (opsional)']
  ];

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function bacaDB() {
    try { return JSON.parse(localStorage.getItem(LS) || '{"pengguna":{}}'); }
    catch (e) { return { pengguna: {} }; }
  }
  function simpanDB(db) { localStorage.setItem(LS, JSON.stringify(db)); }
  function acakB64(n) {
    var a = new Uint8Array(n); crypto.getRandomValues(a);
    return btoa(String.fromCharCode.apply(null, a));
  }
  function b64KeBytes(s) {
    var bin = atob(s), a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return a;
  }
  function bytesKeB64(a) { return btoa(String.fromCharCode.apply(null, new Uint8Array(a))); }
  async function turunKunci(sandi, garamB64, tujuan) {
    var bahan = await crypto.subtle.importKey('raw', new TextEncoder().encode(sandi), 'PBKDF2', false, ['deriveKey', 'deriveBits']);
    var garam = b64KeBytes(garamB64);
    if (tujuan === 'hash') {
      var bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: garam, iterations: 120000, hash: 'SHA-256' }, bahan, 256);
      return bytesKeB64(bits);
    }
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: garam, iterations: 120000, hash: 'SHA-256' },
      bahan, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function enkripsiBrankas(kunciAES, objek) {
    var iv = new Uint8Array(12); crypto.getRandomValues(iv);
    var ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, kunciAES,
      new TextEncoder().encode(JSON.stringify(objek)));
    return { iv: bytesKeB64(iv), data: bytesKeB64(ct) };
  }
  async function dekripsiBrankas(kunciAES, brankas) {
    var pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64KeBytes(brankas.iv) },
      kunciAES, b64KeBytes(brankas.data));
    return JSON.parse(new TextDecoder().decode(pt));
  }

  var sesi = null; /* {email, kunciAES, kunci:{}, pilihan:{}, supabase:{}} */
  var kunciSesiTamu = {}; /* tanpa login: kunci hanya di memori sesi ini */
  var pilihanTamu = { teks: 'otomatis', gambar: 'otomatis', suara: 'otomatis' };

  function pilihanAktif() { return sesi ? sesi.pilihan : pilihanTamu; }
  function kunciAktif() { return sesi ? sesi.kunci : kunciSesiTamu; }
  function ujungKunci(k) { return k ? '••••' + k.slice(-4) : ''; }

  async function simpanBrankas() {
    if (!sesi) return;
    var db = bacaDB(), u = db.pengguna[sesi.email];
    if (!u) return;
    u.brankas = await enkripsiBrankas(sesi.kunciAES, { kunci: sesi.kunci, pilihan: sesi.pilihan, supabase: sesi.supabase });
    simpanDB(db);
  }
  function catatSesi() {
    if (sesi) localStorage.setItem(SESI, JSON.stringify({ email: sesi.email, sampai: Date.now() + 30 * 864e5 }));
    else localStorage.removeItem(SESI);
  }

  async function daftar(email, sandi) {
    email = (email || '').trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Email tidak valid.');
    if (!sandi || sandi.length < 6) throw new Error('Kata sandi minimal 6 karakter.');
    var db = bacaDB();
    if (db.pengguna[email]) throw new Error('Email sudah terdaftar di perangkat ini. Silakan masuk.');
    var garam = acakB64(16);
    var hash = await turunKunci(sandi, garam, 'hash');
    db.pengguna[email] = { garam: garam, hash: hash, dibuat: new Date().toISOString(), brankas: null };
    simpanDB(db);
    return masuk(email, sandi);
  }
  async function masuk(email, sandi) {
    email = (email || '').trim().toLowerCase();
    var db = bacaDB(), u = db.pengguna[email];
    if (!u) throw new Error('Akun tidak ditemukan di perangkat ini. Daftar dulu, atau periksa emailnya.');
    var hash = await turunKunci(sandi || '', u.garam, 'hash');
    if (hash !== u.hash) throw new Error('Kata sandi salah.');
    var kunciAES = await turunKunci(sandi, u.garam, 'aes');
    var isi = { kunci: {}, pilihan: { teks: 'otomatis', gambar: 'otomatis', suara: 'otomatis' }, supabase: {} };
    if (u.brankas) {
      try { isi = Object.assign(isi, await dekripsiBrankas(kunciAES, u.brankas)); }
      catch (e) { throw new Error('Brankas kunci tidak bisa dibuka. Kata sandi mungkin pernah diganti di luar aplikasi.'); }
    }
    sesi = { email: email, kunciAES: kunciAES, kunci: isi.kunci || {}, pilihan: isi.pilihan, supabase: isi.supabase || {} };
    catatSesi();
    segarkanUI();
    return sesi;
  }
  function keluar() {
    sesi = null; catatSesi(); segarkanUI();
  }
  async function hapusAkun() {
    if (!sesi) return;
    var db = bacaDB(); delete db.pengguna[sesi.email]; simpanDB(db);
    keluar();
  }

  /* ---------- Supabase Auth opsional (proyek milik pengguna) ---------- */
  async function supabaseMasuk(email, sandi) {
    var cfg = sesi ? sesi.supabase : {};
    if (!cfg.url || !cfg.anon) throw new Error('Isi dulu URL + anon key Supabase proyekmu di Pengaturan AI. Tanpa itu login cloud tidak aktif (tidak ada login palsu).');
    var r = await fetch(cfg.url.replace(/\/$/, '') + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: cfg.anon },
      body: JSON.stringify({ email: email, password: sandi })
    });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) throw new Error('Supabase menolak: ' + (j.error_description || j.msg || ('HTTP ' + r.status)));
    return j;
  }

  /* ---------- Panggilan provider (langsung dari browser) ---------- */
  function galatProvider(nama, status, teks) {
    var petunjuk = status === 401 || status === 403 ? 'Kunci ditolak — periksa kuncinya, atau pakai jalur gratis.'
      : status === 429 ? 'Kuota/limit provider habis. Tunggu, ganti AI, atau pakai jalur gratis.'
      : status === 402 ? 'Kredit provider habis. Pakai jalur gratis atau isi kredit di provider.'
      : 'Provider bermasalah.';
    return new Error(nama + ' HTTP ' + status + '. ' + petunjuk + (teks ? ' (' + String(teks).slice(0, 160) + ')' : ''));
  }
  async function fetchJSON(url, opsi, nama) {
    var r;
    try { r = await fetch(url, opsi); }
    catch (e) { throw new Error(nama + ' tidak terjangkau dari browser ini (jaringan/CORS). Jalur gratis tetap bisa dipakai.'); }
    var teks = await r.text();
    var j = null; try { j = JSON.parse(teks); } catch (e) {}
    if (!r.ok) throw galatProvider(nama, r.status, j && (j.error && (j.error.message || j.error)) || teks);
    return j;
  }
  async function teksGemini(kunci, prompt) {
    var j = await fetchJSON('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': kunci },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    }, 'Gemini');
    var t = j && j.candidates && j.candidates[0] && j.candidates[0].content &&
      j.candidates[0].content.parts.map(function (p) { return p.text || ''; }).join('');
    if (!t) throw new Error('Gemini membalas kosong.');
    return t;
  }
  async function teksClaude(kunci, prompt) {
    var j = await fetchJSON('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json', 'x-api-key': kunci,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1200, messages: [{ role: 'user', content: prompt }] })
    }, 'Claude');
    var t = j && j.content && j.content.map(function (c) { return c.text || ''; }).join('');
    if (!t) throw new Error('Claude membalas kosong.');
    return t;
  }
  async function teksChatGPT(kunci, prompt) {
    var j = await fetchJSON('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + kunci },
      body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }] })
    }, 'ChatGPT');
    var t = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (!t) throw new Error('ChatGPT membalas kosong.');
    return t;
  }
  async function teksPollinations(prompt) {
    var r;
    try { r = await fetch('https://text.pollinations.ai/' + encodeURIComponent(prompt)); }
    catch (e) { throw new Error('Pollinations teks tidak terjangkau. Jalur gratis lokal tetap bisa dipakai.'); }
    if (!r.ok) throw galatProvider('Pollinations', r.status, '');
    return r.text();
  }
  function providerTeksTerpilih() {
    var p = pilihanAktif().teks, k = kunciAktif();
    if (p !== 'otomatis') return p;
    if (k.gemini) return 'gemini';
    if (k.claude) return 'claude';
    if (k.chatgpt) return 'chatgpt';
    return 'lokal';
  }
  async function mintaTeksAI(prompt) {
    var p = providerTeksTerpilih(), k = kunciAktif();
    if (p === 'lokal') return null;
    if (p === 'pollinations') return { provider: 'Pollinations gratis', teks: await teksPollinations(prompt) };
    var kunci = k[PROVIDER[p].kunci];
    if (!kunci) throw new Error('Kunci ' + PROVIDER[p].nama + ' belum diisi. Isi di Akun & Pengaturan AI, atau pilih Otomatis/Gratis lokal.');
    var teks = p === 'gemini' ? await teksGemini(kunci, prompt)
      : p === 'claude' ? await teksClaude(kunci, prompt)
      : await teksChatGPT(kunci, prompt);
    return { provider: PROVIDER[p].nama, teks: teks };
  }
  async function gambarGemini(kunci, prompt) {
    var j = await fetchJSON('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': kunci },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['IMAGE'] } })
    }, 'Gemini gambar');
    var parts = j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts || [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].inlineData && parts[i].inlineData.data)
        return 'data:' + (parts[i].inlineData.mimeType || 'image/png') + ';base64,' + parts[i].inlineData.data;
    }
    throw new Error('Gemini tidak mengembalikan gambar (kuota gambar tier gratis tidak dijanjikan).');
  }
  async function gambarChatGPT(kunci, prompt) {
    var j = await fetchJSON('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + kunci },
      body: JSON.stringify({ model: 'gpt-image-1', prompt: prompt, size: '1024x1536', n: 1 })
    }, 'ChatGPT gambar');
    var d = j && j.data && j.data[0];
    if (d && d.b64_json) return 'data:image/png;base64,' + d.b64_json;
    throw new Error('ChatGPT tidak mengembalikan gambar.');
  }
  async function suaraAI(teks) {
    var p = pilihanAktif().suara, k = kunciAktif();
    if (p === 'otomatis') p = k.chatgpt ? 'chatgpt' : (k.gemini ? 'gemini' : 'lokal');
    if (p === 'lokal') return null;
    if (p === 'chatgpt') {
      if (!k.chatgpt) throw new Error('Kunci ChatGPT belum diisi untuk suara.');
      var r;
      try {
        r = await fetch('https://api.openai.com/v1/audio/speech', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + k.chatgpt },
          body: JSON.stringify({ model: 'tts-1', voice: 'nova', input: teks })
        });
      } catch (e) { throw new Error('ChatGPT suara tidak terjangkau dari browser ini.'); }
      if (!r.ok) throw galatProvider('ChatGPT suara', r.status, await r.text().catch(function () { return ''; }));
      return { provider: 'ChatGPT (OpenAI)', blob: await r.blob() };
    }
    if (p === 'gemini') {
      if (!k.gemini) throw new Error('Kunci Gemini belum diisi untuk suara.');
      var j = await fetchJSON('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': k.gemini },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Ucapkan dalam Bahasa Indonesia dengan ramah: ' + teks }] }],
          generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } } }
        })
      }, 'Gemini suara');
      var parts = j && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts || [];
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].inlineData && parts[i].inlineData.data) {
          /* Gemini TTS mengembalikan PCM mentah 24kHz; bungkus WAV */
          var pcm = b64KeBytes(parts[i].inlineData.data);
          return { provider: 'Gemini (Google)', blob: new Blob([wavDariPCM(pcm, 24000)], { type: 'audio/wav' }) };
        }
      }
      throw new Error('Gemini tidak mengembalikan audio.');
    }
    return null;
  }
  function wavDariPCM(pcm, rate) {
    var buf = new ArrayBuffer(44 + pcm.length), v = new DataView(buf);
    function tulis(off, s) { for (var i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); }
    tulis(0, 'RIFF'); v.setUint32(4, 36 + pcm.length, true); tulis(8, 'WAVEfmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    tulis(36, 'data'); v.setUint32(40, pcm.length, true);
    new Uint8Array(buf, 44).set(pcm);
    return buf;
  }

  /* ---------- Prompt dari data produk (tanpa klaim karangan) ---------- */
  function dataProduk() {
    try { return window.NHLokal.saringBelumKonfirmasi(window.payload()); }
    catch (e) {
      return { nama: ($('nama') || {}).value || '', harga: ($('harga') || {}).value || '',
        kategori: ($('kategori') || {}).value || '', masalah: ($('masalah') || {}).value || '',
        fakta: ($('fakta') || {}).value || '', varian: ($('varian') || {}).value || '' };
    }
  }
  function promptDasar(p) {
    return 'Produk: ' + (p.nama || '-') + '\nKategori: ' + (p.kategori || '-') +
      '\nMasalah pemakai: ' + (p.masalah || '-') + '\nHarga: ' + (p.harga || '-') +
      ' (dicek ' + (p.tanggal || 'hari ini') + ', bisa berubah)\nFakta terverifikasi: ' +
      (Array.isArray(p.fakta) ? p.fakta.join('; ') : (p.fakta || '-')) +
      '\nVarian: ' + (p.varian || '-') +
      '\nAturan: Bahasa Indonesia santai untuk video affiliate 9:16. ' +
      'JANGAN mengarang klaim, bahan, diskon, gratis ongkir, atau bukti sosial di luar fakta di atas. ' +
      'Klaim penjual sajikan sebagai kata listing.';
  }
  function statusAI(teks) { var s = $('multiAiStatus'); if (s) s.innerHTML = teks; }

  async function hookAI() {
    var p = dataProduk();
    var hasil = await mintaTeksAI(promptDasar(p) +
      '\n\nBuat TEPAT 3 pilihan kalimat pembuka (hook) video affiliate, masing-masing 1 baris, ' +
      'tanpa nomor, tanpa tanda kutip, maksimal 12 kata, memancing rasa penasaran dari masalah pemakai.');
    if (!hasil) return null;
    var baris = hasil.teks.split('\n').map(function (x) { return x.replace(/^[-*\d.)\s]+/, '').trim(); })
      .filter(Boolean).slice(0, 3);
    if (!baris.length) throw new Error(hasil.provider + ' tidak memberi hook yang terbaca.');
    return { provider: hasil.provider, hooks: baris };
  }
  async function naskahAI() {
    var p = dataProduk();
    var hasil = await mintaTeksAI(promptDasar(p) +
      '\n\nBuat naskah video affiliate 8-10 adegan. Format tiap baris persis: JUDUL | narasi. ' +
      'Urutan: kalimat pembuka, situasi masalah, akibat, solusi produk tampil, demo pakai, hasil/transformasi, ' +
      'fakta terverifikasi, harga dengan tanggal cek, ajakan beli. Narasi = subtitle persis, singkat per adegan.');
    if (!hasil) return null;
    var adegan = hasil.teks.split('\n').map(function (x) { return x.trim(); }).filter(Boolean)
      .map(function (x, i) {
        var potong = x.split('|');
        return potong.length > 1
          ? { beat: 'ai' + i, judul: potong[0].trim(), narasi: potong.slice(1).join('|').trim() }
          : { beat: 'ai' + i, judul: 'Adegan ' + (i + 1), narasi: x };
      }).filter(function (a) { return a.narasi; });
    if (adegan.length < 3) throw new Error(hasil.provider + ' memberi naskah terlalu sedikit/ tidak terbaca.');
    return { provider: hasil.provider, adegan: adegan };
  }
  function tampilHook(hooks, sumber) {
    $('hookOptions').innerHTML = '<p class="note">💡 3 pilihan kalimat pembuka dari ' + esc(sumber) + '. Ketuk untuk memakai:</p>' +
      hooks.map(function (h, i) { return '<button class="big ghost" type="button" data-h="' + i + '" style="margin-top:8px">' + esc(h) + '</button>'; }).join('');
    Array.prototype.forEach.call($('hookOptions').querySelectorAll('button'), function (b, i) {
      b.onclick = function () { $('hook').value = hooks[i]; $('status').textContent = '✅ Kalimat pembuka dipilih: ' + hooks[i]; };
    });
  }
  function tampilNaskah(adegan, sumber) {
    try { scenes = adegan; } catch (e) { window.scenes = adegan; }
    $('scenes').innerHTML = '<p class="note">✅ Naskah ' + adegan.length + ' adegan dari ' + esc(sumber) +
      '. Periksa & edit bila perlu — fakta tetap wajib dari listing terkonfirmasi. Subtitle = narasi persis.</p>' +
      adegan.map(function (s, i) {
        return '<div class="scene"><label>Adegan ' + (i + 1) + ': ' + esc(s.judul || s.beat) + '</label>' +
          '<textarea id="sn' + i + '">' + esc(s.narasi) + '</textarea></div>';
      }).join('');
    var tp = $('teleprompter');
    if (tp) tp.innerHTML = adegan.map(function (s, i) { return '<p>' + (i + 1) + '. ' + esc(s.narasi) + '</p>'; }).join('');
  }

  /* ---------- UI panel Akun & Pengaturan AI ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '#btnAkunAI{position:fixed;top:12px;right:12px;z-index:90;min-height:52px;padding:10px 18px;border-radius:99px;',
    'border:2px solid #d4af37;background:#141210;color:#f6e27a;font-size:16px;font-weight:800;cursor:pointer;',
    'box-shadow:0 6px 24px #000a}',
    '#panelAI{position:fixed;inset:0;z-index:95;background:#000c;display:none;overflow:auto;padding:16px}',
    '#panelAI .kotak{max-width:760px;margin:24px auto;background:#141210;border:1px solid #d4af3766;',
    'border-radius:20px;padding:22px;color:#f5ead2}',
    '#panelAI h2{color:#f6e27a;margin-top:0}#panelAI h3{color:#f6e27a;margin:22px 0 4px}',
    '#panelAI .tutup{float:right;min-height:48px;padding:8px 18px;border-radius:12px;border:2px solid #d4af37;',
    'background:#0a0908;color:#f6e27a;font-weight:800;cursor:pointer;font-size:16px}',
    '.aiKartu{border:1px solid #d4af3744;border-radius:16px;padding:16px;margin-top:14px;background:#0a0908}',
    '.aiKartu .big{margin-top:12px}'
  ].join('');
  document.head.appendChild(css);

  function opsiHTML(kemampuan) {
    var aktif = pilihanAktif()[kemampuan];
    return KEMAMPUAN[kemampuan].pilihan.map(function (p) {
      var ket = p === 'otomatis' ? 'pakai kunci yang ada, kalau tidak ada jalur gratis'
        : p === 'lokal' ? (kemampuan === 'suara' ? 'Piper / suara sendiri' : kemampuan === 'gambar' ? 'presenter rig kartun' : 'mesin lokal aplikasi')
        : p === 'muse' ? 'gambar dibuat bersama Muse di chat, lalu unggah di langkah Gambar Adegan'
        : p === 'pollinations' ? 'gratis, ada limit antrean'
        : 'pakai kunci milikmu sendiri';
      return '<option value="' + p + '"' + (p === aktif ? ' selected' : '') + '>' +
        esc(PROVIDER[p].nama) + ' — ' + ket + '</option>';
    }).join('');
  }
  function segarkanUI() {
    var btn = $('btnAkunAI');
    if (btn) btn.textContent = sesi ? '👤 ' + sesi.email.split('@')[0] + ' • AI' : '👤 Akun & AI';
    var isi = $('panelAIIsi');
    if (!isi) return;
    var k = kunciAktif();
    var html = '';
    html += '<div class="aiKartu"><h3 style="margin-top:0">👤 Akun</h3>';
    if (sesi) {
      html += '<p>✅ Masuk sebagai <b>' + esc(sesi.email) + '</b> (akun lokal di perangkat ini). ' +
        'Kunci & pilihan AI-mu tersimpan terenkripsi dan terpisah dari pengguna lain di perangkat ini.</p>' +
        '<button class="big ghost" id="aiKeluar" type="button">Keluar</button>' +
        '<button class="big ghost" id="aiHapusAkun" type="button">Hapus akun + kunci dari perangkat ini</button>';
    } else {
      html += '<p>Mode tamu: aplikasi tetap jalan gratis. Masuk/daftar supaya kunci API & pilihan AI ' +
        'tersimpan terenkripsi per pengguna di perangkat ini. Ini akun lokal, bukan akun cloud.</p>' +
        '<button class="big" id="aiGoogle" type="button">🔵 Masuk dengan Google</button>' +
        '<button class="big ghost" id="aiApple" type="button">🍎 Masuk dengan Apple</button>' +
        '<p><small><b>Penting, biar tidak salah paham:</b> masuk dengan Google/Apple hanya untuk login aplikasi ini. ' +
        'Itu <b>tidak otomatis</b> membuka generate Gemini/ChatGPT. Gemini generate butuh kunci Gemini dari AI Studio ' +
        '(gratis dibuat sekali, tempel sekali di bawah, tersimpan terenkripsi). ChatGPT tidak menyediakan login ' +
        'pihak ketiga untuk generate — jalurnya kunci OpenAI. Kami tidak mengambil sesi/cookie akunmu.</small></p>' +
        '<details class="lanjutan"><summary>Pengaturan login Google/Apple (sekali saja)</summary>' +
        '<p><small>Login Google butuh Client ID dari Google Cloud Console (atau aktifkan Google di Supabase proyekmu). ' +
        'Login Apple butuh Services ID dari akun Apple Developer + verifikasi domain. Tempel di sini bila sudah punya; ' +
        'tanpa itu tombolnya menjelaskan, bukan login palsu.</small></p>' +
        '<label>Google Client ID</label><input id="aiGoogleClientId" placeholder="xxxx.apps.googleusercontent.com" value="' +
        esc(localStorage.getItem('nh-google-client-id') || '') + '">' +
        '<label>Apple Services ID</label><input id="aiAppleServicesId" placeholder="com.contoh.nhaffiliate" value="' +
        esc(localStorage.getItem('nh-apple-services-id') || '') + '">' +
        '<button class="big ghost" id="aiSimpanLoginCfg" type="button">Simpan Pengaturan Login</button></details>' +
        '<label>Email</label><input id="aiEmail" type="email" autocomplete="username" placeholder="nama@email.com">' +
        '<label>Kata sandi (minimal 6 karakter)</label><input id="aiSandi" type="password" autocomplete="current-password">' +
        '<button class="big" id="aiMasuk" type="button">Masuk</button>' +
        '<button class="big ghost" id="aiDaftar" type="button">Daftar akun baru di perangkat ini</button>' +
        '<details class="lanjutan"><summary>Login cloud Supabase (opsional, proyek milikmu)</summary>' +
        '<p><small>Hanya aktif bila kamu mengisi URL + anon key Supabase proyekmu sendiri. ' +
        'Tanpa itu tidak ada login cloud dan tidak ada login palsu.</small></p>' +
        '<label>URL Supabase</label><input id="aiSupaUrl" placeholder="https://xxxx.supabase.co">' +
        '<label>Anon key Supabase</label><input id="aiSupaAnon" type="password" autocomplete="off">' +
        '<button class="big ghost" id="aiSupaMasuk" type="button">Masuk via Supabase</button></details>';
    }
    html += '</div>';

    html += '<div class="aiKartu"><h3 style="margin-top:0">🤖 Pilih AI per kemampuan</h3>' +
      '<p><small>Gemini, Claude, dan ChatGPT memakai kunci API milikmu sendiri. ' +
      '<b>Muse</b> bukan kunci yang ditempel: Muse membuat gambar adegan penting bersamamu di chat, ' +
      'lalu kamu unggah di langkah Gambar Adegan. Tanpa kunci, jalur gratis tetap jalan berlabel jelas.</small></p>';
    Object.keys(KEMAMPUAN).forEach(function (kem) {
      html += '<label>' + KEMAMPUAN[kem].label + '</label>' +
        '<select id="aiPilih-' + kem + '">' + opsiHTML(kem) + '</select>';
    });
    html += '<button class="big ghost" id="aiHook" type="button">💡 Buat Kalimat Pembuka pakai AI terpilih</button>' +
      '<button class="big ghost" id="aiNaskah" type="button">✍️ Buat Naskah pakai AI terpilih</button>' +
      '<button class="big ghost" id="aiGambar" type="button">🖼️ Buat 1 Gambar Adegan pakai AI terpilih</button>' +
      '<button class="big ghost" id="aiSuara" type="button">🎙️ Buat Suara Contoh pakai AI terpilih</button>' +
      '<div id="multiAiStatus" style="margin-top:12px"></div><div id="multiAiHasil"></div></div>';

    html += '<div class="aiKartu"><h3 style="margin-top:0">🔑 Kunci API milikmu</h3>' +
      '<p><small>Buat dan masukkan sendiri kuncimu — jangan pernah kirim lewat chat. ' +
      (sesi ? 'Kunci disimpan terenkripsi (AES-GCM) di perangkat ini; hanya ujungnya yang tampil.'
        : 'Tanpa login, kunci hanya dipakai selama sesi ini dan tidak disimpan. Masuk untuk menyimpan terenkripsi.') +
      ' Permintaan langsung dari browser ke provider, tidak lewat server aplikasi.</small></p>';
    KUNCI_FIELD.forEach(function (f) {
      html += '<label>' + esc(f[1]) + (k[f[0]] ? ' — tersimpan ' + esc(ujungKunci(k[f[0]])) : '') + '</label>' +
        '<input type="password" id="aiKunci-' + f[0] + '" autocomplete="off" placeholder="' +
        (k[f[0]] ? 'isi untuk mengganti' : 'tempel kunci di sini') + '">';
    });
    html += '<div class="note"><b>Belum punya kunci? Buat sekali saja, gratis untuk Gemini:</b><br>' +
      '1️⃣ Ketuk tombol di bawah, masuk dengan akun Google-mu di AI Studio.<br>' +
      '2️⃣ Ketuk <b>Create API key</b>, salin kuncinya.<br>' +
      '3️⃣ Kembali ke sini, tempel di kolom Kunci Gemini, ketuk Simpan Kunci. Sesudah itu generate gambar/naskah langsung dari aplikasi ini.<br>' +
      '<a class="dl" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">🔑 Buat kunci Gemini gratis</a> ' +
      '<a class="dl" href="https://platform.openai.com/api-keys" target="_blank" rel="noopener">Buat kunci OpenAI</a> ' +
      '<a class="dl" href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">Buat kunci Claude</a></div>' +
      '<button class="big" id="aiSimpanKunci" type="button">Simpan Kunci</button>' +
      '<button class="big ghost" id="aiHapusKunci" type="button">Hapus Semua Kunci</button></div>';

    if (sesi) {
      html += '<div class="aiKartu"><h3 style="margin-top:0">☁️ Supabase (opsional)</h3>' +
        '<label>URL Supabase proyekmu</label><input id="aiSupaUrl2" value="' + esc(sesi.supabase.url || '') + '" placeholder="https://xxxx.supabase.co">' +
        '<label>Anon key</label><input id="aiSupaAnon2" type="password" autocomplete="off" placeholder="' +
        (sesi.supabase.anon ? 'tersimpan ' + esc(ujungKunci(sesi.supabase.anon)) : 'tempel anon key') + '">' +
        '<button class="big ghost" id="aiSimpanSupa" type="button">Simpan Supabase</button></div>';
    }
    isi.innerHTML = html;
    pasangAksi();
  }
  function sibuk(teks) { statusAI('<p class="note">⏳ ' + esc(teks) + '</p>'); }
  function gagal(e) {
    statusAI('<p class="note">⚠️ ' + esc(e.message || e) +
      '<br>Jalur gratis lokal tetap bisa dipakai: tombol kalimat pembuka/naskah biasa, Pollinations, presenter rig, Piper.</p>');
  }
  function pasangAksi() {
    var b;
    if ((b = $('aiMasuk'))) b.onclick = async function () {
      try { await masuk($('aiEmail').value, $('aiSandi').value); statusAI('<p class="note">✅ Berhasil masuk. Kunci & pilihan AI-mu dimuat dari brankas terenkripsi.</p>'); }
      catch (e) { gagal(e); }
    };
    if ((b = $('aiDaftar'))) b.onclick = async function () {
      try { await daftar($('aiEmail').value, $('aiSandi').value); statusAI('<p class="note">✅ Akun lokal dibuat dan kamu sudah masuk. Simpan kata sandimu baik-baik — tanpa itu brankas kunci tidak bisa dibuka.</p>'); }
      catch (e) { gagal(e); }
    };
    if ((b = $('aiSimpanLoginCfg'))) b.onclick = function () {
      localStorage.setItem('nh-google-client-id', $('aiGoogleClientId').value.trim());
      localStorage.setItem('nh-apple-services-id', $('aiAppleServicesId').value.trim());
      statusAI('<p class="note">✅ Pengaturan login tersimpan di perangkat ini. Sekarang ketuk Masuk dengan Google/Apple.</p>');
    };
    if ((b = $('aiGoogle'))) b.onclick = function () {
      var cid = localStorage.getItem('nh-google-client-id') || '';
      if (!cid) {
        statusAI('<p class="note">Login Google belum dikonfigurasi. Buat Client ID sekali di Google Cloud Console ' +
          '(APIs &amp; Services → Credentials → OAuth client ID → Web application, tambahkan alamat aplikasi ini sebagai ' +
          'Authorized JavaScript origin), lalu tempel di Pengaturan login Google/Apple di atas. ' +
          'Atau aktifkan provider Google di Supabase proyekmu. Tanpa itu kami tidak membuat login palsu.<br>' +
          'Sambil menunggu, akun lokal + kunci Gemini gratis di bawah sudah cukup untuk generate.</p>');
        return;
      }
      sibuk('Membuka login Google…');
      var s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.onload = function () {
        try {
          google.accounts.id.initialize({
            client_id: cid,
            callback: function (resp) {
              try {
                var payload = JSON.parse(atob(resp.credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
                statusAI('<p class="note">✅ Masuk dengan Google sebagai <b>' + esc(payload.email || '') + '</b>. ' +
                  'Ini login aplikasi saja — untuk generate Gemini tetap tempel kunci Gemini gratis sekali di bawah ' +
                  '(tersimpan terenkripsi bila kamu juga masuk akun lokal).</p>');
                var btn = $('btnAkunAI'); if (btn) btn.textContent = '👤 ' + (payload.name || payload.email || 'Google') + ' • AI';
              } catch (e) { gagal(new Error('Balasan login Google tidak terbaca.')); }
            }
          });
          google.accounts.id.prompt();
        } catch (e) { gagal(e); }
      };
      s.onerror = function () { gagal(new Error('Skrip login Google tidak terjangkau.')); };
      document.head.appendChild(s);
    };
    if ((b = $('aiApple'))) b.onclick = function () {
      var sid = localStorage.getItem('nh-apple-services-id') || '';
      if (!sid) {
        statusAI('<p class="note">Login Apple butuh konfigurasi Apple Developer: Services ID, domain terverifikasi, ' +
          'dan return URL di developer.apple.com. Tempel Services ID-nya di Pengaturan login Google/Apple di atas bila sudah punya. ' +
          'Tanpa itu kami tidak membuat login palsu. Akun lokal + kunci Gemini gratis tetap jalan.</p>');
        return;
      }
      sibuk('Membuka login Apple…');
      var s = document.createElement('script');
      s.src = 'https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js';
      s.onload = async function () {
        try {
          AppleID.auth.init({ clientId: sid, scope: 'name email', redirectURI: location.href.split('#')[0], usePopup: true });
          var hasil = await AppleID.auth.signIn();
          statusAI('<p class="note">✅ Masuk dengan Apple berhasil. Ini login aplikasi saja — generate tetap memakai kunci provider di bawah.</p>');
        } catch (e) { gagal(new Error('Login Apple gagal/dibatalkan. Periksa Services ID + domain terverifikasi.')); }
      };
      s.onerror = function () { gagal(new Error('Skrip login Apple tidak terjangkau.')); };
      document.head.appendChild(s);
    };
    if ((b = $('aiKeluar'))) b.onclick = function () { keluar(); };
    if ((b = $('aiHapusAkun'))) b.onclick = async function () {
      if (confirm('Hapus akun lokal ini beserta kunci tersimpannya dari perangkat ini?')) await hapusAkun();
    };
    if ((b = $('aiSupaMasuk'))) b.onclick = async function () {
      try {
        pilihanTamu._supa = null;
        var cfg = { url: $('aiSupaUrl').value.trim(), anon: $('aiSupaAnon').value.trim() };
        var simpan = sesi; sesi = { supabase: cfg };
        var j = await supabaseMasuk($('aiEmail').value.trim(), $('aiSandi').value);
        sesi = simpan;
        statusAI('<p class="note">✅ Login Supabase berhasil untuk ' + esc(j.user && j.user.email || '') +
          '. Untuk menyimpan kunci terenkripsi tetap pakai akun lokal di atas.</p>');
      } catch (e) { sesi = null; gagal(e); }
    };
    Object.keys(KEMAMPUAN).forEach(function (kem) {
      var s = $('aiPilih-' + kem);
      if (s) s.onchange = async function () {
        pilihanAktif()[kem] = s.value;
        if (sesi) await simpanBrankas();
        statusAI('<p class="note">✅ ' + esc(KEMAMPUAN[kem].label) + ' sekarang memakai <b>' +
          esc(PROVIDER[s.value].nama) + '</b>.</p>');
      };
    });
    if ((b = $('aiSimpanKunci'))) b.onclick = async function () {
      var k = kunciAktif(), ada = false;
      KUNCI_FIELD.forEach(function (f) {
        var v = $('aiKunci-' + f[0]).value.trim();
        if (v) { k[f[0]] = v; ada = true; }
        $('aiKunci-' + f[0]).value = '';
      });
      /* samakan dengan kolom kunci lama di langkah gambar */
      if (k.gemini && $('kunciGemini')) $('kunciGemini').value = k.gemini;
      if (k.pollinations && $('kunciPollinations')) $('kunciPollinations').value = k.pollinations;
      if (k.huggingface && $('kunciHF')) $('kunciHF').value = k.huggingface;
      if (sesi) await simpanBrankas();
      segarkanUI();
      statusAI('<p class="note">' + (ada ? '✅ Kunci tersimpan' + (sesi ? ' terenkripsi di perangkat ini.' : ' untuk sesi ini saja (masuk untuk menyimpan terenkripsi).')
        : 'Tidak ada kunci baru yang diisi.') + '</p>');
    };
    if ((b = $('aiHapusKunci'))) b.onclick = async function () {
      if (sesi) { sesi.kunci = {}; await simpanBrankas(); } else kunciSesiTamu = {};
      segarkanUI();
      statusAI('<p class="note">✅ Semua kunci dihapus. Jalur gratis tetap jalan.</p>');
    };
    if ((b = $('aiSimpanSupa'))) b.onclick = async function () {
      sesi.supabase.url = $('aiSupaUrl2').value.trim();
      var anon = $('aiSupaAnon2').value.trim();
      if (anon) sesi.supabase.anon = anon;
      await simpanBrankas(); segarkanUI();
      statusAI('<p class="note">✅ Pengaturan Supabase tersimpan terenkripsi.</p>');
    };
    if ((b = $('aiHook'))) b.onclick = async function () {
      sibuk('Meminta kalimat pembuka ke AI terpilih…');
      try {
        var h = await hookAI();
        if (!h) { statusAI('<p class="note">Jalur gratis lokal dipilih — memakai mesin lokal aplikasi.</p>'); $('btnHook').click(); }
        else { tampilHook(h.hooks, h.provider); statusAI('<p class="note">✅ Kalimat pembuka dari ' + esc(h.provider) + ' tampil di langkah Narasi.</p>'); }
      } catch (e) { gagal(e); }
    };
    if ((b = $('aiNaskah'))) b.onclick = async function () {
      sibuk('Meminta naskah ke AI terpilih…');
      try {
        var n = await naskahAI();
        if (!n) { statusAI('<p class="note">Jalur gratis lokal dipilih — memakai mesin lokal aplikasi.</p>'); $('btnScript').click(); }
        else { tampilNaskah(n.adegan, n.provider); statusAI('<p class="note">✅ Naskah dari ' + esc(n.provider) + ' tampil di langkah Narasi. Periksa faktanya sebelum render.</p>'); }
      } catch (e) { gagal(e); }
    };
    if ((b = $('aiGambar'))) b.onclick = async function () {
      var p = pilihanAktif().gambar, k = kunciAktif(), prod = dataProduk();
      var prompt = '2D anime illustration, vertical 9:16, same young Indonesian woman character: soft pink hijab, ' +
        'deep purple long dress with gold belt, gentle face, exactly two arms and two hands naturally connected, ' +
        'correct anatomy, happily demonstrating this product: ' + (prod.nama || 'produk affiliate') +
        ', problem solved: ' + (prod.masalah || '') + ', bright Indonesian home, no text, no watermark';
      sibuk('Meminta gambar adegan ke AI terpilih…');
      try {
        var dataUrl = null, sumber = '';
        if (p === 'muse') {
          statusAI('<p class="note">🖼️ Jalur Muse: minta gambar adegan penting ke Muse di chat (tokoh sama, anatomi benar), ' +
            'lalu unggah hasilnya di langkah Gambar Adegan → Unggah Gambar Sendiri. Itu jalur kualitas terbaik kita.</p>');
          return;
        }
        if (p === 'lokal') {
          statusAI('<p class="note">Jalur lokal dipilih: pakai Presenter Rig di langkah Gambar Adegan (gratis, gerak natural).</p>');
          return;
        }
        if (p === 'pollinations' || (p === 'otomatis' && !k.gemini && !k.chatgpt)) {
          statusAI('<p class="note">Jalur Pollinations gratis: pakai tombol Buat Gambar Adegan di langkah Gambar Adegan (antrean ±46 detik/gambar).</p>');
          return;
        }
        if (p === 'gemini' || (p === 'otomatis' && k.gemini)) {
          if (!k.gemini) throw new Error('Kunci Gemini belum diisi untuk gambar.');
          dataUrl = await gambarGemini(k.gemini, prompt); sumber = 'Gemini (Google)';
        } else {
          if (!k.chatgpt) throw new Error('Kunci ChatGPT belum diisi untuk gambar.');
          dataUrl = await gambarChatGPT(k.chatgpt, prompt); sumber = 'ChatGPT (OpenAI)';
        }
        try { gambarAiFiles.demo = dataUrl; } catch (e) {}
        var img = $('genImg-demo');
        if (img) { img.src = dataUrl; img.style.display = ''; }
        var st = $('genSt-demo');
        if (st) st.textContent = '✅ gambar dari ' + sumber + ' — siap render. Periksa anatomi & warna tokohnya.';
        $('multiAiHasil').innerHTML = '<img src="' + dataUrl + '" style="width:100%;max-width:320px;border-radius:14px;display:block;margin:12px auto">' +
          '<a class="dl" download="adegan-ai.jpg" href="' + dataUrl + '">⬇ Unduh gambar</a>';
        statusAI('<p class="note">✅ Gambar dari ' + esc(sumber) + ' masuk adegan demo dan siap render. Periksa anatomi tokohnya dulu.</p>');
      } catch (e) { gagal(e); }
    };
    if ((b = $('aiSuara'))) b.onclick = async function () {
      var teks = 'Halo! Ini contoh suara narasi untuk video affiliate kamu.';
      var sn = $('sn0'); if (sn && sn.value) teks = sn.value;
      sibuk('Meminta suara ke AI terpilih…');
      try {
        var s = await suaraAI(teks);
        if (!s) {
          statusAI('<p class="note">Jalur gratis lokal dipilih: suara Piper di mode server, atau rekam suara sendiri di langkah Narasi.</p>');
          return;
        }
        var url = URL.createObjectURL(s.blob);
        $('multiAiHasil').innerHTML = '<audio controls src="' + url + '" style="width:100%;margin-top:12px"></audio>' +
          '<a class="dl" download="suara-ai.mp3" href="' + url + '">⬇ Unduh suara</a>' +
          '<p><small>Unggah file ini sebagai suara sendiri di langkah Narasi untuk dipakai di video.</small></p>';
        statusAI('<p class="note">✅ Suara dari ' + esc(s.provider) + ' siap didengar/diunduh.</p>');
      } catch (e) { gagal(e); }
    };
  }

  function bangun() {
    var btn = document.createElement('button');
    btn.id = 'btnAkunAI'; btn.type = 'button'; btn.textContent = '👤 Akun & AI';
    btn.onclick = function () { $('panelAI').style.display = 'block'; segarkanUI(); };
    document.body.appendChild(btn);
    var panel = document.createElement('div');
    panel.id = 'panelAI';
    panel.innerHTML = '<div class="kotak"><button class="tutup" id="panelAITutup" type="button">✕ Tutup</button>' +
      '<h2>👤 Akun &amp; Pengaturan AI</h2>' +
      '<p>Pilih mau pakai AI apa: <b>Gemini, Claude, ChatGPT</b> dengan kunci milikmu sendiri, ' +
      '<b>Muse</b> bersama asisten di chat untuk gambar adegan penting, atau <b>gratis lokal/Pollinations</b> tanpa kunci.</p>' +
      '<div id="panelAIIsi"></div></div>';
    document.body.appendChild(panel);
    $('panelAITutup').onclick = function () { panel.style.display = 'none'; };
    panel.addEventListener('click', function (e) { if (e.target === panel) panel.style.display = 'none'; });

    /* samakan kunci lama yang mungkin sudah terisi di langkah gambar */
    segarkanUI();

    /* tombol hook/naskah biasa ikut pilihan AI bila provider berkunci dipilih */
    [['btnHook', hookAI, function (h) { tampilHook(h.hooks, h.provider); }],
     ['btnScript', naskahAI, function (n) { tampilNaskah(n.adegan, n.provider); }]].forEach(function (cfg) {
      var el = $(cfg[0]); if (!el) return;
      el.addEventListener('click', async function (e) {
        if (providerTeksTerpilih() === 'lokal') return; /* jalur lokal lama */
        e.preventDefault(); e.stopImmediatePropagation();
        var lama = el.textContent; el.disabled = true; el.textContent = '⏳ Meminta ke AI terpilih…';
        try {
          var hasil = await cfg[1]();
          if (hasil) cfg[2](hasil);
        } catch (err) {
          if ($('status')) $('status').textContent = '⚠️ ' + err.message + ' Memakai jalur gratis lokal sebagai cadangan.';
          /* fallback lokal jujur */
          try {
            if (cfg[0] === 'btnHook') tampilHook(window.NHLokal.pilihanHook(dataProduk()), 'mesin lokal (cadangan)');
            else tampilNaskah(window.NHLokal.buatNaskah(dataProduk()), 'mesin lokal (cadangan)');
          } catch (e2) {}
        } finally { el.disabled = false; el.textContent = lama; }
      }, true);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bangun);
  else bangun();

  window.NHMultiAI = {
    daftar: daftar, masuk: masuk, keluar: keluar, hapusAkun: hapusAkun,
    sesi: function () { return sesi ? { email: sesi.email, pilihan: sesi.pilihan, ujungKunci: Object.keys(sesi.kunci).map(function (x) { return x + ujungKunci(sesi.kunci[x]); }) } : null; },
    pilihanAktif: pilihanAktif, providerTeksTerpilih: providerTeksTerpilih,
    hookAI: hookAI, naskahAI: naskahAI, suaraAI: suaraAI
  };
})();
