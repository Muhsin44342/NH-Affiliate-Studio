(function () {
  const KULIT = '#f7cfa5', KULIT_GELAP = '#df9a6b', KULIT_BAYANG = '#eeb287';
  const HIJAB = '#f6a5c0', HIJAB_GELAP = '#e2739f', HIJAB_TERANG = '#ffd3e2';
  const EMAS = '#d4a017', EMAS_TERANG = '#f5c542';
  const GAUN_WARNA = {
    ungu: ['#9d6bff', '#7c3aed', '#5b21b6'],
    abu: ['#c3cad4', '#8d97a5', '#626d7c'],
    teal: ['#5eead4', '#14b8a6', '#0f766e'],
    pink: ['#fbcfe8', '#f472b6', '#db2777'],
    sage: ['#cfe3c0', '#93b47c', '#6b8f57'],
    hitam: ['#5b6472', '#333a45', '#1c2129'],
    grey: ['#c3cad4', '#8d97a5', '#626d7c']
  };

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  const jepit = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  function pegas(u) { u = jepit(u, 0, 1); return 1 - Math.exp(-4.6 * u) * Math.cos(6.4 * u); }
  function grad(ctx, x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    return g;
  }
  function ruas(ctx, a, b, wA, wB, warna) {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    const nx = -dy / d, ny = dx / d;
    ctx.fillStyle = warna;
    ctx.beginPath();
    ctx.moveTo(a.x + nx * wA / 2, a.y + ny * wA / 2);
    ctx.quadraticCurveTo((a.x + b.x) / 2 + nx * (wA + wB) / 4,
      (a.y + b.y) / 2 + ny * (wA + wB) / 4, b.x + nx * wB / 2, b.y + ny * wB / 2);
    ctx.arc(b.x, b.y, wB / 2, Math.atan2(ny, nx), Math.atan2(-ny, -nx), false);
    ctx.quadraticCurveTo((a.x + b.x) / 2 - nx * (wA + wB) / 4,
      (a.y + b.y) / 2 - ny * (wA + wB) / 4, a.x - nx * wA / 2, a.y - ny * wA / 2);
    ctx.arc(a.x, a.y, wA / 2, Math.atan2(-ny, -nx), Math.atan2(ny, nx), false);
    ctx.closePath(); ctx.fill();
  }

  function latar(ctx, W, H, kategori) {
    const pal = {
      dapur: ['#fff6e6', '#ffe3c2'], fashion: ['#fdf0f6', '#f8d7e8'],
      perawatan: ['#e9f8f5', '#cdeee8'], kecantikan: ['#fdf0f4', '#f8dbe7'],
      elektronik: ['#eaf0fd', '#cfdef8'], umum: ['#fdf7ea', '#f3e4c6']
    }[kategori] || ['#fdf7ea', '#f3e4c6'];
    ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, pal[0]], [1, pal[1]]]);
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    for (const [x, y, r] of [[92, 292, 58], [640, 238, 42], [612, 470, 26], [64, 548, 30]]) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    if (kategori === 'dapur') {
      ctx.fillStyle = '#fff'; rr(ctx, 30, 196, 208, 268, 20); ctx.fill();
      ctx.fillStyle = grad(ctx, 0, 210, 0, 450, [[0, '#cdeffb'], [1, '#eaf9ff']]);
      rr(ctx, 46, 212, 176, 236, 14); ctx.fill();
      ctx.fillStyle = '#f7c948'; ctx.beginPath(); ctx.arc(94, 272, 27, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      for (const [x, y] of [[150, 262], [182, 286], [128, 300]]) {
        ctx.beginPath(); ctx.ellipse(x, y, 30, 15, 0, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#7fb069';
      ctx.beginPath(); ctx.ellipse(80, 448, 66, 26, 0, Math.PI, 0); ctx.fill();
      ctx.beginPath(); ctx.ellipse(188, 448, 60, 22, 0, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 11;
      ctx.beginPath(); ctx.moveTo(134, 212); ctx.lineTo(134, 448);
      ctx.moveTo(46, 330); ctx.lineTo(222, 330); ctx.stroke();
      ctx.fillStyle = '#f6a5c0';
      ctx.beginPath(); ctx.moveTo(30, 196); ctx.lineTo(78, 196);
      ctx.quadraticCurveTo(58, 330, 74, 464); ctx.lineTo(30, 464); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(238, 196); ctx.lineTo(196, 196);
      ctx.quadraticCurveTo(214, 330, 200, 464); ctx.lineTo(238, 464); ctx.closePath(); ctx.fill();
      for (const ry of [336, 458]) {
        ctx.fillStyle = '#a9744f'; rr(ctx, 488, ry, 204, 16, 8); ctx.fill();
        ctx.fillStyle = '#8a5a38'; rr(ctx, 488, ry + 12, 204, 6, 3); ctx.fill();
        for (let i = 0; i < 4; i++) {
          const px = 526 + i * 46;
          ctx.fillStyle = '#fff'; ctx.strokeStyle = '#d8c9b8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.ellipse(px, ry - 34, 18, 34, 0, 0, 7); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = '#ead9c2';
          ctx.beginPath(); ctx.ellipse(px, ry - 34, 10, 22, 0, 0, 7); ctx.stroke();
        }
      }
      ctx.strokeStyle = 'rgba(180,140,100,.22)'; ctx.lineWidth = 3;
      for (let x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 700); ctx.lineTo(x, 986); ctx.stroke(); }
      for (let y = 700; y <= 986; y += 72) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.fillStyle = grad(ctx, 0, 986, 0, H, [[0, '#d69c68'], [1, '#b57a4e']]);
      ctx.fillRect(0, 986, W, H - 986);
      ctx.strokeStyle = 'rgba(120,72,36,.35)'; ctx.lineWidth = 4;
      for (const y of [1058, 1146]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.fillStyle = '#e8b57e'; ctx.fillRect(0, 986, W, 16);
      ctx.fillStyle = '#aebfc8'; rr(ctx, 348, 958, 332, 70, 22); ctx.fill();
      ctx.fillStyle = grad(ctx, 0, 970, 0, 1020, [[0, '#8fa6b3'], [1, '#6e8896']]);
      rr(ctx, 372, 972, 284, 42, 18); ctx.fill();
      ctx.strokeStyle = '#8fa6b3'; ctx.lineWidth = 18; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(640, 986); ctx.lineTo(640, 898);
      ctx.quadraticCurveTo(640, 862, 600, 862); ctx.lineTo(566, 862); ctx.stroke();
      ctx.fillStyle = '#7e97a3'; rr(ctx, 548, 850, 38, 28, 9); ctx.fill();
      ctx.fillStyle = '#c7d6de'; rr(ctx, 626, 916, 28, 12, 6); ctx.fill();
      ctx.fillStyle = '#c96f4a'; rr(ctx, 58, 928, 52, 58, 10); ctx.fill();
      ctx.strokeStyle = '#4d9078'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      for (const a of [-0.7, -0.3, 0.1, 0.5]) {
        ctx.beginPath(); ctx.moveTo(84, 932);
        ctx.quadraticCurveTo(84 + Math.sin(a) * 34, 892, 84 + Math.sin(a) * 52, 862 + Math.abs(a) * 30);
        ctx.stroke();
      }
    } else if (kategori === 'fashion') {
      ctx.fillStyle = grad(ctx, 0, 210, 0, 790, [[0, '#c08d5f'], [1, '#9a6c42']]);
      rr(ctx, 22, 208, 224, 586, 18); ctx.fill();
      ctx.fillStyle = '#7d5633'; rr(ctx, 40, 228, 188, 546, 12); ctx.fill();
      ctx.strokeStyle = '#d9b380'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(52, 286); ctx.lineTo(216, 286); ctx.stroke();
      const baju = [['#f6a5c0', 66], ['#8b5cf6', 104], ['#38b2ac', 142], ['#f6c453', 180]];
      for (const [c, x] of baju) {
        ctx.strokeStyle = '#e8dcc8'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(x, 286); ctx.lineTo(x - 17, 316); ctx.moveTo(x, 286); ctx.lineTo(x + 17, 316); ctx.stroke();
        ctx.fillStyle = c;
        ctx.beginPath(); ctx.moveTo(x - 18, 316); ctx.lineTo(x + 18, 316);
        ctx.quadraticCurveTo(x + 26, 430, x + 30, 540);
        ctx.lineTo(x - 30, 540); ctx.quadraticCurveTo(x - 26, 430, x - 18, 316);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.28)';
        ctx.beginPath(); ctx.moveTo(x - 18, 316); ctx.lineTo(x - 4, 316);
        ctx.lineTo(x - 10, 540); ctx.lineTo(x - 26, 540); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#8a5f3a'; rr(ctx, 40, 596, 188, 14, 7); ctx.fill();
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = ['#fbcfe8', '#ddd6fe', '#ccfbf1'][i];
        rr(ctx, 56 + i * 58, 626, 50, 30, 8); ctx.fill();
        rr(ctx, 56 + i * 58, 664, 50, 30, 8); ctx.fill();
      }
      ctx.fillStyle = grad(ctx, 500, 210, 700, 710, [[0, '#f5c542'], [1, '#c98a12']]);
      rr(ctx, 512, 214, 176, 496, 88); ctx.fill();
      ctx.fillStyle = grad(ctx, 0, 230, 0, 700, [[0, '#e3f6fc'], [1, '#bfe9f5']]);
      rr(ctx, 528, 230, 144, 464, 72); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 13; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(560, 626); ctx.lineTo(648, 320); ctx.stroke();
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(596, 648); ctx.lineTo(664, 420); ctx.stroke();
      ctx.fillStyle = grad(ctx, 0, 1010, 0, H, [[0, '#e5b98a'], [1, '#c98d5e']]);
      ctx.fillRect(0, 1010, W, H - 1010);
      ctx.fillStyle = 'rgba(244,114,182,.35)';
      ctx.beginPath(); ctx.ellipse(360, 1086, 300, 52, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.ellipse(360, 1086, 262, 40, 0, 0, 7); ctx.stroke();
    } else if (kategori === 'perawatan' || kategori === 'kecantikan') {
      ctx.fillStyle = '#fff'; rr(ctx, 40, 210, 190, 320, 95); ctx.fill();
      ctx.fillStyle = grad(ctx, 0, 224, 0, 516, [[0, '#e6f7fb'], [1, '#c8ecf5']]);
      rr(ctx, 55, 225, 160, 290, 80); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(88, 478); ctx.lineTo(180, 282); ctx.stroke();
      ctx.fillStyle = '#a9744f'; rr(ctx, 496, 424, 196, 16, 8); ctx.fill();
      for (const [x, c, h] of [[526, '#38b2ac', 96], [578, '#f6a5c0', 124], [630, '#8b5cf6', 88]]) {
        ctx.fillStyle = c; rr(ctx, x, 424 - h, 40, h, 13); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.8)'; rr(ctx, x + 7, 424 - h + 28, 26, 36, 7); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.45)'; rr(ctx, x + 5, 424 - h + 8, 9, h - 18, 5); ctx.fill();
      }
      ctx.fillStyle = grad(ctx, 0, 1010, 0, H, [[0, '#cdeee8'], [1, '#a8d8cf']]);
      ctx.fillRect(0, 1010, W, H - 1010);
    } else {
      ctx.fillStyle = grad(ctx, 0, 1010, 0, H, [[0, 'rgba(205,160,105,.55)'], [1, 'rgba(170,120,70,.55)']]);
      ctx.fillRect(0, 1010, W, H - 1010);
    }
  }

  function propertiProduk(ctx, x, y, skala, kategori, warnaGaun) {
    ctx.save(); ctx.translate(x, y); ctx.scale(skala, skala);
    ctx.fillStyle = 'rgba(70,40,15,.18)';
    ctx.beginPath(); ctx.ellipse(0, 120, 76, 14, 0, 0, 7); ctx.fill();
    if (kategori === 'dapur') {
      ctx.fillStyle = grad(ctx, -46, 0, 46, 0, [[0, '#2fbf7f'], [0.55, '#22a06b'], [1, '#157347']]);
      ctx.beginPath(); ctx.moveTo(-43, 112); ctx.lineTo(-43, -28);
      ctx.quadraticCurveTo(-43, -66, -16, -79); ctx.lineTo(-14, -104);
      ctx.lineTo(23, -104); ctx.lineTo(25, -77);
      ctx.quadraticCurveTo(47, -63, 47, -25); ctx.lineTo(47, 112);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0f5c38'; rr(ctx, -17, -128, 46, 27, 9); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)'; rr(ctx, -36, -52, 11, 148, 6); ctx.fill();
      ctx.fillStyle = '#fff'; rr(ctx, -33, -36, 70, 96, 15); ctx.fill();
      ctx.fillStyle = '#22a06b'; ctx.beginPath(); ctx.arc(2, 0, 22, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff';
      for (const [bx, by, r] of [[-7, -6, 6.5], [9, 1, 5.5], [0, 12, 4.5]]) {
        ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#157347'; rr(ctx, -23, 34, 50, 10, 5); ctx.fill();
      ctx.fillStyle = '#7fcfa8'; rr(ctx, -16, 51, 36, 8, 4); ctx.fill();
    } else if (kategori === 'fashion') {
      const pal = GAUN_WARNA[warnaGaun] || GAUN_WARNA.abu;
      ctx.strokeStyle = '#8a6d4b'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, -106, 17, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -106); ctx.lineTo(0, -74);
      ctx.moveTo(-54, -40); ctx.lineTo(0, -74); ctx.lineTo(54, -40); ctx.stroke();
      ctx.fillStyle = grad(ctx, -64, -46, 64, 112, [[0, pal[0]], [0.55, pal[1]], [1, pal[2]]]);
      ctx.beginPath(); ctx.moveTo(-35, -46); ctx.lineTo(35, -46);
      ctx.quadraticCurveTo(28, -8, 27, 4); ctx.lineTo(66, 112);
      ctx.quadraticCurveTo(0, 124, -66, 112); ctx.lineTo(-27, 4);
      ctx.quadraticCurveTo(-28, -8, -35, -46); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 4;
      for (const fx of [-30, -10, 12, 32]) {
        ctx.beginPath(); ctx.moveTo(fx * 0.55, 14);
        ctx.quadraticCurveTo(fx * 0.8, 64, fx * 1.35, 108); ctx.stroke();
      }
      ctx.fillStyle = EMAS; rr(ctx, -29, -4, 58, 14, 6); ctx.fill();
      ctx.fillStyle = EMAS_TERANG; rr(ctx, -11, -7, 22, 20, 6); ctx.fill();
    } else if (kategori === 'perawatan') {
      ctx.fillStyle = grad(ctx, -42, 0, 42, 0, [[0, '#2e9e68'], [1, '#14532d']]);
      rr(ctx, -41, -120, 82, 54, 21); ctx.fill();
      ctx.fillStyle = grad(ctx, -46, 0, 46, 0, [[0, '#35b57a'], [0.55, '#1d7a4f'], [1, '#14532d']]);
      ctx.beginPath(); ctx.moveTo(-45, 112); ctx.lineTo(-45, -52);
      ctx.quadraticCurveTo(-45, -71, -26, -71); ctx.lineTo(26, -71);
      ctx.quadraticCurveTo(45, -71, 45, -52); ctx.lineTo(45, 112);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.45)'; rr(ctx, -38, -44, 10, 140, 5); ctx.fill();
      ctx.fillStyle = '#fff'; rr(ctx, -33, -42, 66, 106, 14); ctx.fill();
      ctx.fillStyle = '#1d7a4f'; ctx.beginPath(); ctx.arc(0, -8, 20, 0, 7); ctx.fill();
      ctx.fillStyle = '#bff0d4'; rr(ctx, -21, 24, 42, 9, 4); ctx.fill();
      rr(ctx, -15, 41, 30, 8, 4); ctx.fill();
    } else if (kategori === 'kecantikan') {
      ctx.fillStyle = grad(ctx, -36, 0, 36, 0, [[0, '#e58bb1'], [1, '#be5a83']]);
      rr(ctx, -35, -52, 70, 164, 19); ctx.fill();
      ctx.fillStyle = '#8f3a5f'; rr(ctx, -19, -106, 38, 58, 10); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)'; rr(ctx, -29, -40, 9, 140, 5); ctx.fill();
      ctx.fillStyle = '#fff'; rr(ctx, -25, -24, 50, 84, 12); ctx.fill();
      ctx.fillStyle = '#f6a5c0'; ctx.beginPath(); ctx.arc(0, 8, 17, 0, 7); ctx.fill();
    } else if (kategori === 'elektronik') {
      const sinar = ctx.createRadialGradient(0, -30, 8, 0, -30, 118);
      sinar.addColorStop(0, 'rgba(250,204,21,.55)'); sinar.addColorStop(1, 'rgba(250,204,21,0)');
      ctx.fillStyle = sinar; ctx.beginPath(); ctx.arc(0, -30, 118, 0, 7); ctx.fill();
      ctx.fillStyle = '#475569'; rr(ctx, -58, -112, 116, 196, 52); ctx.fill();
      ctx.fillStyle = grad(ctx, 0, -96, 0, 30, [[0, '#fef9c3'], [1, '#fde68a']]);
      ctx.beginPath(); ctx.ellipse(0, -32, 42, 62, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(0, -32, 17, 0, 7); ctx.fill();
      ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(0, 52, 11, 0, 7); ctx.fill();
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(0, 52, 5, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(245,158,11,.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      for (const a of [-0.9,-0.45,0,0.45,0.9]) {
        ctx.beginPath();
        ctx.moveTo(Math.sin(a)*66, -32-Math.cos(a)*66);
        ctx.lineTo(Math.sin(a)*86, -32-Math.cos(a)*86); ctx.stroke();
      }
    } else {
      ctx.fillStyle = grad(ctx, -60, 0, 60, 0, [[0, '#dda26b'], [1, '#c98d5e']]);
      rr(ctx, -59, -32, 118, 144, 13); ctx.fill();
      ctx.fillStyle = '#a9744f'; rr(ctx, -59, -32, 118, 36, 13); ctx.fill();
      ctx.fillStyle = EMAS_TERANG; ctx.fillRect(-9, -32, 18, 144);
    }
    ctx.restore();
  }

  function piring(ctx, x, y, r, bersih, t) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(70,40,15,.16)';
    ctx.beginPath(); ctx.ellipse(0, r * 0.34, r * 0.92, r * 0.16, 0, 0, 7); ctx.fill();
    ctx.fillStyle = grad(ctx, -r, -r * 0.4, r, r * 0.4,
      bersih ? [[0, '#ffffff'], [1, '#e8eef2']] : [[0, '#f7efdd'], [1, '#e9dcc2']]);
    ctx.strokeStyle = '#cfc0a8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.42, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = bersih ? '#dbe7ee' : '#d9c8a8';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.67, r * 0.27, 0, 0, 7); ctx.stroke();
    if (!bersih) {
      ctx.fillStyle = 'rgba(150,100,50,.55)';
      for (const [bx, by, br] of [[-32, -4, 14], [18, 5, 17], [46, -8, 10], [-6, -13, 9]]) {
        ctx.beginPath(); ctx.ellipse(bx, by, br, br * 0.45, 0, 0, 7); ctx.fill();
      }
    } else {
      ctx.strokeStyle = 'rgba(250,204,21,.95)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      const kilau = 0.65 + 0.35 * Math.sin(t * 4.2);
      for (const [kx, ky] of [[-r * 0.52, -r * 0.36], [r * 0.44, -r * 0.42], [r * 0.08, -r * 0.5]]) {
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
    const sudutBahu = arah - sisi * Math.acos(cosBahu);
    let siku = { x: bahu.x + Math.cos(sudutBahu) * l1, y: bahu.y + Math.sin(sudutBahu) * l1 };
    siku = { x: jepit(siku.x, bahu.x - 124, bahu.x + 124),
             y: Math.max(siku.y, bahu.y + 18) };
    const tangan = { x: bahu.x + dx, y: bahu.y + dy };
    return { siku, tangan, sudutBahu, sudutSiku: sudutBahu - sisi * (Math.PI - sudutSiku) };
  }

  function lengan(ctx, bahu, target, sisi, pal) {
    const j = ik(bahu, target, 120, 110, sisi);
    ruas(ctx, bahu, j.siku, 56, 42,
      grad(ctx, bahu.x, bahu.y, j.siku.x, j.siku.y, [[0, pal[0]], [1, pal[2]]]));
    const mx = lerp(j.siku.x, j.tangan.x, 0.20), my = lerp(j.siku.y, j.tangan.y, 0.20);
    ruas(ctx, j.siku, { x: mx, y: my }, 48, 42, HIJAB_GELAP);
    ctx.fillStyle = HIJAB_TERANG;
    const arahM = Math.atan2(j.tangan.y - j.siku.y, j.tangan.x - j.siku.x);
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(mx + Math.cos(arahM + Math.PI / 2) * i * 9,
        my + Math.sin(arahM + Math.PI / 2) * i * 9, 6.5, 0, 7);
      ctx.fill();
    }
    ruas(ctx, { x: mx, y: my }, j.tangan, 37, 29, KULIT);
    ruas(ctx, { x: mx + 4, y: my + 7 }, { x: j.tangan.x + 3, y: j.tangan.y + 6 }, 20, 14, KULIT_BAYANG);
    return j;
  }

  function tangan(ctx, t, mode, sudut, lapisan) {
    ctx.save(); ctx.translate(t.x, t.y); ctx.rotate(sudut || 0);
    ctx.lineCap = 'round';
    const jari = (x0, y0, x1, y1, w) => {
      ctx.strokeStyle = KULIT_GELAP; ctx.lineWidth = w + 3.5;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.strokeStyle = KULIT; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.fillStyle = KULIT;
      ctx.beginPath(); ctx.arc(x1, y1, w / 2, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,240,245,.9)';
      ctx.beginPath(); ctx.ellipse(x1, y1 - 2, w * 0.26, w * 0.34, 0, 0, 7); ctx.fill();
    };
    if (lapisan !== 'depan') {
      ctx.fillStyle = KULIT; ctx.strokeStyle = KULIT_GELAP; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(mode === 'pegang' ? -14 : 0, 0,
        mode === 'pegang' ? 19 : 24, mode === 'pegang' ? 25 : 27, 0, 0, 7);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = KULIT_BAYANG;
      ctx.beginPath(); ctx.ellipse(3, 9, 13, 15, 0.4, 0, 7); ctx.fill();
    }
    if (mode === 'jempol') {
      jari(5, -13, 9, -50, 15);
      ctx.strokeStyle = KULIT_GELAP; ctx.lineWidth = 3.5;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(-14, -7 + i * 12);
        ctx.quadraticCurveTo(0, -12 + i * 12, 14, -7 + i * 12); ctx.stroke();
      }
    } else if (mode === 'tunjuk') {
      jari(11, -12, 44, -34, 13);
      jari(2, -15, 18, -30, 11);
    } else if (mode === 'bawah') {
      jari(3, 15, 5, 52, 13);
    } else if (mode === 'pegang') {
      const ruasJari = (x0, y0, x1, y1, lengkung, w, kuku) => {
        for (const [warna, lw] of [[KULIT_GELAP, w + 3.5], [KULIT, w]]) {
          ctx.strokeStyle = warna; ctx.lineWidth = lw;
          ctx.beginPath(); ctx.moveTo(x0, y0);
          ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + lengkung, x1, y1);
          ctx.stroke();
        }
        if (kuku) {
          ctx.fillStyle = 'rgba(255,240,245,.95)';
          ctx.beginPath(); ctx.ellipse(x1, y1 - 2, w * 0.27, w * 0.36, 0.3, 0, 7); ctx.fill();
        }
      };
      if (lapisan !== 'depan') {
        for (let i = 0; i < 4; i++) {
          const y = -19 + i * 12.5;
          ruasJari(-26, y + 6, 6, y - 2, 6, 11.5, false);
        }
        ruasJari(-22, 22, -4, 14, 5, 12.5, false);
      }
      if (lapisan !== 'belakang') {
        ctx.fillStyle = 'rgba(60,30,10,.18)';
        for (let i = 0; i < 4; i++) {
          const y = -19 + i * 12.5;
          ctx.beginPath(); ctx.ellipse(14, y + 3, 15, 6.5, 0.15, 0, 7); ctx.fill();
        }
        for (let i = 0; i < 4; i++) {
          const y = -19 + i * 12.5, pjg = 17 - Math.abs(i - 1.5) * 2.5;
          ruasJari(24, y - 4, 24 - pjg, y + 2, 5, 11, true);
          ctx.strokeStyle = 'rgba(190,120,75,.6)'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(16, y - 3);
          ctx.quadraticCurveTo(13, y + 2, 15, y + 6); ctx.stroke();
        }
        ruasJari(-6, 26, 16, 8, 8, 12.5, true);
      }
    } else { // terbuka/melambai: lima jari terpisah rapi
      const jariPos = [[-0.85, 30], [-0.46, 40], [-0.07, 44], [0.34, 40], [0.72, 32]];
      for (const [a, pjg] of jariPos)
        jari(Math.sin(a) * 13, -13, Math.sin(a) * (13 + pjg * 0.55), -13 - pjg, 11);
      jari(-17, 6, -32, -6, 11.5);
    }
    ctx.restore();
  }

  function gestur(beat, t, p, kategori) {
    const nama = (beat && (beat.gestur || beat.beat)) || 'situasi';
    const masuk = pegas(p * 2.2);
    const napas = Math.sin(t * 1.7) * 3;
    const G = {
      kiri: { x: 172, y: 802 + napas }, kanan: { x: 448, y: 802 + napas },
      modeKiri: 'terbuka', modeKanan: 'terbuka',
      kepala: Math.sin(t * 0.8) * 0.03, badan: 0, ekspresi: 'senyum',
      produkX: 566, produkY: 696, produkSkala: 1.05, produkTampil: true,
      piring: null, spons: false, botolTuang: false, gantungan: false, tas: false,
      geserX: 0, podium: false,
      jalan: 0
    };
    const campur = (dari, ke) => ({ x: lerp(dari.x, ke.x, masuk), y: lerp(dari.y, ke.y, masuk) });
    const netralK = { x: 172, y: 802 }, netralR = { x: 448, y: 802 };
    switch (nama) {
      case 'hook': case 'lambai': {
        const ayun = Math.sin(t * 4.6) * 30;
        G.kanan = campur(netralR, { x: 484 + ayun, y: 356 + Math.abs(Math.cos(t * 4.6)) * 10 });
        G.kiri = campur(netralK, { x: 198, y: 782 });
        G.kepala = 0.06 + Math.sin(t * 1.8) * 0.025; G.ekspresi = 'semangat';
        G.produkY = 756; G.produkSkala = 0.9;
        break;
      }
      case 'tumpuk': case 'situasi': {
        const goyang = Math.sin(t * 2.1) * 5;
        G.kiri = campur(netralK, { x: 258, y: 842 + goyang });
        G.kanan = campur(netralR, { x: 442, y: 842 + goyang });
        G.modeKiri = 'pegang'; G.modeKanan = 'pegang';
        G.kepala = 0.05 + Math.sin(t * 1.4) * 0.03; G.ekspresi = 'lelah'; G.badan = 0.02;
        if (kategori === 'dapur') {
          G.piring = { x: 350, y: 824 + goyang, bersih: false, tumpuk: true };
          G.produkTampil = false;
        } else { G.produkX = 602; G.produkY = 800; G.produkSkala = 0.76; }
        break;
      }
      case 'pilih-baju': {
        G.kanan = campur(netralR, { x: 486 + Math.sin(t * 1.6) * 8, y: 566 });
        G.modeKanan = 'pegang'; G.gantungan = true; G.produkTampil = false; G.sudutKanan = 1.35;
        G.kiri = campur(netralK, { x: 234, y: 528 + Math.sin(t * 2.4) * 5 });
        G.modeKiri = 'pegang';
        G.ekspresi = 'bingung'; G.kepala = -0.07 + Math.sin(t * 1.5) * 0.035;
        break;
      }
      case 'panik': case 'akibat': {
        const getar = Math.sin(t * 5.6) * 6;
        G.kiri = campur(netralK, { x: 156 + getar, y: 474 });
        G.kanan = campur(netralR, { x: 480 - getar, y: 474 });
        G.ekspresi = 'panik'; G.kepala = Math.sin(t * 2.8) * 0.05;
        G.produkY = 788; G.produkSkala = 0.84;
        break;
      }
      case 'solusi': case 'tunjuk-produk': {
        G.kanan = campur(netralR, { x: 466 + Math.sin(t * 2.2) * 8, y: 636 });
        G.kiri = campur(netralK, { x: 204, y: 790 });
        G.modeKanan = 'tunjuk'; G.ekspresi = 'semangat'; G.tatap = { x: 0.85, y: 0.35 };
        G.kepala = 0.045; G.badan = -0.014;
        if (kategori === 'fashion') { G.produkY = 682; G.produkSkala = 1.22; }
        if (kategori === 'dapur') { G.produkY = 742; G.produkSkala = 0.96; }
        break;
      }
      case 'tuang': {
        const miring = Math.sin(Math.min(1, p * 1.6) * Math.PI);
        G.piring = { x: 372, y: 856, bersih: false, tumpuk: false };
        G.kiri = campur(netralK, { x: 268, y: 862 }); G.modeKiri = 'pegang'; G.sudutKiri = 1.35;
        G.kanan = campur(netralR, { x: 402, y: 700 + miring * 8 });
        G.tatap = { x: -0.55, y: 0.8 };
        G.modeKanan = 'pegang'; G.botolTuang = true; G.sponsDiPiring = true; G.sudutKanan = -0.78;
        G.produkTampil = false;
        G.ekspresi = 'fokus'; G.kepala = 0.09; G.badan = 0.025;
        break;
      }
      case 'demo': case 'gosok': {
        if (kategori === 'dapur') {
          const w = (t / 1.6) * Math.PI * 2; // 1 putaran gosok 1,6 dtk
          G.piring = { x: 372, y: 854, bersih: p > 0.74, tumpuk: false };
          G.kiri = campur(netralK, { x: 268, y: 862 }); G.modeKiri = 'pegang'; G.sudutKiri = 1.35;
          G.kanan = campur(netralR, { x: 372 + Math.cos(w) * 72, y: 826 + Math.sin(w) * 20 });
          G.modeKanan = 'pegang'; G.spons = true; G.produkTampil = false; G.sudutKanan = 0.5;
          G.ekspresi = p > 0.74 ? 'senyum' : 'fokus';
          G.kepala = 0.09 + Math.sin(w) * 0.016; G.badan = 0.028;
        } else {
          G.kiri = campur(netralK, { x: 252, y: 702 + Math.sin(t * 1.8) * 7 });
          G.modeKiri = 'pegang';
          G.kanan = campur(netralR, { x: 450 + Math.sin(t * 2.6) * 8, y: 614 });
          G.modeKanan = 'tunjuk'; G.ekspresi = 'semangat';
          G.produkX = 254; G.produkY = 592; G.produkSkala = 0.95;
        }
        break;
      }
      case 'oles': {
        const w = (t / 1.4) * Math.PI * 2;
        if (kategori === 'perawatan') {
          G.kiri = campur(netralK, { x: 168, y: 402 + Math.sin(t*2)*6 }); G.modeKiri = 'terbuka';
          G.kanan = campur(netralR, { x: 228 + Math.cos(w) * 12, y: 632 + Math.sin(w) * 22 });
          G.modeKanan = 'pegang'; G.botolTuang = true; G.produkTampil = false; G.sudutKanan = -0.5;
          G.tatap = { x: -0.7, y: 0.35 };
        } else {
          G.kiri = campur(netralK, { x: 238, y: 716 }); G.modeKiri = 'pegang';
          G.kanan = campur(netralR, { x: 408 + Math.cos(w) * 10, y: 452 + Math.sin(w) * 16 });
          G.modeKanan = 'pegang'; G.produkTampil = true; G.produkX = 238; G.produkY = 640; G.produkSkala = 0.72;
          G.tatap = { x: 0.5, y: -0.2 };
        }
        G.ekspresi = 'fokus'; G.kepala = 0.05;
        break;
      }
      case 'cermin-wajah': {
        G.kiri = campur(netralK, { x: 238, y: 486 + Math.sin(t*2.2)*6 }); G.modeKiri = 'pegang';
        G.kanan = campur(netralR, { x: 398, y: 486 + Math.cos(t*2.2)*6 }); G.modeKanan = 'pegang';
        G.produkTampil = false; G.ekspresi = 'bingung'; G.kepala = -0.05 + Math.sin(t*1.4)*0.03;
        break;
      }
      case 'lewat-lampu': {
        G.jalan = 1;
        const langkah = Math.sin(t * 5.2);
        G.kiri = campur(netralK, { x: 186 + langkah * 22, y: 776 + Math.abs(Math.cos(t * 5.2)) * 8 });
        G.kanan = campur(netralR, { x: 452 - langkah * 22, y: 776 + Math.abs(Math.sin(t * 5.2)) * 8 });
        G.tas = false; G.produkTampil = true; G.produkX = 590; G.produkY = 470; G.produkSkala = 0.92;
        G.tatap = { x: 0.9, y: -0.4 };
        G.ekspresi = 'semangat'; G.kepala = 0.06; G.badan = -0.012;
        break;
      }
      case 'angkat-bersih': {
        G.kiri = campur(netralK, { x: 252, y: 668 + Math.sin(t * 1.9) * 7 });
        G.modeKiri = 'pegang';
        G.piring = { x: 252, y: 636 + Math.sin(t * 1.9) * 7, bersih: true, tumpuk: false, angkat: true };
        G.kanan = campur(netralR, { x: 474, y: 600 + Math.sin(t * 2.8) * 7 });
        G.modeKanan = 'jempol'; G.produkTampil = false;
        G.ekspresi = 'pede'; G.kepala = -0.05; G.badan = -0.018;
        break;
      }
      case 'cermin': {
        const rapih = Math.sin(t * 2.0) * 10;
        G.kiri = campur(netralK, { x: 224, y: 756 + rapih });
        G.kanan = campur(netralR, { x: 402, y: 756 - rapih });
        G.modeKiri = 'pegang'; G.modeKanan = 'pegang';
        G.sudutKiri = 2.75; G.sudutKanan = -2.75;
        G.produkTampil = false;
        G.ekspresi = 'pede'; G.kepala = 0.10 + Math.sin(t * 1.3) * 0.03; G.badan = -0.02;
        break;
      }
      case 'berangkat': {
        G.jalan = 1;
        const langkah = Math.sin(t * 5.2);
        G.kiri = campur(netralK, { x: 186 + langkah * 22, y: 776 + Math.abs(Math.cos(t * 5.2)) * 8 });
        G.kanan = campur(netralR, { x: 452 - langkah * 10, y: 806 });
        G.modeKanan = 'pegang'; G.tas = true; G.produkTampil = false; G.sudutKanan = 1.2;
        G.ekspresi = 'semangat'; G.kepala = -0.03; G.badan = -0.012;
        break;
      }
      case 'checklist': case 'tunjuk-daftar': {
        const langkah = Math.floor(p * 3);
        G.kanan = campur(netralR, { x: 458, y: 548 - langkah * 24 + Math.sin(t * 3.4) * 5 });
        G.modeKanan = 'tunjuk';
        G.kiri = campur(netralK, { x: 198, y: 798 });
        G.ekspresi = 'senyum'; G.kepala = -0.035;
        G.produkTampil = false;
        break;
      }
      case 'podium': case 'presentasi': {
        G.geserX = -104; G.podium = true; G.produkTampil = false;
        G.kiri = campur(netralK, { x: 120, y: 716 + Math.sin(t * 2.1) * 8 });
        G.kanan = campur(netralR, { x: 392, y: 664 + Math.cos(t * 2.1) * 8 });
        G.modeKanan = 'tunjuk'; G.tatap = { x: 0.9, y: 0.3 };
        G.ekspresi = 'semangat';
        break;
      }
      case 'pede': case 'jempol': {
        G.kanan = campur(netralR, { x: 476, y: 598 + Math.sin(t * 2.8) * 7 });
        G.modeKanan = 'jempol';
        G.kiri = campur(netralK, { x: 198, y: 758 }); G.modeKiri = 'pegang';
        G.ekspresi = 'pede'; G.kepala = -0.055; G.badan = -0.018;
        break;
      }
      case 'harga': {
        G.kanan = campur(netralR, { x: 470, y: 458 + Math.sin(t * 3.1) * 9 });
        G.modeKanan = 'tunjuk';
        G.kiri = campur(netralK, { x: 188, y: 762 });
        G.ekspresi = 'semangat'; G.kepala = -0.045;
        G.produkY = kategori === 'dapur' ? 756 : 724; G.produkSkala = 0.94;
        break;
      }
      case 'cta': {
        G.kanan = campur(netralR, { x: 464, y: 880 + Math.sin(t * 3.8) * 12 });
        G.modeKanan = 'bawah';
        G.kiri = campur(netralK, { x: 174 + Math.sin(t * 4.4) * 15, y: 524 });
        G.ekspresi = 'semangat'; G.kepala = 0.045;
        G.produkY = kategori === 'dapur' ? 752 : 716;
        break;
      }
      default: {
        G.kiri = campur(netralK, { x: 190, y: 782 + napas });
        G.kanan = campur(netralR, { x: 460, y: 702 + Math.sin(t * 1.9) * 11 });
        G.modeKanan = 'tunjuk';
      }
    }
    return G;
  }

  function wajah(ctx, cx, cy, ekspresi, t, amp, bicara, tatap) {
    const tatapX = tatap ? tatap.x * 4.5 : Math.sin(t * 0.6) * 1.6;
    const tatapY = tatap ? tatap.y * 3.5 : 0;
    const siklus = t % 3.4;
    const kedip = siklus < 0.15 ? Math.sin(siklus / 0.15 * Math.PI) : 0;
    const mataY = cy - 10, mataDX = 35;
    for (const s of [-1, 1]) {
      const bg = ctx.createRadialGradient(cx + s * 54, cy + 28, 2, cx + s * 54, cy + 28, 24);
      bg.addColorStop(0, 'rgba(244,114,182,.55)');
      bg.addColorStop(1, 'rgba(244,114,182,0)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.ellipse(cx + s * 54, cy + 28, 24, 15, 0, 0, 7); ctx.fill();
    }
    for (const s of [-1, 1]) {
      const ex = cx + s * mataDX;
      const bukaMata = 1 - kedip * 0.93;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(ex, mataY, 18.5, 17 * bukaMata, 0, 0, 7); ctx.fill();
      if (kedip < 0.85) {
        const iris = grad(ctx, ex, mataY - 13, ex, mataY + 13,
          [[0, '#8a5a34'], [0.55, '#5a3a20'], [1, '#33200f']]);
        ctx.fillStyle = iris;
        ctx.beginPath(); ctx.ellipse(ex + tatapX, mataY + 1 + tatapY, 10.5, 12.5 * bukaMata, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#1d1108';
        ctx.beginPath(); ctx.ellipse(ex + tatapX, mataY + 1 + tatapY, 5.4, 7.2 * bukaMata, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(ex + tatapX - 3.5, mataY + tatapY - 4.5, 3.6, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(ex + 3.8, mataY + 4.5, 2, 0, 7); ctx.fill();
      }
      ctx.strokeStyle = '#3a2418'; ctx.lineCap = 'round'; ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.ellipse(ex, mataY, 19.5, 17 * bukaMata, 0, Math.PI * 1.04, Math.PI * 1.96);
      ctx.stroke();
      ctx.lineWidth = 4;
      for (const a of [1.12, 1.3, 1.5]) {
        const px = ex + Math.cos(Math.PI * a) * 19, py = mataY + Math.sin(Math.PI * a) * 16 * bukaMata;
        ctx.beginPath(); ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(Math.PI * a) * 7 - s * 2, py - 7); ctx.stroke();
      }
      const naik = (ekspresi === 'panik' || ekspresi === 'bingung') ? -6
        : ekspresi === 'semangat' ? -3 : 0;
      const miring = (ekspresi === 'lelah' || ekspresi === 'panik' || ekspresi === 'bingung')
        ? s * 0.20 : ekspresi === 'fokus' ? -s * 0.16 : s * 0.06;
      ctx.strokeStyle = '#5a3a26'; ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(ex - 18, mataY - 32 + naik + miring * 18);
      ctx.quadraticCurveTo(ex, mataY - 41 + naik, ex + 18, mataY - 32 + naik - miring * 18);
      ctx.stroke();
    }
    ctx.strokeStyle = KULIT_GELAP; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + 2, cy + 12);
    ctx.quadraticCurveTo(cx + 9, cy + 24, cx, cy + 29); ctx.stroke();
    let buka = 0;
    if (amp > 0.03) buka = jepit(amp * 1.15, 0, 1);
    else if (bicara) {
      const suku = Math.abs(Math.sin(t * 10.8) * 0.62 + Math.sin(t * 5.3 + 1.3) * 0.45);
      const jeda = (t % 2.9) > 2.64 ? 0.08 : 1;
      buka = jepit(suku, 0.06, 1) * jeda;
    }
    const my = cy + 54;
    if (ekspresi === 'panik') {
      const rP = 8 + buka * 3;
      ctx.fillStyle = '#7c2d3e';
      ctx.beginPath(); ctx.ellipse(cx, my + 4, rP * 0.82, rP, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = '#b3543f'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(cx, my + 4, rP * 0.82, rP, 0, 0, 7); ctx.stroke();
    } else if ((ekspresi === 'lelah' || ekspresi === 'bingung') && buka < 0.25) {
      ctx.strokeStyle = '#a14a3a'; ctx.lineWidth = 5.5;
      ctx.beginPath();
      if (ekspresi === 'bingung') { ctx.moveTo(cx - 14, my + 8); ctx.quadraticCurveTo(cx, my + 1, cx + 14, my + 8); }
      else ctx.arc(cx, my + 17, 17, Math.PI * 1.18, Math.PI * 1.82);
      ctx.stroke();
    } else {
      const faseSuku = Math.floor(t * 5.4) % 3;
      let lebar = (ekspresi === 'semangat' || ekspresi === 'pede') ? 16.5 : 14;
      let tinggi = 2.2 + buka * 7.5;
      if (buka > 0.18 && faseSuku === 1) { lebar *= 1.22; tinggi *= 0.55; }
      if (buka > 0.18 && faseSuku === 2) { lebar *= 0.62; tinggi *= 1.05; }
      const senyum = (ekspresi === 'semangat' || ekspresi === 'pede') ? 3.2 : 1.6;
      if (buka <= 0.18) {
        ctx.strokeStyle = '#c65b74'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - lebar, my);
        ctx.quadraticCurveTo(cx, my + senyum * 2.4, cx + lebar, my);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#7c2d3e';
        ctx.beginPath(); ctx.ellipse(cx, my + tinggi * 0.35, lebar, tinggi, 0, 0, 7); ctx.fill();
        if (faseSuku === 1) { // gigi atas saat bunyi i/e
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.ellipse(cx, my + tinggi * 0.1, lebar * 0.8, tinggi * 0.62, 0, 0, Math.PI);
          ctx.fill();
        } else if (tinggi > 6.5) {
          ctx.fillStyle = '#e58bb1';
          ctx.beginPath();
          ctx.ellipse(cx, my + tinggi * 0.85, lebar * 0.52, tinggi * 0.36, 0, 0, 7);
          ctx.fill();
        }
        ctx.strokeStyle = '#c65b74'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, my + tinggi * 0.35, lebar, tinggi, 0, Math.PI * 0.05, Math.PI * 0.95);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(198,91,116,.8)'; ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(cx - lebar, my + tinggi * 0.35);
        ctx.quadraticCurveTo(cx, my - tinggi * 0.55, cx + lebar, my + tinggi * 0.35);
        ctx.stroke();
      }
    }
    if (ekspresi === 'lelah' || ekspresi === 'panik') {
      ctx.fillStyle = 'rgba(125,211,252,.92)';
      const dy = (t * 42) % 36;
      ctx.beginPath(); ctx.ellipse(cx + 76, cy - 28 + dy, 6, 9.5, 0, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.beginPath(); ctx.arc(cx + 74, cy - 31 + dy, 2.2, 0, 7); ctx.fill();
    }
  }


  function podiumVarian(ctx, beat, kategori, t, p) {
    const label = (beat.podium && beat.podium.length ? beat.podium
      : ['GREY', 'SAGE', 'HITAM']).slice(0, 3);
    const warnaDariLabel = (lab, i) => {
      const l = String(lab).toLowerCase();
      if (/hitam|black/.test(l)) return 'hitam';
      if (/sage|hijau|mint/.test(l)) return 'sage';
      if (/abu|grey|gray/.test(l)) return 'abu';
      if (/pink|rose/.test(l)) return 'pink';
      if (/ungu|purple|lilac/.test(l)) return 'ungu';
      if (/teal|toska|biru/.test(l)) return 'teal';
      return ['abu', 'sage', 'hitam'][i] || 'abu';
    };
    const kolom = [
      { i: 1, x: 446, alasY: 884 }, { i: 0, x: 558, alasY: 828 },
      { i: 2, x: 664, alasY: 884 }];
    const dasarY = 1006;
    for (const k of kolom) {
      if (k.i >= label.length) continue;
      const masuk = pegas(jepit(p * 2.4 - k.i * 0.14, 0, 1));
      const angkat = (1 - masuk) * 46;
      ctx.save(); ctx.globalAlpha = Math.max(0, masuk);
      ctx.translate(0, angkat);
      const juara = k.i === 0;
      ctx.fillStyle = grad(ctx, k.x - 50, k.alasY, k.x + 50, dasarY,
        juara ? [[0, '#fbbf24'], [1, '#d97706']] : [[0, '#e8e2d6'], [1, '#c9bda6']]);
      ctx.beginPath();
      ctx.moveTo(k.x - 44, k.alasY); ctx.lineTo(k.x + 44, k.alasY);
      ctx.lineTo(k.x + 52, dasarY); ctx.lineTo(k.x - 52, dasarY);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = juara ? '#f59e0b' : '#ddd3c0';
      ctx.beginPath(); ctx.ellipse(k.x, k.alasY, 46, 10, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = juara ? '#b45309' : '#b3a284'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(k.x, k.alasY, 46, 10, 0, 0, 7); ctx.stroke();
      ctx.fillStyle = juara ? '#fff' : '#7a6a4f';
      ctx.font = 'bold 40px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(String(k.i + 1), k.x, k.alasY + 58);
      const bob = Math.sin(t * 2 + k.i * 1.7) * 3;
      propertiProduk(ctx, k.x, k.alasY - 84 + bob, 0.64, kategori,
        warnaDariLabel(label[k.i], k.i));
      if (juara) { // sorot juara: cincin kilau, tanpa panah
        ctx.strokeStyle = 'rgba(245,197,66,' + (0.55 + 0.3 * Math.sin(t * 3.4)) + ')';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(k.x, k.alasY - 66 + bob, 56, 86, 0, 0, 7); ctx.stroke();
      }
      const lab = String(label[k.i]).toUpperCase();
      let fs = 27; ctx.font = 'bold ' + fs + 'px sans-serif';
      while (fs > 15 && ctx.measureText(lab).width > 76) { fs -= 2; ctx.font = 'bold ' + fs + 'px sans-serif'; }
      const lw = Math.min(106, ctx.measureText(lab).width + 26);
      ctx.fillStyle = juara ? '#92400e' : 'rgba(41,37,36,.92)';
      rr(ctx, k.x - lw / 2, dasarY + 12, lw, 42, 21); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.fillText(lab, k.x, dasarY + 41);
      ctx.restore();
    }
    ctx.textAlign = 'left';
  }

  let halusState = null;
  function haluskan(G, t) {
    if (!halusState || t < halusState.t || t - halusState.t > 0.6) {
      halusState = { t, kiri: { ...G.kiri }, kanan: { ...G.kanan },
        kepala: G.kepala, badan: G.badan,
        produkX: G.produkX, produkY: G.produkY, produkSkala: G.produkSkala,
        geserX: G.geserX || 0 };
      return G;
    }
    const dt = Math.max(0.001, t - halusState.t);
    const a = 1 - Math.exp(-dt * 6.2); // pegas teredam ~0,35 dtk menetap
    const campurTitik = (dari, ke) => ({ x: lerp(dari.x, ke.x, a), y: lerp(dari.y, ke.y, a) });
    const arc = (dari, ke) => {
      const d = Math.hypot(ke.x - dari.x, ke.y - dari.y);
      return { x: lerp(dari.x, ke.x, a),
               y: lerp(dari.y, ke.y, a) - Math.min(46, d * 0.16) * Math.sin(a * Math.PI) * 0.55 };
    };
    const hasil = { ...G,
      kiri: arc(halusState.kiri, G.kiri),
      kanan: arc(halusState.kanan, G.kanan),
      kecKiri: Math.hypot(G.kiri.x - halusState.kiri.x, G.kiri.y - halusState.kiri.y),
      kecKanan: Math.hypot(G.kanan.x - halusState.kanan.x, G.kanan.y - halusState.kanan.y),
      kepala: lerp(halusState.kepala, G.kepala, a),
      badan: lerp(halusState.badan, G.badan, a),
      produkX: lerp(halusState.produkX, G.produkX, a),
      produkY: lerp(halusState.produkY, G.produkY, a),
      produkSkala: lerp(halusState.produkSkala, G.produkSkala, a),
      geserX: lerp(halusState.geserX || 0, G.geserX || 0, a) };
    halusState = { t, kiri: hasil.kiri, kanan: hasil.kanan,
      kepala: hasil.kepala, badan: hasil.badan,
      produkX: hasil.produkX, produkY: hasil.produkY,
      produkSkala: hasil.produkSkala, geserX: hasil.geserX };
    return hasil;
  }

  const latarCache = {};
  function gambar(ctx, W, H, beat, t, p, amp, kategori, fotoImg) {
    kategori = kategori || 'umum';
    if (!latarCache[kategori] && typeof document !== 'undefined') {
      const off = document.createElement('canvas');
      off.width = W; off.height = H;
      latar(off.getContext('2d'), W, H, kategori);
      latarCache[kategori] = off;
    }
    if (latarCache[kategori]) {
      ctx.save();
      try { ctx.filter = 'blur(2.2px) saturate(1.06)'; } catch (e) {}
      ctx.drawImage(latarCache[kategori], -14, -14, W + 28, H + 28);
      ctx.restore();
    } else latar(ctx, W, H, kategori);
    const cahaya = ctx.createRadialGradient(150, 240, 40, 150, 240, 760);
    cahaya.addColorStop(0, 'rgba(255,246,214,.34)');
    cahaya.addColorStop(1, 'rgba(255,246,214,0)');
    ctx.fillStyle = cahaya; ctx.fillRect(0, 0, W, H);
    const pal = GAUN_WARNA[beat.warnaGaun] || GAUN_WARNA.ungu;
    const G = haluskan(gestur(beat, t, p, kategori), t);
    const cx = 312 + (G.geserX || 0);
    const napas = Math.sin(t * 1.7) * 2.4;
    const antisipasi = p < 0.16 ? Math.sin(p / 0.16 * Math.PI) * 0.014 : 0;
    const regang = 1 + Math.sin(t * 1.7) * 0.006 - antisipasi
      + (G.jalan ? Math.abs(Math.sin(t * 5.2)) * 0.012 : 0);
    ctx.save();
    ctx.translate(cx, 1052); ctx.scale(2 - regang > 1.02 ? 0.99 : 1 / Math.sqrt(regang), regang);
    ctx.translate(-cx, -1052);
    const bobJalan = G.jalan ? Math.abs(Math.sin(t * 5.2)) * -9 : 0;
    const bob = Math.sin(t * 1.7) * 2 + bobJalan;
    const bahuY = 596 + bob;
    const bahuK = { x: cx - 92, y: bahuY }, bahuR = { x: cx + 92, y: bahuY };

    const bay = ctx.createRadialGradient(cx, 1050, 10, cx, 1050, 190);
    bay.addColorStop(0, 'rgba(80,45,18,.34)');
    bay.addColorStop(1, 'rgba(80,45,18,0)');
    ctx.fillStyle = bay;
    ctx.save(); ctx.translate(cx, 1050); ctx.scale(1, 0.16);
    ctx.beginPath(); ctx.arc(0, 0, 190, 0, 7); ctx.fill(); ctx.restore();

    if (G.produkTampil) {
      const alasY = G.produkY + 126 * G.produkSkala;
      ctx.fillStyle = 'rgba(146,94,52,.30)';
      ctx.beginPath(); ctx.ellipse(G.produkX, alasY + 66, 96 * G.produkSkala, 14, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#b5835a';
      rr(ctx, G.produkX - 92 * G.produkSkala, alasY, 184 * G.produkSkala, 16, 8); ctx.fill();
      ctx.fillStyle = '#96683f';
      rr(ctx, G.produkX - 74 * G.produkSkala, alasY + 14, 15, 54, 6); ctx.fill();
      rr(ctx, G.produkX + 59 * G.produkSkala, alasY + 14, 15, 54, 6); ctx.fill();
      if (fotoImg) {
        const fw = 214 * G.produkSkala, fh = 318 * G.produkSkala;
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
      } else {
        propertiProduk(ctx, G.produkX, G.produkY, G.produkSkala, kategori, beat.warnaGaun);
      }
    }

    ctx.save();
    ctx.translate(cx, 756); ctx.rotate(G.badan + Math.sin(t * 1.7) * 0.005);
    ctx.translate(-cx, -756);
    const goyangBawah = Math.sin(t * 1.7 - 0.8) * 6 + (G.jalan ? Math.sin(t * 5.2) * 9 : 0);
    const bentukGaun = () => {
      ctx.beginPath();
      ctx.moveTo(cx - 72, bahuY - 28);
      ctx.quadraticCurveTo(cx - 88, 660, cx - 82, 736);          // pinggang kiri
      ctx.quadraticCurveTo(cx - 128, 880, cx - 154 + goyangBawah, 1030);
      ctx.quadraticCurveTo(cx, 1056, cx + 132 + goyangBawah, 1030);
      ctx.quadraticCurveTo(cx + 104, 880, cx + 82, 736);          // pinggang kanan
      ctx.quadraticCurveTo(cx + 88, 660, cx + 72, bahuY - 28);
      ctx.quadraticCurveTo(cx, bahuY - 60, cx - 72, bahuY - 28);
      ctx.closePath();
    };
    ctx.fillStyle = grad(ctx, cx - 150, bahuY, cx + 140, 1040,
      [[0, pal[0]], [0.45, pal[1]], [1, pal[2]]]);
    bentukGaun(); ctx.fill();
    ctx.save(); bentukGaun(); ctx.clip();
    ctx.fillStyle = 'rgba(0,0,0,.16)';
    ctx.beginPath(); ctx.moveTo(cx - 160, bahuY - 30); ctx.lineTo(cx - 44, bahuY - 30);
    ctx.quadraticCurveTo(cx - 58, 760, cx - 84 + goyangBawah, 1056);
    ctx.lineTo(cx - 170, 1056); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.20)';
    ctx.beginPath(); ctx.moveTo(cx + 16, bahuY - 44); ctx.lineTo(cx + 58, bahuY - 36);
    ctx.quadraticCurveTo(cx + 76, 780, cx + 96 + goyangBawah, 1044);
    ctx.lineTo(cx + 44, 1050); ctx.quadraticCurveTo(cx + 30, 780, cx + 8, bahuY - 40);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.13)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const fx of [-96, -58, -18, 26, 66, 100]) {
      ctx.beginPath(); ctx.moveTo(cx + fx * 0.55, 752);
      ctx.quadraticCurveTo(cx + fx * 0.85 + goyangBawah * 0.5, 900,
        cx + fx * 1.25 + goyangBawah, 1032); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,.13)';
    ctx.beginPath(); ctx.ellipse(cx, bahuY + 42, 58 + napas, 48, 0, 0, 7); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = EMAS; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx - 148 + goyangBawah, 1024);
    ctx.quadraticCurveTo(cx, 1050, cx + 128 + goyangBawah, 1024); ctx.stroke();
    ctx.strokeStyle = EMAS_TERANG; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(cx - 42, bahuY - 36);
    ctx.quadraticCurveTo(cx, bahuY + 28, cx + 42, bahuY - 36); ctx.stroke();
    ctx.fillStyle = EMAS_TERANG;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.arc(cx + i * 19, bahuY + 2 - Math.abs(i) * 9, 4.2, 0, 7); ctx.fill();
    }
    ctx.fillStyle = grad(ctx, cx - 92, 0, cx + 92, 0,
      [[0, '#b57e10'], [0.5, EMAS_TERANG], [1, '#b57e10']]);
    rr(ctx, cx - 88, 738, 176, 30, 13); ctx.fill();
    ctx.fillStyle = '#8a5f08'; rr(ctx, cx - 31, 732, 62, 42, 12); ctx.fill();
    ctx.fillStyle = EMAS_TERANG; rr(ctx, cx - 25, 737, 50, 32, 9); ctx.fill();
    ctx.fillStyle = '#e11d48';
    ctx.beginPath(); ctx.moveTo(cx, 742); ctx.lineTo(cx + 11, 753);
    ctx.lineTo(cx, 765); ctx.lineTo(cx - 11, 753); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    ctx.beginPath(); ctx.arc(cx - 4, 749, 3, 0, 7); ctx.fill();
    for (const s of [-1, 1]) {
      const sx = cx + s * 52 + goyangBawah * 0.7 +
        (G.jalan ? Math.sin(t * 5.2 + (s > 0 ? Math.PI : 0)) * 16 : 0);
      ctx.fillStyle = '#5b3a5e';
      ctx.beginPath(); ctx.ellipse(sx, 1048, 34, 15, 0, 0, 7); ctx.fill();
      ctx.fillStyle = EMAS_TERANG;
      ctx.beginPath(); ctx.arc(sx + s * 18, 1040, 6, 0, 7); ctx.fill();
    }
    ctx.restore();

    const sendiK = lengan(ctx, bahuK, G.kiri, -1, pal);
    const sendiR = lengan(ctx, bahuR, G.kanan, 1, pal);

    const leher = { x: cx, y: bahuY - 42 };
    ctx.save();
    ctx.translate(leher.x, leher.y); ctx.rotate(G.kepala);
    ctx.translate(-leher.x, -leher.y + bob * 0.35);
    const kepalaY = 402;
    const lag = Math.sin(t * 1.7 - 1.15) * 8 - G.kepala * 120;
    ctx.fillStyle = grad(ctx, cx - 120, kepalaY - 150, cx + 120, kepalaY + 270,
      [[0, HIJAB], [0.6, '#ef8fb4'], [1, HIJAB_GELAP]]);
    ctx.beginPath();
    ctx.moveTo(cx - 106, kepalaY - 62);
    ctx.quadraticCurveTo(cx - 130, kepalaY + 126, cx - 98 + lag, kepalaY + 240);
    ctx.quadraticCurveTo(cx - 40, kepalaY + 272, cx + lag * 0.6, kepalaY + 262);
    ctx.quadraticCurveTo(cx + 52, kepalaY + 274, cx + 98 + lag, kepalaY + 240);
    ctx.quadraticCurveTo(cx + 130, kepalaY + 126, cx + 106, kepalaY - 62);
    ctx.quadraticCurveTo(cx, kepalaY - 174, cx - 106, kepalaY - 62);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(190,80,125,.45)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const fx of [-78, -44, 46, 80]) {
      ctx.beginPath(); ctx.moveTo(cx + fx, kepalaY + 66);
      ctx.quadraticCurveTo(cx + fx * 1.08 + lag * 0.6, kepalaY + 170,
        cx + fx * 0.92 + lag, kepalaY + 238); ctx.stroke();
    }
    ctx.fillStyle = grad(ctx, cx, kepalaY - 96, cx, kepalaY + 100,
      [[0, '#fde3c2'], [1, '#f6c79b']]);
    ctx.beginPath(); ctx.ellipse(cx, kepalaY, 84, 98, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(223,154,107,.35)';
    ctx.beginPath(); ctx.ellipse(cx, kepalaY + 84, 42, 18, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = grad(ctx, cx - 110, kepalaY - 140, cx + 110, kepalaY + 110,
      [[0, HIJAB_TERANG], [0.5, HIJAB], [1, HIJAB_GELAP]]);
    ctx.beginPath();
    ctx.ellipse(cx, kepalaY - 14, 110, 124, 0, Math.PI * 0.98, Math.PI * 2.02);
    ctx.quadraticCurveTo(cx + 98, kepalaY + 76, cx + 75, kepalaY + 98);
    ctx.quadraticCurveTo(cx + 90, kepalaY - 30, cx + 67, kepalaY - 90);
    ctx.quadraticCurveTo(cx, kepalaY - 130, cx - 67, kepalaY - 90);
    ctx.quadraticCurveTo(cx - 90, kepalaY - 30, cx - 75, kepalaY + 98);
    ctx.quadraticCurveTo(cx - 98, kepalaY + 76, cx - 110, kepalaY - 14);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(190,80,125,.5)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(cx, kepalaY - 18, 94, Math.PI * 1.16, Math.PI * 1.6); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, kepalaY - 10, 102, Math.PI * 1.54, Math.PI * 1.87); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, kepalaY - 6, 88, Math.PI * 1.62, Math.PI * 1.94); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(cx, kepalaY - 24, 100, Math.PI * 1.22, Math.PI * 1.48); ctx.stroke();
    ctx.strokeStyle = '#fff1f5'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(cx, kepalaY - 16, 80, Math.PI * 1.14, Math.PI * 1.86); ctx.stroke();
    ctx.fillStyle = grad(ctx, cx, kepalaY + 80, cx, kepalaY + 210,
      [[0, HIJAB], [1, HIJAB_GELAP]]);
    ctx.beginPath();
    ctx.moveTo(cx - 90, kepalaY + 82);
    ctx.quadraticCurveTo(cx - 30, kepalaY + 188 + lag * 0.4, cx + lag * 0.5, kepalaY + 204);
    ctx.quadraticCurveTo(cx + 44, kepalaY + 190, cx + 90, kepalaY + 82);
    ctx.quadraticCurveTo(cx + 62, kepalaY + 150, cx, kepalaY + 158);
    ctx.quadraticCurveTo(cx - 62, kepalaY + 150, cx - 90, kepalaY + 82);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(190,80,125,.5)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - 72, kepalaY + 104);
    ctx.quadraticCurveTo(cx, kepalaY + 172, cx + 72, kepalaY + 104); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 52, kepalaY + 128);
    ctx.quadraticCurveTo(cx, kepalaY + 186, cx + 52, kepalaY + 128); ctx.stroke();
    const bx = cx + 66, by = kepalaY + 128;
    ctx.fillStyle = EMAS_TERANG;
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(bx + Math.cos(a) * 11, by + Math.sin(a) * 11, 8, 5.5, a, 0, 7);
      ctx.fill();
    }
    ctx.fillStyle = '#e11d48';
    ctx.beginPath(); ctx.arc(bx, by, 6.5, 0, 7); ctx.fill();
    wajah(ctx, cx, kepalaY + 6, G.ekspresi, t, amp || 0, !!beat.narasi, G.tatap);
    ctx.restore();


    const sudutK = G.sudutKiri != null ? G.sudutKiri : (G.modeKiri === 'tunjuk' ? -0.4 : 0.14);
    const sudutR = G.sudutKanan != null ? G.sudutKanan
      : G.modeKanan === 'tunjuk' ? -0.25 : G.modeKanan === 'bawah' ? 0.1 : -0.12;
    if (G.modeKiri === 'pegang') tangan(ctx, sendiK.tangan, G.modeKiri, sudutK, 'belakang');
    if (G.modeKanan === 'pegang') tangan(ctx, sendiR.tangan, G.modeKanan, sudutR, 'belakang');

    if (G.piring) {
      if (G.piring.tumpuk) {
        for (let i = 3; i >= 0; i--)
          piring(ctx, G.piring.x, G.piring.y - i * 23, 108, false, t);
      } else piring(ctx, G.piring.x, G.piring.y, 114, G.piring.bersih, t);
      if (beat.gestur === 'gosok' || beat.beat === 'demo') {
        ctx.fillStyle = 'rgba(255,255,255,.94)';
        for (let i = 0; i < 10; i++) {
          const bx2 = G.piring.x - 94 + ((i * 53 + Math.sin(t * 2.6 + i) * 8) % 188);
          const by2 = G.piring.y - 18 - ((i * 29) % 36) + Math.sin(t * 3.4 + i * 2) * 4;
          ctx.beginPath(); ctx.arc(bx2, by2, 7 + (i % 3) * 4, 0, 7); ctx.fill();
          ctx.fillStyle = 'rgba(186,230,253,.8)';
          ctx.beginPath(); ctx.arc(bx2 - 2, by2 - 2, 2.6, 0, 7); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,.94)';
        }
      }
      if (G.sponsDiPiring) {
        ctx.save(); ctx.translate(G.piring.x - 34, G.piring.y - 22); ctx.rotate(-0.18);
        ctx.fillStyle = '#f6c453'; rr(ctx, -36, -18, 72, 36, 12); ctx.fill();
        ctx.fillStyle = '#2f9e6e'; rr(ctx, -36, 7, 72, 12, 6); ctx.fill();
        ctx.restore();
      }
    }
    if (G.botolTuang) {
      const sp = sendiR.tangan;
      if (kategori === 'dapur') {
        const sudutBotol = -2.35 + Math.sin(t * 1.9) * 0.03;
        const mulut = { x: sp.x - (-90) * Math.sin(sudutBotol),
                        y: sp.y + (-90) * Math.cos(sudutBotol) };
        ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sudutBotol);
        ctx.fillStyle = grad(ctx, -32, 0, 32, 0,
          [[0, '#34c985'], [0.5, '#22a06b'], [1, '#12603c']]);
        ctx.beginPath();
        ctx.moveTo(-31, 66); ctx.lineTo(-31, -34);
        ctx.quadraticCurveTo(-31, -58, -13, -68); ctx.lineTo(-13, -82);
        ctx.lineTo(13, -82); ctx.lineTo(13, -68);
        ctx.quadraticCurveTo(31, -58, 31, -34); ctx.lineTo(31, 66);
        ctx.quadraticCurveTo(31, 78, 18, 78); ctx.lineTo(-18, 78);
        ctx.quadraticCurveTo(-31, 78, -31, 66); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#0f5c38'; rr(ctx, -15, -96, 30, 16, 6); ctx.fill();
        ctx.save(); ctx.translate(15, -92); ctx.rotate(-1.15);
        ctx.fillStyle = '#178a54'; rr(ctx, 0, -6, 26, 13, 6); ctx.fill();
        ctx.restore();
        ctx.fillStyle = '#083d24'; ctx.beginPath();
        ctx.ellipse(0, -95, 9, 4, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff'; rr(ctx, -22, -30, 44, 62, 11); ctx.fill();
        ctx.fillStyle = '#22a06b'; ctx.beginPath(); ctx.arc(0, -6, 15, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff';
        for (const [bx, by, r] of [[-5, -10, 4.5], [6, -2, 3.8], [0, 6, 3]])
          { ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.fill(); }
        ctx.fillStyle = '#7fcfa8'; rr(ctx, -14, 16, 28, 7, 3.5); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.55)'; rr(ctx, -27, -46, 8, 104, 4); ctx.fill();
        ctx.restore();
        const sponsX = G.piring ? G.piring.x - 34 : mulut.x;
        const sponsY = G.piring ? G.piring.y - 30 : mulut.y + 90;
        const aliran = jepit((p - 0.12) / 0.2, 0, 1);
        if (aliran > 0) {
          ctx.strokeStyle = 'rgba(56,189,248,' + (0.75 * aliran) + ')';
          ctx.lineWidth = 5; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(mulut.x, mulut.y + 4);
          ctx.quadraticCurveTo(mulut.x + (sponsX - mulut.x) * 0.25,
            (mulut.y + sponsY) / 2, sponsX, sponsY);
          ctx.stroke();
          ctx.fillStyle = 'rgba(56,189,248,.95)';
          for (let i = 0; i < 4; i++) {
            const u = ((t * 1.5 + i * 0.27) % 1);
            const uu = u * u; // akselerasi gravitasi
            const dx = lerp(mulut.x, sponsX, uu * 0.85);
            const dy = lerp(mulut.y + 6, sponsY, uu);
            ctx.beginPath(); ctx.ellipse(dx, dy, 4.2, 6.5 + uu * 3, 0, 0, 7); ctx.fill();
          }
          ctx.fillStyle = 'rgba(255,255,255,.96)';
          const busa = 0.6 + aliran * 0.7 + Math.sin(t * 3.2) * 0.08;
          for (const [ox, oy, r] of [[-24, -6, 10], [0, -13, 13], [24, -6, 10], [-8, -2, 8]])
            { ctx.beginPath(); ctx.arc(sponsX + ox * busa, sponsY + oy * busa, r * busa, 0, 7); ctx.fill(); }
        }
        G._mulutBotol = mulut; G._spons = { x: sponsX, y: sponsY };
      } else {
        ctx.save(); ctx.translate(sp.x, sp.y);
        ctx.rotate(kategori === 'perawatan' ? -0.42 : 0.35); ctx.scale(0.52, 0.52); ctx.translate(0, kategori === 'perawatan' ? -6 : -30);
        propertiProduk(ctx, 0, 0, 1, kategori, beat.warnaGaun);
        ctx.restore();
      }
    }
    if (G.gantungan) {
      const sp = sendiR.tangan;
      const skalaG = 1.08;
      const ayunG = Math.sin(t * 1.6) * 0.035;
      ctx.save(); ctx.translate(sp.x, sp.y + 4); ctx.rotate(ayunG);
      ctx.translate(0, 123 * skalaG);
      propertiProduk(ctx, 0, 0, skalaG, 'fashion', beat.warnaGaun || 'abu');
      ctx.restore();
      G._kait = { x: sp.x, y: sp.y + 4 };
    }
    if (G.tas) {
      const sp = sendiR.tangan;
      ctx.strokeStyle = '#8a5f3a'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sp.x, sp.y);
      ctx.quadraticCurveTo(sp.x + 30, sp.y + 44, sp.x + 38, sp.y + 68); ctx.stroke();
      ctx.fillStyle = grad(ctx, sp.x, sp.y + 90, sp.x, sp.y + 220,
        [[0, '#f6a5c0'], [1, '#e2739f']]);
      rr(ctx, sp.x - 10, sp.y + 66, 106, 118, 20); ctx.fill();
      ctx.fillStyle = EMAS_TERANG; rr(ctx, sp.x + 26, sp.y + 104, 34, 24, 8); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.4)'; rr(ctx, sp.x + 2, sp.y + 78, 14, 92, 7); ctx.fill();
    }
    if (G.spons) {
      const sp = sendiR.tangan;
      ctx.save(); ctx.translate(sp.x + 20, sp.y + 12);
      ctx.rotate(Math.sin(t / 1.6 * Math.PI * 2) * 0.24);
      ctx.fillStyle = grad(ctx, -38, -20, 38, 20, [[0, '#ffd97a'], [1, '#f0b93e']]);
      rr(ctx, -38, -20, 76, 40, 13); ctx.fill();
      ctx.fillStyle = '#2f9e6e'; rr(ctx, -38, 7, 76, 14, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.96)';
      for (const [bx3, by3, r] of [[-23, -21, 11], [2, -28, 14], [25, -19, 10], [-4, -15, 9]]) {
        ctx.beginPath(); ctx.arc(bx3, by3, r, 0, 7); ctx.fill();
      }
      ctx.restore();
    }
    tangan(ctx, sendiK.tangan, G.modeKiri, sudutK,
      G.modeKiri === 'pegang' ? 'depan' : 'utuh');
    tangan(ctx, sendiR.tangan, G.modeKanan, sudutR,
      G.modeKanan === 'pegang' ? 'depan' : 'utuh');
    ctx.restore(); // squash & stretch
    if (G.podium) podiumVarian(ctx, beat, kategori, t, p);
    const vin = ctx.createRadialGradient(W / 2, H * 0.44, H * 0.30, W / 2, H * 0.5, H * 0.72);
    vin.addColorStop(0, 'rgba(60,30,10,0)');
    vin.addColorStop(1, 'rgba(60,30,10,.16)');
    ctx.fillStyle = vin; ctx.fillRect(0, 0, W, H);
    return { sendiK, sendiR, gestur: G };
  }

  window.NHRigPresenter = { gambar, _gestur: gestur, _ik: ik,
    _resetHalus: () => { halusState = null; } };
})();
