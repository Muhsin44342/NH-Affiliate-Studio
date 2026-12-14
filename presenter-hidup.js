(function () {
  'use strict';
  var KUNCI = 'nh-presenter-hidup';
  var tanda = { aktif: true, mataKiri: null, mataKanan: null, mulut: null };
  try {
    var simpan = JSON.parse(localStorage.getItem(KUNCI) || 'null');
    if (simpan) tanda = Object.assign(tanda, simpan);
  } catch (e) {}
  window.NH_PRESENTER = tanda;
  function simpanTanda() {
    window.NH_PRESENTER = tanda;
    try { localStorage.setItem(KUNCI, JSON.stringify(tanda)); } catch (e) {}
  }

  function bangun() {
    var wadah = document.getElementById('gambarAiDetail');
    if (!wadah || document.getElementById('presenterHidupBox')) return;
    var box = document.createElement('div');
    box.id = 'presenterHidupBox';
    box.innerHTML =
      '<h3>🧑 Presenter Hidup</h3>' +
      '<p class="note">Tokoh di gambar adegan dibuat terasa hidup: napas dan ayun halus, mata berkedip, mulut bergerak mengikuti suara sendirimu bila ada. Tandai dulu mata dan mulutnya: ketuk tombol tanda, lalu ketuk titiknya di gambar.</p>' +
      '<label style="font-weight:700"><input type="checkbox" id="phAktif" style="width:28px;height:28px;vertical-align:-7px"> Aktifkan Presenter Hidup</label>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">' +
      '<button type="button" class="big ghost" style="flex:1" data-tanda="mataKiri">👁️ Tandai Mata Kiri</button>' +
      '<button type="button" class="big ghost" style="flex:1" data-tanda="mataKanan">👁️ Tandai Mata Kanan</button>' +
      '<button type="button" class="big ghost" style="flex:1" data-tanda="mulut">👄 Tandai Mulut</button></div>' +
      '<div id="phPratinjau" style="position:relative;margin-top:12px;border-radius:16px;overflow:hidden;background:#07222e;min-height:180px">' +
      '<img id="phImg" alt="Pratinjau tokoh" style="width:100%;display:block">' +
      '<p id="phKosong" class="note" style="margin:12px">Unggah gambar adegan dulu di atas, gambar pertamamu tampil di sini untuk ditandai.</p></div>' +
      '<p class="note" id="phStatus"></p>';
    wadah.appendChild(box);

    var img = box.querySelector('#phImg');
    var kosong = box.querySelector('#phKosong');
    var status = box.querySelector('#phStatus');
    var aktifBox = box.querySelector('#phAktif');
    aktifBox.checked = tanda.aktif !== false;
    aktifBox.onchange = function () { tanda.aktif = aktifBox.checked; simpanTanda(); perbarui(); };
    var modeTanda = null;
    var tombol = box.querySelectorAll('[data-tanda]');
    tombol.forEach(function (b) {
      b.onclick = function () {
        modeTanda = b.getAttribute('data-tanda');
        tombol.forEach(function (x) { x.style.outline = x === b ? '4px solid #ff8c28' : ''; });
        status.textContent = 'Sekarang ketuk titik ' + b.textContent.replace(/^[^\w]+/, '').replace('Tandai ', '').toLowerCase() + ' di gambar.';
      };
    });
    function gambarTitik() {
      box.querySelectorAll('.phTitik').forEach(function (t) { t.remove(); });
      [['mataKiri', '👁️'], ['mataKanan', '👁️'], ['mulut', '👄']].forEach(function (pasang) {
        var t = tanda[pasang[0]];
        if (!t) return;
        var d = document.createElement('div');
        d.className = 'phTitik';
        d.textContent = pasang[1];
        d.style.cssText = 'position:absolute;transform:translate(-50%,-50%);font-size:26px;pointer-events:none;text-shadow:0 0 6px #000;left:' + (t.x * 100) + '%;top:' + (t.y * 100) + '%';
        box.querySelector('#phPratinjau').appendChild(d);
      });
    }
    function perbarui() {
      var ada = ['mataKiri', 'mataKanan', 'mulut'].filter(function (k) { return tanda[k]; }).length;
      status.textContent = !tanda.aktif
        ? 'Presenter Hidup mati. Video memakai gerakan kamera biasa.'
        : ada === 3
          ? '✅ Mata dan mulut sudah ditandai. Tokoh akan berkedip dan mulutnya mengikuti suara sendirimu.'
          : 'Tanda terisi ' + ada + ' dari 3. Tanpa tanda lengkap hanya napas dan ayun halus yang jalan.';
      gambarTitik();
    }
    img.addEventListener('click', function (ev) {
      if (!modeTanda) { status.textContent = 'Ketuk dulu tombol Tandai Mata/Mulut, lalu ketuk titiknya di gambar.'; return; }
      var r = img.getBoundingClientRect();
      tanda[modeTanda] = {
        x: Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width)),
        y: Math.min(1, Math.max(0, (ev.clientY - r.top) / r.height))
      };
      modeTanda = null;
      tombol.forEach(function (x) { x.style.outline = ''; });
      simpanTanda(); perbarui();
    });
    function pakaiFile(file) {
      if (!file) return;
      img.src = URL.createObjectURL(file);
      kosong.style.display = 'none';
    }
    var unggah = document.getElementById('uploadMandiri');
    if (unggah) unggah.addEventListener('change', function () { pakaiFile(unggah.files && unggah.files[0]); });
    perbarui();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bangun);
  else bangun();
})();
