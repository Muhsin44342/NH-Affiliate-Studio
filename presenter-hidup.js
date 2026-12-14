(function () {
  'use strict';
  var KUNCI = 'nh-presenter-hidup';
  var tanda = { aktif: true, overlayWajah: false, mataKiri: null, mataKanan: null, mulut: null, aspek: null, namaFile: null };
  try {
    var simpan = JSON.parse(localStorage.getItem(KUNCI) || 'null');
    if (simpan) tanda = Object.assign(tanda, simpan);
  } catch (e) {}
  window.NH_PRESENTER = tanda;
  function simpanTanda() {
    window.NH_PRESENTER = tanda;
    try { localStorage.setItem(KUNCI, JSON.stringify(tanda)); } catch (e) {}
  }

  function validasiTanda(t) {
    var gagal = function (alasan) { return { ok: false, alasan: alasan }; };
    if (!t || !t.mataKiri || !t.mataKanan || !t.mulut)
      return gagal('tanda belum lengkap (mata kiri, mata kanan, mulut)');
    var aspek = t.aspek && t.aspek > 0.2 && t.aspek < 3 ? t.aspek : 9 / 16;
    var P = function (p) { return { x: p.x * aspek, y: p.y }; };
    var a = P(t.mataKiri), b = P(t.mataKanan), m = P(t.mulut);
    var semua = [t.mataKiri, t.mataKanan, t.mulut];
    for (var i = 0; i < semua.length; i++)
      if (semua[i].x < 0.02 || semua[i].x > 0.98 || semua[i].y < 0.02 || semua[i].y > 0.98)
        return gagal('tanda terlalu di tepi gambar');
    if (a.x >= b.x) return gagal('mata kiri harus di kiri mata kanan pada gambar');
    var jarak = Math.hypot(b.x - a.x, b.y - a.y);
    if (jarak < 0.025) return gagal('jarak kedua mata terlalu dekat — tanda mata mungkin bertumpuk');
    if (jarak > 0.30) return gagal('jarak kedua mata terlalu jauh untuk satu wajah');
    if (Math.abs(b.y - a.y) > 0.38 * jarak)
      return gagal('kedua mata tidak sejajar — salah satu tanda mata meleset');
    var tengahX = (a.x + b.x) / 2, mataY = (a.y + b.y) / 2;
    var dyMulut = m.y - mataY;
    if (dyMulut < 0.45 * jarak) return gagal('mulut terlalu dekat ke garis mata');
    if (dyMulut > 1.7 * jarak) return gagal('mulut terlalu jauh di bawah mata — mungkin tanda di dagu/leher');
    if (Math.abs(m.x - tengahX) > 0.35 * jarak)
      return gagal('mulut tidak di tengah wajah — tanda mulut meleset ke pipi');
    return { ok: true, alasan: 'geometri wajah wajar', jarakMata: jarak };
  }
  window.NH_PH_VALIDASI = validasiTanda;

  function bangun() {
    var wadah = document.getElementById('gambarAiDetail');
    if (!wadah || document.getElementById('presenterHidupBox')) return;
    var box = document.createElement('div');
    box.id = 'presenterHidupBox';
    box.innerHTML =
      '<h3>🧑 Presenter Hidup</h3>' +
      '<p class="note">Tokoh di gambar adegan dibuat benar-benar hidup: hijab dan ujung pakaian berayun, badan bernapas dan bercondong, latar berparallax, elemen sesuai produk bergerak (air, busa, kain), kamera berjalan ke aksi — wajah gambar tidak ditempeli apa pun, jadi tetap bagus. Kedip/mulut tempelan dimatikan secara bawaan karena merusak wajah; hanya nyalakan di pengaturan lanjutan di bawah bila benar-benar mau, dengan risiko kualitas.</p>' +
      '<label style="font-weight:700"><input type="checkbox" id="phAktif" style="width:28px;height:28px;vertical-align:-7px"> Aktifkan Gerak Hidup (mesh ayun, parallax, elemen produk)</label>' +
      '<details style="margin-top:10px"><summary>⚙️ Pengaturan lanjutan: kedip &amp; mulut tempelan (tidak disarankan)</summary>' +
      '<p class="note">⚠️ Peringatan kualitas: kelopak dan mulut tempelan kode terlihat kasar dan tidak menyatu dengan gambar — hasil uji kami dinilai jelek sebagai penonton. Bawaan: mati. Nyalakan hanya bila kamu sadar risikonya.</p>' +
      '<label style="font-weight:700"><input type="checkbox" id="phOverlay" style="width:28px;height:28px;vertical-align:-7px"> Nyalakan kedip &amp; mulut tempelan</label></details>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
      '<button type="button" class="big ghost" style="flex:1" data-tanda="mataKiri">👁️ Tandai Mata Kiri</button>' +
      '<button type="button" class="big ghost" style="flex:1" data-tanda="mataKanan">👁️ Tandai Mata Kanan</button>' +
      '<button type="button" class="big ghost" style="flex:1" data-tanda="mulut">👄 Tandai Mulut</button></div>' +
      '<div id="phPratinjau" style="position:relative;margin-top:12px;border-radius:16px;overflow:hidden;background:#07222e;min-height:180px">' +
      '<img id="phImg" alt="Pratinjau tokoh" style="width:100%;display:block">' +
      '<svg id="phSvg" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" preserveAspectRatio="none" viewBox="0 0 100 100"></svg>' +
      '<p id="phKosong" class="note" style="margin:12px">Unggah gambar adegan dulu di atas, gambar pertamamu tampil di sini untuk ditandai.</p></div>' +
      '<div id="phGeser" style="display:none;align-items:center;gap:6px;flex-wrap:wrap;margin-top:10px">' +
      '<span class="note" style="margin:0">Geser halus tanda terakhir:</span>' +
      '<button type="button" class="ghost" data-geser="-1,0">◀</button>' +
      '<button type="button" class="ghost" data-geser="1,0">▶</button>' +
      '<button type="button" class="ghost" data-geser="0,-1">▲</button>' +
      '<button type="button" class="ghost" data-geser="0,1">▼</button></div>' +
      '<p class="note" id="phStatus"></p>';
    wadah.appendChild(box);

    var img = box.querySelector('#phImg');
    var svg = box.querySelector('#phSvg');
    var kosong = box.querySelector('#phKosong');
    var status = box.querySelector('#phStatus');
    var aktifBox = box.querySelector('#phAktif');
    var geserBox = box.querySelector('#phGeser');
    aktifBox.checked = tanda.aktif !== false;
    aktifBox.onchange = function () { tanda.aktif = aktifBox.checked; simpanTanda(); perbarui(); };
    var overlayBox = box.querySelector('#phOverlay');
    overlayBox.checked = tanda.overlayWajah === true;
    overlayBox.onchange = function () { tanda.overlayWajah = overlayBox.checked; simpanTanda(); perbarui(); };
    var modeTanda = null, tandaTerakhir = null;
    var tombol = box.querySelectorAll('[data-tanda]');
    tombol.forEach(function (b) {
      b.onclick = function () {
        modeTanda = b.getAttribute('data-tanda');
        tombol.forEach(function (x) { x.style.outline = x === b ? '4px solid #ff8c28' : ''; });
        status.textContent = 'Sekarang ketuk tepat titik ' + b.textContent.replace(/^[^\w]+/, '').replace('Tandai ', '').toLowerCase() + ' di gambar.';
      };
    });
    geserBox.querySelectorAll('[data-geser]').forEach(function (b) {
      b.onclick = function () {
        if (!tandaTerakhir || !tanda[tandaTerakhir]) return;
        var d = b.getAttribute('data-geser').split(',').map(Number);
        tanda[tandaTerakhir].x = Math.min(1, Math.max(0, tanda[tandaTerakhir].x + d[0] * 0.002));
        tanda[tandaTerakhir].y = Math.min(1, Math.max(0, tanda[tandaTerakhir].y + d[1] * 0.002));
        simpanTanda(); perbarui();
      };
    });
    function gambarPenanda() {
      var v = validasiTanda(tanda);
      var warna = v.ok ? '#22c55e' : '#e11d48';
      var isi = '';
      if (tanda.mataKiri && tanda.mataKanan && tanda.mulut)
        isi += '<polygon points="' + [tanda.mataKiri, tanda.mataKanan, tanda.mulut]
          .map(function (p) { return (p.x * 100) + ',' + (p.y * 100); }).join(' ') +
          '" fill="none" stroke="' + warna + '" stroke-width="0.7" stroke-dasharray="2,1.4" vector-effect="non-scaling-stroke"/>';
      [['mataKiri', 'K'], ['mataKanan', 'Ka'], ['mulut', 'M']].forEach(function (pasang) {
        var t = tanda[pasang[0]];
        if (!t) return;
        isi += '<circle cx="' + (t.x * 100) + '" cy="' + (t.y * 100) + '" r="2.6" fill="none" stroke="' + warna + '" stroke-width="0.9"/>' +
          '<circle cx="' + (t.x * 100) + '" cy="' + (t.y * 100) + '" r="0.55" fill="' + warna + '"/>';
      });
      svg.innerHTML = isi;
      return v;
    }
    function perbarui() {
      var ada = ['mataKiri', 'mataKanan', 'mulut'].filter(function (k) { return tanda[k]; }).length;
      var v = gambarPenanda();
      geserBox.style.display = tandaTerakhir ? 'flex' : 'none';
      status.textContent = !tanda.aktif
        ? 'Presenter Hidup mati. Video memakai gerakan kamera biasa.'
        : tanda.overlayWajah !== true
          ? '✅ Wajah bersih: hanya napas, ayun, dan kamera yang jalan. Kedip/mulut tempelan mati (bawaan).'
          : ada < 3
            ? 'Tanda terisi ' + ada + ' dari 3. Tanpa tanda lengkap hanya napas dan ayun halus yang jalan.'
            : v.ok
              ? '⚠️ Kedip/mulut tempelan MENYALA atas pilihanmu. Pastikan lingkaran hijau tepat di mata dan mulut.'
              : '⚠️ Tanda belum tepat: ' + v.alasan + '. Kedip dan gerak mulut dimatikan otomatis (hanya napas/ayun) supaya wajah tidak ternoda. Ketuk ulang tandanya atau geser halus.';
    }
    img.addEventListener('click', function (ev) {
      if (!modeTanda) { status.textContent = 'Ketuk dulu tombol Tandai Mata/Mulut, lalu ketuk titiknya di gambar.'; return; }
      var r = img.getBoundingClientRect();
      tanda[modeTanda] = {
        x: Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width)),
        y: Math.min(1, Math.max(0, (ev.clientY - r.top) / r.height))
      };
      if (img.naturalWidth) tanda.aspek = img.naturalWidth / img.naturalHeight;
      tandaTerakhir = modeTanda;
      modeTanda = null;
      tombol.forEach(function (x) { x.style.outline = ''; });
      simpanTanda(); perbarui();
    });
    function pakaiFile(file) {
      if (!file) return;
      if (tanda.namaFile && tanda.namaFile !== file.name) {
        tanda.mataKiri = tanda.mataKanan = tanda.mulut = null;
        tandaTerakhir = null;
      }
      tanda.namaFile = file.name;
      simpanTanda();
      img.src = URL.createObjectURL(file);
      kosong.style.display = 'none';
      img.onload = function () {
        tanda.aspek = img.naturalWidth / img.naturalHeight;
        simpanTanda(); perbarui();
      };
      perbarui();
    }
    var unggah = document.getElementById('uploadMandiri');
    if (unggah) unggah.addEventListener('change', function () { pakaiFile(unggah.files && unggah.files[0]); });
    perbarui();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bangun);
  else bangun();
})();
