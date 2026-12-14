(function () {
  const W = 720, H = 1280;
  const LABEL = { hook: null, situasi: 'Pernah ngalamin?', akibat: 'Duh, ribetnya...',
    solusi: 'Coba cara ini!', checklist: 'Kata deskripsinya', podium: 'Ada 3 pilihan',
    demo: 'Lihat cara pakainya', pede: 'Jadi lebih pede', harga: null, cta: null };

  function muatGambar(src) {
    return new Promise((res, rej) => {
      const im = new Image();
      im.onload = () => res(im); im.onerror = rej; im.src = src;
    });
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function ease(p) { // kurva kecepatan masuk-keluar (Filmcraft)
    return window.NHFilmcraftFX ? window.NHFilmcraftFX.Easing.masukKeluar(p)
      : (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2); }
  function subtitleRingkas(teks) {
    const satuan = { nol:0, satu:1, dua:2, tiga:3, empat:4, lima:5, enam:6,
      tujuh:7, delapan:8, sembilan:9 };
    const kata = String(teks || '').split(/\s+/).filter(Boolean);
    const bersih = w => w.toLowerCase().replace(/[^a-z]/g, '');
    const hasil = []; let i = 0;
    while (i < kata.length) {
      let j = i, total = 0, grup = 0, ada = false, terakhirSkala = 1;
      while (j < kata.length) {
        const w = bersih(kata[j]);
        if (w in satuan) { grup += satuan[w]; ada = true; j++; }
        else if (w === 'sepuluh') { grup += 10; ada = true; j++; }
        else if (w === 'sebelas') { grup += 11; ada = true; j++; }
        else if (w === 'seratus') { grup += 100; ada = true; j++; }
        else if (w === 'seribu') { total += 1000; ada = true; j++; }
        else if (w === 'belas' && grup > 0 && grup < 10) { grup += 10; j++; }
        else if (w === 'puluh' && grup > 0) { const u = grup % 10; grup = grup - u + u * 10; j++; }
        else if (w === 'ratus' && grup > 0) { const u = grup % 10; grup = grup - u + u * 100; j++; }
        else if (w === 'ribu' && (grup > 0 || total > 0)) { total += (grup || 1) * 1000; grup = 0; j++; }
        else if (w === 'juta' && (grup > 0 || total > 0)) { total += (grup || 1) * 1000000; grup = 0; j++; }
        else break;
      }
      if (ada && j - i >= 2) {
        const nilai = total + grup;
        const ekor = kata[j - 1].match(/[.,!?;:]*$/)[0];
        if (j < kata.length && bersih(kata[j]) === 'rupiah') {
          hasil.push('Rp' + nilai.toLocaleString('id-ID') + (kata[j].match(/[.,!?;:]*$/)[0] || ekor));
          i = j + 1;
        } else { hasil.push(String(nilai) + ekor); i = j; }
      } else { hasil.push(kata[i]); i++; }
    }
    return hasil.join(' ');
  }

  const PALET = { hook: ['#fde8e8', '#fbd5d5'], situasi: ['#fdf3e3', '#f6d9c8'],
    akibat: ['#e8e4f5', '#d5cdf0'], solusi: ['#e2f5e9', '#c4ecd4'],
    checklist: ['#e3f2fd', '#c2e0f7'], podium: ['#f3e8fd', '#e2cdf7'],
    demo: ['#e2f5e9', '#c4ecd4'], pede: ['#fff4d6', '#ffe3a3'],
    harga: ['#fde8f3', '#fbd0e4'], cta: ['#ffe8d6', '#ffd0ad'] };
  function teksPas(ctx, teks, maksLebar, ukuran) {
    let fs = ukuran;
    ctx.font = 'bold ' + fs + 'px sans-serif';
    while (fs > 18 && ctx.measureText(teks).width > maksLebar) {
      fs -= 2; ctx.font = 'bold ' + fs + 'px sans-serif';
    }
    return fs;
  }
  function gambarTokoh(ctx, cx, cy, skala, beat, t) {
    const s = skala, bob = Math.sin(t * 2.2) * 5 * s;
    ctx.save(); ctx.translate(cx, cy + bob); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.14)';
    ctx.beginPath(); ctx.ellipse(0, 300, 120, 22, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#7c3aed';
    ctx.beginPath();
    ctx.moveTo(-58, -40); ctx.lineTo(58, -40); ctx.lineTo(105, 295);
    ctx.lineTo(-105, 295); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6d28d9';
    ctx.beginPath();
    ctx.moveTo(-58, -40); ctx.lineTo(0, -40); ctx.lineTo(0, 295);
    ctx.lineTo(-105, 295); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d4a017'; ctx.fillRect(-62, 38, 124, 22);
    ctx.fillStyle = '#f5c542'; rr(ctx, -24, 34, 48, 30, 8); ctx.fill();
    const pose = { hook: [[-118, -150], [118, -150]],
      akibat: [[-92, -196], [92, -196]],
      solusi: [[-128, 30], [132, -96]], checklist: [[-128, 30], [140, -70]],
      podium: [[-140, -60], [140, -60]], demo: [[-96, 84], [96, 84]],
      pede: [[-128, 30], [132, -96]], harga: [[-96, 84], [132, -96]],
      cta: [[-128, 30], [140, -70]] }[beat] || [[-128, 30], [128, 30]];
    ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 42; ctx.lineCap = 'round';
    for (const [hx, hy] of pose) {
      ctx.beginPath(); ctx.moveTo(hx < 0 ? -52 : 52, -28);
      ctx.quadraticCurveTo(hx * 0.82, (hy - 28) / 2, hx, hy); ctx.stroke();
    }
    ctx.fillStyle = '#f2c29b';
    for (const [hx, hy] of pose) {
      ctx.beginPath(); ctx.arc(hx, hy, 24, 0, 7); ctx.fill();
    }
    if (['pede', 'solusi', 'harga'].includes(beat)) {
      ctx.strokeStyle = '#f2c29b'; ctx.lineWidth = 15;
      ctx.beginPath(); ctx.moveTo(132, -104); ctx.lineTo(132, -142); ctx.stroke();
    }
    ctx.fillStyle = '#f2a7bb';
    ctx.beginPath(); ctx.ellipse(0, -128, 88, 104, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -52, 96, 52, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#f7d3b3';
    ctx.beginPath(); ctx.ellipse(0, -140, 56, 64, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#33241d';
    ctx.beginPath(); ctx.arc(-21, -148, 6, 0, 7); ctx.arc(21, -148, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = '#b3543f'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    if (['hook', 'akibat', 'situasi'].includes(beat)) ctx.arc(0, -102, 15, Math.PI * 1.15, Math.PI * 1.85);
    else ctx.arc(0, -118, 17, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
    ctx.fillStyle = 'rgba(244,114,182,.5)';
    ctx.beginPath(); ctx.arc(-36, -122, 11, 0, 7); ctx.arc(36, -122, 11, 0, 7); ctx.fill();
    ctx.restore();
  }
  function gambarFallback(ctx, beat, fotoImg, p, t) {
    const fx = window.NHMotionFX;
    const pal = PALET[beat.beat] || PALET.situasi;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, pal[0]); g.addColorStop(1, pal[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    for (const [x, y, r] of [[110, 250, 70], [620, 210, 52], [560, 420, 34], [90, 520, 40]]) {
      ctx.beginPath(); ctx.arc(x, y + Math.sin(t * 1.4 + x) * 6, r, 0, 7); ctx.fill();
    }
    ctx.fillStyle = 'rgba(146,94,52,.28)'; ctx.fillRect(0, 1010, W, H - 1010);
    ctx.fillStyle = 'rgba(146,94,52,.18)'; ctx.fillRect(0, 1010, W, 10);
    const geser = (p - 0.5) * 26; // kamera halus
    if (fotoImg) {
      gambarTokoh(ctx, 205 + geser, 640, 0.92, beat.beat, t);
      const fx = 372, fy = 300, fw = 300, fh = 520;
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,.28)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
      ctx.fillStyle = '#fff'; rr(ctx, fx, fy, fw, fh, 30); ctx.fill();
      ctx.restore();
      ctx.save(); rr(ctx, fx + 12, fy + 12, fw - 24, fh - 24, 22); ctx.clip();
      const skala = Math.max((fw - 24) / fotoImg.width, (fh - 24) / fotoImg.height);
      const dw = fotoImg.width * skala, dh = fotoImg.height * skala;
      ctx.drawImage(fotoImg, fx + fw / 2 - dw / 2, fy + fh / 2 - dh / 2, dw, dh);
      ctx.restore();
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 6; rr(ctx, fx, fy, fw, fh, 30); ctx.stroke();
      ctx.save(); rr(ctx, fx, fy, fw, fh, 30); ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,.20)';
      const kx = fx - 120 + ((t * 130) % (fw + 240));
      ctx.beginPath(); ctx.moveTo(kx, fy + fh); ctx.lineTo(kx + 70, fy);
      ctx.lineTo(kx + 130, fy); ctx.lineTo(kx + 60, fy + fh); ctx.closePath(); ctx.fill();
      ctx.restore();
    } else {
      gambarTokoh(ctx, W / 2 + geser, beat.beat === 'checklist' ? 715 : 620,
        beat.beat === 'checklist' ? 0.92 : 1.12, beat.beat, t);
    }
    ctx.textAlign = 'center';
    if (beat.beat === 'checklist') {
      const items = (beat.checklist && beat.checklist.length ? beat.checklist.slice(0,3) : ['Kata deskripsinya', 'Cek faktanya', 'Baru putuskan']);
      items.forEach((it, i) => {
        const y = 212 + i * 70;
        ctx.fillStyle = 'rgba(255,255,255,.94)'; rr(ctx, 130, y, 460, 60, 30); ctx.fill();
        ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.arc(178, y + 30, 19, 0, 7); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(168, y + 30); ctx.lineTo(176, y + 39);
        ctx.lineTo(190, y + 20); ctx.stroke();
        ctx.fillStyle = '#1f2937'; teksPas(ctx, it, 350, 30);
        ctx.textAlign = 'left'; ctx.fillText(it, 214, y + 41); ctx.textAlign = 'center';
      });
    }
    if (beat.beat === 'podium') {
      [['2', 150, 880, 150], ['1', 300, 800, 230], ['3', 450, 880, 150]].forEach(([n, x, y, h]) => {
        ctx.fillStyle = n === '1' ? '#f59e0b' : '#e5e7eb';
        rr(ctx, x, y, 112, h, 14); ctx.fill();
        ctx.fillStyle = n === '1' ? '#fff' : '#6b7280';
        ctx.font = 'bold 64px sans-serif'; ctx.fillText(n, x + 65, y + 82);
      });
    }
    if (beat.beat === 'harga' && beat.harga) {
      const teks = (fx ? fx.counterHarga(beat.harga, p || 1)
        : 'Rp' + String(beat.harga).replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.'))
        + (beat.contoh ? ' (contoh)' : '');
      teksPas(ctx, teks, 420, 58);
      const w = ctx.measureText(teks).width + 70;
      ctx.fillStyle = '#e11d48'; rr(ctx, W / 2 - w / 2, 208, w, 92, 46); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillText(teks, W / 2, 208 + 62);
    }
    if (beat.produk && !fotoImg && !['checklist','podium','harga'].includes(beat.beat)) {
      const nama = String(beat.produk).slice(0, 42);
      teksPas(ctx, nama, 600, 36);
      const w = ctx.measureText(nama).width + 56;
      ctx.fillStyle = 'rgba(24,38,46,.92)'; rr(ctx, W / 2 - w / 2, 228, w, 64, 32); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillText(nama, W / 2, 228 + 43);
    }
    ctx.textAlign = 'left';
  }

  function validasiTanda(ph, img) {
    if (!ph || !ph.mataKiri || !ph.mataKanan || !ph.mulut) return null;
    const aspek = img.width / img.height;
    const P = pt => ({ x: pt.x * aspek, y: pt.y });
    const a = P(ph.mataKiri), b = P(ph.mataKanan), m = P(ph.mulut);
    for (const pt of [ph.mataKiri, ph.mataKanan, ph.mulut])
      if (pt.x < 0.02 || pt.x > 0.98 || pt.y < 0.02 || pt.y > 0.98) return null;
    if (a.x >= b.x) return null;
    const jarak = Math.hypot(b.x - a.x, b.y - a.y);
    if (jarak < 0.025 || jarak > 0.30) return null;
    if (Math.abs(b.y - a.y) > 0.38 * jarak) return null;
    const dyMulut = m.y - (a.y + b.y) / 2;
    if (dyMulut < 0.45 * jarak || dyMulut > 1.7 * jarak) return null;
    if (Math.abs(m.x - (a.x + b.x) / 2) > 0.35 * jarak) return null;
    return { jarak };
  }
  const cacheWajah = new WeakMap();
  function cekPikselWajah(img, ph, jarak) {
    const kunci = [ph.mataKiri, ph.mataKanan, ph.mulut]
      .map(pt => pt.x.toFixed(3) + ',' + pt.y.toFixed(3)).join('|');
    const lama = cacheWajah.get(img);
    if (lama && lama.kunci === kunci) return lama.hasil;
    let hasil = null;
    try {
      const skala = Math.min(1, 480 / img.width);
      const c = document.createElement('canvas');
      c.width = Math.max(2, Math.round(img.width * skala));
      c.height = Math.max(2, Math.round(img.height * skala));
      const x2 = c.getContext('2d', { willReadFrequently: true });
      x2.drawImage(img, 0, 0, c.width, c.height);
      const ambil = (pt, dx, dy) => {
        const px = Math.min(c.width - 1, Math.max(0, Math.round((pt.x + (dx || 0)) * c.width)));
        const py = Math.min(c.height - 1, Math.max(0, Math.round((pt.y + (dy || 0)) * c.height)));
        const d = x2.getImageData(px, py, 1, 1).data;
        return [d[0], d[1], d[2]];
      };
      const terang = rgb => 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
      const pipi = { x: (ph.mataKiri.x + ph.mataKanan.x) / 2,
                     y: (ph.mataKiri.y + ph.mulut.y) / 2 };
      const kulit = ambil(pipi, jarak * 0.55, 0);
      const kulit2 = ambil(pipi, -jarak * 0.55, 0);
      const skin = terang(kulit) > terang(kulit2) ? kulit : kulit2;
      const gelapMata = pt => {
        let min = 1e9;
        for (const dx of [-0.006, 0, 0.006]) for (const dy of [-0.004, 0, 0.004])
          min = Math.min(min, terang(ambil(pt, dx, dy)));
        return min;
      };
      const mataOk = gelapMata(ph.mataKiri) < terang(skin) - 45 &&
                     gelapMata(ph.mataKanan) < terang(skin) - 45;
      const bibir = ambil(ph.mulut);
      const mulutOk = terang(bibir) < terang(skin) - 22 ||
                      (bibir[0] - bibir[2]) > (skin[0] - skin[2]) + 28;
      if (mataOk || mulutOk)
        hasil = { kedip: mataOk, mulut: mulutOk, kulit: skin, bibir };
    } catch (e) { hasil = null; } // canvas tercemar CORS dsb: overlay mati
    cacheWajah.set(img, { kunci, hasil });
    return hasil;
  }
  function presenterHidup(ctx, img, crop, t, amp, beat) {
    const ph = window.NH_PRESENTER;
    if (!ph || ph.aktif === false || ph.overlayWajah !== true) return;
    if (ph.namaFile && beat && beat.namaFile && ph.namaFile !== beat.namaFile) return;
    if (ph.namaFile && beat && !beat.namaFile && !beat._tandaBerlaku) return;
    const v = validasiTanda(ph, img);
    if (!v) return; // geometri ragu: wajah dibiarkan bersih
    const wajah = cekPikselWajah(img, ph, v.jarak);
    if (!wajah) return;
    const keKanvas = pt => ({
      x: (pt.x * img.width - crop.x) / crop.w * W,
      y: (pt.y * img.height - crop.y) / crop.h * H
    });
    const ka = keKanvas(ph.mataKiri), kb = keKanvas(ph.mataKanan);
    const jarakPx = Math.hypot(kb.x - ka.x, kb.y - ka.y);
    if (jarakPx < 14 || jarakPx > 320) return;
    const faseKedip = t % 3.4;
    const tutup = faseKedip < 0.13 ? Math.sin(faseKedip / 0.13 * Math.PI) : 0;
    if (wajah.kedip && tutup > 0.05) {
      const k = wajah.kulit;
      for (const m of [ka, kb]) {
        const rx = jarakPx * 0.24, ry = Math.max(1.5, jarakPx * 0.11 * tutup);
        ctx.save();
        ctx.fillStyle = 'rgba(' + k[0] + ',' + k[1] + ',' + k[2] + ',.97)';
        ctx.beginPath(); ctx.ellipse(m.x, m.y, rx, ry + 1, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(70,45,35,.8)'; ctx.lineWidth = Math.max(1.5, jarakPx * 0.03);
        ctx.beginPath(); ctx.ellipse(m.x, m.y, rx, ry, 0, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
        ctx.restore();
      }
    }
    if (wajah.mulut && amp > 0.04) {
      const m = keKanvas(ph.mulut);
      const b = wajah.bibir;
      const rx = jarakPx * 0.17;
      const ry = Math.max(1.2, jarakPx * 0.11 * Math.min(1, amp * 1.5));
      ctx.save();
      ctx.fillStyle = 'rgba(' + Math.round(b[0] * 0.62) + ',' + Math.round(b[1] * 0.5) +
        ',' + Math.round(b[2] * 0.55) + ',.92)';
      ctx.beginPath(); ctx.ellipse(m.x, m.y, rx, ry, 0, 0, 7); ctx.fill();
      ctx.restore();
    }
  }

  function elemenBeat(ctx, beat, fotoImg, p) {
    const fx = window.NHMotionFX;
    ctx.save(); ctx.textAlign = 'center';
    if (beat.beat === 'checklist') {
      (beat.checklist && beat.checklist.length ? beat.checklist.slice(0,3)
        : ['Kata deskripsinya', 'Cek faktanya', 'Baru putuskan']).forEach((it, i) => {
        const y = 728 + i * 66;
        ctx.fillStyle = 'rgba(17,24,39,.78)'; rr(ctx, 196, y, 492, 58, 29); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.arc(244, y + 29, 18, 0, 7); ctx.fill();
        if (fx) fx.ikon(ctx, 'centang', 244, y + 29, 13, '#fff');
        ctx.fillStyle = '#fff'; teksPas(ctx, it, 392, 30);
        ctx.textAlign = 'left'; ctx.fillText(it, 280, y + 40); ctx.textAlign = 'center';
      });
    }
    if (beat.beat === 'podium') {
      [['2', 336, 862, 104], ['1', 458, 800, 166], ['3', 580, 862, 104]].forEach(([n, x, y, h]) => {
        ctx.fillStyle = n === '1' ? 'rgba(245,158,11,.95)' : 'rgba(229,231,235,.95)';
        rr(ctx, x, y, 112, h, 14); ctx.fill();
        ctx.fillStyle = n === '1' ? '#fff' : '#6b7280';
        ctx.font = 'bold 58px sans-serif'; ctx.fillText(n, x + 56, y + 70);
        const labV = beat.podium && beat.podium[Number(n) - 1];
        if (labV) { ctx.font = 'bold 25px sans-serif';
          ctx.fillStyle = n === '1' ? '#fff7e0' : '#4b5563';
          teksPas(ctx, labV, 100, 25); ctx.fillText(labV, x + 56, y + 112); }
      });
    }
    if (beat.beat === 'harga' && beat.harga) {
      const teks = (fx ? fx.counterHarga(beat.harga, p || 1)
        : 'Rp' + String(beat.harga).replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.'))
        + (beat.contoh ? ' (contoh)' : '');
      teksPas(ctx, teks, 420, 58);
      const w = ctx.measureText(teks).width + 70;
      ctx.fillStyle = '#e11d48'; rr(ctx, W / 2 - w / 2, 208, w, 92, 46); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillText(teks, W / 2, 208 + 62);
    }
    if (fotoImg && ['solusi', 'demo', 'cta', 'pede'].includes(beat.beat)) {
      const fx = 452, fy = 560, fw = 228, fh = 330;
      ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
      ctx.fillStyle = '#fff'; rr(ctx, fx, fy, fw, fh, 24); ctx.fill();
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.save(); rr(ctx, fx + 10, fy + 10, fw - 20, fh - 20, 18); ctx.clip();
      const skala = Math.max((fw - 20) / fotoImg.width, (fh - 20) / fotoImg.height);
      ctx.drawImage(fotoImg, fx + fw / 2 - fotoImg.width * skala / 2,
        fy + fh / 2 - fotoImg.height * skala / 2, fotoImg.width * skala, fotoImg.height * skala);
      ctx.restore();
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 5; rr(ctx, fx, fy, fw, fh, 24); ctx.stroke();
    }
    ctx.restore(); ctx.textAlign = 'left';
  }

  const FOKUS = { // [fxAwal, fyAwal, fxAkhir, fyAkhir, zoomAkhir]
    hook: [0.5, 0.34, 0.5, 0.58, 1.20], situasi: [0.5, 0.55, 0.5, 0.36, 1.18],
    akibat: [0.5, 0.36, 0.5, 0.52, 1.16], solusi: [0.5, 0.58, 0.5, 0.36, 1.18],
    demo: [0.5, 0.62, 0.5, 0.40, 1.22], pede: [0.5, 0.52, 0.5, 0.34, 1.16],
    harga: [0.5, 0.40, 0.5, 0.34, 1.14], cta: [0.5, 0.44, 0.5, 0.34, 1.15],
    checklist: [0.5, 0.42, 0.5, 0.38, 1.12], podium: [0.5, 0.46, 0.5, 0.40, 1.12] };

  function urutanKeyframe(p, n) {
    const seg = 1 / n;
    const i = Math.min(n - 1, Math.floor(Math.min(0.9999, Math.max(0, p)) / seg));
    const lokal = Math.min(1, Math.max(0, (p - i * seg) / seg));
    const campur = (i < n - 1 && lokal > 0.55) ? ease((lokal - 0.55) / 0.45) : 0;
    return { i, j: Math.min(n - 1, i + 1), lokal, campur };
  }
  function cropPose(beat, img, p, zoomTambah, fyGeser) {
    const fk = FOKUS[beat.beat] || FOKUS.situasi;
    const ep = ease(Math.min(1, Math.max(0, p)));
    const fx = (beat.fx != null ? beat.fx : fk[0] + (fk[2] - fk[0]) * ep);
    const fy = (beat.fy != null ? beat.fy : fk[1] + (fk[3] - fk[1]) * ep) + (fyGeser || 0);
    const zoom = (1.04 + (fk[4] - 1.04) * ep) * (zoomTambah || 1);
    let cw = Math.min(img.width, img.height * 9 / 16), ch = cw * 16 / 9;
    if (ch > img.height) { ch = img.height; cw = ch * 9 / 16; }
    cw /= zoom; ch /= zoom;
    const cx = Math.min(Math.max(fx * img.width, cw / 2), img.width - cw / 2);
    const cy = Math.min(Math.max(fy * img.height, ch / 2), img.height - ch / 2);
    return { x: cx - cw / 2, y: cy - ch / 2, w: cw, h: ch };
  }
  function gambarUrutanAksi(ctx, beat, imgs, p, t, kategori, fotoImg, amp) {
    const u = urutanKeyframe(p, imgs.length);
    const fyGeser = Math.sin(Math.min(1, p) * Math.PI) * 0.05;
    const napas = 1 + 0.004 * Math.sin(t * 1.7); // napas sangat halus saja
    const pose = (img, skala, geserX, alpha) => {
      const crop = cropPose(beat, img, p, skala * napas, fyGeser);
      ctx.save(); ctx.globalAlpha = alpha;
      ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, geserX, 0, W, H);
      ctx.restore();
      return crop;
    };
    const cropKini = pose(imgs[u.i], 1 + 0.045 * u.lokal, 0, 1);
    if (u.campur > 0) {
      pose(imgs[u.j], 1.075 - 0.055 * u.campur, (1 - u.campur) * 34, u.campur);
    }
    presenterHidup(ctx, imgs[u.i], cropKini, t, amp || 0, beat);
    if (window.NHHidupFX)
      window.NHHidupFX.elemenKategori(ctx, W, H, t, p, beat, kategori, amp || 0);
    if (['harga','podium','checklist'].includes(beat.beat)) elemenBeat(ctx, beat, fotoImg, p);
  }
  const PERIODE_SIKLUS = { lambat: 1.6, normal: 1.3, cepat: 0.95 };
  function posisiSiklus(t, kecepatan) {
    const periode = PERIODE_SIKLUS[kecepatan] || 1.45;
    const fase = ((t / periode) % 1 + 1) % 1;
    const tri = fase < 0.5 ? fase * 2 : 2 - fase * 2;
    const u = Math.min(1, Math.max(0, (tri - 0.14) / 0.72));
    return u * u * u * (u * (u * 6 - 15) + 10); // smootherstep
  }
  let kanvasAksi = null;
  function gambarSiklusAksi(ctx, beat, imgs, p, t, kategori, fotoImg, amp) {
    const n = imgs.length;
    const dasar = imgs[Math.floor(n / 2)]; // frame tengah = kunci
    const crop = cropPose(beat, dasar, 0.5, 1.06, 0.02); // tetap, tak berubah
    ctx.drawImage(dasar, crop.x, crop.y, crop.w, crop.h, 0, 0, W, H);
    const pos = posisiSiklus(t, beat.kecepatanAksi) * (n - 1);
    const i = Math.min(n - 2, Math.floor(pos));
    const frac = Math.min(1, Math.max(0, pos - i));
    if (!kanvasAksi) {
      kanvasAksi = document.createElement('canvas');
      kanvasAksi.width = W; kanvasAksi.height = H;
    }
    const kx = kanvasAksi.getContext('2d');
    const lapisAksi = (img, alpha) => {
      if (alpha <= 0.01) return;
      kx.clearRect(0, 0, W, H);
      kx.globalCompositeOperation = 'source-over';
      kx.globalAlpha = 1;
      const c = cropPose(beat, img, 0.5, 1.06, 0.02);
      kx.drawImage(img, c.x, c.y, c.w, c.h, 0, 0, W, H);
      kx.globalCompositeOperation = 'destination-in';
      kx.save();
      kx.translate(W * 0.5, H * 0.70);
      kx.scale(1, 0.58);
      const grad = kx.createRadialGradient(0, 0, W * 0.16, 0, 0, W * 0.44);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(0.70, 'rgba(0,0,0,1)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      kx.fillStyle = grad;
      kx.beginPath(); kx.arc(0, 0, W * 0.44, 0, Math.PI * 2); kx.fill();
      kx.restore();
      kx.globalCompositeOperation = 'source-over';
      ctx.save(); ctx.globalAlpha = alpha;
      ctx.drawImage(kanvasAksi, 0, 0);
      ctx.restore();
    };
    lapisAksi(imgs[i], 1);
    const blend = Math.min(1, Math.max(0, (frac - 0.38) / 0.24));
    if (blend > 0.01) lapisAksi(imgs[i + 1], blend * blend * (3 - 2 * blend));
    if (['harga','podium','checklist'].includes(beat.beat)) elemenBeat(ctx, beat, fotoImg, p);
  }
  function gambarAdegan(ctx, beat, img, p, t, fotoImg, amp) {
    const kategori = beat._kategori || beat.kategoriProduk || 'umum';
    if (beat.modeRig && window.NHRigPresenter) {
      window.NHRigPresenter.gambar(ctx, W, H, beat, t, p, amp, kategori, fotoImg);
      if (['harga','checklist'].includes(beat.beat)) elemenBeat(ctx, beat, null, p);
    } else
    if (Array.isArray(img) && img.length > 2 && beat.siklusAksi) {
      gambarSiklusAksi(ctx, beat, img, p, t, kategori, fotoImg, amp);
    } else if (Array.isArray(img) && img.length > 1) {
      gambarUrutanAksi(ctx, beat, img, p, t, kategori, fotoImg, amp);
    } else if (img) {
      if (Array.isArray(img)) img = img[0];
      const ph = window.NH_PRESENTER;
      const hidup = !ph || ph.aktif !== false;
      const fk = FOKUS[beat.beat] || FOKUS.situasi;
      const ep = ease(Math.min(1, Math.max(0, p)));
      const fx = (beat.fx != null ? beat.fx : fk[0] + (fk[2] - fk[0]) * ep);
      const fy = (beat.fy != null ? beat.fy : fk[1] + (fk[3] - fk[1]) * ep) +
        (beat._cadanganTokoh ? ((beat._variasi || 0) % 3 - 1) * 0.04 : 0);
      const zoom = (beat._cadanganTokoh ? 1.10 : 1.02) +
        (fk[4] - 1.02) * ep + (beat._cadanganTokoh ? (beat._variasi || 0) * 0.03 : 0);
      let cw = Math.min(img.width, img.height * 9 / 16), ch = cw * 16 / 9;
      if (ch > img.height) { ch = img.height; cw = ch * 9 / 16; }
      cw /= zoom; ch /= zoom;
      const cx = Math.min(Math.max(fx * img.width, cw / 2), img.width - cw / 2);
      const cy = Math.min(Math.max(fy * img.height, ch / 2), img.height - ch / 2);
      const crop = { x: cx - cw / 2, y: cy - ch / 2, w: cw, h: ch };
      if (hidup && window.NHHidupFX) {
        window.NHHidupFX.gambarHidup(ctx, img, crop, W, H, t, p, beat, amp || 0);
      } else {
        ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, W, H);
      }
      presenterHidup(ctx, img, crop, t, amp || 0, beat);
      if (window.NHHidupFX)
        window.NHHidupFX.elemenKategori(ctx, W, H, t, p, beat, kategori, amp || 0);
      if (beat._cadanganTokoh || ['harga','podium','checklist'].includes(beat.beat)) elemenBeat(ctx, beat, fotoImg, p);
    } else {
      gambarFallback(ctx, beat, fotoImg, p, t);
      if (window.NHHidupFX)
        window.NHHidupFX.elemenKategori(ctx, W, H, t, p, beat, kategori, amp || 0);
    }
    if (window.NHMotionFX && ['pede','harga','cta','solusi'].includes(beat.beat))
      window.NHMotionFX.kilau(ctx, W, H, t, amp);
    const g2 = ctx.createLinearGradient(0, H - 260, 0, H);
    g2.addColorStop(0, 'rgba(20,16,24,0)'); g2.addColorStop(1, 'rgba(20,16,24,.55)');
    ctx.fillStyle = g2; ctx.fillRect(0, H - 260, W, 260);
  }

  function overlay(ctx, beat, idx, total, p, t) {
    ctx.fillStyle = 'rgba(24,38,46,.75)'; ctx.fillRect(0, 0, W, 9);
    ctx.fillStyle = '#e11d48'; ctx.fillRect(0, 0, W * (idx + 1) / total, 9);
    ctx.font = 'bold 24px sans-serif';
    const lab = beat.contoh ? 'PRODUK CONTOH' : 'TAUTAN AFILIASI';
    const tw = ctx.measureText(lab).width;
    ctx.fillStyle = 'rgba(24,38,46,.94)'; rr(ctx, 30, 26, tw + 38, 50, 25); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillText(lab, 49, 59);
    const pill = beat.labelPenonton !== undefined ? beat.labelPenonton : LABEL[beat.beat];
    if (pill && beat.beat !== 'cta') {
      let fs = 34; ctx.font = 'bold ' + fs + 'px sans-serif';
      while (fs > 20 && ctx.measureText(pill).width > 520) { fs -= 2; ctx.font = 'bold ' + fs + 'px sans-serif'; }
      const pw = ctx.measureText(pill).width + 56;
      const pop = window.NHMotionFX ? window.NHMotionFX.pegas(Math.min(1, p * 3.2)) : 1;
      const skalaPill = 0.55 + 0.45 * pop; // tanpa denyut: label diam, anti kesan goyang
      let pillY = 138;
      if (beat.fy != null && beat.fy < 0.22) pillY = 1010;
      ctx.save(); ctx.translate(W / 2, pillY); ctx.scale(skalaPill, skalaPill);
      ctx.fillStyle = '#facc15'; rr(ctx, -pw / 2, -31, pw, 62, 31); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = '#5a3c00'; ctx.textAlign = 'center';
      ctx.fillText(pill, 0, 11); ctx.textAlign = 'left';
      ctx.restore();
    }
    if (beat.beat === 'cta') {
      ctx.font = 'bold 36px sans-serif';
      const teks = 'CEK LINK DI BAWAH', bw = ctx.measureText(teks).width + 90;
      const denyutCta = 1 + 0.035 * Math.sin((t || 0) * 4.2);
      ctx.save(); ctx.translate(W / 2, 972); ctx.scale(denyutCta, denyutCta);
      ctx.fillStyle = '#e11d48'; rr(ctx, -bw / 2, -42, bw, 84, 42); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
      ctx.fillText(teks, 0, 13); ctx.textAlign = 'left';
      ctx.restore();
    }
    const kata = subtitleRingkas(beat.narasi || '').toUpperCase().split(/\s+/).filter(Boolean);
    if (!kata.length) return;
    const aktif = Math.min(kata.length - 1, Math.floor(p * kata.length));
    const sinematik = beat.gayaSubtitle === 'sinematik';
    let baris = [], fsSub = sinematik ? 34 : 40;
    for (; fsSub >= 28; fsSub -= 3) {
      ctx.font = 'bold ' + fsSub + 'px sans-serif';
      baris = []; let cur = [];
      for (const k of kata) {
        cur.push(k);
        if (ctx.measureText(cur.join(' ')).width > 600) { baris.push(cur.slice(0, -1)); cur = [k]; }
      }
      if (cur.length) baris.push(cur);
      if (baris.length <= 3) break;
    }
    ctx.font = 'bold ' + fsSub + 'px sans-serif';
    let idxKata = 0;
    baris.slice(-3).forEach((b, bi, arr) => {
      const y = 1185 - (arr.length - 1 - bi) * (fsSub + 12);
      const totalW = ctx.measureText(b.join(' ')).width;
      let x = W / 2 - totalW / 2;
      for (const k of b) {
        const kw = ctx.measureText(k).width;
        if (idxKata === aktif) {
          if (!sinematik) { ctx.fillStyle = '#dc2626'; rr(ctx, x - 7, y - fsSub, kw + 14, fsSub + 12, 10); ctx.fill(); }
          const fxk = window.NHMotionFX;
          const fase = (p * kata.length) - aktif;
          const skala = fxk ? 1 + 0.07 * Math.sin(Math.min(1, fase) * Math.PI) * fxk.pegas(Math.min(1, fase * 1.6)) : 1;
          ctx.save(); ctx.translate(x + kw / 2, y - fsSub / 2); ctx.scale(skala, skala);
          ctx.lineWidth = 7 / skala; ctx.strokeStyle = '#111';
          ctx.strokeText(k, -kw / 2, fsSub / 2);
          ctx.fillStyle = sinematik ? '#f5c542' : '#fff'; ctx.fillText(k, -kw / 2, fsSub / 2);
          ctx.restore();
        } else {
          ctx.lineWidth = 7; ctx.strokeStyle = '#111'; ctx.strokeText(k, x, y);
          ctx.fillStyle = '#fff'; ctx.fillText(k, x, y);
        }
        x += kw + ctx.measureText(' ').width; idxKata++;
      }
    });
  }


  const KATA_KATEGORI = {
    fashion: ['baju','gamis','lemari','cermin','berangkat','outfit','dress','kerudung baru','pakaian'],
    dapur: ['cuci piring','piring','sabun cuci','wastafel','dapur','busa sabun'],
    perawatan: ['deodoran','ketiak','bau badan','roll on','antiperspiran'],
    kecantikan: ['skincare','serum','sunscreen','makeup','lipstik','wajah kusam'],
    elektronik: ['lampu sensor','gadget','charger','headset','elektronik','baterai'],
    kesehatan: ['vitamin','suplemen','minyak angin']
  };
  const NAMA_KATEGORI = { fashion:'fashion/baju', dapur:'dapur/cuci piring',
    perawatan:'perawatan diri/deodoran', kecantikan:'kecantikan',
    elektronik:'elektronik', kesehatan:'kesehatan', umum:'umum' };
  function tebakKategori(teks) {
    const t = String(teks || '').toLowerCase().replace(/[-_]/g, ' ');
    let terbaik = null, skor = 0;
    for (const [kat, kata] of Object.entries(KATA_KATEGORI)) {
      const n = kata.filter(k => t.includes(k)).length;
      if (n > skor) { skor = n; terbaik = kat; }
    }
    return skor ? terbaik : null;
  }
  function gerbangAdeganProduk(beats, kategoriProduk) {
    const kat = kategoriProduk || (beats[0] && beats[0].kategoriProduk);
    if (!kat || kat === 'umum') return { ok: true };
    for (const b of beats) {
      const katGambar = b.kategoriGambar || tebakKategori(b.namaFile) ||
        tebakKategori(b.deskripsiGambar);
      if (katGambar && katGambar !== kat)
        return { ok: false, pesan: 'Adegan tidak nyambung produk: produk kategori ' +
          (NAMA_KATEGORI[kat] || kat) + ', tetapi gambar adegan "' + b.beat +
          '" kategori ' + (NAMA_KATEGORI[katGambar] || katGambar) +
          '. Ganti gambar adegan yang sesuai produk, atau ubah kategori produknya. Render dibatalkan.' };
      const katNarasi = tebakKategori(b.narasi);
      if (katNarasi && katNarasi !== kat &&
          ['dapur','perawatan'].includes(katNarasi))
        return { ok: false, pesan: 'Naskah tidak nyambung produk: produk kategori ' +
          (NAMA_KATEGORI[kat] || kat) + ', tetapi narasi adegan "' + b.beat +
          '" soal ' + (NAMA_KATEGORI[katNarasi] || katNarasi) +
          '. Perbaiki naskah/hook agar sesuai kategori produk. Render dibatalkan.' };
    }
    return { ok: true };
  }
  async function render(opts) {
    const beats = opts.beats;
    beats.forEach(b => { if (opts.modeRig) b.modeRig = true; if (opts.gayaSubtitle) b.gayaSubtitle = opts.gayaSubtitle; b._kategori = opts.kategori ||
      (opts.pemahaman && opts.pemahaman.kategori) || b.kategoriProduk || 'umum'; });
    const gerbang = gerbangAdeganProduk(beats, opts.kategori);
    if (!gerbang.ok) throw new Error(gerbang.pesan);
    if (opts.pemahaman) {
      if (!opts.pemahaman.jelas) throw new Error(opts.pemahaman.pertanyaan);
      const terlarang = opts.pemahaman.kataTerlarang || [];
      for (const b of beats) {
        const elemen = [['gambar adegan', b.namaFile], ['narasi', b.narasi],
          ['label', b.labelPenonton], ['properti', b.properti],
          ['latar', b.latar], ['ikon', b.ikon]];
        for (const [jenis, teks] of elemen) {
          const t = String(teks || '').toLowerCase().replace(/[-_]/g, ' ');
          const asing = terlarang.find(k => t.includes(k));
          if (asing) throw new Error('Elemen adegan tidak nyambung produk: ' +
            jenis + ' adegan "' + b.beat + '" menyebut "' + asing +
            '", padahal produknya ' + opts.pemahaman.produk + ' (' +
            opts.pemahaman.tempat + '). Render ditolak.');
        }
      }
    }
    if (window.NHMotionFX) await window.NHMotionFX.fontSiap();
    const imgs = await Promise.all(beats.map(async b => {
      const urutan = (b.keyframes && b.keyframes.length > 1) ? b.keyframes.slice(0, 6)
        : (b.img ? [b.img] : []);
      if (!urutan.length) return null;
      const termuat = (await Promise.all(urutan.map(src => muatGambar(src).catch(() => null)))).filter(Boolean);
      if (!termuat.length) return null;
      b._aksiBerurutan = termuat.length > 1;
      return termuat.length > 1 ? termuat : termuat[0];
    }));
    const idxTokoh = imgs.findIndex(Boolean);
    if (idxTokoh >= 0 && !opts.modeRig) {
      beats.forEach((b, i) => {
        if (!imgs[i]) {
          imgs[i] = Array.isArray(imgs[idxTokoh]) ? imgs[idxTokoh][0] : imgs[idxTokoh];
          b._cadanganTokoh = true;
          b._variasi = i;
          if (b.fx == null) b.fx = beats[idxTokoh].fx;
          if (b.fy == null) b.fy = beats[idxTokoh].fy;
        }
      });
    }
    let infoWarna = null;
    if (window.NHFilmcraftFX) {
      const hasilWarna = window.NHFilmcraftFX.samakanWarna(imgs);
      if (hasilWarna.imgs) imgs.splice(0, imgs.length, ...hasilWarna.imgs);
      infoWarna = hasilWarna;
    }
    const fotos = await Promise.all(beats.map(b => (b.foto && (opts.modeRig || b.modeRig || (!b.img && !(b.keyframes && b.keyframes.length)) || b._cadanganTokoh)) ? muatGambar(b.foto).catch(() => null) : null));
    let durasi = beats.map(b => Math.min(3.4, Math.max(2.2, (b.narasi || '').length / 15)));
    let audioCtx = null, audioSrc = null, dest = null, analyser = null;
    let infoLoudness = null;
    if (opts.audioDataUrl) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const buf = await (await fetch(opts.audioDataUrl)).arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(buf);
      durasi = window.NHFilmcraftFX
        ? window.NHFilmcraftFX.durasiDariAudio(beats, decoded.duration)
        : beats.map(b => decoded.duration / beats.length);
      audioSrc = audioCtx.createBufferSource(); audioSrc.buffer = decoded;
      dest = audioCtx.createMediaStreamDestination();
      const gainNarasi = audioCtx.createGain();
      if (window.NHFilmcraftFX) {
        infoLoudness = window.NHFilmcraftFX.gainNormalisasi(decoded);
        gainNarasi.gain.value = infoLoudness.gain;
      }
      audioSrc.connect(gainNarasi); gainNarasi.connect(dest);
      analyser = audioCtx.createAnalyser(); analyser.fftSize = 512;
      gainNarasi.connect(analyser);
    }
    let sfxDest = null;
    if (opts.sfx !== false && window.NHMotionFX) {
      if (!audioCtx) { audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        dest = audioCtx.createMediaStreamDestination(); }
      const gainSfx = audioCtx.createGain();
      gainSfx.gain.value = window.NHFilmcraftFX
        ? window.NHFilmcraftFX.GAIN_SFX : 0.13;
      gainSfx.connect(dest);
      sfxDest = gainSfx;
    }
    const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const stream = canvas.captureStream(30);
    if (dest) dest.stream.getAudioTracks().forEach(tr => stream.addTrack(tr));
    const mime = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4',
      'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
      .find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
    if (!mime) throw new Error('MediaRecorder tidak didukung browser ini');
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6000000 });
    const chunks = []; rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    const selesai = new Promise(res => rec.onstop = res);
    const total = durasi.reduce((a, b) => a + b, 0);
    rec.start(250);
    let waktuMulaiAudio = null;
    if (audioSrc) { waktuMulaiAudio = audioCtx.currentTime + 0.05;
      audioSrc.start(waktuMulaiAudio); }
    const mulai = performance.now();
    const qcPerAdegan = []; const tandaPerAdegan = [];
    await new Promise(res => {
      function frame(now) {
        const t = (audioSrc && window.NHFilmcraftFX)
          ? window.NHFilmcraftFX.jamAudio(audioCtx, waktuMulaiAudio)
          : (now - mulai) / 1000;
        if (t >= total) return res();
        let acc = 0, i = 0;
        while (i < beats.length - 1 && t >= acc + durasi[i]) { acc += durasi[i]; i++; }
        const p = Math.min(1, (t - acc) / durasi[i]);
        let amp = 0;
        if (analyser) {
          const data = new Uint8Array(analyser.fftSize);
          analyser.getByteTimeDomainData(data);
          let jml = 0;
          for (const v of data) { const d = (v - 128) / 128; jml += d * d; }
          amp = Math.min(1, Math.sqrt(jml / data.length) * 3.2);
        }
        if (sfxDest && frame._beatTerakhir !== i) {
          frame._beatTerakhir = i;
          window.NHMotionFX.sfx(audioCtx, sfxDest, beats[i].beat === 'harga' ? 'harga' : 'pop');
        }
        const lokal = t - acc;
        if (i > 0 && lokal < 0.38 && !beats[i].modeRig) {
          const q = ease(lokal / 0.38);
          gambarAdegan(ctx, beats[i - 1], imgs[i - 1], 1, t, fotos[i - 1], amp);
          ctx.save();
          ctx.globalAlpha = 0.25 + 0.75 * q;
          ctx.translate(W / 2, H / 2);
          ctx.rotate((1 - q) * 0.035);
          ctx.translate(-W / 2 + (1 - q) * W * 0.22, -H / 2);
          gambarAdegan(ctx, beats[i], imgs[i], p, t, fotos[i], amp);
          ctx.restore();
        } else {
          gambarAdegan(ctx, beats[i], imgs[i], p, t, fotos[i], amp);
        }
        overlay(ctx, beats[i], i, beats.length, p, t);
        if (window.NHFilmcraftFX && p > 0.45 && !qcPerAdegan[i]) {
          qcPerAdegan[i] = Object.assign({ beat: beats[i].beat },
            window.NHFilmcraftFX.qcFrameCanvas(canvas));
          tandaPerAdegan[i] = window.NHFilmcraftFX.tandaFrame(canvas);
        }
        if (opts.onStatus) opts.onStatus(t, total, beats[i].beat);
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
    rec.stop(); await selesai;
    if (audioCtx) audioCtx.close();
    let qcSop = null;
    if (window.NHFilmcraftFX && window.NHFilmcraftFX.qcSubtitleNarasi) {
      const qcSub = window.NHFilmcraftFX.qcSubtitleNarasi(beats, subtitleRingkas);
      const qcBeku = window.NHFilmcraftFX.qcBeku(tandaPerAdegan);
      qcSop = { subtitle: qcSub, beku: qcBeku,
        verdict: (qcSub.every(q => q.ok) && qcBeku.ok)
          ? 'perlu-periksa-mata' : 'gagal' };
      const subGagal = qcSub.filter(q => !q.ok);
      if (subGagal.length) throw new Error('QC subtitle gagal, unduh ditahan: ' +
        subGagal.map(q => 'adegan ' + q.beat + ' ' + q.masalah.join(', ')).join('; '));
    }
    const qcGagal = qcPerAdegan.filter(q => q && !q.ok);
    if (qcGagal.length) throw new Error('QC frame gagal, unduh ditahan: ' +
      qcGagal.map(q => 'adegan ' + q.beat + ' ' + q.masalah.join(', ')).join('; '));
    if (window.NHFilmcraftFX) window.NHFilmcraftFX.catatPerintah('render-browser',
      { adegan: beats.length, durasi: +total.toFixed(2),
        loudnessDb: infoLoudness ? +infoLoudness.sesudahRmsDb.toFixed(1) : null,
        warnaTerkoreksi: infoWarna ? infoWarna.terkoreksi : 0 });
    return { blob: new Blob(chunks, { type: mime.split(';')[0] }),
             mime, durasi: total, ekstensi: mime.includes('mp4') ? 'mp4' : 'webm',
             qc: qcPerAdegan, qcSop, loudness: infoLoudness, warna: infoWarna };
  }
  window.NHBrowserRender = { render, _gambarAdegan: gambarAdegan, _overlay: overlay, _muatGambar: muatGambar, _validasiTanda: validasiTanda, _cekPikselWajah: cekPikselWajah, _subtitleRingkas: subtitleRingkas, _labelPenonton: LABEL, _gerbangAdeganProduk: gerbangAdeganProduk, _urutanKeyframe: urutanKeyframe, _posisiSiklus: posisiSiklus, _periodeSiklus: PERIODE_SIKLUS };
})();
