(function(){
'use strict';
const POLA_KATEGORI = {
  fashion: { masalah: 'bingung pakai baju apa', inset: 'LEMARI PENUH, TETAP BINGUNG!', inset_kind: 'lemari',
    bubble: ['UNDANGAN', 'BESOK!'], demo_ganti: true,
    situasi: [
      { bg: 'pengajian', pill: 'PENGAJIAN', narasi: 'Pengajian? Maunya sopan, tetap rapi!',
        pede: 'TETAP RAPI', pede_narasi: 'Pengajian? Tetap rapi, pede!' },
      { bg: 'arisan', pill: 'ARISAN', narasi: 'Arisan? Pengin cantik di foto bareng!',
        pede: 'TETAP SENYUM', pede_narasi: 'Arisan? Senyum terus, foto bareng!' },
      { bg: 'kondangan', pill: 'KONDANGAN', narasi: 'Kondangan? Pengin tampil beda dong!',
        pede: 'TETAP PEDE', pede_narasi: 'Kondangan? Beda, dan pede!' }],
    akibat: 'Bolak-balik ganti baju... teman nunggu. Duh!',
    demo: 'Tinggal pakai! Berangkat, tanpa drama lemari!' },
  kecantikan: { masalah: 'wajah kelihatan kusam pas lagi penting', inset: 'KULIT KUSAM!', inset_kind: 'kulit',
    bubble: ['ACARA', 'BESOK!'], demo_ganti: false,
    situasi: [
      { bg: 'pagi', pill: 'PAGI HARI', narasi: 'Pagi buru-buru? Maunya tetap segar!',
        pede: 'TETAP SEGAR', pede_narasi: 'Pagi-pagi? Segar, siap jalan!' },
      { bg: 'kondangan', pill: 'ACARA PENTING', narasi: 'Acara penting? Pengin lebih pede!',
        pede: 'TETAP PEDE', pede_narasi: 'Acara penting? Pede, tanpa minder!' },
      { bg: 'arisan', pill: 'FOTO BARENG', narasi: 'Foto bareng? Senyum, tanpa waswas!',
        pede: 'TETAP SENYUM', pede_narasi: 'Foto bareng? Senyum terus dong!' }],
    akibat: 'Bolak-balik ke cermin... teman nunggu. Duh!',
    demo: 'Tinggal pakai sesuai petunjuk. Berangkat!' },
  perawatan: { masalah: 'ketiak basah dan bau badan pas lagi penting', inset: 'KETIAK BASAH PAS PENTING!', inset_kind: 'keringat',
    bubble: ['RAPAT', 'DEKAT!'], demo_ganti: false, maskot: true,
    hook_adegan: 'periksa_ketiak', akibat_adegan: 'periksa_ketiak',
    demo_adegan: 'demo_oles',
    hook: 'Ketiak basah pas lagi penting?! Rapat dekat, malu!',
    situasi: [
      { bg: 'rapat', pill: 'RAPAT PRESENTASI', adegan: 'rapat_basah', adegan_pede: 'rapat_mantap',
        shot: 'MS presentasi di ruang rapat, layar grafik di belakang',
        narasi: 'Rapat presentasi? Ketiak basah, nggak pede!',
        pede: 'TETAP PEDE', pede_narasi: 'Rapat presentasi? Pede, fokus kerja!' },
      { bg: 'kafe', pill: 'KENCAN', adegan: 'kencan_malu', adegan_pede: 'kencan_santai',
        shot: 'MS duduk meja kafe, lengan menutupi ketiak basah',
        narasi: 'Kencan di kafe? Takut bau badan, malu!',
        pede: 'TETAP SEGAR', pede_narasi: 'Kencan? Segar, berani dekat!' },
      { bg: 'jalan', pill: 'NAIK MOTOR', adegan: 'motor_panik', adegan_pede: 'motor_segar',
        shot: 'WS motor melintasi jalan, latar parallax, roda berputar',
        narasi: 'Naik motor panas-panasan? Keringat di mana-mana!',
        pede: 'TETAP NYAMAN', pede_narasi: 'Naik motor? Nyaman, sampai tujuan!' }],
    akibat: 'Angkat tangan saja ragu, orang menjauh... Duh!',
    demo: 'Oles roll on-nya pagi hari, di ketiak. Berangkat, pede!' },
  dapur: { masalah: 'dapur berantakan dan masak jadi lama', inset: 'DAPUR BERANTAKAN!', inset_kind: 'dapur',
    bubble: ['TAMU', 'DATANG!'], demo_ganti: false,
    situasi: [
      { bg: 'dapur', pill: 'MASAK PAGI', narasi: 'Masak pagi buru-buru? Maunya praktis!',
        pede: 'LEBIH PRAKTIS', pede_narasi: 'Masak pagi? Praktis, tetap rapi!' },
      { bg: 'arisan', pill: 'TAMU DATANG', narasi: 'Tamu datang? Dapur maunya rapi!',
        pede: 'TETAP RAPI', pede_narasi: 'Tamu datang? Dapur tetap rapi!' },
      { bg: 'kamar2', pill: 'DAPUR SEMPIT', narasi: 'Dapur sempit? Jangan makan tempat!',
        pede: 'LEBIH LEGA', pede_narasi: 'Dapur sempit? Sekarang lebih lega!' }],
    akibat: 'Bolak-balik cari barang... masakan nunggu. Duh!',
    demo: 'Tinggal pakai! Dapur jadi ringkas!' },
  elektronik: { masalah: 'ribet dan lambat pas lagi dibutuhkan', inset: 'BATERAI HABIS!', inset_kind: 'baterai',
    bubble: ['DEADLINE', 'BESOK!'], demo_ganti: false,
    situasi: [
      { bg: 'kantor', pill: 'LAGI KERJA', narasi: 'Kerja dikejar waktu? Maunya cepat!',
        pede: 'TETAP LANCAR', pede_narasi: 'Lagi kerja? Semuanya lebih lancar!' },
      { bg: 'luar', pill: 'DI PERJALANAN', narasi: 'Di perjalanan? Maunya praktis dibawa!',
        pede: 'TETAP PRAKTIS', pede_narasi: 'Di perjalanan? Praktis, nggak ribet!' },
      { bg: 'meja', pill: 'MALAM HARI', narasi: 'Malam di meja kerja? Maunya nyaman!',
        pede: 'TETAP NYAMAN', pede_narasi: 'Malam-malam? Tetap nyaman dipakai!' }],
    akibat: 'Bolak-balik utak-atik... kerjaan nunggu. Duh!',
    demo: 'Tinggal pakai! Langsung siap jalan!' },
  kesehatan: { masalah: 'badan gampang capek pas aktivitas padat', inset: 'BADAN CAPEK!', inset_kind: 'capek',
    bubble: ['AKTIVITAS', 'PADAT!'], demo_ganti: false,
    situasi: [
      { bg: 'pagi', pill: 'AKTIVITAS PAGI', narasi: 'Pagi padat? Maunya tetap semangat!',
        pede: 'TETAP SEMANGAT', pede_narasi: 'Pagi padat? Tetap semangat dong!' },
      { bg: 'kantor', pill: 'LAGI KERJA', narasi: 'Kerja seharian? Maunya tetap nyaman!',
        pede: 'TETAP NYAMAN', pede_narasi: 'Kerja seharian? Tetap nyaman!' },
      { bg: 'kamar2', pill: 'WAKTU ISTIRAHAT', narasi: 'Istirahat? Pengin benar-benar santai!',
        pede: 'TETAP SANTAI', pede_narasi: 'Istirahat? Santai, tenang!' }],
    akibat: 'Bolak-balik berhenti... aktivitas tertunda. Duh!',
    demo: 'Tinggal pakai sesuai petunjuk. Gas!' },
  umum: { masalah: 'ribet pas lagi dibutuhkan', inset: 'TAS PENUH, TIDAK MUAT!', inset_kind: 'tas',
    bubble: ['BESOK', 'DIPAKAI!'], demo_ganti: false,
    situasi: [
      { bg: 'pagi', pill: 'PAGI HARI', narasi: 'Pagi buru-buru? Maunya serba praktis!',
        pede: 'LEBIH PRAKTIS', pede_narasi: 'Pagi hari? Semuanya lebih praktis!' },
      { bg: 'kantor', pill: 'LAGI AKTIVITAS', narasi: 'Aktivitas padat? Maunya tetap nyaman!',
        pede: 'TETAP NYAMAN', pede_narasi: 'Aktivitas padat? Tetap nyaman dipakai!' },
      { bg: 'luar', pill: 'DI LUAR RUMAH', narasi: 'Di luar rumah? Maunya pede, siap!',
        pede: 'TETAP PEDE', pede_narasi: 'Di luar rumah? Pede, siap!' }],
    akibat: 'Bolak-balik repot sendiri... teman nunggu. Duh!',
    demo: 'Tinggal pakai! Berangkat, tanpa drama!' },
};
const TARGET_TOKOH = {
  'perempuan-hijab': { tokoh: 'perempuan', nama: 'SARI', peran: 'IBU MUDA' },
  'ibu': { tokoh: 'perempuan', nama: 'SARI', peran: 'IBU RUMAH TANGGA' },
  'perempuan': { tokoh: 'perempuan', nama: 'SARI', peran: 'PEREMPUAN AKTIF' },
  'laki-laki': { tokoh: 'laki', nama: 'BUDI', peran: 'ANAK KANTORAN' },
  'anak-kantoran': { tokoh: 'laki', nama: 'BUDI', peran: 'ANAK KANTORAN' },
};

const PROFIL_PRODUK = [
 { kunci:'sabun-cuci-piring', kategori:'dapur', kata:['sabun cuci piring','cuci piring','sabun piring'],
   produk:'sabun cuci piring', masalah:'piring numpuk, lemak susah hilang, dapur bau amis',
   pemakai:'ibu rumah tangga', tempat:'dapur, di wastafel', aktivitas:'mencuci piring',
   properti:['piring','wastafel','spons','botol sabun','busa'], latar:'dapur terang',
   ikon:'botol sabun berbusa + piring kinclong', label:'Piring numpuk lagi...',
   hook:'Piring numpuk lagi, tamu mau datang?!', demo:'Tuang sedikit sabunnya, busanya langsung melimpah.' },
 { kunci:'gamis-baju', kategori:'fashion', kata:['gamis','dress','baju','busana muslim','tunik','abaya'],
   produk:'baju/gamis perempuan', masalah:'bingung pakai baju apa, baju lama terasa sempit',
   pemakai:'perempuan berhijab', tempat:'kamar, depan lemari dan cermin', aktivitas:'memilih dan mencoba baju, lalu berangkat',
   properti:['lemari pakaian','cermin','gantungan baju','tas'], latar:'kamar terang',
   ikon:'gaun', label:'Bingung pakai baju apa?',
   hook:'Bingung pakai baju apa hari ini?!', demo:'Tinggal pakai, rapi, langsung berangkat.' },
 { kunci:'deodoran', kategori:'perawatan', kata:['deodoran','antiperspiran','roll on','kahf'],
   produk:'deodoran roll on', masalah:'ketiak basah dan bau badan pas lagi penting',
   pemakai:'perempuan/laki-laki aktif', tempat:'kamar mandi lalu aktivitas di luar', aktivitas:'mengoles deodoran, rapat, kencan, naik motor',
   properti:['botol roll on','tas','motor'], latar:'kamar mandi dan tempat aktivitas',
   ikon:'roll-on', label:'Ketiak basah pas penting?!',
   hook:'Ketiak basah pas lagi penting?!', demo:'Oles roll on-nya pagi hari, di ketiak.' },
 { kunci:'lampu-sensor', kategori:'elektronik', kata:['lampu sensor','lampu otomatis','sensor gerak'],
   produk:'lampu sensor gerak', masalah:'gelap dan ribet menyalakan lampu malam hari',
   pemakai:'penghuni rumah', tempat:'lorong/tangga rumah malam hari', aktivitas:'berjalan melewati sensor, lampu menyala sendiri',
   properti:['lampu','dinding','tangga'], latar:'lorong rumah malam',
   ikon:'lampu sensor', label:'Gelap, ribet cari saklar?',
   hook:'Malam-malam gelap, ribet cari saklar?!', demo:'Lewat saja, lampunya menyala sendiri.' },
 { kunci:'skincare', kategori:'kecantikan', kata:['serum','sunscreen','skincare','moisturizer','facial'],
   produk:'perawatan wajah', masalah:'wajah kelihatan kusam pas lagi penting',
   pemakai:'perempuan aktif', tempat:'kamar, depan cermin rias', aktivitas:'memakai perawatan wajah sebelum berangkat',
   properti:['botol serum','cermin rias','tas makeup'], latar:'meja rias terang',
   ikon:'botol serum', label:'Wajah kusam pas penting?',
   hook:'Wajah kusam pas lagi penting?!', demo:'Pakai sesuai petunjuk, lalu berangkat.' },
 { kunci:'organizer-umum', kategori:'umum', kata:['organizer','tas serbaguna','kotak penyimpanan','rak serbaguna'],
   produk:'produk serbaguna', masalah:'barang berantakan dan susah dicari pas dibutuhkan',
   pemakai:'pengguna aktif', tempat:'rumah, tempat pemakaian produknya', aktivitas:'merapikan dan memakai produknya',
   properti:['produk aslinya','tas'], latar:'ruangan terang',
   ikon:'kotak paket', label:'Barang berantakan lagi?',
   hook:'Barang berantakan, susah dicari pas dibutuhkan?!', demo:'Tinggal pakai, semuanya jadi rapi.' },
];
const KATA_ASING = { fashion:['piring','wastafel','sabun cuci','ketiak','deodoran'],
  dapur:['gamis','lemari pakaian','ketiak','deodoran','cermin rias'],
  perawatan:['piring','wastafel','gamis','lemari pakaian'],
  kecantikan:['piring','wastafel','ketiak','gamis'],
  elektronik:['piring','gamis','ketiak'], kesehatan:['piring','gamis'] };
function pahamiProduk(p) {
  p = p || {};
  const nama = String(p.nama || '').trim();
  const teks = [nama, p.deskripsi || '', (p.fakta || []).join(' '),
    (p.varian || []).join(' ')].join(' ').toLowerCase();
  const profil = PROFIL_PRODUK.find(pr => pr.kata.some(k => teks.includes(k)));
  const kategori = p.kategori && p.kategori !== 'umum' ? p.kategori
    : (profil ? profil.kategori : null);
  if (!nama || !kategori || (!profil && kategori === 'umum' && !(p.deskripsi||'').trim() && !(p.fakta||[]).length)) {
    return { jelas: false, perluKonfirmasi: true, kategori: kategori || null,
      pertanyaan: 'Isi produk belum cukup jelas untuk menyusun adegan yang nyambung. ' +
        'Konfirmasi dulu: produk ini apa, dipakai untuk apa, dan siapa pemakainya? ' +
        'Mesin tidak akan mengarang adegan.' };
  }
  const pola = POLA_KATEGORI[kategori] || POLA_KATEGORI.umum;
  const target = TARGET_TOKOH[p.target] || TARGET_TOKOH['perempuan-hijab'];
  return { jelas: true, kategori, subjenis: profil ? profil.kunci : kategori,
    produk: profil ? profil.produk : nama,
    masalah: (p.masalah || '').trim() || (profil ? profil.masalah : pola.masalah),
    pemakai: profil ? profil.pemakai : target.peran.toLowerCase(),
    tempat: profil ? profil.tempat : 'tempat pemakaian produknya',
    aktivitas: profil ? profil.aktivitas : 'memakai produknya',
    properti: profil ? profil.properti : ['produk aslinya'],
    latar: profil ? profil.latar : 'latar sesuai pemakaian',
    ikon: profil ? profil.ikon : 'kotak paket',
    labelSituasi: profil ? profil.label : pola.inset,
    hook: (p.hook || '').trim() || (profil ? profil.hook : pilihanHook({...p, kategori})[0]),
    demo: profil ? profil.demo : pola.demo,
    cta: ctaPlatform(p).narasi,
    kataTerlarang: KATA_ASING[kategori] || [] };
}
function gerbangElemenAdegan(pemahaman, elemen) {
  if (!pemahaman || !pemahaman.jelas)
    return { ok: false, pesan: (pemahaman && pemahaman.pertanyaan) ||
      'Pemahaman produk belum jelas; konfirmasi isi produk dulu.' };
  for (const e of elemen || []) {
    const t = String(e.teks || '').toLowerCase().replace(/[-_]/g, ' ');
    const asing = pemahaman.kataTerlarang.find(k => t.includes(k));
    if (asing) return { ok: false, pesan: 'Elemen adegan tidak nyambung produk: ' +
      e.jenis + ' menyebut "' + asing + '", padahal produknya ' + pemahaman.produk +
      ' (' + pemahaman.tempat + '). Render ditolak.' };
  }
  return { ok: true };
}
function pilihanHook(p) {
  const pola = POLA_KATEGORI[p.kategori] || POLA_KATEGORI.umum;
  const masalah = (p.masalah || pola.masalah).trim();
  const nama = p.nama.split('—')[0].trim();
  return [
    `Besok acara... tapi ${masalah}?!`,
    `Sering ${masalah}? Sini, lihat ini!`,
    `${masalah[0].toUpperCase() + masalah.slice(1)} terus? Kenalan: ${nama}!`,
  ];
}
function ctaPlatform(p) {
  if (p.platform === 'tiktok') return { label: 'KERANJANG KUNING!',
    narasi: 'Jangan nunggu lagi! Cek detailnya, klik keranjang kuning di bawah, ya!' };
  if (p.platform === 'bio') return { label: 'LINK DI BIO!',
    narasi: 'Jangan nunggu lagi! Cek detailnya, klik link di bio, ya!' };
  return { label: 'LINK DI BAWAH!',
    narasi: 'Jangan nunggu lagi! Cek detailnya, klik link di caption, ya!' };
}
function hargaLisan(v) {
  const n = parseInt(String(v || '').replace(/\D/g, ''), 10);
  if (!n) return v;
  if (n >= 1000000) return `${(n / 1000000).toString().replace('.', ',')} jutaan`;
  if (n >= 1000) return `${Math.floor(n / 1000)} ribuan`;
  return v;
}


const TEMPLATE_DEMO_BAKU = {
  dapur: { gestur:'tuang', labelPenonton:'Tuang sedikit saja',
    qc:['telapak di belakang botol','ujung jari membungkus tepi botol',
        'mulut botol di atas spons','aliran jatuh ke spons',
        'ekspresi fokus menatap spons','subtitle = narasi zona aman'] },
  fashion: { gestur:'cermin', labelPenonton:'Pakai, lalu bercermin',
    qc:['gantungan dipegang di kait','gaun berganti warna produk',
        'ekspresi pede di cermin','subtitle = narasi zona aman'] },
  perawatan: { gestur:'oles', labelPenonton:'Oleskan secukupnya',
    qc:['botol digenggam dari belakang','olesan mengikuti gerak tangan',
        'ekspresi fokus','subtitle = narasi zona aman'] },
  kecantikan: { gestur:'oles', labelPenonton:'Teteskan secukupnya',
    qc:['botol digenggam dari belakang','tetesan tepat sasaran',
        'ekspresi fokus','subtitle = narasi zona aman'] },
  elektronik: { gestur:'demo', labelPenonton:'Lihat cara pakainya',
    qc:['produk digenggam dari belakang','indikator menyala saat dipakai',
        'ekspresi semangat','subtitle = narasi zona aman'] },
  umum: { gestur:'demo', labelPenonton:'Lihat cara pakainya',
    qc:['produk digenggam dari belakang','aksi sesuai narasi',
        'subtitle = narasi zona aman'] },
};
function templateDemoBaku(kategori){ return TEMPLATE_DEMO_BAKU[kategori] || TEMPLATE_DEMO_BAKU.umum; }

function buatCeritaProduk(p, pemahaman) {
  const nama = (p.nama_pendek || String(p.nama || '').split('—')[0]).trim();
  const fakta = (p.fakta || []).filter(Boolean);
  const varian = (p.varian || []).filter(Boolean);
  const cta = ctaPlatform(p);
  const tgl = String(p.tanggal_cek || '').replace(/\s+\d{4}$/, '');
  const hargaScene = p.harga
    ? { beat:'harga', gestur:'harga', judul:'Harganya?', harga:p.harga, contoh:!!p.contoh,
        narasi: (p.contoh ? 'Harga contohnya cuma ' : 'Harganya? Cuma ') +
          hargaLisan(p.harga) + ' aja!' +
          (p.harga_coret ? ' Dari ' + hargaLisan(p.harga_coret) + '.' : '') +
          (tgl ? ' Dicek ' + tgl + ', bisa berubah!' : ' Cek lagi di listing, bisa berubah!'),
        labelPenonton:'Harganya segini', properti:'badge harga', latar:pemahaman.latar }
    : { beat:'harga', gestur:'harga', judul:'Cek Harga Terbaru',
        narasi:'Harganya? Cek harga terbaru di link caption, sekalian pilih variannya!',
        labelPenonton:'Cek harga terbaru', properti:'badge harga', latar:pemahaman.latar };
  const ctaScene = { beat:'cta', gestur:'cta', judul:'Ajakan Beli',
    narasi: p.cta || cta.narasi, labelPenonton:null,
    properti:'tombol link', latar:pemahaman.latar };
  const podiumScene = varian.length >= 2 ? [{ beat:'podium', gestur:'presentasi',
    judul:'Pilihan Varian',
    narasi:'Pilihannya ada ' + varian.slice(0,3).join(', ') + '!' +
      (varian.length > 3 ? ' Varian lainnya cek di etalase!' : ''),
    labelPenonton:'Ada ' + Math.min(3, varian.length) + ' pilihan',
    podium: varian.slice(0,3).map(v=>v.toUpperCase().slice(0,16)),
    pills: varian.slice(3,9), ada_lainnya: varian.length > 3,
    properti:'podium varian produk', latar:pemahaman.latar }] : [];
  const checklistScene = (items, label) => ({ beat:'checklist', gestur:'tunjuk-daftar',
    judul:'Fakta Terlihat', labelPenonton: label || (fakta.length ? 'Kata deskripsinya' : 'Cek faktanya'),
    narasi: fakta.length ? 'Kata deskripsinya: ' + fakta.slice(0,3).join(', ') + '. Jelas kan?'
                         : 'Cek dulu faktanya di listing, baru putuskan. Jelas kan?',
    checklist: (fakta.length ? fakta.slice(0,3) : items)
      .map(f=>f[0].toUpperCase()+f.slice(1)),
    properti:'daftar fakta produk', latar:pemahaman.latar });
  const S = (o)=>Object.assign({pembicara:'utama', ikon:pemahaman.ikon,
    templateDemo: o.beat==='demo' ? templateDemoBaku(pemahaman.kategori) : undefined}, o);
  let scenes = null;
  if (pemahaman.subjenis === 'sabun-cuci-piring') {
    scenes = [
      S({beat:'hook', gestur:'tumpuk', judul:'Piring Numpuk',
         narasi:'Piring numpuk lagi, tamu mau datang?!',
         labelPenonton:'Piring numpuk lagi...', properti:'tumpukan piring kotor, wastafel', latar:'dapur terang'}),
      S({beat:'situasi', gestur:'tumpuk', judul:'Lemak Membandel',
         narasi:'Sisa minyak nempel, digosok berkali-kali tetap licin!',
         labelPenonton:'Lemaknya membandel', properti:'piring berminyak, spons', latar:'dapur terang'}),
      S({beat:'akibat', gestur:'panik', judul:'Dapur Bau Amis',
         narasi:'Dapur jadi bau amis, tamu keburu datang. Duh!',
         labelPenonton:'Duh, bau amis...', properti:'wastafel penuh piring', latar:'dapur terang'}),
      S({beat:'solusi', gestur:'tunjuk-produk', judul:'Sabunnya Ini',
         narasi:'Eits, tenang! Pakai ' + nama + ' ini!',
         labelPenonton:'Coba sabun ini!', properti:'botol sabun cuci piring', latar:'dapur terang'}),
      S({beat:'demo', gestur:'tuang', judul:'Tuang Sedikit',
         narasi:'Tuang sedikit saja ke spons basah, busanya langsung naik!',
         labelPenonton:'Tuang sedikit saja', properti:'botol sabun, spons, piring', latar:'wastafel dapur'}),
      S({beat:'demo', gestur:'gosok', judul:'Gosok Pelan',
         narasi:'Gosok pelan memutar, sisa lemaknya keangkat busa!',
         labelPenonton:'Gosok pelan-pelan', properti:'spons berbusa, piring', latar:'wastafel dapur'}),
      S({beat:'pede', gestur:'angkat-bersih', judul:'Piring Kinclong',
         narasi:'Lihat, piringnya bersih kinclong, siap dipakai lagi!',
         labelPenonton:'Kinclong lagi!', properti:'piring bersih berkilau', latar:'dapur terang'}),
      ...podiumScene,
      S(checklistScene(['Cek isi bersih di listing','Cek cara pakai di listing','Cek harga terbaru'])),
      S(hargaScene), S(ctaScene),
    ];
  } else if (pemahaman.subjenis === 'gamis-baju') {
    scenes = [
      S({beat:'hook', gestur:'pilih-baju', judul:'Bingung Baju',
         narasi:'Undangan besok, bingung pakai baju apa?!',
         labelPenonton:'Bingung pakai baju apa?', properti:'lemari pakaian, gantungan baju', latar:'kamar depan lemari'}),
      S({beat:'situasi', gestur:'pilih-baju', judul:'Lemari Penuh',
         narasi:'Lemari penuh, tapi yang dicoba terasa sempit dan kurang rapi!',
         labelPenonton:'Lemari penuh, tetap bingung', properti:'lemari pakaian, cermin', latar:'kamar depan lemari'}),
      S({beat:'akibat', gestur:'panik', judul:'Teman Menunggu',
         narasi:'Bolak-balik ganti baju, teman sudah menunggu. Duh!',
         labelPenonton:'Duh, ditunggu teman...', properti:'cermin, tas', latar:'kamar terang'}),
      S({beat:'solusi', gestur:'tunjuk-produk', judul:'Gamisnya Ini',
         narasi:'Eits, tenang! Lihat ' + nama + ' ini!',
         labelPenonton:'Coba gamis ini!', properti:'gamis di gantungan', latar:'kamar depan lemari'}),
      S({beat:'demo', gestur:'cermin', judul:'Pakai dan Bercermin', warnaGaun:'abu',
         narasi:'Tinggal pakai, rapikan di cermin, jatuhnya anggun!',
         labelPenonton:'Pakai, lalu bercermin', properti:'cermin, gamis yang dipakai', latar:'depan cermin kamar'}),
      S({beat:'pede', gestur:'berangkat', judul:'Berangkat Pede', warnaGaun:'abu',
         narasi:'Berangkat pede, siap foto bareng tanpa waswas!',
         labelPenonton:'Berangkat pede!', properti:'tas, gamis yang dipakai', latar:'kamar terang'}),
      ...podiumScene.map(x=>S({...x, warnaGaun:'abu'})),
      S({...checklistScene(['Cek ukuran di listing','Cek bahan di listing','Cek harga terbaru']), warnaGaun:'abu'}),
      S({...hargaScene, warnaGaun:'abu'}), S({...ctaScene, warnaGaun:'abu'}),
    ];
  } else if (pemahaman.subjenis === 'deodoran') {
    scenes = [
      S({beat:'hook', gestur:'panik', judul:'Ketiak Basah',
         narasi:'Ketiak basah pas lagi penting?! Rapat dekat, malu!',
         labelPenonton:'Ketiak basah pas penting?!', properti:'tas, baju kerja', latar:'kamar pagi hari'}),
      S({beat:'situasi', gestur:'panik', judul:'Takut Bau Badan',
         narasi:'Angkat tangan saja ragu, takut bau badan kecium!',
         labelPenonton:'Angkat tangan ragu...', properti:'tas', latar:'tempat aktivitas'}),
      S({beat:'akibat', gestur:'panik', judul:'Orang Menjauh',
         narasi:'Dekat orang jadi waswas, fokus kerja buyar. Duh!',
         labelPenonton:'Duh, waswas...', properti:'tas', latar:'tempat aktivitas'}),
      S({beat:'solusi', gestur:'tunjuk-produk', judul:'Roll On Ini',
         narasi:'Eits, tenang! Ini ' + nama + '!',
         labelPenonton:'Coba roll on ini!', properti:'botol roll on', latar:'kamar pagi hari'}),
      S({beat:'demo', gestur:'oles', judul:'Oles Pagi Hari',
         narasi:'Oles roll on-nya pagi hari di ketiak, tunggu kering!',
         labelPenonton:'Oles pagi hari', properti:'botol roll on', latar:'kamar pagi hari'}),
      S({beat:'pede', gestur:'jempol', judul:'Pede Beraktivitas',
         narasi:'Beraktivitas pede, berani angkat tangan!',
         labelPenonton:'Jadi lebih pede', properti:'tas', latar:'tempat aktivitas'}),
      ...podiumScene,
      S(checklistScene(['Cek varian di listing','Cek cara pakai di listing','Cek harga terbaru'])),
      S(hargaScene), S(ctaScene),
    ];
  } else if (pemahaman.subjenis === 'lampu-sensor') {
    scenes = [
      S({beat:'hook', gestur:'panik', judul:'Gelap Gulita',
         narasi:'Malam-malam gelap, ribet cari saklar?!',
         labelPenonton:'Gelap, cari saklar...', properti:'dinding lorong', latar:'lorong rumah malam'}),
      S({beat:'situasi', gestur:'panik', judul:'Meraba Dinding',
         narasi:'Meraba dinding cari saklar, takut kesandung barang!',
         labelPenonton:'Meraba-raba...', properti:'dinding lorong', latar:'lorong rumah malam'}),
      S({beat:'akibat', gestur:'panik', judul:'Hampir Kesandung',
         narasi:'Hampir kesandung di tangga, malam-malam jadi waswas. Duh!',
         labelPenonton:'Duh, waswas...', properti:'tangga rumah', latar:'lorong rumah malam'}),
      S({beat:'solusi', gestur:'tunjuk-produk', judul:'Lampu Sensor Ini',
         narasi:'Eits, tenang! Pasang ' + nama + ' ini!',
         labelPenonton:'Coba lampu ini!', properti:'lampu sensor', latar:'lorong rumah'}),
      S({beat:'demo', gestur:'lewat-lampu', judul:'Lewat Menyala',
         narasi:'Lewat saja di depannya, lampunya menyala sendiri!',
         labelPenonton:'Lewat, langsung menyala', properti:'lampu sensor menyala', latar:'lorong rumah'}),
      S({beat:'pede', gestur:'jempol', judul:'Malam Tenang',
         narasi:'Malam-malam jalan tenang, nggak meraba-raba lagi!',
         labelPenonton:'Malam jadi tenang', properti:'lampu sensor menyala', latar:'lorong rumah'}),
      ...podiumScene,
      S(checklistScene(['Cek daya di listing','Cek cara pasang di listing','Cek harga terbaru'])),
      S(hargaScene), S(ctaScene),
    ];
  } else if (pemahaman.subjenis === 'skincare') {
    scenes = [
      S({beat:'hook', gestur:'cermin-wajah', judul:'Wajah Kusam',
         narasi:'Wajah kusam pas lagi penting?! Acara besok pula!',
         labelPenonton:'Wajah kusam pas penting?', properti:'cermin rias', latar:'meja rias terang'}),
      S({beat:'situasi', gestur:'cermin-wajah', judul:'Bolak-balik Cermin',
         narasi:'Bolak-balik ke cermin, makeup saja terasa kurang nempel!',
         labelPenonton:'Bolak-balik cermin...', properti:'cermin rias', latar:'meja rias terang'}),
      S({beat:'akibat', gestur:'panik', judul:'Minder Foto',
         narasi:'Foto bareng jadi minder, pengin sembunyi di belakang. Duh!',
         labelPenonton:'Duh, minder...', properti:'tas makeup', latar:'kamar terang'}),
      S({beat:'solusi', gestur:'tunjuk-produk', judul:'Perawatan Ini',
         narasi:'Eits, tenang! Ini ' + nama + '!',
         labelPenonton:'Coba yang ini!', properti:'botol serum', latar:'meja rias terang'}),
      S({beat:'demo', gestur:'oles', judul:'Pakai Sesuai Petunjuk',
         narasi:'Pakai sesuai petunjuk di kemasan, ratakan pelan-pelan!',
         labelPenonton:'Pakai sesuai petunjuk', properti:'botol serum, cermin rias', latar:'meja rias terang'}),
      S({beat:'pede', gestur:'berangkat', judul:'Berangkat Pede',
         narasi:'Berangkat pede, siap ketemu orang!',
         labelPenonton:'Berangkat pede!', properti:'tas makeup', latar:'kamar terang'}),
      ...podiumScene,
      S(checklistScene(['Cek kandungan di listing','Cek cara pakai di listing','Cek harga terbaru'])),
      S(hargaScene), S(ctaScene),
    ];
  } else {
    scenes = [
      S({beat:'hook', gestur:'panik', judul:'Masalahnya',
         narasi:pemahaman.hook, labelPenonton:pemahaman.labelSituasi,
         properti:pemahaman.properti.join(', '), latar:pemahaman.latar}),
      S({beat:'situasi', gestur:'situasi', judul:'Situasinya',
         narasi:'Sering ' + pemahaman.masalah + ', repot sendiri!',
         labelPenonton:'Pernah ngalamin?', properti:pemahaman.properti.join(', '), latar:pemahaman.latar}),
      S({beat:'akibat', gestur:'panik', judul:'Akibatnya',
         narasi:'Bolak-balik repot, waktu kebuang. Duh!',
         labelPenonton:'Duh, ribetnya...', properti:pemahaman.properti.join(', '), latar:pemahaman.latar}),
      S({beat:'solusi', gestur:'tunjuk-produk', judul:'Solusinya',
         narasi:'Eits, tenang! Ini ' + nama + '!',
         labelPenonton:'Coba yang ini!', properti:'produk aslinya', latar:pemahaman.latar}),
      S({beat:'demo', gestur:'demo', judul:'Cara Pakainya',
         narasi:pemahaman.demo, labelPenonton:templateDemoBaku(pemahaman.kategori).labelPenonton,
         properti:'produk aslinya', latar:pemahaman.latar}),
      S({beat:'pede', gestur:'jempol', judul:'Jadi Praktis',
         narasi:'Jadi lebih praktis, siap beraktivitas!',
         labelPenonton:'Jadi lebih praktis', properti:'produk aslinya', latar:pemahaman.latar}),
      ...podiumScene,
      S(checklistScene(['Cek detail di listing','Cek cara pakai di listing','Cek harga terbaru'])),
      S(hargaScene), S(ctaScene),
    ];
  }
  return scenes;
}

function buatNaskahKartun(p) {
  const pemahaman = pahamiProduk(p);
  if (pemahaman.jelas) { p.pemahaman = pemahaman;
    if (!p.hook) p.hook = pemahaman.hook;
    if (!p.masalah) p.masalah = pemahaman.masalah; }
  const pola = POLA_KATEGORI[p.kategori] || POLA_KATEGORI.umum;
  const target = TARGET_TOKOH[p.target] || TARGET_TOKOH['perempuan-hijab'];
  p.target_tokoh = target.tokoh; p.tokoh_nama = target.nama; p.tokoh_peran = target.peran;
  if (!p.gaya_suara) p.gaya_suara = 'semangat';
  if (pemahaman.jelas) {
    const cerita = buatCeritaProduk(p, pemahaman);
    if (cerita) return cerita;
  }
  const coret = p.harga_coret ? `, dari ${hargaLisan(p.harga_coret)}` : '';
  const tglLisan = String(p.tanggal_cek || '').replace(/\s+\d{4}$/, '');
  const namaPendek = (p.nama_pendek || p.nama.split('—')[0]).trim();
  const fakta = (p.fakta || []).filter(Boolean);
  const varian = (p.varian || []).filter(Boolean);
  const cta = ctaPlatform(p);
  const scenes = [
    { beat: 'hook', judul: 'Hook Masalah', pembicara: 'utama',
      narasi: p.hook || pola.hook || pilihanHook(p)[0],
      kata_kunci: ['besok', 'bingung', 'sering'],
      inset_label: p.inset_label || pola.inset,
      inset_kind: p.inset_kind || pola.inset_kind,
      bubble: pola.bubble, adegan: pola.hook_adegan },
    ...pola.situasi.map((s, i) => ({ beat: 'situasi', judul: `Situasi ${s.pill}`,
      pembicara: 'utama', narasi: s.narasi, kata_kunci: [s.pill.split(' ')[0].toLowerCase()],
      bg: s.bg, pill: s.pill, adegan: s.adegan, shot: s.shot })),
    { beat: 'akibat', judul: 'Akibatnya', pembicara: 'utama',
      narasi: pola.akibat, kata_kunci: ['bolak-balik', 'duh'], adegan: pola.akibat_adegan },
    { beat: 'solusi', judul: 'Solusinya', pembicara: 'teman',
      narasi: `Eits, tenang! Ini ${namaPendek}!`, kata_kunci: [namaPendek], maskot: pola.maskot },
    { beat: 'detail', judul: 'Detail Produk', pembicara: 'utama',
      narasi: fakta.length ? `Kata deskripsinya: ${fakta.slice(0, 3).join(', ')}!`
                           : 'Lihat nih, foto produk aslinya!',
      kata_kunci: fakta.slice(0, 2), maskot: pola.maskot,
      detail_labels: [0, 1, 2].map(i => (fakta[i] || ['DETAIL', 'FOTO ASLI', 'CEK LISTING'][i])
                        .split(' ').slice(0, 2).join(' ').toUpperCase()) },
  ];
  if (varian.length >= 2) scenes.push(
    { beat: 'podium', judul: 'Tiga Pilihan di Podium', pembicara: 'teman',
      narasi: `Tiga pilihan nih: ${varian.slice(0, 3).join(', ')}!` +
        (varian.length > 3 ? (p.kategori === 'fashion'
          ? ' Motif dan varian lainnya? Ada di etalase!'
          : ' Varian lainnya? Ada di etalase!') : ''),
      kata_kunci: ['tiga pilihan', 'etalase'], pill: 'TIGA PILIHAN!',
      podium: varian.slice(0, 3).map(v => v.toUpperCase().slice(0, 16)),
      pills: varian.slice(3, 9), ada_lainnya: varian.length > 3,
      kategori: p.kategori });
  scenes.push(
    { beat: 'checklist', judul: 'Fakta Terlihat', pembicara: 'utama',
      narasi: fakta.length ? `Kata deskripsinya: ${fakta.slice(0, 4).join(', ')}. Jelas kan?`
                           : 'Cek ya: foto asli, harga, detailnya di listing. Jelas kan?',
      kata_kunci: ['jelas'], maskot: pola.maskot, checklist_pill: p.checklist_pill || undefined,
      checklist: fakta.length ? fakta.slice(0, 4).map(f => f[0].toUpperCase() + f.slice(1))
                              : ['Foto produk asli', 'Harga + tanggal cek', 'Detail di listing'] },
    { beat: 'demo', judul: 'Tinggal Pakai', pembicara: 'utama',
      narasi: (p.pemahaman && p.pemahaman.demo) || pola.demo, kata_kunci: ['tinggal pakai', 'siap'],
      demo_ganti: pola.demo_ganti, adegan: pola.demo_adegan },
    ...pola.situasi.map(s => ({ beat: 'pede', judul: `Transformasi ${s.pill}`,
      pembicara: 'utama', narasi: s.pede_narasi, kata_kunci: ['tetap', 'sekarang'],
      bg: s.bg, pill: s.pede, demo_ganti: pola.demo_ganti, adegan: s.adegan_pede })),
    p.harga ? { beat: 'harga', judul: 'Harganya?', pembicara: 'utama',
      narasi: `Harganya? Cuma ${hargaLisan(p.harga)} aja!${coret ? ' Dari ' + hargaLisan(p.harga_coret) + '.' : ''} Dicek ${tglLisan}, bisa berubah!`,
      kata_kunci: [p.harga, 'berubah'] }
    : { beat: 'harga', judul: 'Cek Harga Terbaru', pembicara: 'utama',
      narasi: 'Harganya? Cek harga terbaru di link caption, sekalian pilih variannya!',
      kata_kunci: ['harga terbaru', 'varian'] },
    { beat: 'cta', judul: 'CTA', pembicara: 'teman',
      narasi: p.cta || cta.narasi, kata_kunci: ['klik', 'cek'],
      cta_label: cta.label, maskot: pola.maskot },
  );
  return scenes;
}
function buatNaskah(p) {
  if (Number(p.presenter) === 6) return buatNaskahKartun(p);
  if (!p.hook) {
    if (p.sudut === 'demo-fitur') p.hook = `Yuk lihat langsung ${p.nama} ini, satu per satu fiturnya.`;
    else if (p.sudut === 'perbandingan') p.hook = `Sebelum beli, bandingkan dulu pilihan ${p.nama} ini.`;
    else p.hook = `Lagi cari yang seperti ini? Lihat dulu ${p.nama} ini.`;
  }
  const f = p.fitur;
  const c = p.contoh ? ' Ini produk contoh.' : '';
  const vektor = !p.foto_base64 && !p.foto_path;
  const hook = {
    judul: p.hook_judul || p.nama,
    narasi: p.hook || `Lihat dulu ${p.nama} ini.${c}`,
    chip: p.hook_chip || null,
    fokus: p.hook_fokus || [0.5, 0.48, 1.0],
  };
  const fiturScenes = f.map((x, i) => ({
    judul: x.judul, narasi: x.narasi, chip: x.chip || null,
    fokus: x.fokus || [0.5, 0.48, 1.25],
    fokus_akhir: x.fokus_akhir || null,
    pills: x.pills || null,
    ...(vektor ? { sorot: ['lipat', 'badan', 'tutup'][i], lipat: i === 0, terlipat: i === 1 } : {}),
  }));
  const coret = p.harga_coret ? ` dari ${p.harga_coret}` : '';
  return [
    hook,
    ...fiturScenes,
    { judul: 'Harganya?', chip: null, fokus: [0.5, 0.4, 1.12],
      narasi: `Harganya ${p.harga}${coret}, dicek ${p.tanggal_cek}. Harga bisa berubah.` },
    { judul: p.cta_judul || 'Cek linknya!', chip: p.cta_chip || null,
      fokus: [0.5, 0.48, 1.0],
      narasi: p.cta || 'Kalau cocok, klik link afiliasi di caption dan komentar.' },
  ];
}

function parseHargaTeks(teks) {
  const m = String(teks || '').match(/Rp\s?([\d.]{4,})/);
  return m ? 'Rp' + m[1].replace(/\.$/, '') : null;
}
function field(nilai, sumber, keyakinan) {
  return { nilai: nilai || null, sumber: nilai ? sumber : 'tidak ditemukan',
           keyakinan: nilai ? keyakinan : 'tidak ditemukan' };
}

function imporTeks(teks) {
  const baris = String(teks || '').split(/\n+/).map(s => s.trim()).filter(Boolean);
  const harga = parseHargaTeks(teks);
  const coretM = String(teks).match(/(?:dari|coret|harga awal)\s*Rp\s?([\d.]{4,})/i);
  const varianM = String(teks).match(/varian\s*[:\-]\s*([^\n]+)/i);
  const fakta = baris.filter(b => b.length > 12 && b.length < 90 &&
    !/rp\s?\d|http|gratis ongkir|flash sale/i.test(b)).slice(0, 6);
  return { ok: true, tanggal_ambil: new Date().toISOString(),
    peringatan: ['Data dari teks yang kamu tempel — tetap periksa tiap field sebelum dipakai.'],
    fields: {
      nama: field(baris[0] && baris[0].length < 120 ? baris[0] : null,
                  'baris pertama teks tempelan', 'rendah — periksa'),
      harga: field(harga, 'teks tempelan', 'sedang — periksa'),
      harga_coret: field(coretM ? 'Rp' + coretM[1] : null, 'teks tempelan',
                         'rendah — periksa'),
      varian: field(varianM ? varianM[1].trim() : null, 'teks tempelan', 'sedang'),
      deskripsi: field(baris.slice(0, 4).join(' '), 'teks tempelan', 'sedang'),
      fakta_kandidat: fakta.map(f => field(f, 'teks tempelan', 'perlu konfirmasi')),
      rating: field(null, '', ''), terjual: field(null, '', ''),
      foto: field(null, '', ''), toko: field(null, '', ''),
    } };
}

function saringBelumKonfirmasi(p){
  const b=p&&p.kolom_belum_konfirmasi; if(!b) return p;
  const sama=(a,c)=>a&&c&&String(a).trim().toLowerCase()===String(c).trim().toLowerCase();
  if(sama(p.harga,b.harga))p.harga='';
  if(sama(p.harga_coret,b.harga_coret))p.harga_coret=undefined;
  if(sama(p.nama,b.nama))p.nama='Produk ini';
  if(Array.isArray(b.varian)&&Array.isArray(p.varian))
    p.varian=p.varian.filter(v=>!b.varian.some(x=>sama(v,x)));
  if(Array.isArray(b.fakta)&&Array.isArray(p.fakta))
    p.fakta=p.fakta.filter(f=>!b.fakta.some(x=>sama(f,x)));
  return p;
}

const SITUASI=[
 [['kencan','pacar','pasangan','gebetan','date','bertemu dia','ketemu dia'],'kencan','KENCAN'],
 [['rapat','presentasi','meeting','kantor','bos','rekan kerja'],'rapat','RAPAT PRESENTASI'],
 [['motor','naik motor','berkendara','di jalan','macet','panas-panasan','helm'],'motor','NAIK MOTOR'],
 [['dapur','masak','memasak','cuci piring','kompor'],'dapur','DI DAPUR'],
 [['pengajian','arisan','kondangan','undangan','acara','hajatan'],'acara','ADA ACARA'],
 [['sekolah','kuliah','kelas','ujian'],'sekolah','DI SEKOLAH'],
 [['pasar','belanja','supermarket','toko'],'belanja','BELANJA'],
 [['olahraga','lari','gym','senam','futsal','sepeda'],'olahraga','OLAHRAGA'],
 [['tidur','bangun pagi','pagi hari','berangkat'],'pagi','PAGI HARI'],
 [['kamar mandi','mandi','wastafel','sikat gigi','keramas'],'kamar_mandi','DI KAMAR MANDI'],
 [['laundry','cuci baju','mencuci baju','jemuran','setrika'],'laundry','LAGI LAUNDRY'],
 [['taman','piknik','di luar','jalan-jalan','liburan','pantai'],'taman','DI LUAR'],
 [['di mobil','naik mobil','menyetir','perjalanan jauh'],'mobil','DI MOBIL'],
 [['ibadah','masjid','mengaji','salat','sholat'],'ibadah','IBADAH'],
 [['anak','si kecil','balita'],'anak','SAMA SI KECIL']];
const KATA={
 cta:['klik link','cek link','keranjang kuning','link di bio','link di caption','klik keranjang','langsung checkout','buruan cek','cek detailnya','linknya di bawah','klik di bawah','order sekarang','beli sekarang'],
 harga:['harga','cuma rp','hanya rp','ribuan','diskon','promo','voucher','gratis ongkir','cashback'],
 bukti:['terjual','rating','penilaian','bintang','terlaris','ribu pembeli','testimoni','review','ulasan'],
 demo:['oles','oleskan','semprot','semprotkan','tuang','tuangkan','pakai pagi','cara pakai','tinggal pakai','cukup oles','gosok','usap','minum','tempel'],
 solusi:['solusinya','ini dia','kenalin','kenalan','jawabannya','pakai ini','coba ini','eits','tenang, ada','untung ada','sekarang ada'],
 akibat:['duh','aduh','malu','menjauh','ragu','gagal','nggak pede','tidak pede','kurang pede','panik','bingung','repot','ribet','kesal','sebal'],
 transformasi:['sekarang','tetap pede','tetap segar','tetap nyaman','berani dekat','percaya diri','sudah pede','jadi pede','lebih pede','fokus kerja','sampai tujuan'],
 klaim:['klaim','kata deskripsinya','kata listingnya','menurut deskripsi','tanpa','bebas','aman untuk','terbukti','mengandung','dilengkapi'],
 masalah:['basah','bau','keringat','kotor','kusam','kering','lengket','gatal','jerawat','minyak','berminyak','susah','sulit','lama','mahal','boros','takut','khawatir','sering','selalu','tiap hari']};
const TOKOH_KATA=[
 [['pasangan','pacar','gebetan','istri','suami'],'pasangan'],
 [['perempuan','cewek','wanita','mbak'],'perempuan'],
 [['rekan','bos','atasan','teman kantor','kolega'],'rekan_kerja'],
 [['ibu','mama','bunda','emak'],'ibu'],
 [['teman','sahabat','kawan'],'teman'],
 [['anak','si kecil'],'anak'],
 [['orang-orang','orang lain','semua orang'],'orang_lain']];
const ada=(t,d)=>d.filter(k=>t.includes(k));
function situasiDari(t){for(const[kata,kunci,pill]of SITUASI)if(ada(t,kata).length)return{kunci,pill};return null;}
function pecahBeat(teks){
  teks=(teks||'').trim(); if(!teks)return[];
  const baris=teks.split(/\n+/).map(b=>b.trim()).filter(Boolean);
  const hasil=[];
  if(baris.length>=2){
    const dikenal=new Set(['hook','situasi','kencan','rapat','motor','dapur','kantor','akibat','solusi','detail','podium','varian','checklist','demo','pede','transformasi','bukti','harga','cta']);
    for(const b of baris){
      let m=b.match(/^\[([^\]]{2,30})\]\s*(.+)$/);
      if(!m){const m2=b.match(/^([A-Za-z ]{3,20}):\s*(.+)$/);
        if(m2&&dikenal.has(m2[1].trim().toLowerCase()))m=m2;}
      if(m&&m[2].length>8)hasil.push({label_manual:m[1].trim().toLowerCase(),narasi:m[2].trim()});
      else hasil.push({label_manual:null,narasi:b});
    }
    return hasil;
  }
  for(let k of teks.split(/(?<=[.!?])\s+/)){
    k=k.trim(); if(!k)continue;
    if(hasil.length&&k.split(/\s+/).length<=3)hasil[hasil.length-1].narasi+=' '+k;
    else hasil.push({label_manual:null,narasi:k});
  }
  return hasil;
}
function klasifikasikan(beatTeks,idx,job,konteks){
  const t=beatTeks.toLowerCase(), label=konteks.label_manual||'';
  if(label){
    for(const nama of['hook','situasi','akibat','solusi','detail','podium','varian','checklist','demo','pede','bukti','harga','cta'])
      if(label.includes(nama))return[nama,'label manual ['+label+']',false];
    const sit=situasiDari(label);
    if(sit)return['situasi','label manual situasi '+sit.kunci,false];
  }
  const namaProduk=(job.nama||'').toLowerCase();
  if(ada(t,KATA.cta).length)return['cta','kata CTA/link',false];
  if(ada(t,KATA.harga).length&&/rp|ribu|diskon|promo|voucher/.test(t))return['harga','harga/promo disebut',false];
  if(ada(t,KATA.bukti).length)return['bukti','bukti sosial disebut',false];
  const varianJob=(job.varian||[]).filter(Boolean).map(v=>v.toLowerCase());
  if((t.includes('varian')||t.includes('pilihan'))&&varianJob.filter(v=>t.includes(v)).length>=2)
    return['podium','beberapa varian disebut sekaligus',false];
  if(varianJob.some(v=>t.includes(v))&&konteks.sudah_podium_atau_solusi)
    return['varian','satu varian disebut setelah solusi',false];
  if(ada(t,KATA.demo).length)return['demo','kata cara pakai/demo',false];
  if(idx===0&&(ada(t,KATA.masalah).length||beatTeks.includes('?')))return['hook','pembuka masalah',false];
  if(ada(t,['duh','aduh','malu','menjauh','nggak pede','tidak pede']).length&&!konteks.sudah_solusi)
    return['akibat','akibat/reaksi masalah',false];
  const sit=situasiDari(t);
  if(sit&&ada(t,KATA.transformasi).length&&idx>0)return['pede','transformasi situasi '+sit.kunci,false];
  if(ada(t,KATA.solusi).length||(namaProduk&&t.includes(namaProduk.split(' ')[0])&&konteks.sudah_masalah&&!konteks.sudah_solusi&&ada(t,['ini ','eits','tenang','solusi','kenalin','coba','pakai','jawabannya']).length))
    return['solusi','produk/solusi diperkenalkan',false];
  if(ada(t,KATA.klaim).length&&konteks.sudah_solusi)return['checklist','klaim/fakta produk',false];
  if(sit)return['situasi','situasi '+sit.kunci,false];
  if(ada(t,KATA.akibat).length)return['akibat','akibat/reaksi masalah',false];
  if(idx===0&&(ada(t,KATA.masalah).length||/[!?]/.test(beatTeks)))return['hook','pembuka masalah',false];
  if(ada(t,KATA.masalah).length&&!konteks.sudah_solusi)return[idx===0?'hook':'akibat','masalah disebut',false];
  if(ada(t,KATA.transformasi).length&&konteks.sudah_solusi)return['pede','transformasi percaya diri',false];
  return['umum','tidak dikenali kata kunci',true];
}
const PROMPT_VISUAL={
 hook:'Tokoh utama panik menghadapi masalah, inset kaca pembesar masalah, label nama+peran.',
 situasi:'Adegan situasi nyata: tokoh utama + pendukung bereaksi, label pill situasi.',
 akibat:'Tokoh utama kewalahan, orang lain menjauh/bereaksi, tipografi besar ADUH!.',
 solusi:'Foto produk asli tampil besar dalam kartu, maskot/tokoh pendukung masuk membawa solusi.',
 detail:'Kartu foto produk asli + lingkaran detail klaim berlabel.',
 podium:'Podium panggung 1-2-3 berisi produk ASLI per varian, teks nama varian muat penuh, tanpa panah.',
 varian:'Satu varian produk asli besar di latar bertema, tokoh menunjuk, maskot mendampingi.',
 checklist:'Papan checklist klaim kata listingnya, dicentang satu per satu.',
 demo:'Demo memakai produk sesuai narasi, inset foto asli.',
 pede:'Transformasi: situasi diulang percaya diri, pendukung bereaksi positif.',
 bukti:'Tipografi bukti sosial + bintang rating, berlabel info listing + tanggal cek.',
 harga:'Kartu foto produk + badge harga persis + tanggal cek, tokoh menunjuk harga.',
 cta:'Foto produk + ikon keranjang kuning, teks cek link di bawah, tanpa panah.',
 umum:'Adegan generik: tokoh utama menunjuk produk, pendukung di samping. PERLU CEK pengguna.'};
function pahamiNarasi(teks,job){
  job=job||{};
  const beats=pecahBeat(teks);
  const konteks={sudah_masalah:false,sudah_solusi:false,sudah_podium_atau_solusi:false};
  const storyboard=beats.map((b,i)=>{
    konteks.label_manual=b.label_manual;
    const[beat,alasan,perluCek]=klasifikasikan(b.narasi,i,job,konteks);
    if(['hook','situasi','akibat'].includes(beat))konteks.sudah_masalah=true;
    if(beat==='solusi'){konteks.sudah_solusi=true;konteks.sudah_podium_atau_solusi=true;}
    if(beat==='podium')konteks.sudah_podium_atau_solusi=true;
    const sit=situasiDari(b.narasi.toLowerCase());
    return{beat,judul:beat,narasi:b.narasi,pill:sit?sit.pill:null,alasan,
      perlu_cek:perluCek,prompt_visual:PROMPT_VISUAL[beat]||PROMPT_VISUAL.umum};
  });
  const t=(teks||'').toLowerCase();
  const entitas={
    harga_disebut:t.match(/rp\s?[\d.]{3,}/g)||[],
    klaim_angka:t.match(/\d+(?:[.,]\d+)?\s?(?:jam|%|pcs|ml|gram|gr|kg|hari|kali|ribu|juta|rb\+?)/g)||[],
    varian_disebut:(job.varian||[]).filter(v=>v&&t.includes(v.toLowerCase())),
    tokoh_disebut:TOKOH_KATA.filter(([kata])=>kata.some(k=>new RegExp('\\b'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b').test(t))).map(([,n])=>n),
    situasi_disebut:SITUASI.filter(([kata])=>ada(t,kata).length).map(([,k])=>k)};
  return{ok:true,storyboard,entitas,ringkasan:{
    jumlah_beat:storyboard.length,
    beat_dikenali:storyboard.filter(s=>!s.perlu_cek).length,
    perlu_cek:storyboard.map((s,i)=>s.perlu_cek?i+1:null).filter(Boolean)}};
}

const BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
function tanggalId(d){d=d||new Date();return d.getDate()+' '+BULAN[d.getMonth()]+' '+d.getFullYear();}
function fieldShot(nilai,keyakinan,catatan){
  if(!nilai)return{nilai:null,sumber:'tidak terbaca',keyakinan:'tidak terbaca',
    catatan:catatan||'Tidak terbaca dari screenshot — isi manual bila kamu tahu.'};
  return{nilai,sumber:'terbaca dari screenshot (OCR browser)',keyakinan,catatan:catatan||''};
}
const RE_RP=/Rp\s?(\d{1,3}(?:[.\-]\d{3})+|\d{4,6})(?!\d)/gi;
function normRp(s){const angka=s.replace(/\D/g,'');if(angka.length<4)return null;
  return 'Rp'+Number(angka).toLocaleString('id-ID');}
function parseScreenshot(baris){
  const teks=baris.map(b=>b.teks).join('\n');
  const rendah=teks.toLowerCase().replace(/\s+/g,' ');
  const fields={},peringatan=[];
  const nominal=[];
  for(const b of baris){RE_RP.lastIndex=0;let m;
    while((m=RE_RP.exec(b.teks))){const v=normRp(m[1]);if(v)nominal.push([v,b.teks,b.conf]);}}
  const bukanHarga=(v,k)=>{k=k.toLowerCase();
    return k.includes('s/d')||k.includes('voucher s/d')||k.includes('ongkir');};
  const kandidat=nominal.filter(([v,k])=>!bukanHarga(v,k));
  const hitung={};for(const[v]of kandidat)hitung[v]=(hitung[v]||0)+1;
  let harga=null,coret=null,catatanHarga='';
  if(kandidat.length){
    const urut=Object.entries(hitung).sort((a,b)=>b[1]-a[1]);
    const teratas=urut.filter(([,n])=>n===urut[0][1]).map(([v])=>v);
    if(teratas.length===1)harga=teratas[0];
    else{const skor={};for(const v of teratas)
      skor[v]=kandidat.filter(([vv,k])=>vv===v).reduce((a,[,k])=>a+(/voucher|terjual/i.test(k)?2:0),0);
      harga=teratas.reduce((a,v)=>skor[v]>skor[a]?v:a,teratas[0]);}
    const angkaHarga=Number(harga.replace(/\D/g,''));
    const barisHarga=new Set(kandidat.filter(([v])=>v===harga).map(([,k])=>k));
    for(const[v,k]of kandidat){const angka=Number(v.replace(/\D/g,''));
      if(v!==harga&&angka>angkaHarga&&angka<angkaHarga*3&&barisHarga.has(k)){coret=v;break;}}
    const lain=Object.keys(hitung).filter(v=>v!==harga&&v!==coret).sort();
    if(lain.length)catatanHarga='Nominal lain juga terbaca: '+lain.join(', ')+' (bisa harga VIP/cicilan/voucher) — periksa mana harga yang benar.';
    if(rendah.includes('dengan voucher'))catatanHarga=('Harga dengan voucher. '+catatanHarga).trim();
  }
  const confHarga=Math.max(0,...kandidat.filter(([v])=>v===harga).map(([, ,c])=>c));
  fields.harga=fieldShot(harga,harga&&confHarga>=60?'jelas':'ragu',catatanHarga);
  fields.harga_coret=fieldShot(coret,coret?'jelas':'tidak terbaca',
    coret?'Harga coret terbaca sebaris dengan harga.':'Tidak ada harga coret yang terbaca jelas — kosongkan bila memang tidak ada, jangan dikarang.');
  const diskon=teks.match(/(\d{1,2})\s*%\s*(?:off|diskon)?/);
  if(diskon&&![0,100].includes(Number(diskon[1])))
    peringatan.push('Diskon '+diskon[1]+'% terbaca di screenshot — pakai hanya bila kamu konfirmasi di kolom fakta.');
  const ui=/beli sekarang|masukkan keranjang|chat sekarang|pengembalian|original|cod|spaylater|voucher|penilaian produk|terjual|variasi tersedia|stok:|warna|tabel ukuran|official store|creator/i;
  const calonNama=[];
  for(const b of baris){const t=b.teks.replace(/^[\s|[\]()]+|[\s|[\]()]+$/g,'');
    if(t.length>=25&&!ui.test(t)&&b.conf>=50&&!/GAMIS\s+[A-Z]{3,}.*GAMIS\s+[A-Z]{3,}/.test(t)&&(t.match(/[A-Za-z]{3,}/g)||[]).length>=4)
      calonNama.push([t.length,b]);}
  if(calonNama.length){
    calonNama.sort((a,b)=>b[0]-a[0]);
    let nama=calonNama[0][1].teks.replace(/\s+/g,' ').replace(/^[\s|[\]()]+|[\s|[\]()]+$/g,'');
    nama=nama.replace(/\s*De\.\.\.$/,'').replace(/^\[[^\]]*\]\s*/,'');
    if(nama.toLowerCase().startsWith('pack ')&&rendah.includes('triple'))nama='Triple '+nama;
    fields.nama=fieldShot(nama,calonNama[0][1].conf>=65?'jelas':'ragu',
      'Judul listing bisa terpotong di screenshot — lengkapi bila perlu.');
  }else fields.nama=fieldShot(null,'tidak terbaca',
    'Judul produk tidak terbaca (screenshot mungkin halaman pilihan varian/foto saja) — isi manual.');
  const varian=[];
  for(const b of baris){const re=/\b(GAMIS\s+[A-Z]{3,}(?:\s+[A-Z]{3,})?)\b/g;let m;
    while((m=re.exec(b.teks))){const v=m[1].toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
      if(!varian.includes(v))varian.push(v);}}
  const squashed=rendah.replace(/[^a-z]/g,'');
  const mirip=target=>{if(squashed.includes(target))return true;
    for(let i=0;i+target.length<=squashed.length;i++){
      const potong=squashed.slice(i,i+target.length);
      let beda=0;for(let j=0;j<target.length;j++)if(potong[j]!==target[j])beda++;
      if(beda<=2)return true;}return false;};
  for(const nv of['Clean Fresh','Cooling Power','Extra Dry'])
    if(mirip(nv.replace(' ','').toLowerCase())&&!varian.includes(nv))varian.push(nv);
  const jmlVariasi=teks.match(/(\d+)\s*Variasi Tersedia/i);
  if(varian.length)fields.varian=fieldShot(varian.slice(0,12).join(', '),
    varian.length>=2?'jelas':'ragu',
    (jmlVariasi?'Listing menyebut '+jmlVariasi[1]+' variasi tersedia. ':'')+'Periksa ejaan tiap varian; 3 pertama tampil di podium.');
  else if(jmlVariasi)fields.varian=fieldShot(null,'tidak terbaca',
    'Listing menyebut '+jmlVariasi[1]+' variasi tersedia, tetapi nama variannya tidak terbaca — isi manual.');
  else fields.varian=fieldShot(null,'tidak terbaca');
  const terjual=teks.match(/([\d.,]+\s*(?:RB|JT|K)?\+?)\s*Terjual/i);
  fields.terjual=fieldShot(terjual?terjual[1].replace(/\s/g,'')+' terjual':null,
    terjual?'jelas':'tidak terbaca','Bukti sosial hanya dipakai bila kamu konfirmasi.');
  const rating=teks.match(/Penilaian Produk\s*\(([\d.,]+\s*(?:RB|JT)?)\)/i);
  const terlaris=teks.match(/No\.\s*(\d+)\s*terlaris di ([^\n]+)/i);
  let nilaiRating=null;
  if(rating){nilaiRating='Penilaian produk '+rating[1].replace(/\s/g,'');
    if(terlaris)nilaiRating+='; No. '+terlaris[1]+' terlaris di '+terlaris[2].trim();}
  fields.rating=fieldShot(nilaiRating,nilaiRating?'jelas':'tidak terbaca',
    'Rating/bukti sosial hanya dipakai bila kamu konfirmasi.');
  const stok=teks.match(/Stok:\s*([\d.]+)/i);
  if(stok)peringatan.push('Stok terbaca: '+stok[1]+' (berubah cepat — tidak otomatis jadi klaim).');
  const mToko=teks.match(/([A-Za-z][\w ]{2,30}?)\s+Official Store/);
  if(mToko&&mToko[1].trim().length>=3)
    fields.toko=fieldShot(mToko[1].trim()+' Official Store','ragu');
  else if(rendah.includes('official')&&rendah.includes('store'))
    fields.toko=fieldShot(null,'tidak terbaca','Tertulis Official Store, tetapi nama tokonya tidak terbaca jelas — isi manual.');
  else fields.toko=fieldShot(null,'tidak terbaca');
  const polaKlaim=[/gentle di kulit/,/0%\s*alkohol/,/mencegah kulit menghitam/,
    /kontrol keringat berlebih/,/smartsync tech/,/paket stok \d+ bulan/,
    /beda dari deodorant biasa/,/perlindungan hingga \d+ jam/,/tanpa noda/,
    /100%\s*original/,/gratis ongkir/];
  const fakta=[];
  for(const pola of polaKlaim){const m=rendah.match(pola);if(m)fakta.push(m[0]);}
  for(const b of baris){const t=b.teks.replace(/^[\s|]+|[\s|]+$/g,'');
    if(t.length>=8&&t.length<=42&&t.toUpperCase()===t&&(t.match(/[A-Z]{3,}/g)||[]).length>=2&&!ui.test(t)&&b.conf>=55){
      const kandidatFakta=t.toLowerCase().replace(/^[^a-z]+/,'');
      if(/tebus|promo|flash|creator/.test(kandidatFakta))continue;
      if(!fakta.includes(kandidatFakta)&&!fakta.some(f=>f.includes(kandidatFakta)||kandidatFakta.includes(f)))
        fakta.push(kandidatFakta);}}
  fields.fakta_kandidat=fakta.slice(0,8).map(f=>fieldShot(f,'ragu',
    'Klaim kata listing — centang hanya yang benar-benar tertulis.'));
  if(!harga&&!fields.nama.nilai)
    peringatan.push('Screenshot ini hampir tidak terbaca teks listingnya (mungkin foto produk saja). Tidak ada yang dikarang — isi manual atau unggah screenshot halaman produk yang ada nama + harganya.');
  return{fields,peringatan};
}

let tesseractSiap=null,cdnOcrAktif=null;
const CDN_OCR=[
 {nama:'jsDelivr',script:'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js',
  workerPath:'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/worker.min.js',
  corePath:'https://cdn.jsdelivr.net/npm/tesseract.js-core@5',
},
 {nama:'unpkg',script:'https://unpkg.com/tesseract.js@5/dist/tesseract.min.js',
  workerPath:'https://unpkg.com/tesseract.js@5/dist/worker.min.js',
  corePath:'https://unpkg.com/tesseract.js-core@5',
}];
function ocrBatas(promise,ms,pesan,token){
  return new Promise((res,rej)=>{
    const t=setTimeout(()=>rej(new Error(pesan)),ms);
    if(token)token._tolak=()=>{clearTimeout(t);rej(new Error('OCR dibatalkan.'));};
    promise.then(v=>{clearTimeout(t);res(v);},e=>{clearTimeout(t);rej(e);});});
}
function muatTesseract(onStatus,token){
  if(window.Tesseract&&cdnOcrAktif)return Promise.resolve(window.Tesseract);
  if(tesseractSiap)return tesseractSiap;
  tesseractSiap=(async()=>{
    for(const cdn of CDN_OCR){
      try{
        if(onStatus)onStatus('Mengunduh mesin OCR dari '+cdn.nama+' (sekali saja, lalu tersimpan di cache)…',8);
        await ocrBatas(new Promise((res,rej)=>{
          const s=document.createElement('script');s.src=cdn.script;
          s.onload=res;s.onerror=()=>rej(new Error('gagal unduh'));document.head.appendChild(s);}),
          15000,'Unduh mesin OCR dari '+cdn.nama+' terlalu lama (>20 detik).',token);
        if(window.Tesseract){cdnOcrAktif=cdn;return window.Tesseract;}
      }catch(e){if(token&&token.batal)throw e;/* coba CDN berikutnya */}
    }
    tesseractSiap=null;
    throw new Error('Mesin OCR tidak terjangkau (koneksi lambat/CDN terblokir). Coba lagi saat koneksi lebih baik, atau isi manual di bawah.');
  })();
  return tesseractSiap;
}
function siapkanGambarOcr(dataUrl){
  return new Promise((res,rej)=>{
    const im=new Image();
    im.onload=()=>{
      let skala=1;
      if(im.naturalWidth>1200)skala=1200/im.naturalWidth;
      else if(im.naturalWidth<700)skala=Math.min(1000/im.naturalWidth,1.6);
      const cv=document.createElement('canvas');
      cv.width=Math.round(im.naturalWidth*skala);cv.height=Math.round(im.naturalHeight*skala);
      const x=cv.getContext('2d');
      x.filter='grayscale(1) contrast(1.25) brightness(1.05)';
      x.drawImage(im,0,0,cv.width,cv.height);
      res(cv);
    };
    im.onerror=()=>rej(new Error('gambar screenshot tidak terbaca'));
    im.src=dataUrl;
  });
}
async function ocrScreenshotBrowser(dataUrl,onStatus,opsi){
  opsi=opsi||{};
  const token=opsi.token||{batal:false};
  const batasTotal=opsi.batasMs||90000;
  const mulai=Date.now();
  const sisa=()=>Math.max(1000,batasTotal-(Date.now()-mulai));
  const status=(t,p)=>{if(onStatus)onStatus(t,p,Math.round((Date.now()-mulai)/1000));};
  status('Menyiapkan OCR di browser ini…',3);
  const Tesseract=await ocrBatas(muatTesseract(status,token),sisa(),
    'OCR melewati batas waktu saat mengunduh mesin. Isi manual di bawah, atau coba lagi.',token);
  const cv=await siapkanGambarOcr(dataUrl);
  status('Menyiapkan mesin baca bahasa Indonesia…',18);
  let worker=null;
  const buatWorker=bahasa=>Tesseract.createWorker(bahasa,1,{
    workerPath:cdnOcrAktif.workerPath,corePath:cdnOcrAktif.corePath,
    gzip:true,cacheMethod:'write',
    logger:m=>{
      const p=Math.round((m.progress||0)*100);
      if(m.status==='loading tesseract core')status('Memuat inti mesin OCR… '+p+'%',18+p*0.15);
      else if(m.status==='loading language traineddata')status('Mengunduh bahasa OCR (sekali saja)… '+p+'%',33+p*0.2);
      else if(m.status==='initializing api'||m.status==='initializing tesseract')status('Menyalakan mesin OCR…',54);
      else if(m.status==='recognizing text')status('Membaca teks screenshot… '+p+'%',55+p*0.43);
    }});
  try{
    worker=await ocrBatas(buatWorker('ind'),sisa(),
      'OCR melewati batas waktu saat menyiapkan mesin/bahasa. Isi manual di bawah, atau coba lagi.',token);
    if(token.batal)throw new Error('OCR dibatalkan.');
    await worker.setParameters({tessedit_pageseg_mode:'6'});
    status('Membaca teks screenshot… 0%',55);
    let {data}=await ocrBatas(worker.recognize(cv),sisa(),
      'OCR melewati batas waktu saat membaca teks. Isi manual di bawah, atau coba lagi.',token);
    let baris=barisDariOcr(data);
    const rataConf=baris.length?baris.reduce((a,b)=>a+b.conf,0)/baris.length:0;
    if((baris.length<3||rataConf<35)&&sisa()>15000&&!token.batal){
      status('Hasil bahasa Indonesia minim, mencoba bahasa Inggris…',60);
      try{
        await ocrBatas(worker.reinitialize('eng'),20000,'ganti bahasa terlalu lama',token);
        const hasil2=await ocrBatas(worker.recognize(cv),sisa(),'baca ulang terlalu lama',token);
        const baris2=barisDariOcr(hasil2.data);
        if(baris2.length>baris.length)baris=baris2;
      }catch(e){if(token.batal)throw e;/* pakai hasil ind apa adanya */}
    }
    status('Menyusun draf produk…',99);
    const{fields,peringatan}=parseScreenshot(baris);
    return{ok:true,mesin:'OCR browser Tesseract.js (ind, eng bila perlu), tanpa server, tanpa API berbayar',
      tanggal_ambil:new Date().toISOString(),tanggal_cek:tanggalId(),
      fields,peringatan,teks_ocr:baris.map(b=>b.teks).join('\n'),
      catatan:'Ini DRAF bacaan screenshot. Periksa dan konfirmasi tiap kolom; yang belum dikonfirmasi tidak masuk naskah, kartu harga, atau podium. Harga bisa berubah.'};
  }finally{if(worker)worker.terminate().catch(()=>{});}
}
function barisDariOcr(data){
  let baris=[];
  if(data.lines&&data.lines.length)
    baris=data.lines.map(l=>({teks:(l.text||'').trim(),conf:l.confidence||0}))
      .filter(b=>b.teks.length>=2);
  if(!baris.length&&data.text)
    baris=data.text.split(/\n+/).map(t=>({teks:t.trim(),conf:50})).filter(b=>b.teks.length>=2);
  return baris;
}

const PRESET_GAYA_BAWAAN=[
 {slug:'kartun-affiliate-cepat',bawaan:true,profil:{nama:'Kartun Affiliate Cepat',
   palet:['#85552C','#C0214D','#3E1F4D','#673E68','#AB7444'],warna_pill:'#FACC15',
   warna_aktif:'#DC2626',ritme_detik_per_beat:3.6,gaya_subtitle:'kapital putih outline hitam, kata aktif berkotak merah',
   komposisi:'tokoh besar + label pill situasi + subtitle zona aman bawah',
   latar:'pastel berganti per beat',kamera:'potongan cepat per beat'}},
 {slug:'flat-edukasi',bawaan:true,profil:{nama:'Flat Edukasi',
   palet:['#FFF3E0','#0A3C42','#FF8C28','#14B8A6','#FACC15'],warna_pill:'#FF8C28',
   warna_aktif:'#0A3C42',ritme_detik_per_beat:4.5,gaya_subtitle:'kotak krem terbaca, satu konsep per adegan',
   komposisi:'subjek besar di tengah, label menunjuk bagian yang dijelaskan',
   latar:'pastel berbeda tiap bab',kamera:'dolly halus mengikuti fokus'}}];
function paletDariCanvas(cv){
  const x=cv.getContext('2d');
  const d=x.getImageData(0,0,cv.width,cv.height).data;
  const ember={};
  for(let i=0;i<d.length;i+=16){
    const r=d[i]>>5,g=d[i+1]>>5,b=d[i+2]>>5;
    const k=(r<<6)|(g<<3)|b;
    ember[k]=(ember[k]||0)+1;
  }
  return Object.entries(ember).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k])=>{
    const r=((k>>6)&7)*36+18,g=((k>>3)&7)*36+18,b=(k&7)*36+18;
    return '#'+[r,g,b].map(v=>Math.min(255,v).toString(16).padStart(2,'0')).join('').toUpperCase();});
}
async function analisisGayaBrowser(file){
  const url=URL.createObjectURL(file);
  try{
    if(file.type.startsWith('image/')){
      const im=await new Promise((res,rej)=>{const i=new Image();
        i.onload=()=>res(i);i.onerror=rej;i.src=url;});
      const cv=document.createElement('canvas');cv.width=160;
      cv.height=Math.max(1,Math.round(160*im.naturalHeight/im.naturalWidth));
      cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
      const palet=paletDariCanvas(cv);
      return{ok:true,profil:{nama:'Analisis gambar referensi (browser)',palet,
        warna_pill:palet[1]||'#FACC15',warna_aktif:palet[2]||'#DC2626',
        gaya_subtitle:'kapital putih outline hitam, kata aktif berkotak merah',
        komposisi:'dianalisis dari palet gambar referensi di browser',
        latar:'mengikuti palet referensi',kamera:'potongan per beat',
        perlu_manual:['ritme potongan video tidak diukur dari gambar diam']}};
    }
    const vid=document.createElement('video');
    vid.muted=true;vid.playsInline=true;vid.src=url;
    await new Promise((res,rej)=>{vid.onloadedmetadata=res;vid.onerror=rej;});
    const durasi=vid.duration||0;
    const cv=document.createElement('canvas');cv.width=120;
    cv.height=Math.max(1,Math.round(120*(vid.videoHeight||640)/(vid.videoWidth||360)));
    const x=cv.getContext('2d');
    let palet=[],prev=null,potongan=0;const titik=[];
    const langkah=Math.max(6,Math.min(24,Math.floor(durasi/2)));
    for(let i=0;i<langkah;i++){
      const t=durasi*(i+0.5)/langkah;
      vid.currentTime=t;
      await new Promise(res=>{vid.onseeked=res;setTimeout(res,800);});
      x.drawImage(vid,0,0,cv.width,cv.height);
      if(i===Math.floor(langkah/2))palet=paletDariCanvas(cv);
      const d=x.getImageData(0,0,cv.width,cv.height).data;
      let sidik=0;for(let j=0;j<d.length;j+=64)sidik+=d[j]+d[j+1]+d[j+2];
      sidik/=Math.ceil(d.length/64);
      if(prev!==null&&Math.abs(sidik-prev)>28){potongan++;titik.push(Math.round(t*10)/10);}
      prev=sidik;
    }
    return{ok:true,profil:{nama:'Analisis video referensi (browser)',palet,
      warna_pill:palet[1]||'#FACC15',warna_aktif:palet[2]||'#DC2626',
      jumlah_potongan:potongan+1,
      ritme_detik_per_beat:durasi?Math.round(durasi/(potongan+1)*10)/10:null,
      gaya_subtitle:'kapital putih outline hitam, kata aktif berkotak merah',
      komposisi:'dianalisis dari frame video referensi di browser',
      latar:'mengikuti palet referensi',kamera:'potongan per beat',
      perlu_manual:['perkiraan potongan dari perubahan frame, periksa ritmenya']}};
  }finally{URL.revokeObjectURL(url);}
}

function buatCaption(p){
  const baris=[];
  baris.push('Disclosure: tautan afiliasi — saya dapat komisi bila kamu beli lewat link ini, harga untukmu sama.');
  baris.push('Label: video dibuat dengan bantuan AI (adegan gambar AI/kartun + narasi), produk dan harga dari listing penjual.');
  baris.push('');
  baris.push(p.nama||'Produk ini');
  if(p.harga)baris.push('Harga '+p.harga+(p.tanggal_cek?' (dicek '+p.tanggal_cek+', bisa berubah)':'')+'.');
  for(const f of(p.fakta||[]).filter(Boolean).slice(0,4))baris.push('• Kata deskripsinya: '+f);
  if(p.link)baris.push('Link: '+p.link);
  if(p.catatan_caption)baris.push(p.catatan_caption);
  if(p.hashtags)baris.push(p.hashtags);
  return baris.join('\n');
}

const PLATFORM_TOKO=[
 {id:'shopee',nama:'Shopee',domain:['shopee.co.id','s.shopee.co.id','shopee.com','shopee.sg','shopee.com.my','shopee.ph','shopee.vn','shopee.co.th','shopee.tw','shope.ee']},
 {id:'tiktok',nama:'TikTok Shop',domain:['shop-id.tokopedia.com','shop.tiktok.com','tiktok.com','vt.tiktok.com','vm.tiktok.com']},
 {id:'tokopedia',nama:'Tokopedia',domain:['tokopedia.com','tokopedia.link','tokopedia.co.id']},
 {id:'lazada',nama:'Lazada',domain:['lazada.co.id','lazada.com','s.lazada.co.id','lazada.sg','lazada.com.my']},
 {id:'blibli',nama:'Blibli',domain:['blibli.com','blib.li']},
 {id:'bukalapak',nama:'Bukalapak',domain:['bukalapak.com','buka.lk']},
 {id:'amazon',nama:'Amazon',domain:['amazon.com','amazon.co.id','amazon.sg','amzn.to','amzn.asia']},
];
function kenaliPlatform(urlMentah){
 let u;try{u=new URL(urlMentah);}catch{return{id:'umum',nama:'Toko online umum',host:''};}
 const host=u.hostname.toLowerCase().replace(/^www\./,'');
 for(const p of PLATFORM_TOKO)
  if(p.domain.some(d=>host===d||host.endsWith('.'+d)))
   return{id:p.id,nama:p.nama,host};
 return{id:'umum',nama:'Toko online umum',host};
}
function parseIdLink(urlMentah,platformId){
 const hasil={};
 let u;try{u=new URL(urlMentah);}catch{return hasil;}
 const path=decodeURIComponent(u.pathname);
 const q=u.searchParams;
 let m;
 if(platformId==='shopee'){
  m=path.match(/\/(?:opaanlp|product)\/(\d+)\/(\d+)/)||path.match(/-i\.(\d+)\.(\d+)/);
  if(m){hasil.toko_id=m[1];hasil.produk_id=m[2];}
 }else if(platformId==='tiktok'||platformId==='tokopedia'){
  m=path.match(/\/(?:view\/product|pdp\/[^/]+)\/(\d{6,})/);
  if(m)hasil.produk_id=m[1];
  m=path.match(/-(\d{10,})$/);
  if(!hasil.produk_id&&m)hasil.produk_id=m[1];
  const seg=path.split('/').filter(Boolean);
  if(platformId==='tokopedia'&&seg.length>=2&&!/^(find|p|promo|discovery)$/.test(seg[0]))
   hasil.toko_slug=seg[0];
 }else if(platformId==='lazada'){
  m=path.match(/-i(\d+)(?:-s(\d+))?/);
  if(m){hasil.produk_id=m[1];if(m[2])hasil.sku_id=m[2];}
 }else if(platformId==='blibli'){
  m=path.match(/\/ps--([A-Za-z0-9-]+)/);
  if(m)hasil.produk_id=m[1];
 }else if(platformId==='bukalapak'){
  const seg=path.split('/').filter(Boolean);
  if(seg[0]==='p'&&seg.length>=3)hasil.toko_slug=seg[1];
  m=path.match(/-(\d{6,})$/);if(m)hasil.produk_id=m[1];
 }else if(platformId==='amazon'){
  m=path.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
  if(m)hasil.produk_id=m[1].toUpperCase();
 }
 if(q.get('shopid'))hasil.toko_id=q.get('shopid');
 if(q.get('itemid'))hasil.produk_id=q.get('itemid');
 return hasil;
}
function bersihTeks(s){
 if(!s)return null;
 const t=String(s).replace(/&amp;/g,'&').replace(/&quot;/g,'"')
  .replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  .replace(/\\u002F/g,'/').replace(/\s+/g,' ').trim();
 return t||null;
}
function formatHarga(nilai,mataUang){
 const n=Number(String(nilai).replace(/[^0-9.]/g,''));
 if(!isFinite(n)||n<=0)return null;
 const kode=(mataUang||'IDR').toUpperCase();
 if(kode==='IDR')return 'Rp'+Math.round(n).toLocaleString('id-ID');
 return kode+' '+n.toLocaleString('en-US');
}
function parseMetadataHtml(html,urlAkhir,platform){
 const meta={};
 for(const m of html.matchAll(/<meta[^>]+(?:property|name|itemprop)=["']([^"']+)["'][^>]+content=["']([^"']*)["']/gi))
  meta[m[1].toLowerCase()]=m[2];
 for(const m of html.matchAll(/<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name|itemprop)=["']([^"']+)["']/gi))
  meta[m[2].toLowerCase()]=m[1];
 let ld=null;
 for(const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)){
  try{const j=JSON.parse(m[1].trim());
   const arr=Array.isArray(j)?j:(j['@graph']||[j]);
   ld=arr.find(x=>x&&/product/i.test([].concat(x['@type']||'').join(' ')))||ld;}catch(e){}
 }
 const title=bersihTeks((html.match(/<title[^>]*>([^<]+)<\/title>/i)||[])[1]);
 const offers=ld&&(Array.isArray(ld.offers)?ld.offers[0]:ld.offers);
 const mataUang=(offers&&offers.priceCurrency)||meta['product:price:currency']||meta['og:price:currency']||'IDR';
 const hargaLd=offers&&(offers.price||offers.lowPrice);
 const hargaMeta=meta['product:price:amount']||meta['og:price:amount'];
 const coretLd=offers&&offers.highPrice&&Number(offers.highPrice)>Number(hargaLd||0)?offers.highPrice:null;
 const namaLd=ld&&bersihTeks(ld.name);
 const namaOg=bersihTeks(meta['og:title']||meta['twitter:title']);
 const namaJudul=title&&!/^(shopee|tokopedia|tiktok|lazada|blibli|bukalapak)\b/i.test(title)?title:null;
 const penjual=ld&&((ld.seller&&(ld.seller.name||ld.seller))||(ld.brand&&(ld.brand.name||ld.brand)));
 const tokoLd=bersihTeks(typeof penjual==='string'?penjual:null);
 const siteName=bersihTeks(meta['og:site_name']);
 const tokoUmum=siteName&&!/^(shopee|tokopedia|tiktok|shop \| tokopedia|lazada|blibli|bukalapak|amazon)/i.test(siteName)?siteName:null;
 const gambarLd=ld&&(Array.isArray(ld.image)?(ld.image[0]&&(ld.image[0].url||ld.image[0])):ld.image);
 let foto=bersihTeks(meta['og:image']||meta['twitter:image']||gambarLd);
 if(!foto){const im=html.match(/<img[^>]+itemprop=["']image["'][^>]+src=["']([^"']+)["']/i)||
   html.match(/<img[^>]+src=["']([^"']+)["'][^>]+itemprop=["']image["']/i)||
   html.match(/<div[^>]+class=["'][^"']*(?:product|item)[^"']*["'][\s\S]{0,400}?<img[^>]+src=["']([^"']+)["']/i);
  if(im)foto=bersihTeks(im[1]);}
 if(foto&&urlAkhir){try{foto=new URL(foto,urlAkhir).href;}catch(e){}}
 const deskripsi=bersihTeks((ld&&ld.description)||meta['og:description']||meta['twitter:description']||meta['description']);
 const rating=ld&&ld.aggregateRating&&ld.aggregateRating.ratingValue;
 const ulasan=ld&&ld.aggregateRating&&(ld.aggregateRating.reviewCount||ld.aggregateRating.ratingCount);
 let varian=null;
 if(ld&&Array.isArray(ld.hasVariant)&&ld.hasVariant.length)
  varian=ld.hasVariant.map(v=>bersihTeks(v&&(v.name||v.color||v.size))).filter(Boolean).join(', ')||null;
 if(!varian&&ld&&(ld.color||ld.size))
  varian=[].concat(ld.color||[],ld.size||[]).join(', ')||null;
 const micro={};
 for(const m of html.matchAll(/itemprop=["'](name|price|priceCurrency|image|description)["'][^>]*(?:content=["']([^"']*)["'])?/gi))
  if(m[2]&&!micro[m[1]])micro[m[1]]=m[2];
 let hargaMicro=micro.price?formatHarga(micro.price,micro.priceCurrency||mataUang):null;
 if(!hargaMicro){const pm=html.match(/itemprop=["']price["'][^>]*>\s*([^<]{1,30})</i)||
   html.match(/class=["'][^"']*price[^"']*["'][^>]*>\s*([£$€]|Rp)\s?([\d.,]+)/i);
  if(pm){const teksHarga=pm[2]?pm[1]+pm[2]:pm[1];
   const mm=teksHarga.match(/([£$€]|Rp)\s?([\d.,]+)/);
   if(mm)hargaMicro=formatHarga(mm[2].replace(/\.(?=\d{3}\b)/g,'').replace(',','.') ,
     mm[1]==='£'?'GBP':mm[1]==='$'?'USD':mm[1]==='€'?'EUR':'IDR');}}
 const hargaTeks=!hargaLd&&!hargaMeta&&!hargaMicro?parseHargaTeks(deskripsi):null;
 return{
  nama:field(namaLd||namaOg||namaJudul,
   namaLd?'JSON-LD produk':namaOg?'OpenGraph halaman':'judul halaman',
   namaLd||namaOg?'jelas':'ragu'),
  toko:field(tokoLd||tokoUmum,
   tokoLd?'JSON-LD penjual/brand':'nama situs halaman',
   tokoLd?'jelas':'ragu'),
  harga:field(formatHarga(hargaLd||hargaMeta,mataUang)||hargaMicro||hargaTeks,
   hargaLd?'JSON-LD offers':hargaMeta?'metadata harga halaman':hargaMicro?'microdata harga halaman':'teks deskripsi halaman',
   hargaLd||hargaMeta||hargaMicro?'jelas':'ragu'),
  harga_coret:field(formatHarga(coretLd,mataUang),'JSON-LD offers (harga tertinggi)','ragu'),
  foto:field(foto,'OpenGraph/JSON-LD foto produk','jelas'),
  varian:field(varian,'JSON-LD varian produk','ragu'),
  deskripsi:field(deskripsi,'metadata halaman','ragu'),
  rating:field(rating?('Rating '+rating+' dari listing') :null,'JSON-LD aggregateRating','ragu'),
  terjual:field(ulasan?(ulasan+' ulasan/penilaian di listing'):null,'JSON-LD reviewCount (bukan selalu terjual)','ragu'),
  mata_uang:mataUang,
 };
}
function ogInfoDariLink(urlMentah){
 try{
  const u=new URL(urlMentah);const raw=u.searchParams.get('og_info');
  if(!raw)return null;
  const j=JSON.parse(raw);
  return{nama:bersihTeks(j.title),foto:bersihTeks(j.image)};
 }catch(e){return null;}
}
const PROXY_CORS=[
 {nama:'proxy CORS allorigins',buat:u=>'https://api.allorigins.win/raw?url='+encodeURIComponent(u)},
 {nama:'proxy CORS codetabs',buat:u=>'https://api.codetabs.com/v1/proxy?quest='+encodeURIComponent(u)},
 {nama:'proxy CORS corsproxy.io',buat:u=>'https://corsproxy.io/?url='+encodeURIComponent(u)},
 {nama:'proxy CORS cors.lol',buat:u=>'https://api.cors.lol/?url='+encodeURIComponent(u)},
];
async function ambilHalamanBrowser(url,onProgress,fetchImpl){
 const jalur=[{nama:'langsung dari browser',buat:u=>u}].concat(PROXY_CORS);
 const gagal=[];
 for(const j of jalur){
  if(onProgress)onProgress('Mengambil halaman produk ('+j.nama+')…');
  try{
   const ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
   const timer=ctrl?setTimeout(()=>ctrl.abort(),10000):null;
   const r=await fetchImpl(j.buat(url),ctrl?{signal:ctrl.signal}:undefined);
   if(timer)clearTimeout(timer);
   if(!r.ok)throw new Error('HTTP '+r.status);
   const html=await r.text();
   if(!html||html.length<200)throw new Error('halaman kosong');
   return{html:html.slice(0,1500000),urlAkhir:r.url||url,jalur:j.nama};
  }catch(e){gagal.push(j.nama+': '+(e&&e.message?e.message:e));}
 }
 return{html:null,urlAkhir:url,jalur:null,gagal};
}
async function imporLinkOtomatis(urlMentah,onProgress,opts){
 opts=opts||{};
 const fetchImpl=opts.fetchImpl||((typeof fetch!=='undefined')?fetch:null);
 let url;try{url=new URL(String(urlMentah||'').trim());}catch(e){throw new Error('Link tidak valid — tempel link produk lengkapnya.');}
 if(!/^https?:$/.test(url.protocol))throw new Error('Link harus http/https.');
 const platform=kenaliPlatform(url.href);
 if(onProgress)onProgress('Mengenali platform: '+platform.nama+'…');
 const idsAwal=parseIdLink(url.href,platform.id);
 const ogInfo=ogInfoDariLink(url.href);
 const peringatan=[];
 let fields=null,urlAkhir=url.href,jalur=null;
 if(fetchImpl){
  const ambil=await ambilHalamanBrowser(url.href,onProgress,fetchImpl);
  urlAkhir=ambil.urlAkhir||url.href;jalur=ambil.jalur;
  if(ambil.html){
   if(onProgress)onProgress('Membaca nama, harga, foto, dan toko dari halaman…');
   fields=parseMetadataHtml(ambil.html,urlAkhir,platform);
  }else{
   peringatan.push('Halaman '+platform.nama+' tidak bisa diambil dari browser ini ('+
    (ambil.gagal||[]).join('; ')+'). Itu perlindungan toko/CORS dan tidak dibypass.');
  }
 }
 if(!fields)fields={nama:field(null,'',''),toko:field(null,'',''),harga:field(null,'',''),
  harga_coret:field(null,'',''),foto:field(null,'',''),varian:field(null,'',''),
  deskripsi:field(null,'',''),rating:field(null,'',''),terjual:field(null,'','')};
 const ids=Object.assign({},idsAwal,parseIdLink(urlAkhir,platform.id));
 if(ogInfo){
  if(!fields.nama.nilai)fields.nama=field(ogInfo.nama,'parameter og_info di link bagikan','jelas');
  if(!fields.foto.nilai)fields.foto=field(ogInfo.foto,'parameter og_info di link bagikan','jelas');
 }
 if(!fields.toko.nilai&&ids.toko_slug)
  fields.toko=field(ids.toko_slug,'nama toko di alamat link','ragu');
 if(!fields.toko.nilai&&ids.toko_id)
  fields.toko=field('ID toko '+ids.toko_id+' ('+platform.nama+')','ID toko di alamat link','ragu');
 const terbaca=['nama','harga','foto','toko'].filter(k=>fields[k]&&fields[k].nilai).length;
 if(terbaca<2)peringatan.push('Info yang terbaca dari link '+platform.nama+
  ' masih sedikit'+(ids.produk_id?' (ID produk '+ids.produk_id+' terbaca dari link)':'')+
  '. Lanjut satu ketukan: baca screenshot listing atau tempel teks deskripsinya — data yang sudah terisi tidak hilang.');
 if(onProgress)onProgress('Selesai — periksa dan konfirmasi tiap kolom.');
 return{ok:true,platform:platform.nama,platform_id:platform.id,ids,
  url_akhir:urlAkhir,jalur:jalur||'tanpa ambil halaman',
  tanggal_ambil:new Date().toISOString(),
  tanggal_cek:tanggalId(new Date()),peringatan,fields,
  catatan:'Draf dari link '+platform.nama+' ('+(jalur||'ID link saja')+'). Periksa & konfirmasi tiap kolom sebelum dipakai; harga bisa berubah.'};
}


window.NHLokal={POLA_KATEGORI,pahamiProduk,buatCeritaProduk,TEMPLATE_DEMO_BAKU,templateDemoBaku,gerbangElemenAdegan,pilihanHook,buatNaskah,buatNaskahKartun,ctaPlatform,
  hargaLisan,saringBelumKonfirmasi,imporTeks,pahamiNarasi,parseScreenshot,
  ocrScreenshotBrowser,PRESET_GAYA_BAWAAN,analisisGayaBrowser,buatCaption,tanggalId,
  kenaliPlatform,parseIdLink,parseMetadataHtml,imporLinkOtomatis};
})();
