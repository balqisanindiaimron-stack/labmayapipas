/* =============================================
   LAB MAYA – Virtual Laboratory
   script.js  |  By: Tim PPLG
   ============================================= */

'use strict';

/* ============================================================
   DATA: Daftar semua eksperimen
   ============================================================ */
const EKSPERIMEN_DATA = [
  {
    id: 'reaksi-kimia',
    nama: 'Reaksi Kimia Asam-Basa',
    kategori: 'kimia',
    icon: '⚗️',
    banner_color: 'linear-gradient(135deg,#4c1d95,#7c3aed)',
    deskripsi: 'Amati reaksi netralisasi antara asam klorida (HCl) dan natrium hidroksida (NaOH).',
    durasi: '15 menit',
    tingkat: 'Mudah',
  },
  {
    id: 'perubahan-wujud',
    nama: 'Perubahan Wujud Benda',
    kategori: 'kimia',
    icon: '🧊',
    banner_color: 'linear-gradient(135deg,#1e40af,#2563eb)',
    deskripsi: 'Amati perubahan wujud air dari padat (es), cair, hingga gas (uap) melalui perubahan suhu.',
    durasi: '10 menit',
    tingkat: 'Mudah',
  },
  {
    id: 'indikator-ph',
    nama: 'Indikator pH',
    kategori: 'kimia',
    icon: '🌈',
    banner_color: 'linear-gradient(135deg,#9d174d,#db2777)',
    deskripsi: 'Uji tingkat keasaman berbagai larutan menggunakan indikator lakmus.',
    durasi: '12 menit',
    tingkat: 'Sedang',
  },
  {
    id: 'destilasi',
    nama: 'Destilasi Sederhana',
    kategori: 'kimia',
    icon: '🫧',
    banner_color: 'linear-gradient(135deg,#064e3b,#059669)',
    deskripsi: 'Simulasikan proses pemisahan campuran melalui teknik destilasi sederhana.',
    durasi: '20 menit',
    tingkat: 'Sedang',
  },
  {
    id: 'fotosintesis',
    nama: 'Fotosintesis Tumbuhan',
    kategori: 'biologi',
    icon: '🌿',
    banner_color: 'linear-gradient(135deg,#065f46,#059669)',
    deskripsi: 'Simulasikan proses fotosintesis: bagaimana tumbuhan mengubah cahaya matahari dan CO₂ menjadi glukosa.',
    durasi: '15 menit',
    tingkat: 'Mudah',
  },
  {
    id: 'pengamatan-sel',
    nama: 'Pengamatan Sel',
    kategori: 'biologi',
    icon: '🔬',
    banner_color: 'linear-gradient(135deg,#1e3a8a,#3b82f6)',
    deskripsi: 'Amati struktur sel hewan dan tumbuhan menggunakan mikroskop virtual.',
    durasi: '15 menit',
    tingkat: 'Mudah',
  },
  {
    id: 'osmosis',
    nama: 'Osmosis & Difusi',
    kategori: 'biologi',
    icon: '💧',
    banner_color: 'linear-gradient(135deg,#0369a1,#0ea5e9)',
    deskripsi: 'Pelajari perpindahan molekul air melalui membran semipermeable.',
    durasi: '12 menit',
    tingkat: 'Sedang',
  },
  {
    id: 'ekosistem',
    nama: 'Rantai Makanan',
    kategori: 'biologi',
    icon: '🌍',
    banner_color: 'linear-gradient(135deg,#4d7c0f,#65a30d)',
    deskripsi: 'Jelajahi hubungan rantai makanan dalam sebuah ekosistem sederhana.',
    durasi: '10 menit',
    tingkat: 'Mudah',
  },
  {
    id: 'rangkaian-listrik',
    nama: 'Rangkaian Listrik Sederhana',
    kategori: 'fisika',
    icon: '💡',
    banner_color: 'linear-gradient(135deg,#78350f,#d97706)',
    deskripsi: 'Rakit rangkaian listrik seri dan paralel, amati arus dan tegangan yang mengalir.',
    durasi: '15 menit',
    tingkat: 'Mudah',
  },
  {
    id: 'gerak-benda',
    nama: 'Gerak & Gaya',
    kategori: 'fisika',
    icon: '🎱',
    banner_color: 'linear-gradient(135deg,#374151,#6b7280)',
    deskripsi: 'Amati gerak lurus beraturan dan pengaruh gaya terhadap percepatan benda.',
    durasi: '15 menit',
    tingkat: 'Sedang',
  },
  {
    id: 'gelombang',
    nama: 'Gelombang & Bunyi',
    kategori: 'fisika',
    icon: '〰️',
    banner_color: 'linear-gradient(135deg,#312e81,#4f46e5)',
    deskripsi: 'Visualisasikan bentuk gelombang transversal dan longitudinal serta sifat-sifatnya.',
    durasi: '12 menit',
    tingkat: 'Sedang',
  },
  {
    id: 'optika',
    nama: 'Optika & Cahaya',
    kategori: 'fisika',
    icon: '🔦',
    banner_color: 'linear-gradient(135deg,#7c2d12,#ea580c)',
    deskripsi: 'Pelajari pemantulan, pembiasan, dan pembelokan cahaya melalui lensa.',
    durasi: '12 menit',
    tingkat: 'Sedang',
  },
];

/* ============================================================
   DATA: Kuis per eksperimen
   ============================================================ */
const KUIS_DATA = {
  'reaksi-kimia': [
    {
      pertanyaan: 'Reaksi antara asam dan basa menghasilkan apa?',
      pilihan: ['Asam lebih kuat', 'Garam dan air', 'Gas oksigen', 'Larutan asam'],
      jawaban: 1,
      penjelasan: 'Reaksi netralisasi antara asam dan basa menghasilkan garam dan air (H₂O).',
    },
    {
      pertanyaan: 'Rumus kimia air adalah...',
      pilihan: ['H₂O₂', 'CO₂', 'H₂O', 'NaCl'],
      jawaban: 2,
      penjelasan: 'Air memiliki rumus kimia H₂O, terdiri dari 2 atom hidrogen dan 1 atom oksigen.',
    },
    {
      pertanyaan: 'HCl + NaOH → ?',
      pilihan: ['H₂ + NaCl', 'NaCl + H₂O', 'Na + HCl₂', 'NaOH₂'],
      jawaban: 1,
      penjelasan: 'HCl + NaOH → NaCl + H₂O adalah reaksi netralisasi menghasilkan natrium klorida dan air.',
    },
  ],
  'perubahan-wujud': [
    {
      pertanyaan: 'Perubahan wujud dari padat ke cair disebut?',
      pilihan: ['Membeku', 'Mencair', 'Menguap', 'Menyublim'],
      jawaban: 1,
      penjelasan: 'Perubahan wujud dari padat ke cair disebut mencair (meleleh), terjadi saat benda menyerap panas.',
    },
    {
      pertanyaan: 'Air membeku pada suhu berapa derajat Celsius?',
      pilihan: ['100°C', '50°C', '0°C', '-10°C'],
      jawaban: 2,
      penjelasan: 'Air membeku pada 0°C (di bawah nol) pada tekanan atmosfer normal.',
    },
    {
      pertanyaan: 'Proses perubahan gas langsung menjadi padat disebut?',
      pilihan: ['Menguap', 'Mencair', 'Mengembun', 'Menyublim balik (deposisi)'],
      jawaban: 3,
      penjelasan: 'Gas yang berubah langsung menjadi padat disebut deposisi atau desublimasi.',
    },
  ],
  'fotosintesis': [
    {
      pertanyaan: 'Fotosintesis memerlukan apa dari lingkungan?',
      pilihan: ['O₂ dan glukosa', 'CO₂ dan cahaya', 'H₂ dan nitrogen', 'Ozon dan panas'],
      jawaban: 1,
      penjelasan: 'Fotosintesis memerlukan CO₂ (karbon dioksida), H₂O, dan energi cahaya matahari.',
    },
    {
      pertanyaan: 'Produk utama fotosintesis adalah?',
      pilihan: ['Karbon dioksida', 'Glukosa dan oksigen', 'Nitrogen', 'Hidrogen'],
      jawaban: 1,
      penjelasan: 'Fotosintesis menghasilkan glukosa (C₆H₁₂O₆) sebagai sumber energi dan oksigen (O₂) sebagai produk sampingan.',
    },
    {
      pertanyaan: 'Pigmen yang menangkap cahaya dalam fotosintesis adalah?',
      pilihan: ['Hemoglobin', 'Melanin', 'Klorofil', 'Karoten saja'],
      jawaban: 2,
      penjelasan: 'Klorofil adalah pigmen hijau utama dalam daun yang bertugas menangkap energi cahaya untuk fotosintesis.',
    },
  ],
  'pengamatan-sel': [
    {
      pertanyaan: 'Bagian sel yang mengatur seluruh aktivitas sel adalah?',
      pilihan: ['Mitokondria', 'Nukleus (inti sel)', 'Ribosom', 'Vakuola'],
      jawaban: 1,
      penjelasan: 'Nukleus (inti sel) adalah pusat kendali sel yang mengandung materi genetik (DNA).',
    },
    {
      pertanyaan: 'Organel yang menghasilkan energi (ATP) di dalam sel adalah?',
      pilihan: ['Ribosom', 'Nukleus', 'Mitokondria', 'Lisosom'],
      jawaban: 2,
      penjelasan: 'Mitokondria disebut "pembangkit listrik sel" karena menghasilkan ATP melalui respirasi seluler.',
    },
    {
      pertanyaan: 'Perbedaan sel tumbuhan dan sel hewan yang paling mendasar?',
      pilihan: [
        'Sel tumbuhan punya mitokondria, sel hewan tidak',
        'Sel tumbuhan punya dinding sel, sel hewan tidak',
        'Sel hewan punya nukleus, sel tumbuhan tidak',
        'Tidak ada perbedaan',
      ],
      jawaban: 1,
      penjelasan: 'Sel tumbuhan memiliki dinding sel (tersusun dari selulosa), kloroplas, dan vakuola besar yang tidak dimiliki sel hewan.',
    },
  ],
  'rangkaian-listrik': [
    {
      pertanyaan: 'Pada rangkaian seri, bagaimana arus listrik mengalir?',
      pilihan: [
        'Berbeda di tiap komponen',
        'Sama di seluruh komponen',
        'Nol di semua komponen',
        'Hanya melewati baterai',
      ],
      jawaban: 1,
      penjelasan: 'Pada rangkaian seri, arus listrik (I) sama di semua komponen karena hanya ada satu jalur aliran.',
    },
    {
      pertanyaan: 'Hukum Ohm menyatakan V = ...',
      pilihan: ['R / I', 'I × R', 'I + R', 'R − I'],
      jawaban: 1,
      penjelasan: 'Hukum Ohm: V = I × R, di mana V = tegangan (Volt), I = arus (Ampere), R = hambatan (Ohm).',
    },
    {
      pertanyaan: 'Satuan hambatan listrik adalah?',
      pilihan: ['Volt', 'Ampere', 'Watt', 'Ohm (Ω)'],
      jawaban: 3,
      penjelasan: 'Hambatan listrik diukur dalam satuan Ohm (Ω), dinamai dari fisikawan Georg Simon Ohm.',
    },
  ],
  'indikator-ph': [
    {
      pertanyaan: 'Skala pH netral berada di angka?',
      pilihan: ['0', '7', '14', '5'],
      jawaban: 1,
      penjelasan: 'pH 7 menunjukkan larutan netral. pH < 7 bersifat asam, pH > 7 bersifat basa.',
    },
    {
      pertanyaan: 'Larutan dengan pH 2 bersifat?',
      pilihan: ['Basa kuat', 'Netral', 'Asam lemah', 'Asam kuat'],
      jawaban: 3,
      penjelasan: 'pH 2 sangat rendah, menunjukkan konsentrasi ion H⁺ tinggi → larutan bersifat asam kuat.',
    },
  ],
  'osmosis': [
    {
      pertanyaan: 'Osmosis adalah perpindahan molekul apa melalui membran semipermeabel?',
      pilihan: ['Glukosa', 'Protein', 'Air (pelarut)', 'Lemak'],
      jawaban: 2,
      penjelasan: 'Osmosis adalah perpindahan air dari larutan hipotonik (konsentrasi rendah) ke hipertonik (konsentrasi tinggi).',
    },
    {
      pertanyaan: 'Sel tumbuhan yang diletakkan di larutan hipertonik akan mengalami?',
      pilihan: ['Turgid', 'Plasmolisis', 'Lisis', 'Pembelahan'],
      jawaban: 1,
      penjelasan: 'Plasmolisis terjadi saat sel kehilangan air ke larutan hipertonik sehingga membran sel mengerut.',
    },
  ],
  'destilasi': [
    {
      pertanyaan: 'Destilasi memanfaatkan perbedaan apa untuk memisahkan campuran?',
      pilihan: ['Warna', 'Titik didih', 'Massa jenis', 'Kelarutan'],
      jawaban: 1,
      penjelasan: 'Destilasi memanfaatkan perbedaan titik didih antara komponen-komponen dalam campuran.',
    },
  ],
  'ekosistem': [
    {
      pertanyaan: 'Organisme yang membuat makanan sendiri disebut?',
      pilihan: ['Konsumen', 'Dekomposer', 'Produsen', 'Omnivora'],
      jawaban: 2,
      penjelasan: 'Produsen (tumbuhan) adalah organisme autotrof yang membuat makanan sendiri melalui fotosintesis.',
    },
    {
      pertanyaan: 'Apa yang terjadi jika populasi produsen berkurang drastis?',
      pilihan: [
        'Konsumen primer meningkat',
        'Semua tingkat trofik terpengaruh negatif',
        'Predator bertambah',
        'Tidak ada pengaruh',
      ],
      jawaban: 1,
      penjelasan: 'Karena energi mengalir dari produsen ke konsumen, berkurangnya produsen akan mengganggu seluruh rantai makanan.',
    },
  ],
  'gerak-benda': [
    {
      pertanyaan: 'Hukum Newton I menyatakan bahwa benda diam akan tetap diam jika?',
      pilihan: [
        'Diberi gaya sangat besar',
        'Tidak ada resultan gaya yang bekerja',
        'Bergerak terus menerus',
        'Ditempatkan di luar angkasa',
      ],
      jawaban: 1,
      penjelasan: 'Hukum Inersia Newton I: benda akan tetap pada keadaannya (diam atau bergerak lurus beraturan) jika tidak ada resultan gaya yang bekerja.',
    },
  ],
  'gelombang': [
    {
      pertanyaan: 'Gelombang transversal adalah gelombang yang arah getarannya?',
      pilihan: [
        'Searah dengan perambatan',
        'Tegak lurus terhadap perambatan',
        'Melingkar',
        'Acak',
      ],
      jawaban: 1,
      penjelasan: 'Gelombang transversal bergetar tegak lurus terhadap arah perambatan, contohnya cahaya dan gelombang air.',
    },
  ],
  'optika': [
    {
      pertanyaan: 'Pemantulan cahaya pada cermin datar mengikuti hukum?',
      pilihan: ['Newton', 'Snell', 'Pemantulan sempurna', 'Sudut datang = sudut pantul'],
      jawaban: 3,
      penjelasan: 'Hukum pemantulan: sudut datang (θᵢ) selalu sama dengan sudut pantul (θᵣ), diukur dari garis normal.',
    },
  ],
};

/* ============================================================
   STATE GLOBAL
   ============================================================ */
let currentPage      = 'home';
let currentSimId     = null;
let currentKuisIndex = 0;
let currentKuisData  = [];
let kuisScore        = 0;
let kuisAnswered     = false;
let zoomLevel        = 1;
let tempValue        = 20;
let circuitOn        = false;
let fotosintesisOn   = false;
let reaksiDone       = false;

/* ============================================================
   NAVIGASI (SPA)
   ============================================================ */
function showPage(pageId) {
  // Sembunyikan semua halaman
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Tampilkan halaman yang diminta
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    currentPage = pageId;
  }

  // Update nav-link active
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  // Tutup hamburger menu
  closeHamburger();

  // Scroll ke atas
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Render konten dinamis
  if (pageId === 'eksperimen') renderEksperimen('semua');
  if (pageId === 'riwayat')    renderRiwayat();
}

/* ============================================================
   NAVBAR SCROLL & HAMBURGER
   ============================================================ */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 10);
});

function toggleMenu() {
  const menu = document.getElementById('nav-menu');
  menu.classList.toggle('open');
}
function closeHamburger() {
  document.getElementById('nav-menu').classList.remove('open');
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
let toastTimer = null;
function showToast(msg, icon = '🔬') {
  const toast   = document.getElementById('toast');
  const msgEl   = document.getElementById('toast-msg');
  const iconEl  = document.getElementById('toast-icon');
  msgEl.textContent  = msg;
  iconEl.textContent = icon;
  toast.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3500);
}

/* ============================================================
   MODAL
   ============================================================ */
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}
function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}
function switchModal(closeId, openId) {
  closeModal(closeId);
  openModal(openId);
}

// Tutup modal saat klik overlay
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.add('hidden');
  });
});

/* ============================================================
   FORM: LOGIN & DAFTAR
   ============================================================ */
function handleLogin(e) {
  e.preventDefault();
  const user = document.getElementById('login-user').value;
  closeModal('modal-login');
  showToast(`Selamat datang kembali, ${user.split('@')[0]}! 👋`, '🎉');
}

function handleDaftar(e) {
  e.preventDefault();
  const nama = document.getElementById('daftar-nama').value;
  closeModal('modal-daftar');
  showToast(`Akun berhasil dibuat untuk ${nama}! Selamat bergabung 🎊`, '✅');
}

/* ============================================================
   RENDER EKSPERIMEN GRID
   ============================================================ */
function renderEksperimen(kategori) {
  const grid = document.getElementById('eksperimen-grid');
  if (!grid) return;

  const data = kategori === 'semua'
    ? EKSPERIMEN_DATA
    : EKSPERIMEN_DATA.filter(e => e.kategori === kategori);

  if (data.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-secondary);grid-column:1/-1;text-align:center;padding:3rem">Tidak ada eksperimen ditemukan.</p>';
    return;
  }

  grid.innerHTML = data.map(exp => `
    <div class="eksperimen-card" onclick="startEksperimen('${exp.id}')">
      <div class="eksperimen-card-banner" style="background:${exp.banner_color}">
        <span>${exp.icon}</span>
      </div>
      <div class="eksperimen-card-body">
        <h3>${exp.nama}</h3>
        <p>${exp.deskripsi}</p>
        <div class="eksperimen-card-meta">
          <span class="exp-badge ${exp.kategori}">${exp.kategori.charAt(0).toUpperCase()+exp.kategori.slice(1)}</span>
          <button class="btn-start" onclick="event.stopPropagation();startEksperimen('${exp.id}')">▶ Mulai</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterEksperimen(kategori, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderEksperimen(kategori);
}

function filterAndGoToEksperimen(kategori) {
  showPage('eksperimen');
  setTimeout(() => {
    // Aktifkan filter yang sesuai
    document.querySelectorAll('.filter-btn').forEach(b => {
      const matches = b.textContent.toLowerCase().includes(kategori);
      b.classList.toggle('active', matches || (kategori === 'semua' && b.textContent.includes('Semua')));
    });
    renderEksperimen(kategori);
  }, 100);
}

/* ============================================================
   SHOW LAB DETAIL (dari home card)
   ============================================================ */
function showLabDetail(lab) {
  showPage('laboratorium');
  setTimeout(() => {
    const el = document.getElementById('detail-' + lab);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 200);
}

/* ============================================================
   SEARCH EKSPERIMEN
   ============================================================ */
function searchEksperimen() {
  const q = document.getElementById('search-input').value.trim().toLowerCase();
  const resultsEl = document.getElementById('search-results');
  const clearBtn  = document.getElementById('search-clear');

  clearBtn.style.display = q ? 'block' : 'none';

  if (!q) {
    resultsEl.classList.add('hidden');
    return;
  }

  const matches = EKSPERIMEN_DATA.filter(e =>
    e.nama.toLowerCase().includes(q) ||
    e.kategori.toLowerCase().includes(q) ||
    e.deskripsi.toLowerCase().includes(q)
  );

  if (matches.length === 0) {
    resultsEl.classList.remove('hidden');
    resultsEl.innerHTML = '<div class="search-result-item"><span class="sr-icon">🔍</span><div class="sr-info"><strong>Tidak ditemukan</strong><span>Coba kata kunci lain</span></div></div>';
    return;
  }

  resultsEl.classList.remove('hidden');
  resultsEl.innerHTML = matches.map(e => `
    <div class="search-result-item" onclick="startEksperimen('${e.id}');clearSearch()">
      <span class="sr-icon">${e.icon}</span>
      <div class="sr-info">
        <strong>${e.nama}</strong>
        <span>${e.kategori.charAt(0).toUpperCase()+e.kategori.slice(1)} · ${e.durasi}</span>
      </div>
    </div>
  `).join('');
}

function clearSearch() {
  document.getElementById('search-input').value = '';
  document.getElementById('search-results').classList.add('hidden');
  document.getElementById('search-clear').style.display = 'none';
}

// Tutup search saat klik di luar
document.addEventListener('click', e => {
  if (!e.target.closest('.search-wrapper') && !e.target.closest('.search-results')) {
    document.getElementById('search-results')?.classList.add('hidden');
  }
});

/* ============================================================
   START EKSPERIMEN → buka modal simulasi
   ============================================================ */
function startEksperimen(id) {
  const exp = EKSPERIMEN_DATA.find(e => e.id === id);
  if (!exp) return;

  currentSimId = id;
  showToast(`Memulai eksperimen: ${exp.nama} ${exp.icon}`, exp.icon);

  // Reset state simulasi
  reaksiDone     = false;
  fotosintesisOn = false;
  circuitOn      = false;
  zoomLevel      = 1;
  tempValue      = 20;

  // Simpan ke riwayat (belum ada nilai kuis)
  addToRiwayat(exp, null);

  // Render konten simulasi
  const container = document.getElementById('simulasi-content');
  container.innerHTML = buildSimulasiHTML(exp);

  openModal('modal-simulasi');

  // Inisialisasi komponen interaktif
  setTimeout(() => initSimulasi(id), 100);
}

/* ============================================================
   BUILD HTML SIMULASI
   ============================================================ */
function buildSimulasiHTML(exp) {
  let simBody = '';

  switch (exp.id) {
    case 'reaksi-kimia':
      simBody = `
        <div class="simulasi-area">
          <div class="reaction-stage" id="reaction-stage">
            <div class="reagent">
              <div class="reagent-beaker" id="beaker-hcl">🧪</div>
              <div class="reagent-label">HCl (Asam)</div>
            </div>
            <div class="plus-sign">+</div>
            <div class="reagent">
              <div class="reagent-beaker" id="beaker-naoh">🫙</div>
              <div class="reagent-label">NaOH (Basa)</div>
            </div>
            <div class="reaction-arrow" id="reaction-arrow" style="opacity:.3">→</div>
            <div class="product" id="reaction-product" style="opacity:.3">
              <div class="product-flask">⚗️</div>
              <div class="product-label">NaCl + H₂O</div>
            </div>
          </div>
          <div class="reaction-info" id="reaction-info">Klik tombol "Campurkan" untuk memulai reaksi</div>
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">
          <button class="btn-primary" onclick="doReaksiKimia()">⚗️ Campurkan Larutan</button>
          <button class="btn-outline" onclick="resetReaksi()">↺ Reset</button>
          <button class="btn-primary" onclick="closeModal('modal-simulasi');startKuis('${exp.id}')">📝 Ikuti Kuis</button>
        </div>`;
      break;

    case 'fotosintesis':
      simBody = `
        <div class="simulasi-area">
          <div class="fotosintesis-stage">
            <div class="photo-inputs">
              <div class="photo-input"><span class="pi-icon">☀️</span>Cahaya Matahari</div>
              <div class="photo-input"><span class="pi-icon">💧</span>Air (H₂O)</div>
              <div class="photo-input"><span class="pi-icon">🌫️</span>CO₂</div>
            </div>
            <div class="plant-container" id="plant-container">🌱</div>
            <div class="photo-output" id="photo-output">🍃 Glukosa + O₂ dihasilkan!</div>
          </div>
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">
          <button class="btn-primary" onclick="doFotosintesis()">☀️ Aktifkan Cahaya</button>
          <button class="btn-outline" onclick="resetFotosintesis()">↺ Reset</button>
          <button class="btn-primary" onclick="closeModal('modal-simulasi');startKuis('${exp.id}')">📝 Ikuti Kuis</button>
        </div>`;
      break;

    case 'rangkaian-listrik':
      simBody = `
        <div class="simulasi-area">
          <div class="circuit-stage">
            <div class="circuit-diagram">
              <div class="circuit-part"><span class="cp-icon">🔋</span><span>Baterai<br>9V</span></div>
              <div class="circuit-wire" id="wire-1"></div>
              <div class="circuit-part"><span class="cp-icon">⚙️</span><span>Saklar</span></div>
              <div class="circuit-wire" id="wire-2"></div>
              <div class="circuit-part">
                <span class="circuit-bulb" id="circuit-bulb">💡</span>
                <span>Lampu</span>
              </div>
              <div class="circuit-wire" id="wire-3"></div>
              <div class="circuit-part"><span class="cp-icon">🌀</span><span>Resistor<br>100Ω</span></div>
            </div>
            <div class="circuit-info" id="circuit-info">Klik "Nyalakan" untuk menutup saklar dan mengalirkan arus</div>
          </div>
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">
          <button class="btn-primary" id="btn-circuit" onclick="toggleCircuit()">💡 Nyalakan Rangkaian</button>
          <button class="btn-primary" onclick="closeModal('modal-simulasi');startKuis('${exp.id}')">📝 Ikuti Kuis</button>
        </div>`;
      break;

    case 'pengamatan-sel':
      simBody = `
        <div class="simulasi-area">
          <div class="sel-stage">
            <div class="microscope-view">
              <div class="cell-container" id="cell-container" style="transform:scale(${zoomLevel})">
                <div class="cell-membrane"></div>
                <div class="cell-cytoplasm"></div>
                <div class="cell-nucleus"></div>
                <div class="cell-organelle" style="top:30%;left:25%"></div>
                <div class="cell-organelle" style="top:60%;left:70%"></div>
                <div class="cell-organelle" style="top:45%;left:40%"></div>
              </div>
            </div>
            <div class="zoom-label" id="zoom-label">Perbesaran: ${Math.round(zoomLevel*100)}%</div>
            <div class="zoom-controls">
              <button class="zoom-btn" onclick="changeZoom(-0.2)" title="Perkecil">−</button>
              <button class="zoom-btn" onclick="changeZoom(0.2)"  title="Perbesar">+</button>
            </div>
          </div>
        </div>
        <div style="text-align:center;font-size:.85rem;color:var(--text-secondary);margin-bottom:1rem">
          🔵 Nukleus &nbsp;|&nbsp; 🟢 Sitoplasma &nbsp;|&nbsp; ⭕ Membran Sel &nbsp;|&nbsp; 🟡 Organel (Mitokondria)
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">
          <button class="btn-primary" onclick="closeModal('modal-simulasi');startKuis('${exp.id}')">📝 Ikuti Kuis</button>
        </div>`;
      break;

    case 'perubahan-wujud':
      simBody = `
        <div class="simulasi-area">
          <div class="wujud-stage">
            <div class="temp-meter">
              <span>🌡️</span>
              <div class="temp-track"><div class="temp-fill" id="temp-fill" style="width:${(tempValue+20)/120*100}%"></div></div>
              <div class="temp-value" id="temp-value">${tempValue}°C</div>
            </div>
            <div class="wujud-display" id="wujud-display">🧊</div>
            <div class="wujud-label padat" id="wujud-label">Padat (Es)</div>
          </div>
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center;margin-bottom:.5rem">
          <button class="btn-primary" onclick="changeTemp(10)">🔥 +10°C</button>
          <button class="btn-outline" onclick="changeTemp(-10)">❄️ -10°C</button>
          <button class="btn-outline" onclick="resetTemp()">↺ Reset</button>
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">
          <button class="btn-primary" onclick="closeModal('modal-simulasi');startKuis('${exp.id}')">📝 Ikuti Kuis</button>
        </div>`;
      break;

    default:
      simBody = `
        <div class="simulasi-area" style="text-align:center">
          <div style="font-size:4rem;margin-bottom:1rem">${exp.icon}</div>
          <h3 style="margin-bottom:.5rem">Simulasi ${exp.nama}</h3>
          <p style="color:var(--text-secondary);max-width:400px">${exp.deskripsi}</p>
          <p style="margin-top:1rem;font-size:.85rem;color:var(--purple)">✨ Simulasi interaktif sedang dikembangkan. Ikuti kuis untuk menguji pemahamanmu!</p>
        </div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center">
          <button class="btn-primary" onclick="closeModal('modal-simulasi');startKuis('${exp.id}')">📝 Ikuti Kuis</button>
        </div>`;
  }

  return `
    <div class="simulasi-header">
      <span class="sim-icon">${exp.icon}</span>
      <div>
        <h2>${exp.nama}</h2>
        <p>${exp.deskripsi}</p>
      </div>
    </div>
    ${simBody}
  `;
}

/* ============================================================
   INIT SIMULASI (opsional post-render)
   ============================================================ */
function initSimulasi(id) {
  if (id === 'perubahan-wujud') updateWujud();
}

/* ============================================================
   SIMULASI: REAKSI KIMIA
   ============================================================ */
function doReaksiKimia() {
  if (reaksiDone) return;
  reaksiDone = true;

  const hcl    = document.getElementById('beaker-hcl');
  const naoh   = document.getElementById('beaker-naoh');
  const arrow  = document.getElementById('reaction-arrow');
  const product= document.getElementById('reaction-product');
  const info   = document.getElementById('reaction-info');

  if (hcl) hcl.style.transform    = 'rotate(-20deg) translateX(20px)';
  if (naoh) naoh.style.transform  = 'rotate(20deg) translateX(-20px)';

  setTimeout(() => {
    if (arrow)   arrow.style.opacity   = '1';
    if (product) product.style.opacity = '1';
    if (info)    info.innerHTML = '✅ <strong>Reaksi berhasil!</strong> HCl + NaOH → NaCl + H₂O<br><small>Reaksi netralisasi menghasilkan garam dapur (NaCl) dan air (H₂O)</small>';
    showToast('Reaksi netralisasi berhasil diamati! 🧪', '✅');
  }, 700);
}

function resetReaksi() {
  reaksiDone = false;
  const hcl   = document.getElementById('beaker-hcl');
  const naoh  = document.getElementById('beaker-naoh');
  const arrow  = document.getElementById('reaction-arrow');
  const product= document.getElementById('reaction-product');
  const info   = document.getElementById('reaction-info');
  if (hcl)    hcl.style.transform    = '';
  if (naoh)   naoh.style.transform   = '';
  if (arrow)  arrow.style.opacity    = '.3';
  if (product)product.style.opacity  = '.3';
  if (info)   info.textContent       = 'Klik tombol "Campurkan" untuk memulai reaksi';
}

/* ============================================================
   SIMULASI: FOTOSINTESIS
   ============================================================ */
function doFotosintesis() {
  fotosintesisOn = true;
  const plant  = document.getElementById('plant-container');
  const output = document.getElementById('photo-output');
  if (plant)  plant.textContent = '🌳';
  if (plant)  plant.style.transform = 'scale(1.3)';
  if (output) output.classList.add('show');
  showToast('Fotosintesis aktif! Glukosa dan O₂ sedang diproduksi 🌿', '☀️');
}
function resetFotosintesis() {
  fotosintesisOn = false;
  const plant  = document.getElementById('plant-container');
  const output = document.getElementById('photo-output');
  if (plant)  { plant.textContent = '🌱'; plant.style.transform = ''; }
  if (output) output.classList.remove('show');
}

/* ============================================================
   SIMULASI: RANGKAIAN LISTRIK
   ============================================================ */
function toggleCircuit() {
  circuitOn = !circuitOn;
  const bulb = document.getElementById('circuit-bulb');
  const info = document.getElementById('circuit-info');
  const btn  = document.getElementById('btn-circuit');
  ['wire-1','wire-2','wire-3'].forEach(id => {
    const wire = document.getElementById(id);
    if (wire) wire.classList.toggle('active', circuitOn);
  });
  if (bulb) bulb.classList.toggle('on', circuitOn);
  if (btn)  btn.textContent = circuitOn ? '🔌 Matikan Rangkaian' : '💡 Nyalakan Rangkaian';
  if (info) info.innerHTML  = circuitOn
    ? '✅ <strong>Arus mengalir!</strong> I = V/R = 9V / 100Ω = 0.09A. Lampu menyala karena sirkuit tertutup.'
    : 'Klik "Nyalakan" untuk menutup saklar dan mengalirkan arus';
  if (circuitOn) showToast('Rangkaian tertutup! Lampu menyala 💡', '⚡');
}

/* ============================================================
   SIMULASI: PENGAMATAN SEL
   ============================================================ */
function changeZoom(delta) {
  zoomLevel = Math.max(0.5, Math.min(2.5, zoomLevel + delta));
  const container = document.getElementById('cell-container');
  const label     = document.getElementById('zoom-label');
  if (container) container.style.transform = `scale(${zoomLevel})`;
  if (label)     label.textContent = `Perbesaran: ${Math.round(zoomLevel * 100)}%`;
}

/* ============================================================
   SIMULASI: PERUBAHAN WUJUD
   ============================================================ */
function changeTemp(delta) {
  tempValue = Math.max(-20, Math.min(120, tempValue + delta));
  updateWujud();
}
function resetTemp() {
  tempValue = 20;
  updateWujud();
}
function updateWujud() {
  const fill   = document.getElementById('temp-fill');
  const val    = document.getElementById('temp-value');
  const disp   = document.getElementById('wujud-display');
  const label  = document.getElementById('wujud-label');
  if (!fill) return;

  const pct = ((tempValue + 20) / 140) * 100;
  fill.style.width = pct + '%';
  val.textContent  = tempValue + '°C';

  if (tempValue <= 0) {
    disp.textContent   = '🧊';
    label.textContent  = 'Padat (Es)';
    label.className    = 'wujud-label wujud-padat';
  } else if (tempValue < 100) {
    disp.textContent   = '💧';
    label.textContent  = 'Cair (Air)';
    label.className    = 'wujud-label wujud-cair';
  } else {
    disp.textContent   = '♨️';
    label.textContent  = 'Gas (Uap Air)';
    label.className    = 'wujud-label wujud-gas';
  }
}

/* ============================================================
   KUIS
   ============================================================ */
function startKuis(expId) {
  const data = KUIS_DATA[expId];
  const exp  = EKSPERIMEN_DATA.find(e => e.id === expId);

  if (!data || data.length === 0) {
    showToast('Kuis untuk eksperimen ini belum tersedia', 'ℹ️');
    return;
  }

  currentSimId     = expId;
  currentKuisData  = data;
  currentKuisIndex = 0;
  kuisScore        = 0;

  openModal('modal-kuis');
  renderKuisQuestion();
}

function renderKuisQuestion() {
  const container = document.getElementById('kuis-content');
  const q   = currentKuisData[currentKuisIndex];
  const exp = EKSPERIMEN_DATA.find(e => e.id === currentSimId);
  const total = currentKuisData.length;
  const pct   = ((currentKuisIndex) / total) * 100;

  container.innerHTML = `
    <div class="kuis-container">
      <div class="kuis-header">
        <h2>📝 Kuis: ${exp ? exp.nama : 'Eksperimen'}</h2>
        <div class="kuis-progress-bar">
          <div class="kuis-progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="kuis-counter">Soal ${currentKuisIndex + 1} dari ${total}</div>
      </div>
      <div class="kuis-question">${currentKuisIndex + 1}. ${q.pertanyaan}</div>
      <div class="kuis-options">
        ${q.pilihan.map((p, i) => `
          <button class="kuis-option" id="opt-${i}" onclick="answerKuis(${i})">
            ${String.fromCharCode(65 + i)}. ${p}
          </button>
        `).join('')}
      </div>
      <div id="kuis-feedback" class="kuis-feedback" style="display:none"></div>
      <button class="btn-primary" id="btn-next" style="display:none" onclick="nextKuis()">
        ${currentKuisIndex + 1 < total ? 'Soal Berikutnya →' : 'Lihat Hasil 🏆'}
      </button>
    </div>
  `;
  kuisAnswered = false;
}

function answerKuis(selected) {
  if (kuisAnswered) return;
  kuisAnswered = true;

  const q        = currentKuisData[currentKuisIndex];
  const isCorrect= selected === q.jawaban;
  if (isCorrect) kuisScore++;

  // Style tombol
  document.querySelectorAll('.kuis-option').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.jawaban) btn.classList.add('correct');
    if (i === selected && !isCorrect) btn.classList.add('wrong');
  });

  // Feedback
  const fb = document.getElementById('kuis-feedback');
  fb.style.display = 'block';
  fb.className = 'kuis-feedback ' + (isCorrect ? 'correct' : 'wrong');
  fb.innerHTML = isCorrect
    ? `✅ <strong>Benar!</strong> ${q.penjelasan}`
    : `❌ <strong>Kurang tepat.</strong> ${q.penjelasan}`;

  document.getElementById('btn-next').style.display = 'block';
}

function nextKuis() {
  currentKuisIndex++;
  if (currentKuisIndex < currentKuisData.length) {
    renderKuisQuestion();
  } else {
    showKuisResult();
  }
}

function showKuisResult() {
  const total   = currentKuisData.length;
  const pct     = Math.round((kuisScore / total) * 100);
  const exp     = EKSPERIMEN_DATA.find(e => e.id === currentSimId);
  let grade, msg, emoji;
  if (pct >= 80) { grade = 'A'; msg = 'Luar biasa! Kamu sangat memahami materi ini.'; emoji = '🏆'; }
  else if (pct >= 60) { grade = 'B'; msg = 'Bagus! Terus tingkatkan pemahaman kamu.'; emoji = '👍'; }
  else if (pct >= 40) { grade = 'C'; msg = 'Cukup. Pelajari ulang materinya ya!'; emoji = '📚'; }
  else { grade = 'D'; msg = 'Jangan menyerah! Ulangi simulasi dan coba lagi.'; emoji = '💪'; }

  // Simpan nilai ke riwayat
  updateRiwayatScore(currentSimId, pct, grade);

  document.getElementById('kuis-content').innerHTML = `
    <div class="kuis-result">
      <div style="font-size:3rem">${emoji}</div>
      <h2>Kuis Selesai!</h2>
      <div class="kuis-result-score">${pct}%</div>
      <p><strong>${kuisScore} dari ${total}</strong> jawaban benar</p>
      <p>${msg}</p>
      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
        <button class="btn-primary" onclick="closeModal('modal-kuis')">✅ Selesai</button>
        <button class="btn-outline" onclick="startKuis('${currentSimId}')">🔄 Ulangi Kuis</button>
        <button class="btn-outline" onclick="closeModal('modal-kuis');showPage('riwayat')">📊 Lihat Riwayat</button>
      </div>
    </div>
  `;
  showToast(`Kuis selesai! Nilai kamu: ${pct}% (${grade}) ${emoji}`, emoji);
}

/* ============================================================
   RIWAYAT PRAKTIKUM
   ============================================================ */
function getRiwayat() {
  try {
    return JSON.parse(localStorage.getItem('labmaya_riwayat') || '[]');
  } catch {
    return [];
  }
}
function saveRiwayat(data) {
  localStorage.setItem('labmaya_riwayat', JSON.stringify(data));
}

function addToRiwayat(exp, score) {
  const riwayat = getRiwayat();
  // Hindari duplikasi dalam satu sesi
  const exists = riwayat.find(r => r.id === exp.id && !r.score);
  if (exists && score === null) return;

  riwayat.unshift({
    id:        exp.id,
    nama:      exp.nama,
    icon:      exp.icon,
    kategori:  exp.kategori,
    tanggal:   new Date().toLocaleDateString('id-ID', { day:'2-digit', month:'long', year:'numeric' }),
    waktu:     new Date().toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' }),
    score:     score,
    grade:     null,
  });
  saveRiwayat(riwayat.slice(0, 50)); // simpan max 50 riwayat
}

function updateRiwayatScore(expId, score, grade) {
  const riwayat = getRiwayat();
  const item = riwayat.find(r => r.id === expId && r.score === null);
  if (item) {
    item.score = score;
    item.grade = grade;
    saveRiwayat(riwayat);
  }
}

function renderRiwayat() {
  const riwayat = getRiwayat();
  const list    = document.getElementById('riwayat-list');
  const summary = document.getElementById('riwayat-summary');
  if (!list) return;

  // Summary
  const done    = riwayat.filter(r => r.score !== null).length;
  const avg     = done
    ? Math.round(riwayat.filter(r => r.score !== null).reduce((a, r) => a + r.score, 0) / done)
    : 0;

  summary.innerHTML = `
    <div class="riwayat-stat"><span class="riwayat-stat-num">${riwayat.length}</span><span class="riwayat-stat-label">Total Praktikum</span></div>
    <div class="riwayat-stat"><span class="riwayat-stat-num">${done}</span><span class="riwayat-stat-label">Kuis Selesai</span></div>
    <div class="riwayat-stat"><span class="riwayat-stat-num">${done ? avg + '%' : '-'}</span><span class="riwayat-stat-label">Rata-rata Nilai</span></div>
  `;

  if (riwayat.length === 0) {
    list.innerHTML = `
      <div class="riwayat-empty">
        <span class="riwayat-empty-icon">🧪</span>
        <h3>Belum ada riwayat praktikum</h3>
        <p>Mulai eksperimen pertamamu!</p>
        <button class="btn-primary" style="margin-top:1rem" onclick="showPage('eksperimen')">Mulai Praktikum</button>
      </div>`;
    return;
  }

  list.innerHTML = riwayat.map(r => {
    const scoreClass = r.score === null ? '' : r.score >= 80 ? 'score-a' : r.score >= 60 ? 'score-b' : r.score >= 40 ? 'score-c' : 'score-d';
    const scoreText  = r.score === null ? '—' : r.score + '%';
    return `
      <div class="riwayat-item">
        <span class="riwayat-icon">${r.icon}</span>
        <div class="riwayat-info">
          <strong>${r.nama}</strong>
          <span>${r.tanggal} pukul ${r.waktu} · <span style="text-transform:capitalize">${r.kategori}</span></span>
        </div>
        <span class="riwayat-score ${scoreClass}">${scoreText}</span>
        <button class="btn-outline" style="font-size:.8rem;padding:.35rem .8rem" onclick="startEksperimen('${r.id}')">↺ Ulangi</button>
      </div>`;
  }).join('');
}

function clearRiwayat() {
  if (confirm('Hapus semua riwayat praktikum? Tindakan ini tidak dapat dibatalkan.')) {
    localStorage.removeItem('labmaya_riwayat');
    renderRiwayat();
    showToast('Riwayat praktikum berhasil dihapus', '🗑️');
  }
}

/* ============================================================
   PANDUAN: TOGGLE STEP & FAQ
   ============================================================ */
function toggleStep(card) {
  card.classList.toggle('open');
}
function toggleFaq(item) {
  item.classList.toggle('open');
}

/* ============================================================
   INIT – jalankan saat DOM siap
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Render eksperimen grid saat halaman eksperimen dikunjungi pertama kali
  renderEksperimen('semua');

  // Buka step panduan pertama secara default
  const firstStep = document.querySelector('.step-card');
  if (firstStep) firstStep.classList.add('open');

  // Tampilkan halaman home
  showPage('home');

  // Keyboard shortcut: Escape menutup modal
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => m.classList.add('hidden'));
    }
  });
});
