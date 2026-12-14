(function () {
  const W = 720, H = 1280;
  const LABEL = { hook: 'HOOK', situasi: 'DI SITUASI', akibat: 'AKIBATNYA',
    solusi: 'SOLUSINYA!', checklist: 'KATA DESKRIPSINYA', podium: 'TIGA PILIHAN!',
    demo: 'DEMO PAKAI!', pede: 'TETAP PEDE', harga: 'HARGANYA?', cta: 'CEK LINK DI BAWAH' };
  const SUMBER = { sendiri: 'GAMBAR UNGGAHAN SENDIRI', muse: 'GAMBAR AI BERSAMA MUSE',
    lainnya: 'GAMBAR UNGGAHAN PENGGUNA', generator: 'GAMBAR AI GENERATOR APLIKASI' };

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
  function ease(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }

  function gambarAdegan(ctx, beat, img, p, t) {
    if (img) {
      const zoom = 1.04 + 0.09 * ease(p);
      const fx = beat.fx != null ? beat.fx : 0.5;
      const fy = (beat.fy != null ? beat.fy : 0.45) + (p - 0.5) * 0.08;
      let cw = Math.min(img.width, img.height * 9 / 16), ch = cw * 16 / 9;
      if (ch > img.height) { ch = img.height; cw = ch * 9 / 16; }
      cw /= zoom; ch /= zoom;
      const cx = Math.min(Math.max(fx * img.width, cw / 2), img.width - cw / 2);
      const cy = Math.min(Math.max(fy * img.height, ch / 2), img.height - ch / 2);
      ctx.drawImage(img, cx - cw / 2, cy - ch / 2, cw, ch, 0, 0, W, H);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#fdf3e3'); g.addColorStop(1, '#f6d9c8');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#7c3aed'; ctx.font = 'bold 44px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(LABEL[beat.beat] || beat.beat.toUpperCase(), W / 2, 520);
      ctx.fillStyle = '#444'; ctx.font = '30px sans-serif';
      ctx.fillText('Kartun kode (cadangan)', W / 2, 590);
      ctx.fillText('gambar adegan belum ada', W / 2, 640);
      ctx.textAlign = 'left';
    }
    ctx.save();
    for (let i = 0; i < 22; i++) {
      const x = 50 + ((i * 173) % (W - 100)) + Math.sin(t * 1.6 + i) * 9;
      const y = H - (((i * 211) + t * (45 + (i % 5) * 11)) % (H + 80)) + 40;
      const r = 5 + (i % 4) * 4;
      ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    }
    ctx.restore();
    const g2 = ctx.createLinearGradient(0, H - 260, 0, H);
    g2.addColorStop(0, 'rgba(20,16,24,0)'); g2.addColorStop(1, 'rgba(20,16,24,.55)');
    ctx.fillStyle = g2; ctx.fillRect(0, H - 260, W, 260);
  }

  function overlay(ctx, beat, idx, total, p) {
    ctx.fillStyle = 'rgba(24,38,46,.75)'; ctx.fillRect(0, 0, W, 9);
    ctx.fillStyle = '#e11d48'; ctx.fillRect(0, 0, W * (idx + 1) / total, 9);
    ctx.font = 'bold 24px sans-serif';
    const lab = beat.contoh ? 'PRODUK CONTOH' : 'TAUTAN AFILIASI';
    const tw = ctx.measureText(lab).width;
    ctx.fillStyle = 'rgba(24,38,46,.94)'; rr(ctx, 30, 26, tw + 38, 50, 25); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillText(lab, 49, 59);
    const cnt = (idx + 1) + '/' + total, cw = ctx.measureText(cnt).width;
    ctx.fillStyle = 'rgba(24,38,46,.8)'; rr(ctx, W - 30 - cw - 34, 26, cw + 34, 50, 25); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillText(cnt, W - 30 - cw - 17, 59);
    const pill = LABEL[beat.beat];
    if (pill && beat.beat !== 'cta') {
      let fs = 34; ctx.font = 'bold ' + fs + 'px sans-serif';
      while (fs > 20 && ctx.measureText(pill).width > 520) { fs -= 2; ctx.font = 'bold ' + fs + 'px sans-serif'; }
      const pw = ctx.measureText(pill).width + 56;
      ctx.fillStyle = '#facc15'; rr(ctx, W / 2 - pw / 2, 107, pw, 62, 31); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = '#5a3c00'; ctx.textAlign = 'center';
      ctx.fillText(pill, W / 2, 107 + 42); ctx.textAlign = 'left';
    }
    if (beat.beat === 'cta') {
      ctx.font = 'bold 36px sans-serif';
      const teks = 'CEK LINK DI BAWAH', bw = ctx.measureText(teks).width + 90;
      ctx.fillStyle = '#e11d48'; rr(ctx, W / 2 - bw / 2, 930, bw, 84, 42); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
      ctx.fillText(teks, W / 2, 930 + 56); ctx.textAlign = 'left';
    }
    const chip = beat.img ? (SUMBER[beat.sumber] || 'ADEGAN GAMBAR AI') : 'KARTUN KODE (cadangan)';
    ctx.font = 'bold 21px sans-serif';
    const chw = ctx.measureText(chip).width + 30;
    ctx.fillStyle = beat.img ? 'rgba(124,58,237,.92)' : 'rgba(24,38,46,.92)';
    rr(ctx, 30, 992, chw, 42, 21); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillText(chip, 45, 1020);
    const kata = (beat.narasi || '').toUpperCase().split(/\s+/).filter(Boolean);
    if (!kata.length) return;
    const aktif = Math.min(kata.length - 1, Math.floor(p * kata.length));
    ctx.font = 'bold 40px sans-serif';
    const baris = []; let cur = [];
    for (const k of kata) {
      cur.push(k);
      if (ctx.measureText(cur.join(' ')).width > 600) { baris.push(cur.slice(0, -1)); cur = [k]; }
    }
    if (cur.length) baris.push(cur);
    let idxKata = 0;
    baris.slice(-3).forEach((b, bi, arr) => {
      const y = 1185 - (arr.length - 1 - bi) * 52;
      const totalW = ctx.measureText(b.join(' ')).width;
      let x = W / 2 - totalW / 2;
      for (const k of b) {
        const kw = ctx.measureText(k).width;
        if (idxKata === aktif) {
          ctx.fillStyle = '#dc2626'; rr(ctx, x - 7, y - 40, kw + 14, 52, 10); ctx.fill();
        }
        ctx.lineWidth = 7; ctx.strokeStyle = '#111'; ctx.strokeText(k, x, y);
        ctx.fillStyle = '#fff'; ctx.fillText(k, x, y);
        x += kw + ctx.measureText(' ').width; idxKata++;
      }
    });
  }

  async function render(opts) {
    const beats = opts.beats;
    const imgs = await Promise.all(beats.map(b => b.img ? muatGambar(b.img).catch(() => null) : null));
    let durasi = beats.map(b => Math.max(2.4, (b.narasi || '').length / 13));
    let audioCtx = null, audioSrc = null, dest = null;
    if (opts.audioDataUrl) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const buf = await (await fetch(opts.audioDataUrl)).arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(buf);
      const totalKarakter = beats.reduce((a, b) => a + Math.max(8, (b.narasi || '').length), 0);
      durasi = beats.map(b => Math.max(1.2, decoded.duration * Math.max(8, (b.narasi || '').length) / totalKarakter));
      audioSrc = audioCtx.createBufferSource(); audioSrc.buffer = decoded;
      dest = audioCtx.createMediaStreamDestination(); audioSrc.connect(dest);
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
    if (audioSrc) audioSrc.start();
    const mulai = performance.now();
    await new Promise(res => {
      function frame(now) {
        const t = (now - mulai) / 1000;
        if (t >= total) return res();
        let acc = 0, i = 0;
        while (i < beats.length - 1 && t >= acc + durasi[i]) { acc += durasi[i]; i++; }
        const p = Math.min(1, (t - acc) / durasi[i]);
        gambarAdegan(ctx, beats[i], imgs[i], p, t);
        overlay(ctx, beats[i], i, beats.length, p);
        if (opts.onStatus) opts.onStatus(t, total, beats[i].beat);
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
    rec.stop(); await selesai;
    if (audioCtx) audioCtx.close();
    return { blob: new Blob(chunks, { type: mime.split(';')[0] }),
             mime, durasi: total, ekstensi: mime.includes('mp4') ? 'mp4' : 'webm' };
  }
  window.NHBrowserRender = { render };
})();
