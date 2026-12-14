(function () {
  const KULIT = '#f6c79b', KULIT_GELAP = '#e8a97e';
  const HIJAB = '#f49ac1', HIJAB_GELAP = '#e2739f', HIJAB_TERANG = '#ffc2d6';
  const GAUN = '#7c3aed', GAUN_GELAP = '#5b21b6', GAUN_TERANG = '#9d6bff';
  const EMAS = '#d4a017', EMAS_TERANG = '#f5c542';

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  const jepit = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  function pegas(u) {
    u = jepit(u, 0, 1);
    return 1 - Math.exp(-5.2 * u) * Math.cos(7.5 * u);
  }
  function halus(u) { u = jepit(u, 0, 1); return u * u * (3 - 2 * u); }

  function latar(ctx, W, H, kategori, t) {
    const pal = {
      dapur: ['#fff3df', '#ffe0bd'], fashion: ['#fdeef6', '#f9d3e6'],
      perawatan: ['#e6f7f5', '#c8ece7'], kecantikan: ['#fdeef3', '#f8d7e4'],
      elektronik: ['#e8eefc', '#ccdaf7'], umum: ['#fdf6e9', '#f3e2c2']
    }[kategori] || ['#fdf6e9', '#f3e2c2'];
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, pal[0]); g.addColorStop(1, pal[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    for (const [x, y, r] of [[96, 300, 64], [636, 250, 46], [600, 470, 30], [70, 560, 34]]) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    if (kategori === 'dapur') {
      ctx.fillStyle = '#fff'; rr(ctx, 36, 210, 196, 250, 18); ctx.fill();
      ctx.fillStyle = '#bfe6f7'; rr(ctx, 50, 224, 168, 222, 12); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(134, 224); ctx.lineTo(134, 446);
      ctx.moveTo(50, 335); ctx.lineTo(218, 335); ctx.stroke();
      ctx.fillStyle = '#f7c948'; ctx.beginPath(); ctx.arc(96, 278, 26, 0, 7); ctx.fill();
      ctx.fillStyle = '#a9744f';
      rr(ctx, 496, 330, 196, 16, 8); ctx.fill();
      rr(ctx, 496, 452, 196, 16, 8); ctx.fill();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#d8c9b8'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(532 + i * 44, 300, 17, 32, 0, 0, 7); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(532 + i * 44, 424, 17, 30, 0, 0, 7); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#c98d5e'; ctx.fillRect(0, 986, W, H - 986);
      ctx.fillStyle = '#b57a4e'; ctx.fillRect(0, 986, W, 14);
      ctx.fillStyle = '#9fb3bd'; rr(ctx, 356, 962, 320, 66, 20); ctx.fill();
      ctx.fillStyle = '#7e97a3'; rr(ctx, 378, 976, 276, 40, 16); ctx.fill();
      ctx.strokeStyle = '#8fa6b3'; ctx.lineWidth = 17; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(636, 986); ctx.lineTo(636, 896);
      ctx.quadraticCurveTo(636, 862, 598, 862); ctx.lineTo(566, 862); ctx.stroke();
      ctx.fillStyle = '#8fa6b3'; rr(ctx, 550, 852, 34, 26, 8); ctx.fill();
    } else if (kategori === 'fashion') {
      ctx.fillStyle = '#b5835a'; rr(ctx, 30, 220, 210, 560, 16); ctx.fill();
      ctx.fillStyle = '#96683f'; rr(ctx, 46, 238, 84, 524, 10); ctx.fill();
      rr(ctx, 140, 238, 84, 524, 10); ctx.fill();
      ctx.fillStyle = EMAS_TERANG;
      ctx.beginPath(); ctx.arc(122, 500, 8, 0, 7); ctx.arc(148, 500, 8, 0, 7); ctx.fill();
      for (const [x, c] of [[66, '#f49ac1'], [100, '#7c3aed'], [164, '#38b2ac'], [196, '#f6c453']]) {
        ctx.fillStyle = c;
        ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x + 24, 300);
        ctx.lineTo(x + 30, 470); ctx.lineTo(x - 6, 470); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#d9b380'; rr(ctx, 520, 226, 164, 470, 80); ctx.fill();
      ctx.fillStyle = '#cfeef7'; rr(ctx, 536, 242, 132, 438, 64); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(566, 620); ctx.lineTo(646, 330); ctx.stroke();
      ctx.fillStyle = '#c98d5e'; ctx.fillRect(0, 1030, W, H - 1030);
    } else if (kategori === 'perawatan' || kategori === 'kecantikan') {
      ctx.fillStyle = '#fff'; rr(ctx, 44, 220, 180, 300, 90); ctx.fill();
      ctx.fillStyle = '#d8f2f5'; rr(ctx, 58, 234, 152, 272, 76); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 11; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(88, 470); ctx.lineTo(176, 280); ctx.stroke();
      ctx.fillStyle = '#a9744f'; rr(ctx, 500, 420, 190, 16, 8); ctx.fill();
      for (const [x, c, h] of [[528, '#38b2ac', 92], [578, '#f49ac1', 118], [628, '#7c3aed', 84]]) {
        ctx.fillStyle = c; rr(ctx, x, 420 - h, 38, h, 12); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.75)'; rr(ctx, x + 6, 420 - h + 26, 26, 34, 6); ctx.fill();
      }
      ctx.fillStyle = '#bfe0da'; ctx.fillRect(0, 1030, W, H - 1030);
    } else {
      ctx.fillStyle = 'rgba(180,130,70,.30)'; ctx.fillRect(0, 1030, W, H - 1030);
    }
  }

  function propertiProduk(ctx, x, y, skala, kategori) {
    ctx.save(); ctx.translate(x, y); ctx.scale(skala, skala);
    ctx.fillStyle = 'rgba(0,0,0,.16)';
    ctx.beginPath(); ctx.ellipse(0, 118, 74, 14, 0, 0, 7); ctx.fill();
    if (kategori === 'dapur') {
      ctx.fillStyle = '#22a06b';
      ctx.beginPath(); ctx.moveTo(-42, 112); ctx.lineTo(-42, -30);
      ctx.quadraticCurveTo(-42, -66, -16, -78); ctx.lineTo(-14, -104);
      ctx.lineTo(22, -104); ctx.lineTo(24, -76);
      ctx.quadraticCurveTo(46, -62, 46, -26); ctx.lineTo(46, 112);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#157347'; rr(ctx, -16, -126, 44, 26, 8); ctx.fill();
      ctx.fillStyle = '#fff'; rr(ctx, -32, -34, 68, 92, 14); ctx.fill();
      ctx.fillStyle = '#22a06b'; ctx.beginPath(); ctx.arc(2, 2, 21, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff';
      for (const [bx, by, r] of [[-6, -4, 6], [8, 2, 5], [0, 12, 4]]) {
        ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#157347'; rr(ctx, -22, 34, 48, 9, 4); ctx.fill();
      rr(ctx, -16, 50, 36, 7, 3); ctx.fill();
    } else if (kategori === 'fashion') {
      ctx.strokeStyle = '#8a6d4b'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, -104, 17, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -104); ctx.lineTo(0, -72);
      ctx.moveTo(-52, -38); ctx.lineTo(0, -72); ctx.lineTo(52, -38); ctx.stroke();
      ctx.fillStyle = '#8b5cf6';
      ctx.beginPath(); ctx.moveTo(-34, -44); ctx.lineTo(34, -44);
      ctx.lineTo(26, 6); ctx.lineTo(64, 112); ctx.lineTo(-64, 112);
      ctx.lineTo(-26, 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = EMAS; ctx.fillRect(-28, -2, 56, 13);
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      ctx.beginPath(); ctx.moveTo(-34, -44); ctx.lineTo(-8, -44);
      ctx.lineTo(-16, 112); ctx.lineTo(-44, 112); ctx.closePath(); ctx.fill();
    } else if (kategori === 'perawatan') {
      ctx.fillStyle = '#14532d'; rr(ctx, -40, -118, 80, 52, 20); ctx.fill();
      ctx.fillStyle = '#1d7a4f';
      ctx.beginPath(); ctx.moveTo(-44, 112); ctx.lineTo(-44, -52);
      ctx.quadraticCurveTo(-44, -70, -26, -70); ctx.lineTo(26, -70);
      ctx.quadraticCurveTo(44, -70, 44, -52); ctx.lineTo(44, 112);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff'; rr(ctx, -32, -40, 64, 104, 13); ctx.fill();
      ctx.fillStyle = '#1d7a4f'; ctx.beginPath(); ctx.arc(0, -6, 19, 0, 7); ctx.fill();
      ctx.fillStyle = '#bff0d4'; rr(ctx, -20, 26, 40, 8, 4); ctx.fill();
      rr(ctx, -14, 42, 28, 7, 3); ctx.fill();
    } else if (kategori === 'kecantikan') {
      ctx.fillStyle = '#be5a83'; rr(ctx, -34, -52, 68, 164, 18); ctx.fill();
      ctx.fillStyle = '#8f3a5f'; rr(ctx, -18, -104, 36, 56, 9); ctx.fill();
      ctx.fillStyle = '#fff'; rr(ctx, -24, -22, 48, 82, 11); ctx.fill();
      ctx.fillStyle = '#f49ac1'; ctx.beginPath(); ctx.arc(0, 8, 16, 0, 7); ctx.fill();
    } else if (kategori === 'elektronik') {
      ctx.fillStyle = '#334155'; rr(ctx, -52, -96, 104, 208, 26); ctx.fill();
      ctx.fillStyle = '#bae6fd'; rr(ctx, -40, -82, 80, 150, 16); ctx.fill();
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, -6, 24, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 88, 9, 0, 7); ctx.fill();
    } else {
      ctx.fillStyle = '#c98d5e'; rr(ctx, -58, -30, 116, 142, 12); ctx.fill();
      ctx.fillStyle = '#a9744f'; rr(ctx, -58, -30, 116, 34, 12); ctx.fill();
      ctx.fillStyle = EMAS_TERANG; ctx.fillRect(-9, -30, 18, 142);
    }
    ctx.restore();
  }

  function piring(ctx, x, y, r, bersih, t) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = bersih ? '#ffffff' : '#f3ead9';
    ctx.strokeStyle = '#cfc0a8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.42, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.66, r * 0.27, 0, 0, 7); ctx.stroke();
    if (!bersih) {
      ctx.fillStyle = 'rgba(150,100,50,.55)';
      for (const [bx, by, br] of [[-30, -4, 13], [18, 5, 16], [44, -8, 9], [-6, -12, 8]]) {
        ctx.beginPath(); ctx.ellipse(bx, by, br, br * 0.45, 0, 0, 7); ctx.fill();
      }
    } else {
      ctx.strokeStyle = 'rgba(250,204,21,.95)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      const kilau = 0.6 + 0.4 * Math.sin(t * 5);
      for (const [kx, ky] of [[-r * 0.5, -r * 0.34], [r * 0.42, -r * 0.4]]) {
        const s = 13 * kilau;
        ctx.beginPath(); ctx.moveTo(kx - s, ky); ctx.lineTo(kx + s, ky);
        ctx.moveTo(kx, ky - s); ctx.lineTo(kx, ky + s); ctx.stroke();
      }
    }
    ctx.restore();
  }

  function ik(bahu, target, l1, l2, sisi) {
    let dx = target.x - bahu.x, dy = target.y - bahu.y;
    let d = Math.hypot(dx, dy);
    const maks = (l1 + l2) * 0.985;
    if (d > maks) { dx *= maks / d; dy *= maks / d; d = maks; }
    if (d < 30) { dx = sisi * 30; dy = 4; d = Math.hypot(dx, dy); }
    const cosSiku = jepit((d * d - l1 * l1 - l2 * l2) / (2 * l1 * l2), -1, 1);
    const sudutSiku = Math.acos(cosSiku);
    const arah = Math.atan2(dy, dx);
    const cosBahu = jepit((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
    const sudutBahu = arah - sisi * Math.acos(cosBahu); // siku menekuk ke luar
    const siku = { x: bahu.x + Math.cos(sudutBahu) * l1, y: bahu.y + Math.sin(sudutBahu) * l1 };
    const tangan = { x: bahu.x + dx, y: bahu.y + dy };
    return { siku, tangan, sudutBahu, sudutSiku: sudutBahu - sisi * (Math.PI - sudutSiku) };
  }

  function lengan(ctx, bahu, target, sisi, warnaLengan) {
    const L1 = 118, L2 = 108;
    const j = ik(bahu, target, L1, L2, sisi);
    ctx.lineCap = 'round';
    ctx.strokeStyle = warnaLengan; ctx.lineWidth = 56;
    ctx.beginPath(); ctx.moveTo(bahu.x, bahu.y); ctx.lineTo(j.siku.x, j.siku.y); ctx.stroke();
    const mx = lerp(j.siku.x, j.tangan.x, 0.34), my = lerp(j.siku.y, j.tangan.y, 0.34);
    ctx.strokeStyle = HIJAB_GELAP; ctx.lineWidth = 48;
    ctx.beginPath(); ctx.moveTo(j.siku.x, j.siku.y); ctx.lineTo(mx, my); ctx.stroke();
    ctx.strokeStyle = KULIT; ctx.lineWidth = 39;
    ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(j.tangan.x, j.tangan.y); ctx.stroke();
    ctx.fillStyle = HIJAB_GELAP;
    ctx.beginPath(); ctx.arc(j.siku.x, j.siku.y, 25, 0, 7); ctx.fill();
    return j;
  }
  function tangan(ctx, t, mode, sudut) {
    ctx.save(); ctx.translate(t.x, t.y); ctx.rotate(sudut || 0); ctx.scale(1.28,1.28);
    ctx.fillStyle = KULIT;
    ctx.beginPath(); ctx.ellipse(0, 0, 21, 24, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = KULIT; ctx.lineCap = 'round';
    if (mode === 'jempol') {
      ctx.lineWidth = 15;
      ctx.beginPath(); ctx.moveTo(4, -14); ctx.lineTo(7, -46); ctx.stroke();
      ctx.beginPath(); ctx.arc(7, -48, 9, 0, 7); ctx.fill();
      ctx.strokeStyle = KULIT_GELAP; ctx.lineWidth = 4;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(-13, -6 + i * 11); ctx.lineTo(13, -6 + i * 11); ctx.stroke();
      }
    } else if (mode === 'tunjuk') {
      ctx.lineWidth = 13;
      ctx.beginPath(); ctx.moveTo(10, -12); ctx.lineTo(38, -30); ctx.stroke();
      ctx.beginPath(); ctx.arc(40, -31, 8, 0, 7); ctx.fill();
    } else if (mode === 'bawah') {
      ctx.lineWidth = 13;
      ctx.beginPath(); ctx.moveTo(2, 14); ctx.lineTo(4, 46); ctx.stroke();
      ctx.beginPath(); ctx.arc(4, 49, 8, 0, 7); ctx.fill();
    } else if (mode === 'pegang') {
      ctx.lineWidth = 12;
      for (const a of [-0.7, -0.25, 0.2, 0.65]) {
        ctx.beginPath(); ctx.moveTo(Math.sin(a) * 13, -8);
        ctx.lineTo(Math.sin(a) * 22, -30 + Math.abs(a) * 8); ctx.stroke();
      }
    } else { // terbuka / melambai: jari terpisah
      ctx.lineWidth = 11;
      for (const a of [-0.85, -0.45, -0.05, 0.38, 0.8]) {
        ctx.beginPath(); ctx.moveTo(Math.sin(a) * 12, -12);
        ctx.lineTo(Math.sin(a) * 30, -50 + Math.abs(a) * 14); ctx.stroke();
        ctx.beginPath(); ctx.arc(Math.sin(a) * 30, -50 + Math.abs(a) * 14, 6.5, 0, 7); ctx.fill();
      }
    }
    ctx.restore();
  }

  function gestur(beat, t, p, kategori) {
    const masuk = pegas(p * 2.6); // gestur masuk dengan pegas
    const napas = Math.sin(t * 1.9) * 3;
    const G = {
      kiri: { x: 168, y: 806 + napas }, kanan: { x: 452, y: 806 + napas },
      modeKiri: 'terbuka', modeKanan: 'terbuka',
      kepala: Math.sin(t * 0.9) * 0.035, badan: 0, ekspresi: 'senyum',
      produkX: 566, produkY: 700, produkSkala: 1.05, piring: null, spons: false
    };
    const campur = (dari, ke) => ({ x: lerp(dari.x, ke.x, masuk), y: lerp(dari.y, ke.y, masuk) });
    const netralK = { x: 168, y: 806 }, netralR = { x: 452, y: 806 };
    switch (beat) {
      case 'hook': { // melambai: tangan kanan naik, pergelangan berayun
        const ayun = Math.sin(t * 6.4) * 34;
        G.kanan = campur(netralR, { x: 486 + ayun, y: 348 + Math.abs(Math.cos(t * 6.4)) * 12 });
        G.kiri = campur(netralK, { x: 196, y: 780 });
        G.modeKanan = 'terbuka'; G.modeKiri = 'terbuka';
        G.kepala = 0.07 + Math.sin(t * 2.2) * 0.03; G.ekspresi = 'semangat';
        G.produkY = 760; G.produkSkala = 0.9;
        break;
      }
      case 'situasi': { // memegang tumpukan masalah dengan dua tangan
        G.kiri = campur(netralK, { x: 262, y: 838 });
        G.kanan = campur(netralR, { x: 438, y: 838 });
        G.modeKiri = 'pegang'; G.modeKanan = 'pegang';
        G.kepala = Math.sin(t * 1.6) * 0.045; G.ekspresi = 'lelah';
        G.badan = 0.02;
        if (kategori === 'dapur') G.piring = { x: 350, y: 822, bersih: false, tumpuk: true };
        G.produkX = 600; G.produkY = 800; G.produkSkala = 0.78;
        break;
      }
      case 'akibat': { // dua tangan terangkat panik, kepala geleng halus
        const getar = Math.sin(t * 7) * 7;
        G.kiri = campur(netralK, { x: 158 + getar, y: 470 });
        G.kanan = campur(netralR, { x: 478 - getar, y: 470 });
        G.ekspresi = 'panik'; G.kepala = Math.sin(t * 3.4) * 0.06;
        G.produkY = 790; G.produkSkala = 0.85;
        break;
      }
      case 'solusi': { // menunjuk produk di kanan
        G.kanan = campur(netralR, { x: 470 + Math.sin(t * 2.6) * 9, y: 640 });
        G.kiri = campur(netralK, { x: 204, y: 792 });
        G.modeKanan = 'tunjuk'; G.ekspresi = 'semangat';
        G.kepala = 0.05; G.badan = -0.015;
        break;
      }
      case 'demo': {
        if (kategori === 'dapur') {
          const w = (t / 1.5) * Math.PI * 2;
          const ex = Math.cos(w), ey = Math.sin(w);
          G.piring = { x: 372, y: 852, bersih: p > 0.72, tumpuk: false };
          G.kiri = campur(netralK, { x: 268, y: 856 });
          G.modeKiri = 'pegang';
          G.kanan = campur(netralR, { x: 372 + ex * 74, y: 824 + ey * 21 });
          G.modeKanan = 'pegang'; G.spons = true;
          G.ekspresi = p > 0.72 ? 'senyum' : 'fokus';
          G.kepala = 0.10 + Math.sin(w) * 0.018; G.badan = 0.03;
          G.produkX = 606; G.produkY = 812; G.produkSkala = 0.8;
        } else {
          G.kiri = campur(netralK, { x: 250, y: 700 + Math.sin(t * 2) * 8 });
          G.modeKiri = 'pegang';
          G.kanan = campur(netralR, { x: 452 + Math.sin(t * 3) * 8, y: 612 });
          G.modeKanan = 'tunjuk'; G.ekspresi = 'semangat';
          G.produkX = 252; G.produkY = 596; G.produkSkala = 0.95;
        }
        break;
      }
      case 'checklist': { // menunjuk daftar di atas, hitung satu-satu
        const langkah = Math.floor(p * 3);
        G.kanan = campur(netralR, { x: 462, y: 560 - langkah * 26 + Math.sin(t * 4) * 6 });
        G.modeKanan = 'tunjuk';
        G.kiri = campur(netralK, { x: 198, y: 800 });
        G.ekspresi = 'senyum'; G.kepala = -0.04;
        G.produkX = 604; G.produkY = 830; G.produkSkala = 0.72;
        break;
      }
      case 'podium': { // dua tangan mempersembahkan pilihan
        G.kiri = campur(netralK, { x: 140, y: 690 + Math.sin(t * 2.4) * 9 });
        G.kanan = campur(netralR, { x: 492, y: 690 + Math.cos(t * 2.4) * 9 });
        G.ekspresi = 'semangat'; G.produkY = 660;
        break;
      }
      case 'pede': { // jempol + tangan di pinggang
        G.kanan = campur(netralR, { x: 478, y: 596 + Math.sin(t * 3.2) * 7 });
        G.modeKanan = 'jempol';
        G.kiri = campur(netralK, { x: 196, y: 756 });
        G.modeKiri = 'pegang';
        G.ekspresi = 'pede'; G.kepala = -0.06; G.badan = -0.02;
        break;
      }
      case 'harga': { // menunjuk ke atas ke badge harga
        G.kanan = campur(netralR, { x: 472, y: 452 + Math.sin(t * 3.6) * 10 });
        G.modeKanan = 'tunjuk';
        G.kiri = campur(netralK, { x: 186, y: 760 });
        G.ekspresi = 'semangat'; G.kepala = -0.05;
        G.produkY = 740; G.produkSkala = 0.95;
        break;
      }
      case 'cta': { // menunjuk ke bawah ke tombol link + lambai kecil
        G.kanan = campur(netralR, { x: 466, y: 884 + Math.sin(t * 4.4) * 13 });
        G.modeKanan = 'bawah';
        G.kiri = campur(netralK, { x: 176 + Math.sin(t * 5.2) * 16, y: 520 });
        G.modeKiri = 'terbuka';
        G.ekspresi = 'semangat'; G.kepala = 0.05;
        G.produkY = 720;
        break;
      }
      default: {
        G.kiri = campur(netralK, { x: 188, y: 780 + napas });
        G.kanan = campur(netralR, { x: 462, y: 700 + Math.sin(t * 2.2) * 12 });
        G.modeKanan = 'tunjuk';
      }
    }
    return G;
  }

  function wajah(ctx, cx, cy, ekspresi, t, amp, bicara) {
    const siklus = t % 3.3;
    const kedip = siklus < 0.14 ? Math.sin(siklus / 0.14 * Math.PI) : 0;
    const mataY = cy - 8, mataDX = 34;
    for (const s of [-1, 1]) {
      const ex = cx + s * mataDX;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(ex, mataY, 17, 15 * (1 - kedip * 0.92), 0, 0, 7); ctx.fill();
      if (kedip < 0.85) {
        ctx.fillStyle = '#4a2c1a';
        ctx.beginPath(); ctx.ellipse(ex, mataY + 1, 9.5, 11 * (1 - kedip), 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#201410';
        ctx.beginPath(); ctx.ellipse(ex, mataY + 1, 5, 6.5 * (1 - kedip), 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(ex - 3, mataY - 4, 3.2, 0, 7); ctx.fill();
      }
      ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.ellipse(ex, mataY, 18, 15 * (1 - kedip * 0.9), 0, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
      const alisY = mataY - 30 + (ekspresi === 'panik' || ekspresi === 'lelah' ? -4 : 0);
      const miring = (ekspresi === 'lelah' || ekspresi === 'panik') ? s * 0.38
        : ekspresi === 'fokus' ? -s * 0.22 : s * 0.08;
      ctx.strokeStyle = '#5a3a26'; ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(ex - 17, alisY + miring * 17);
      ctx.quadraticCurveTo(ex, alisY - 7, ex + 17, alisY - miring * 17);
      ctx.stroke();
    }
    ctx.strokeStyle = KULIT_GELAP; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + 2, cy + 12);
    ctx.quadraticCurveTo(cx + 8, cy + 24, cx, cy + 28); ctx.stroke();
    ctx.fillStyle = 'rgba(244,114,182,.45)';
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(cx + s * 52, cy + 26, 15, 9, 0, 0, 7); ctx.fill();
    }
    let buka = 0;
    if (amp > 0.03) buka = jepit(amp * 1.6, 0, 1);
    else if (bicara) {
      const suku = Math.abs(Math.sin(t * 11.5) * 0.65 + Math.sin(t * 5.7 + 1.3) * 0.45);
      const jeda = (t % 2.9) > 2.62 ? 0.08 : 1;
      buka = jepit(suku, 0.06, 1) * jeda;
    }
    const my = cy + 52;
    if (ekspresi === 'panik') {
      ctx.fillStyle = '#7c2d3e';
      ctx.beginPath(); ctx.ellipse(cx, my + 4, 15, 17, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#e2739f';
      ctx.beginPath(); ctx.ellipse(cx, my + 13, 10, 7, 0, 0, 7); ctx.fill();
    } else if (ekspresi === 'lelah' && buka < 0.25) {
      ctx.strokeStyle = '#a14a3a'; ctx.lineWidth = 5.5;
      ctx.beginPath(); ctx.arc(cx, my + 16, 17, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
    } else {
      const lebar = ekspresi === 'semangat' || ekspresi === 'pede' ? 23 : 19;
      const tinggi = 3.5 + buka * 16;
      ctx.fillStyle = '#7c2d3e';
      ctx.beginPath(); ctx.ellipse(cx, my + tinggi * 0.32, lebar, tinggi, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(cx, my - tinggi * 0.34, lebar * 0.82, tinggi * 0.42, 0, 0, Math.PI); ctx.fill();
      if (tinggi > 11) {
        ctx.fillStyle = '#e2739f';
        ctx.beginPath(); ctx.ellipse(cx, my + tinggi * 0.78, lebar * 0.58, tinggi * 0.4, 0, 0, 7); ctx.fill();
      }
      ctx.strokeStyle = '#b3543f'; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.ellipse(cx, my + tinggi * 0.32, lebar, tinggi, 0, Math.PI * 0.06, Math.PI * 0.94); ctx.stroke();
    }
    if (ekspresi === 'lelah') { // tetes keringat
      ctx.fillStyle = 'rgba(125,211,252,.9)';
      const dy = (t * 46) % 34;
      ctx.beginPath(); ctx.ellipse(cx + 74, cy - 26 + dy, 6, 9, 0, 0, 7); ctx.fill();
    }
  }

  function gambar(ctx, W, H, beat, t, p, amp, kategori, fotoImg) {
    kategori = kategori || 'umum';
    latar(ctx, W, H, kategori, t);
    const G = gestur(beat.beat, t, p, kategori);
    const cx = 312;
    const napas = Math.sin(t * 1.9) * 2.6;
    const bob = Math.sin(t * 1.9) * 2.2;
    const bahuY = 600 + bob;
    const bahuK = { x: cx - 94, y: bahuY }, bahuR = { x: cx + 94, y: bahuY };

    ctx.fillStyle = 'rgba(90,50,20,.20)';
    ctx.beginPath(); ctx.ellipse(cx, 1046, 168, 24, 0, 0, 7); ctx.fill();

    ctx.fillStyle = 'rgba(146,94,52,.35)';
    ctx.beginPath(); ctx.ellipse(G.produkX, G.produkY + 132 * G.produkSkala, 104 * G.produkSkala, 17, 0, 0, 7); ctx.fill();
    if (fotoImg && !(beat.beat === 'demo' && kategori !== 'dapur')) {
      const fw = 216 * G.produkSkala, fh = 320 * G.produkSkala;
      const fx = G.produkX - fw / 2, fy = G.produkY - fh / 2;
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,.28)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
      ctx.fillStyle = '#fff'; rr(ctx, fx, fy, fw, fh, 26); ctx.fill();
      ctx.restore();
      ctx.save(); rr(ctx, fx + 11, fy + 11, fw - 22, fh - 22, 19); ctx.clip();
      const sk = Math.max((fw - 22) / fotoImg.width, (fh - 22) / fotoImg.height);
      ctx.drawImage(fotoImg, G.produkX - fotoImg.width * sk / 2,
        G.produkY - fotoImg.height * sk / 2, fotoImg.width * sk, fotoImg.height * sk);
      ctx.restore();
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 6; rr(ctx, fx, fy, fw, fh, 26); ctx.stroke();
    } else if (!(beat.beat === 'demo' && kategori === 'dapur' && p > 0.9)) {
      propertiProduk(ctx, G.produkX, G.produkY, G.produkSkala, kategori);
    }


    ctx.save();
    ctx.translate(cx, 760); ctx.rotate(G.badan + Math.sin(t * 1.9) * 0.006);
    ctx.translate(-cx, -760);
    const goyangBawah = Math.sin(t * 1.9 - 0.7) * 7; // ujung gaun tertinggal
    ctx.fillStyle = GAUN;
    ctx.beginPath();
    ctx.moveTo(cx - 74, bahuY - 26);
    ctx.quadraticCurveTo(cx - 104, 720, cx - 152 + goyangBawah, 1032);
    ctx.quadraticCurveTo(cx, 1058, cx + 128 + goyangBawah, 1032);
    ctx.quadraticCurveTo(cx + 92, 720, cx + 74, bahuY - 26);
    ctx.quadraticCurveTo(cx, bahuY - 58, cx - 74, bahuY - 26);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = GAUN_GELAP;
    ctx.beginPath();
    ctx.moveTo(cx - 74, bahuY - 26);
    ctx.quadraticCurveTo(cx - 104, 720, cx - 152 + goyangBawah, 1032);
    ctx.quadraticCurveTo(cx - 60, 1046, cx - 34, 1038);
    ctx.quadraticCurveTo(cx - 52, 720, cx - 30, bahuY - 40);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.16)';
    ctx.beginPath();
    ctx.moveTo(cx + 30, bahuY - 40);
    ctx.quadraticCurveTo(cx + 66, 720, cx + 92 + goyangBawah, 1026);
    ctx.quadraticCurveTo(cx + 66, 1038, cx + 48, 1032);
    ctx.quadraticCurveTo(cx + 34, 720, cx + 14, bahuY - 44);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = GAUN_TERANG;
    ctx.beginPath();
    ctx.ellipse(cx, bahuY + 44, 62 + napas, 52, 0, 0, 7); ctx.fill();
    ctx.fillStyle = GAUN;
    ctx.beginPath(); ctx.ellipse(cx, bahuY + 30, 70, 46, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = EMAS; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(cx - 40, bahuY - 34);
    ctx.quadraticCurveTo(cx, bahuY + 26, cx + 40, bahuY - 34); ctx.stroke();
    ctx.fillStyle = EMAS; rr(ctx, cx - 96, 742, 192, 30, 12); ctx.fill();
    ctx.fillStyle = EMAS_TERANG; rr(ctx, cx - 30, 736, 60, 42, 12); ctx.fill();
    ctx.fillStyle = '#b57e10'; rr(ctx, cx - 17, 745, 34, 24, 8); ctx.fill();
    ctx.restore();

    const leher = { x: cx, y: bahuY - 44 };
    ctx.save();
    ctx.translate(leher.x, leher.y);
    ctx.rotate(G.kepala);
    ctx.translate(-leher.x, -leher.y + bob * 0.4);
    const kepalaY = 408;
    const lag = Math.sin(t * 1.9 - 1.1) * 9 - G.kepala * 130;
    ctx.fillStyle = HIJAB_GELAP;
    ctx.beginPath();
    ctx.moveTo(cx - 104, kepalaY - 66);
    ctx.quadraticCurveTo(cx - 126, kepalaY + 130, cx - 96 + lag, kepalaY + 238);
    ctx.quadraticCurveTo(cx, kepalaY + 276, cx + 96 + lag, kepalaY + 238);
    ctx.quadraticCurveTo(cx + 126, kepalaY + 130, cx + 104, kepalaY - 66);
    ctx.quadraticCurveTo(cx, kepalaY - 168, cx - 104, kepalaY - 66);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f9dcbc';
    ctx.beginPath(); ctx.ellipse(cx, kepalaY, 82, 96, 0, 0, 7); ctx.fill();
    ctx.fillStyle = HIJAB;
    ctx.beginPath();
    ctx.ellipse(cx, kepalaY - 14, 108, 122, 0, Math.PI * 0.98, Math.PI * 2.02);
    ctx.quadraticCurveTo(cx + 96, kepalaY + 74, cx + 74, kepalaY + 96);
    ctx.quadraticCurveTo(cx + 88, kepalaY - 30, cx + 66, kepalaY - 88);
    ctx.quadraticCurveTo(cx, kepalaY - 128, cx - 66, kepalaY - 88);
    ctx.quadraticCurveTo(cx - 88, kepalaY - 30, cx - 74, kepalaY + 96);
    ctx.quadraticCurveTo(cx - 96, kepalaY + 74, cx - 108, kepalaY - 14);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = HIJAB_GELAP; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, kepalaY - 18, 92, Math.PI * 1.18, Math.PI * 1.62); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, kepalaY - 10, 100, Math.PI * 1.55, Math.PI * 1.86); ctx.stroke();
    ctx.strokeStyle = HIJAB_TERANG; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(cx, kepalaY - 22, 98, Math.PI * 1.24, Math.PI * 1.5); ctx.stroke();
    ctx.fillStyle = HIJAB;
    ctx.beginPath();
    ctx.moveTo(cx - 88, kepalaY + 84);
    ctx.quadraticCurveTo(cx, kepalaY + 196 + lag * 0.4, cx + 88, kepalaY + 84);
    ctx.quadraticCurveTo(cx + 60, kepalaY + 150, cx, kepalaY + 158);
    ctx.quadraticCurveTo(cx - 60, kepalaY + 150, cx - 88, kepalaY + 84);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = HIJAB_GELAP; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - 70, kepalaY + 104);
    ctx.quadraticCurveTo(cx, kepalaY + 168, cx + 70, kepalaY + 104); ctx.stroke();
    wajah(ctx, cx, kepalaY + 6, G.ekspresi, t, amp || 0, !!beat.narasi);
    ctx.restore();

    const sendiK = lengan(ctx, bahuK, G.kiri, -1, GAUN_GELAP);
    const sendiR = lengan(ctx, bahuR, G.kanan, 1, GAUN);
    for (const [b, warna] of [[bahuK, GAUN_GELAP], [bahuR, GAUN]]) {
      ctx.fillStyle = warna;
      ctx.beginPath(); ctx.arc(b.x, b.y, 34, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.18)';
      ctx.beginPath(); ctx.arc(b.x - 9, b.y - 11, 13, 0, 7); ctx.fill();
    }
    if (G.piring) {
      if (G.piring.tumpuk) {
        for (let i = 2; i >= 0; i--)
          piring(ctx, G.piring.x, G.piring.y - i * 17, 104, false, t);
      } else piring(ctx, G.piring.x, G.piring.y, 112, G.piring.bersih, t);
      if (beat.beat === 'demo') {
        ctx.fillStyle = 'rgba(255,255,255,.92)';
        for (let i = 0; i < 9; i++) {
          const bx = G.piring.x - 92 + ((i * 53 + Math.sin(t * 3 + i) * 9) % 184);
          const by = G.piring.y - 16 - ((i * 29) % 34) + Math.sin(t * 4 + i * 2) * 4;
          ctx.beginPath(); ctx.arc(bx, by, 7 + (i % 3) * 4, 0, 7); ctx.fill();
        }
      }
    }
    if (G.spons) {
      const sp = sendiR.tangan;
      ctx.save(); ctx.translate(sp.x, sp.y + 8);
      ctx.rotate(Math.sin(t / 1.5 * Math.PI * 2) * 0.28);
      ctx.fillStyle = '#f6c453'; rr(ctx, -37, -19, 74, 38, 12); ctx.fill();
      ctx.fillStyle = '#2f9e6e'; rr(ctx, -37, 7, 74, 13, 6); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      for (const [bx, by, r] of [[-22, -20, 10], [2, -26, 13], [24, -18, 9], [-4, -14, 8]]) {
        ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.fill();
      }
      ctx.restore();
    }
    tangan(ctx, sendiK.tangan, G.modeKiri, G.modeKiri === 'tunjuk' ? -0.4 : 0.15);
    tangan(ctx, sendiR.tangan, G.modeKanan,
      G.modeKanan === 'tunjuk' ? -0.25 : G.modeKanan === 'bawah' ? 0.1 : -0.12);
    return { sendiK, sendiR, gestur: G };
  }

  window.NHRigPresenter = { gambar, _gestur: gestur, _ik: ik };
})();
