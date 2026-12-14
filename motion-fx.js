(function () {
  function pegas(t) {
    if (t <= 0) return 0; if (t >= 1) return 1;
    return 1 - Math.exp(-6 * t) * Math.cos(10 * t);
  }
  function easeKeluar(t) { return 1 - Math.pow(1 - Math.min(1, t), 3); }
  function counterHarga(nilai, p) {
    const n = parseInt(String(nilai).replace(/\D/g, ''), 10) || 0;
    const tampil = Math.round(n * easeKeluar(Math.min(1, p / 0.45)));
    return 'Rp' + String(tampil).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  function kilau(ctx, W, H, t, amp) {
    ctx.save();
    for (let i = 0; i < 14; i++) {
      const x = 60 + ((i * 197) % (W - 120));
      const y = 140 + ((i * 263) % (H - 420)) + Math.sin(t * 1.3 + i * 2) * 10;
      const denyut = 0.5 + 0.5 * Math.sin(t * 2.4 + i * 1.7);
      const r = (5 + (i % 3) * 4) * (0.6 + denyut * 0.7) * (1 + (amp || 0) * 0.5);
      ctx.globalAlpha = 0.25 + denyut * 0.55;
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
    }
    ctx.restore();
  }
  function ikon(ctx, jenis, x, y, r, warna) {
    ctx.save(); ctx.strokeStyle = warna; ctx.fillStyle = warna;
    ctx.lineWidth = r * 0.32; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    if (jenis === 'centang') {
      ctx.moveTo(x - r * .55, y); ctx.lineTo(x - r * .15, y + r * .45);
      ctx.lineTo(x + r * .6, y - r * .5); ctx.stroke();
    } else if (jenis === 'bintang') {
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .45 : r;
        const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath(); ctx.fill();
    } else if (jenis === 'keranjang') {
      ctx.moveTo(x - r, y - r * .5); ctx.lineTo(x + r, y - r * .5);
      ctx.lineTo(x + r * .7, y + r * .6); ctx.lineTo(x - r * .7, y + r * .6);
      ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - r * .5, y - r * .5);
      ctx.quadraticCurveTo(x, y - r * 1.3, x + r * .5, y - r * .5); ctx.stroke();
    } else { // hati
      ctx.moveTo(x, y + r * .8);
      ctx.bezierCurveTo(x - r * 1.4, y - r * .2, x - r * .6, y - r * 1.1, x, y - r * .35);
      ctx.bezierCurveTo(x + r * .6, y - r * 1.1, x + r * 1.4, y - r * .2, x, y + r * .8);
      ctx.fill();
    }
    ctx.restore();
  }
  async function fontSiap() {
    try {
      if (document.fonts && document.fonts.ready)
        await Promise.race([document.fonts.ready,
          new Promise(r => setTimeout(r, 1500))]);
    } catch (e) { /* fallback font sistem, dinyatakan di UI bila perlu */ }
  }
  function sfx(ctxAudio, dest, jenis) {
    if (!ctxAudio || !dest) return;
    const t0 = ctxAudio.currentTime;
    const o = ctxAudio.createOscillator(), g = ctxAudio.createGain();
    o.connect(g); g.connect(dest);
    if (jenis === 'harga') { // denting halus dua nada
      o.type = 'sine'; o.frequency.setValueAtTime(880, t0);
      o.frequency.setValueAtTime(1318, t0 + 0.09);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.05, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.35);
      o.start(t0); o.stop(t0 + 0.4);
    } else { // pop label/adegan
      o.type = 'sine'; o.frequency.setValueAtTime(520, t0);
      o.frequency.exponentialRampToValueAtTime(760, t0 + 0.07);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.035, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);
      o.start(t0); o.stop(t0 + 0.15);
    }
  }
  window.NHMotionFX = { pegas, easeKeluar, counterHarga, kilau, ikon, fontSiap, sfx };
})();
