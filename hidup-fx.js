(function () {
  'use strict';

  function halus(a, b, x) { // smoothstep
    var p = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return p * p * (3 - 2 * p);
  }
  function amplitudo(v) {
    var wajah = 1.6;
    var badan = 10.5 * halus(0.34, 0.62, v);
    var ujung = 11.0 * halus(0.68, 1.0, v);
    return wajah + badan + ujung;
  }

  var cacheLatar = new WeakMap();
  var cacheSumber = new WeakMap();
  function gambarHidup(ctx, img, crop, W, H, t, p, beat, amp) {
    var nama = (beat && beat.beat) || 'situasi';
    var aktif = ['demo', 'pede', 'cta', 'solusi', 'hook'].indexOf(nama) >= 0;
    var bob = Math.sin(t * 2.3) * 4 +
      (aktif ? -Math.abs(Math.sin(t * 3.4)) * 7 : Math.sin(t * 1.7) * 3);
    var condong = Math.sin(t * 0.9) * 0.009 +
      (nama === 'hook' || nama === 'akibat' ? -0.012 : 0.010) *
      Math.sin(Math.min(1, p) * Math.PI);
    var napas = Math.sin(t * 1.7);

    var bgGeserX = Math.sin(t * 0.55) * 14 - (p - 0.5) * 26;
    var bgGeserY = Math.cos(t * 0.42) * 9;
    var bgW = W * 1.22, bgH = H * 1.22;
    var kunciBg = Math.round(crop.x / 60) + ',' + Math.round(crop.y / 60) +
      ',' + Math.round(crop.w / 60);
    var cacheBg = cacheLatar.get(img);
    if (!cacheBg || cacheBg.kunci !== kunciBg) {
      var cBg = document.createElement('canvas');
      cBg.width = 360; cBg.height = 640;
      var xBg = cBg.getContext('2d');
      try { xBg.filter = 'blur(5px) brightness(0.94) saturate(1.05)'; } catch (e) {}
      xBg.drawImage(img, crop.x, crop.y, crop.w, crop.h, -14, -14, 388, 668);
      cacheBg = { kunci: kunciBg, kanvas: cBg };
      cacheLatar.set(img, cacheBg);
    }
    ctx.drawImage(cacheBg.kanvas,
      (W - bgW) / 2 + bgGeserX, (H - bgH) / 2 + bgGeserY, bgW, bgH);

    ctx.save();
    ctx.translate(W / 2, H * 0.94);
    ctx.rotate(condong);
    ctx.translate(-W / 2, -H * 0.94 + bob);
    var kunciSrc = Math.round(crop.x / 28) + ',' + Math.round(crop.y / 28) +
      ',' + Math.round(crop.w / 28);
    var cacheSrc = cacheSumber.get(img);
    if (!cacheSrc || cacheSrc.kunci !== kunciSrc) {
      var cSrc = document.createElement('canvas');
      cSrc.width = W + 48; cSrc.height = H + 48;
      cSrc.getContext('2d').drawImage(img, crop.x, crop.y, crop.w, crop.h,
        24, 24, W, H);
      cacheSrc = { kunci: kunciSrc, kanvas: cSrc };
      cacheSumber.set(img, cacheSrc);
    }
    var srcKanvas = cacheSrc.kanvas;
    var N = 40;
    var stripH = H / N;
    var faseBeat = { hook: 0, situasi: 1.3, akibat: 2.6, solusi: 0.7,
      demo: 1.9, pede: 3.1, harga: 0.4, cta: 2.2,
      checklist: 1.0, podium: 2.9 }[nama] || 0;
    for (var i = 0; i < N; i++) {
      var v = i / N;
      var ampStrip = amplitudo(v);
      var dx = ampStrip * Math.sin(t * 2.7 - v * 7.5 + faseBeat) +
        ampStrip * 0.45 * Math.sin(t * 4.3 - v * 11 + faseBeat * 2);
      dx += (1 - halus(0.30, 0.46, v)) * 3.2 * Math.sin(t * 0.8 + faseBeat);
      var lebar = W * (1 + 0.012 * napas * halus(0.36, 0.55, v) *
        (1 - halus(0.72, 0.95, v)));
      var dy = napas * 3.5 * halus(0.40, 1.0, v);
      var sy = 24 + H * v;
      var sh = stripH + 2;
      ctx.drawImage(srcKanvas, 24, sy, W, sh,
        (W - lebar) / 2 + dx - 6, i * stripH + dy - 1,
        lebar + 12, stripH + 2.5);
    }
    ctx.restore();
  }

  function depanParallax(ctx, W, H, t, warna) {
    ctx.save();
    for (var i = 0; i < 9; i++) {
      var x = ((i * 281 + t * (26 + (i % 3) * 14)) % (W + 220)) - 110;
      var y = H - (((i * 337) + t * (70 + (i % 4) * 22)) % (H + 200)) + 100;
      var r = 16 + (i % 4) * 13;
      ctx.strokeStyle = warna || 'rgba(255,255,255,.20)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(x + Math.sin(t * 1.8 + i * 2.1) * 14, y, r, 0, 7);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.10)';
      ctx.beginPath();
      ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.22, 0, 7);
      ctx.fill();
    }
    ctx.restore();
  }

  function kilauBintang(ctx, x, y, r, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#fff7cc';
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
    ctx.restore();
  }

  function elemenKategori(ctx, W, H, t, p, beat, kategori, amp) {
    var nama = (beat && beat.beat) || '';
    ctx.save();
    if (kategori === 'dapur') {
      var aksiWastafel = ['situasi', 'demo', 'solusi'].indexOf(nama) >= 0;
      if (aksiWastafel) {
      ctx.lineCap = 'round';
      for (var s = 0; s < 5; s++) {
        var ax = W * (0.56 + s * 0.045);
        ctx.strokeStyle = 'rgba(165,220,255,' + (0.34 + 0.2 * Math.sin(t * 6 + s)) + ')';
        ctx.lineWidth = 5 - s * 0.5;
        ctx.beginPath();
        for (var yy = 0; yy <= 10; yy++) {
          var yv = H * 0.52 + yy * H * 0.026;
          var xv = ax + Math.sin(t * 9 + yy * 1.4 + s * 2) * 4;
          yy === 0 ? ctx.moveTo(xv, yv) : ctx.lineTo(xv, yv);
        }
        ctx.stroke();
        for (var d = 0; d < 3; d++) {
          var dy = H * 0.52 + (((t * 520 + d * 130 + s * 47) % (H * 0.27)));
          ctx.fillStyle = 'rgba(190,232,255,.75)';
          ctx.beginPath();
          ctx.ellipse(ax + Math.sin(t * 9 + d) * 3, dy, 3.2, 6, 0, 0, 7);
          ctx.fill();
        }
      }
      for (var b = 0; aksiWastafel && b < 16; b++) {
        var bx = 60 + ((b * 167) % (W - 120)) + Math.sin(t * 2 + b * 1.7) * 8;
        var by = H * 0.80 + ((b * 53) % 90) + Math.sin(t * 3.1 + b) * 5;
        var br = (9 + (b % 4) * 6) * (1 + 0.22 * Math.sin(t * 3.6 + b * 2.3));
        ctx.fillStyle = 'rgba(255,255,255,.55)';
        ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.stroke();
      }
      }
      for (var g = 0; g < 20; g++) {
        var gx = 40 + ((g * 191) % (W - 80)) + Math.sin(t * 2.2 + g * 1.9) * 13;
        var gy = H - (((g * 239) + t * (58 + (g % 5) * 16)) % (H + 90)) + 45;
        var gr = 4 + (g % 4) * 4.5;
        ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(gx, gy, gr, 0, 7); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.85)';
        ctx.beginPath(); ctx.arc(gx - gr * 0.35, gy - gr * 0.35, gr * 0.24, 0, 7); ctx.fill();
      }
      if (['solusi', 'demo', 'pede', 'cta', 'harga'].indexOf(nama) >= 0)
        for (var k = 0; k < 6; k++)
          kilauBintang(ctx, 90 + ((k * 223) % (W - 180)),
            H * 0.34 + ((k * 149) % (H * 0.4)),
            13 + 9 * (0.5 + 0.5 * Math.sin(t * 3.4 + k * 2.2)),
            0.45 + 0.45 * Math.sin(t * 3.4 + k * 2.2));
      depanParallax(ctx, W, H, t, 'rgba(255,255,255,.22)');
    } else if (kategori === 'fashion') {
      for (var sisi = 0; sisi < 2; sisi++) {
        var x0 = sisi ? W - 26 : 26;
        ctx.fillStyle = sisi ? 'rgba(244,167,187,.30)' : 'rgba(212,160,23,.26)';
        ctx.beginPath();
        ctx.moveTo(x0, 120);
        for (var seg = 0; seg <= 12; seg++) {
          var yv2 = 120 + seg * (H * 0.62 / 12);
          var goyang = Math.sin(t * 2.4 + seg * 0.85 + sisi * 2.4) * (6 + seg * 2.2);
          ctx.lineTo(x0 + (sisi ? -1 : 1) * (34 + goyang), yv2);
        }
        for (var seg2 = 12; seg2 >= 0; seg2--)
          ctx.lineTo(x0, 120 + seg2 * (H * 0.62 / 12));
        ctx.closePath(); ctx.fill();
      }
      var sapu = ((t * 0.22) % 1.6) - 0.3;
      var grad = ctx.createLinearGradient(W * sapu, 0, W * (sapu + 0.34), H * 0.7);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, 'rgba(255,246,214,.20)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
      for (var k2 = 0; k2 < 7; k2++)
        kilauBintang(ctx, 70 + ((k2 * 211) % (W - 140)),
          180 + ((k2 * 257) % (H - 480)),
          11 + 8 * (0.5 + 0.5 * Math.sin(t * 3 + k2 * 1.9)),
          0.4 + 0.4 * Math.sin(t * 3 + k2 * 1.9));
      depanParallax(ctx, W, H, t, 'rgba(255,232,180,.20)');
    } else if (kategori === 'perawatan') {
      ctx.lineCap = 'round';
      for (var l = 0; l < 8; l++) {
        var ly = 200 + ((l * 173 + t * 130) % (H - 420));
        var lx = ((l * 307 + t * 240) % (W + 260)) - 130;
        ctx.strokeStyle = 'rgba(125,211,252,.5)'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 86, ly); ctx.stroke();
      }
      for (var dn = 0; dn < 7; dn++) {
        var dx2 = 60 + ((dn * 197 + t * 34) % (W - 90));
        var dy2 = H - (((dn * 271) + t * 46) % (H + 80)) + 40;
        ctx.save(); ctx.translate(dx2, dy2); ctx.rotate(Math.sin(t * 2 + dn) * 0.7);
        ctx.fillStyle = 'rgba(74,222,128,.65)';
        ctx.beginPath(); ctx.ellipse(0, 0, 15, 7, 0.6, 0, 7); ctx.fill();
        ctx.restore();
      }
      depanParallax(ctx, W, H, t, 'rgba(186,240,253,.20)');
    } else if (kategori === 'kecantikan') {
      for (var o = 0; o < 10; o++) {
        var ox = 70 + ((o * 181) % (W - 140)) + Math.sin(t * 1.6 + o * 2) * 16;
        var oy = 190 + ((o * 239) % (H - 500)) + Math.cos(t * 1.3 + o) * 13;
        var orad = 20 + (o % 3) * 14 + 6 * Math.sin(t * 2.4 + o * 1.8);
        var og = ctx.createRadialGradient(ox, oy, 0, ox, oy, orad);
        og.addColorStop(0, 'rgba(255,214,232,.5)');
        og.addColorStop(1, 'rgba(255,214,232,0)');
        ctx.fillStyle = og;
        ctx.beginPath(); ctx.arc(ox, oy, orad, 0, 7); ctx.fill();
      }
      depanParallax(ctx, W, H, t, 'rgba(255,214,232,.20)');
    } else if (kategori === 'elektronik') {
      var denyut = 0.5 + 0.5 * Math.sin(t * 3.2);
      var cg = ctx.createRadialGradient(W / 2, 210, 10, W / 2, 210, 430);
      cg.addColorStop(0, 'rgba(253,224,71,' + (0.20 + denyut * 0.16) + ')');
      cg.addColorStop(1, 'rgba(253,224,71,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.moveTo(W / 2, 210); ctx.lineTo(W * 0.08, H * 0.72);
      ctx.lineTo(W * 0.92, H * 0.72); ctx.closePath(); ctx.fill();
      for (var e = 0; e < 8; e++)
        kilauBintang(ctx, 80 + ((e * 199) % (W - 160)),
          240 + ((e * 281) % (H - 560)),
          9 + 7 * (0.5 + 0.5 * Math.sin(t * 4 + e * 2.4)),
          0.35 + 0.45 * Math.sin(t * 4 + e * 2.4));
      depanParallax(ctx, W, H, t, 'rgba(253,224,71,.18)');
    } else {
      for (var u = 0; u < 18; u++) {
        var ux = 45 + ((u * 173) % (W - 90)) + Math.sin(t * 1.9 + u * 1.7) * 12;
        var uy = H - (((u * 223) + t * (52 + (u % 4) * 15)) % (H + 80)) + 40;
        ctx.fillStyle = 'rgba(255,255,255,.55)';
        ctx.beginPath(); ctx.arc(ux, uy, 3.5 + (u % 3) * 2.5, 0, 7); ctx.fill();
      }
      depanParallax(ctx, W, H, t);
    }
    ctx.restore();
  }

  window.NHHidupFX = { gambarHidup: gambarHidup,
    elemenKategori: elemenKategori, _amplitudo: amplitudo };
})();
