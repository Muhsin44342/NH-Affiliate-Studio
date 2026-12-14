(function () {
  'use strict';

  const Easing = {
    linear: p => p,
    masukKeluar: p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2,
    keluar: p => 1 - Math.pow(1 - p, 3),
    masuk: p => p * p * p,
    pop: p => { const c = 1.70158, q = p - 1; return 1 + (c + 1) * q * q * q + c * q * q; },
  };
  function keyframe(titik, p, easing) {
    const e = Easing[easing] || Easing.masukKeluar;
    if (p <= titik[0][0]) return titik[0][1];
    for (let i = 1; i < titik.length; i++) {
      if (p <= titik[i][0]) {
        const [t0, v0] = titik[i - 1], [t1, v1] = titik[i];
        return v0 + (v1 - v0) * e((p - t0) / Math.max(1e-6, t1 - t0));
      }
    }
    return titik[titik.length - 1][1];
  }

  function durasiDariAudio(beats, durasiAudio) {
    const bobot = beats.map(b => Math.max(8, (b.narasi || '').length));
    const totalBobot = bobot.reduce((a, b) => a + b, 0);
    const durasi = bobot.map(w => durasiAudio * w / totalBobot);
    const selisih = durasiAudio - durasi.reduce((a, b) => a + b, 0);
    durasi[durasi.length - 1] += selisih;
    return durasi;
  }
  function jamAudio(audioCtx, waktuMulaiAudio) {
    return Math.max(0, audioCtx.currentTime - waktuMulaiAudio);
  }

  function ukurLoudness(buffer) {
    let jumlahKuadrat = 0, n = 0, peak = 0;
    for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
      const data = buffer.getChannelData(ch);
      const langkah = Math.max(1, Math.floor(data.length / 200000));
      for (let i = 0; i < data.length; i += langkah) {
        const v = data[i];
        jumlahKuadrat += v * v; n++;
        const a = Math.abs(v); if (a > peak) peak = a;
      }
    }
    const rms = Math.sqrt(jumlahKuadrat / Math.max(1, n));
    return { rms, peak,
      rmsDb: 20 * Math.log10(Math.max(1e-9, rms)),
      peakDb: 20 * Math.log10(Math.max(1e-9, peak)) };
  }
  function gainNormalisasi(buffer, targetRmsDb) {
    const ukur = ukurLoudness(buffer);
    const target = (targetRmsDb == null ? -16 : targetRmsDb);
    let gainDb = target - ukur.rmsDb;
    gainDb = Math.min(gainDb, -1 - ukur.peakDb);
    gainDb = Math.max(-12, Math.min(12, gainDb)); // batas wajar
    return { gain: Math.pow(10, gainDb / 20), gainDb,
      sebelum: ukur, sesudahRmsDb: ukur.rmsDb + gainDb,
      sesudahPeakDb: ukur.peakDb + gainDb };
  }
  const GAIN_SFX = Math.pow(10, -18 / 20);

  function ukurWarna(img) {
    const c = document.createElement('canvas'); c.width = 48; c.height = 48;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0, 48, 48);
    const d = x.getImageData(0, 0, 48, 48).data;
    let terang = 0, jenuh = 0, n = 0;
    for (let i = 0; i < d.length; i += 16) {
      const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
      const maks = Math.max(r, g, b), min = Math.min(r, g, b);
      terang += 0.2126 * r + 0.7152 * g + 0.0722 * b;
      jenuh += maks === 0 ? 0 : (maks - min) / maks;
      n++;
    }
    return { terang: terang / n, jenuh: jenuh / n };
  }
  function median(arr) {
    const s = arr.slice().sort((a, b) => a - b);
    return s.length % 2 ? s[(s.length - 1) / 2]
      : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
  }
  const jepit = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  function samakanWarna(imgs) {
    const datar = [];
    const kumpul = v => { if (Array.isArray(v)) v.forEach(kumpul);
      else if (v) datar.push(v); };
    imgs.forEach(kumpul);
    if (datar.length < 2) return { terkoreksi: 0, catatan: [] };
    let ukuran;
    try { ukuran = datar.map(ukurWarna); } catch (e) {
      return { terkoreksi: 0, catatan: ['warna tidak terukur: ' + e.message] };
    }
    const targetTerang = median(ukuran.map(u => u.terang));
    const targetJenuh = median(ukuran.map(u => u.jenuh));
    const peta = new Map(); const catatan = [];
    datar.forEach((img, i) => {
      const u = ukuran[i];
      const b = jepit(targetTerang / Math.max(0.05, u.terang), 0.90, 1.10);
      const s = jepit(targetJenuh / Math.max(0.05, u.jenuh), 0.90, 1.10);
      if (Math.abs(b - 1) < 0.015 && Math.abs(s - 1) < 0.015) return;
      const c = document.createElement('canvas');
      c.width = img.naturalWidth || img.width;
      c.height = img.naturalHeight || img.height;
      const x = c.getContext('2d');
      x.filter = 'brightness(' + b.toFixed(3) + ') saturate(' + s.toFixed(3) + ')';
      x.drawImage(img, 0, 0);
      peta.set(img, c);
      catatan.push('gambar ' + (i + 1) + ': terang x' + b.toFixed(2) +
        ' jenuh x' + s.toFixed(2));
    });
    const ganti = v => Array.isArray(v) ? v.map(ganti)
      : (peta.get(v) || v);
    return { imgs: imgs.map(ganti), terkoreksi: peta.size, catatan,
      targetTerang, targetJenuh };
  }

  const KUNCI_PROYEK = 'nh-proyek-autosave';
  const KUNCI_RIWAYAT = 'nh-riwayat-perintah';
  function autosaveProyek(data) {
    try {
      const simpan = Object.assign({}, data, { tersimpanPada: Date.now() });
      localStorage.setItem(KUNCI_PROYEK, JSON.stringify(simpan));
      return true;
    } catch (e) { return false; }
  }
  function muatAutosave() {
    try { return JSON.parse(localStorage.getItem(KUNCI_PROYEK) || 'null'); }
    catch (e) { return null; }
  }
  function catatPerintah(nama, detail) {
    try {
      const riwayat = JSON.parse(localStorage.getItem(KUNCI_RIWAYAT) || '[]');
      riwayat.push({ nama, detail: detail || {}, pada: Date.now() });
      localStorage.setItem(KUNCI_RIWAYAT,
        JSON.stringify(riwayat.slice(-50)));
      return riwayat.length;
    } catch (e) { return 0; }
  }
  function riwayatPerintah() {
    try { return JSON.parse(localStorage.getItem(KUNCI_RIWAYAT) || '[]'); }
    catch (e) { return []; }
  }

  function qcFrameCanvas(canvas) {
    const c = document.createElement('canvas'); c.width = 72; c.height = 128;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(canvas, 0, 0, 72, 128);
    const d = x.getImageData(0, 0, 72, 128).data;
    let terang = 0, n = 0; const warna = new Set();
    for (let i = 0; i < d.length; i += 16) {
      terang += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
      warna.add((d[i] >> 5) + ',' + (d[i + 1] >> 5) + ',' + (d[i + 2] >> 5));
      n++;
    }
    const rataTerang = terang / n;
    const masalah = [];
    if (rataTerang < 0.03) masalah.push('frame nyaris hitam/kosong');
    if (rataTerang > 0.97) masalah.push('frame nyaris putih kosong');
    if (warna.size < 12) masalah.push('frame nyaris satu warna (' +
      warna.size + ' warna), isi adegan tidak terlihat');
    return { ok: masalah.length === 0, rataTerang,
      jumlahWarna: warna.size, masalah };
  }

  function tokenTeks(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/).filter(Boolean);
  }
  function qcSubtitleNarasi(beats, ringkas) {
    const hasil = [];
    for (const b of beats) {
      const narasi = tokenTeks(b.narasi);
      const sub = tokenTeks(ringkas ? ringkas(b.narasi || '') : b.narasi);
      const dp = Array.from({ length: narasi.length + 1 },
        () => new Array(sub.length + 1).fill(0));
      for (let i = 1; i <= narasi.length; i++)
        for (let j = 1; j <= sub.length; j++)
          dp[i][j] = narasi[i - 1] === sub[j - 1]
            ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      const rasio = narasi.length ? dp[narasi.length][sub.length] / narasi.length : 1;
      hasil.push({ beat: b.beat, rasio: +rasio.toFixed(3),
        ok: rasio >= 0.85,
        masalah: rasio >= 0.85 ? [] :
          ['subtitle kehilangan kata narasi (' + Math.round(rasio * 100) + '% cocok)'] });
    }
    return hasil;
  }
  function tandaFrame(canvas) {
    const c = document.createElement('canvas'); c.width = 36; c.height = 64;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(canvas, 0, 0, 36, 64);
    const d = x.getImageData(0, 0, 36, 64).data, out = [];
    for (let i = 0; i < d.length; i += 16)
      out.push(Math.round((0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 16));
    return out;
  }
  function qcBeku(tandaPerAdegan) {
    const masalah = [];
    for (let i = 1; i < tandaPerAdegan.length; i++) {
      const a = tandaPerAdegan[i - 1], b = tandaPerAdegan[i];
      if (!a || !b) continue;
      let beda = 0;
      for (let k = 0; k < Math.min(a.length, b.length); k++)
        if (Math.abs(a[k] - b[k]) > 1) beda++;
      if (beda / a.length < 0.02)
        masalah.push('adegan ' + (i + 1) + ' nyaris identik adegan sebelumnya (beku?)');
    }
    return { ok: masalah.length === 0, masalah };
  }

  window.NHFilmcraftFX = { Easing, keyframe, durasiDariAudio, jamAudio,
    ukurLoudness, gainNormalisasi, GAIN_SFX, ukurWarna, samakanWarna,
    autosaveProyek, muatAutosave, catatPerintah, riwayatPerintah,
    qcFrameCanvas, qcSubtitleNarasi, tandaFrame, qcBeku };
})();
