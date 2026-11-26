/* =========================================
   DATA SIMULASI & STATE MANAGEMENT
   ========================================= */
const STORAGE_KEY = 'noma_asrama_data_v1';

const defaultData = {
  piket: {
    Senin: [
      { id: 'sn1', area: 'Dapur & Pantry Lt.1', members: 'Arif & Bima', task: 'Sapu, pel lantai, dan buang sampah organik', done: true },
      { id: 'sn2', area: 'Ruang TV & Belajar', members: 'Citra & Dinda', task: 'Rapikan sofa, meja belajar, dan kaca jendela', done: false },
      { id: 'sn3', area: 'Teras & Parkir Sepeda', members: 'Eko & Farhan', task: 'Sapu halaman depan dan tata rak sepatu', done: false }
    ],
    Selasa: [
      { id: 'sl1', area: 'Dapur & Pantry Lt.1', members: 'Gita & Hana', task: 'Bersihkan wastafel, kompor, dan meja makan', done: false },
      { id: 'sl2', area: 'Koridor Lantai 2', members: 'Indra & Joko', task: 'Sapu dan pel selasar kamar B-201 s/d B-210', done: false },
      { id: 'sl3', area: 'Area Jemuran', members: 'Kiki & Lina', task: 'Rapikan gantungan baju dan sapu area jemur', done: false }
    ],
    Rabu: [
      { id: 'rb1', area: 'Dapur & Pantry Lt.1', members: 'Maya & Nanda', task: 'Buang sampah dan bersihkan kulkas bersama', done: false },
      { id: 'rb2', area: 'Ruang TV & Belajar', members: 'Oscar & Putra', task: 'Bersihkan papan tulis, meja, dan karpet', done: false },
      { id: 'rb3', area: 'Kamar Mandi Umum', members: 'Qori & Rina', task: 'Sikat lantai dan isi ulang sabun cuci tangan', done: false }
    ],
    Kamis: [
      { id: 'km1', area: 'Dapur & Pantry Lt.1', members: 'Sandi & Tari', task: 'Sapu, pel, dan lap meja dapur', done: true },
      { id: 'km2', area: 'Koridor Lantai 1', members: 'Umar & Vina', task: 'Sapu dan pel selasar kamar A-101 s/d A-110', done: false },
      { id: 'km3', area: 'Teras & Taman', members: 'Wawan & Yuni', task: 'Siram tanaman dan sapu daun kering', done: false }
    ],
    Jumat: [
      { id: 'jm1', area: 'Dapur & Pantry Lt.1', members: 'Zaki & Alif', task: 'Deep cleaning area kompor dan tempat sampah', done: false },
      { id: 'jm2', area: 'Mushola Asrama', members: 'Bella & Caca', task: 'Vakum karpet dan rapikan mukena/sarung', done: false },
      { id: 'jm3', area: 'Ruang TV & Belajar', members: 'Dani & Elsa', task: 'Lap meja belajar dan buang sampah kertas', done: false }
    ],
    Sabtu: [
      { id: 'sb1', area: 'Kerja Bakti Seluruh Area', members: 'Semua Penghuni Lantai 1', task: 'Bersih-bersih mingguan area lantai 1 & halaman', done: false },
      { id: 'sb2', area: 'Kerja Bakti Lantai 2', members: 'Semua Penghuni Lantai 2', task: 'Bersih-bersih balkon, koridor, dan ruang santai', done: false }
    ],
    Minggu: [
      { id: 'mg1', area: 'Piket Ringan Dapur', members: 'Relawan Akhir Pekan', task: 'Pastikan tidak ada piring kotor menumpuk', done: false },
      { id: 'mg2', area: 'Cek Fasilitas Umum', members: 'Pengurus Piket', task: 'Cek ketersediaan galon air dan gas dapur', done: false }
    ]
  },
  inventory: [
    { id: 'inv1', name: 'Setrika Uap Philips', category: 'Elektronik', status: 'Tersedia', borrower: null },
    { id: 'inv2', name: 'Proyektor Mini Epson', category: 'Presentasi', status: 'Dipinjam', borrower: 'Raka (B-204) • 2 Jam' },
    { id: 'inv3', name: 'Raket Badminton (2 Pasang)', category: 'Olahraga', status: 'Tersedia', borrower: null },
    { id: 'inv4', name: 'Vacuum Cleaner Portable', category: 'Kebersihan', status: 'Tersedia', borrower: null },
    { id: 'inv5', name: 'Bola Futsal & Pompa', category: 'Olahraga', status: 'Tersedia', borrower: null },
    { id: 'inv6', name: 'Kabel Roll 10 Meter', category: 'Elektronik', status: 'Dipinjam', borrower: 'Dina (A-105) • 4 Jam' }
  ],
  announcements: [
    {
      id: 'ann1',
      title: 'Pemeliharaan & Pengurasan Toren Air Utama',
      category: 'Fasilitas',
      date: 'Hari ini • Pengurus Asrama',
      body: 'Aliran air akan dimatikan sementara pada hari Sabtu pukul 09.00 – 11.30 WIB untuk pembersihan rutin tangki air. Mohon menampung air secukupnya sebelum jadwal tersebut.'
    },
    {
      id: 'ann2',
      title: 'Batas Waktu Peminjaman Fasilitas Elektronik',
      category: 'Penting',
      date: '2 hari lalu • Divisi Inventaris',
      body: 'Setrika dan proyektor wajib dikembalikan ke rak pengurus maksimal pukul 21.00 WIB di hari yang sama agar dapat digunakan penghuni lain.'
    },
    {
      id: 'ann3',
      title: 'Nonton Bareng & Makan Malam Akhir Bulan',
      category: 'Kegiatan',
      date: '3 hari lalu • Divisi Kekeluargaan',
      body: 'Yuk kumpul di Ruang TV Lantai 1 malam Minggu ini pukul 19.30 WIB. Akan ada diskusi santai evaluasi kenyamanan asrama.'
    }
  ],
  lostFound: [
    { id: 'lf1', type: 'Ditemukan', item: 'Kunci Kamar Gantungan Kucing', location: 'Meja Makan Pantry Lt.1', contact: 'Bima (A-108)', date: 'Hari ini' },
    { id: 'lf2', type: 'Hilang', item: 'Charger Laptop Type-C 65W', location: 'Ruang Belajar Lt.2', contact: 'Tari (B-202)', date: 'Kemarin' },
    { id: 'lf3', type: 'Ditemukan', item: 'Tumbler Stainless Warna Krem', location: 'Teras Depan', contact: 'Pos Pengurus', date: '2 hari lalu' }
  ]
};

let appState = loadState();
let isAdminMode = false;
let currentLfFilter = 'all';

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultData));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  updateHeroStats();
}

/* =========================================
   INISIALISASI HARI & TANGGAL AKTUAL
   ========================================= */
const daysIndo = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function initDateAndDay() {
  const now = new Date();
  const dayName = daysIndo[now.getDay()];
  const formattedDate = now.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  document.getElementById('liveDateText').textContent = formattedDate;
  document.getElementById('daySelect').value = dayName;
}

/* =========================================
   UPDATE STATISTIK HERO
   ========================================= */
function updateHeroStats() {
  const selectedDay = document.getElementById('daySelect').value;
  const tasks = appState.piket[selectedDay] || [];
  const doneCount = tasks.filter(t => t.done).length;
  document.getElementById('statPiket').textContent = `${doneCount}/${tasks.length}`;

  const availCount = appState.inventory.filter(i => i.status === 'Tersedia').length;
  document.getElementById('statBarang').textContent = availCount;

  document.getElementById('statLost').textContent = appState.lostFound.length;
  document.getElementById('announcementBadge').textContent = appState.announcements.length;
}

/* =========================================
   NAVIGASI TAB & MODE PENGURUS
   ========================================= */
function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `tab-${tabName}`);
  });
}

function toggleRoleMode() {
  isAdminMode = !isAdminMode;
  const btn = document.getElementById('roleToggleBtn');
  const label = document.getElementById('roleLabel');
  const addAnnBtn = document.getElementById('addAnnouncementBtn');

  if (isAdminMode) {
    btn.classList.remove('btn-outline');
    btn.classList.add('btn-admin-active');
    label.textContent = 'Mode Pengurus';
    addAnnBtn.classList.remove('hidden');
    showToast('Beralih ke Mode Pengurus: Anda dapat menambah/menghapus pengumuman.');
  } else {
    btn.classList.add('btn-outline');
    btn.classList.remove('btn-admin-active');
    label.textContent = 'Mode Penghuni';
    addAnnBtn.classList.add('hidden');
    document.getElementById('announcementFormBox').classList.add('hidden');
    showToast('Beralih ke Mode Penghuni.');
  }
  renderAnnouncements();
}

/* =========================================
   RENDER JADWAL PIKET
   ========================================= */
function renderPiket() {
  const day = document.getElementById('daySelect').value;
  const tasks = appState.piket[day] || [];
  const grid = document.getElementById('piketGrid');

  const doneCount = tasks.filter(t => t.done).length;
  const percent = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  document.getElementById('progressDayTitle').textContent = `Progress Kebersihan Hari ${day}`;
  document.getElementById('progressPercent').textContent = `${percent}%`;
  document.getElementById('progressFill').style.width = `${percent}%`;

  grid.innerHTML = tasks.map(item => `
    <div class="piket-card ${item.done ? 'done' : ''}" onclick="togglePiket('${day}', '${item.id}')">
      <div class="piket-top">
        <span class="area-tag">${item.area}</span>
        <div class="check-circle">
          <i data-lucide="check" style="width:15px;height:15px;"></i>
        </div>
      </div>
      <div>
        <div class="piket-members">${item.members}</div>
        <p class="piket-task">${item.task}</p>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
  updateHeroStats();
}

function togglePiket(day, id) {
  const item = appState.piket[day].find(t => t.id === id);
  if (item) {
    item.done = !item.done;
    saveState();
    renderPiket();
    showToast(item.done ? `Piket ${item.area} ditandai selesai!` : `Status piket ${item.area} dibatalkan.`);
  }
}

/* =========================================
   RENDER INVENTARIS & FORM PEMINJAMAN
   ========================================= */
function renderInventory() {
  const grid = document.getElementById('inventoryGrid');
  const select = document.getElementById('borrowItemSelect');

  grid.innerHTML = appState.inventory.map(item => {
    const isAvail = item.status === 'Tersedia';
    return `
      <div class="inv-card">
        <div class="inv-header">
          <span class="inv-meta">${item.category}</span>
          <span class="status-badge ${isAvail ? 'status-available' : 'status-borrowed'}">
            ${item.status}
          </span>
        </div>
        <div>
          <div class="inv-title">${item.name}</div>
          <p class="inv-meta">${isAvail ? 'Siap dipinjam di lemari pengurus' : 'Oleh: ' + item.borrower}</p>
        </div>
        ${!isAvail ? `<button class="btn-return" onclick="returnItem('${item.id}')">Tandai Sudah Dikembalikan</button>` : ''}
      </div>
    `;
  }).join('');

  const availableItems = appState.inventory.filter(i => i.status === 'Tersedia');
  if (availableItems.length === 0) {
    select.innerHTML = `<option value="">Semua fasilitas sedang dipinjam</option>`;
  } else {
    select.innerHTML = availableItems.map(i => `<option value="${i.id}">${i.name}</option>`).join('');
  }
}

function handleBorrowSubmit(e) {
  e.preventDefault();
  const itemId = document.getElementById('borrowItemSelect').value;
  if (!itemId) {
    showToast('Maaf, tidak ada fasilitas yang tersedia saat ini.');
    return;
  }

  const name = document.getElementById('borrowerName').value.trim();
  const room = document.getElementById('borrowerRoom').value.trim();
  const duration = document.getElementById('borrowDuration').value;

  const item = appState.inventory.find(i => i.id === itemId);
  if (item) {
    item.status = 'Dipinjam';
    item.borrower = `${name} (${room}) • ${duration}`;
    saveState();
    renderInventory();
    e.target.reset();
    showToast(`Berhasil mengajukan peminjaman ${item.name}!`);
  }
}

function returnItem(id) {
  const item = appState.inventory.find(i => i.id === id);
  if (item) {
    item.status = 'Tersedia';
    item.borrower = null;
    saveState();
    renderInventory();
    showToast(`${item.name} telah dikembalikan dan tersedia kembali.`);
  }
}

/* =========================================
   RENDER PENGUMUMAN
   ========================================= */
function renderAnnouncements() {
  const list = document.getElementById('announcementList');
  list.innerHTML = appState.announcements.map(ann => `
    <article class="ann-card cat-${ann.category}">
      <div>
        <div class="ann-meta">
          <span class="ann-cat-pill">${ann.category}</span>
          <span>${ann.date}</span>
        </div>
        <h4>${ann.title}</h4>
        <p>${ann.body}</p>
      </div>
      ${isAdminMode ? `
        <button class="delete-ann-btn" onclick="deleteAnnouncement('${ann.id}')" title="Hapus Pengumuman">
          <i data-lucide="trash-2" class="icon-sm"></i>
        </button>
      ` : ''}
    </article>
  `).join('');

  lucide.createIcons();
}

function toggleAnnouncementForm() {
  document.getElementById('announcementFormBox').classList.toggle('hidden');
}

function handleAnnouncementSubmit(e) {
  e.preventDefault();
  const title = document.getElementById('annTitle').value.trim();
  const category = document.getElementById('annCategory').value;
  const body = document.getElementById('annBody').value.trim();

  appState.announcements.unshift({
    id: 'ann' + Date.now(),
    title,
    category,
    date: 'Baru saja • Pengurus Asrama',
    body
  });

  saveState();
  renderAnnouncements();
  e.target.reset();
  toggleAnnouncementForm();
  showToast('Pengumuman baru berhasil dipublikasikan!');
}

function deleteAnnouncement(id) {
  appState.announcements = appState.announcements.filter(a => a.id !== id);
  saveState();
  renderAnnouncements();
  showToast('Pengumuman dihapus.');
}

/* =========================================
   RENDER LOST & FOUND
   ========================================= */
function filterLostFound(type, btnEl) {
  currentLfFilter = type;
  document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  renderLostFound();
}

function renderLostFound() {
  const grid = document.getElementById('lostFoundGrid');
  const filtered = currentLfFilter === 'all'
    ? appState.lostFound
    : appState.lostFound.filter(item => item.type === currentLfFilter);

  grid.innerHTML = filtered.map(item => `
    <div class="lf-card">
      <div class="inv-header">
        <span class="status-badge ${item.type === 'Hilang' ? 'lf-badge-hilang' : 'lf-badge-ditemukan'}">
          ${item.type}
        </span>
        <span class="inv-meta">${item.date}</span>
      </div>
      <div>
        <div class="inv-title">${item.item}</div>
        <p class="inv-meta">Lokasi: ${item.location}</p>
        <p class="inv-meta">Info: ${item.contact}</p>
      </div>
      <button class="btn-return" onclick="resolveLostFound('${item.id}')">Tandai Selesai / Diklaim</button>
    </div>
  `).join('');
}

function handleLostSubmit(e) {
  e.preventDefault();
  const type = document.getElementById('lfType').value;
  const item = document.getElementById('lfItem').value.trim();
  const location = document.getElementById('lfLocation').value.trim();
  const contact = document.getElementById('lfContact').value.trim();

  appState.lostFound.unshift({
    id: 'lf' + Date.now(),
    type,
    item,
    location,
    contact,
    date: 'Baru saja'
  });

  saveState();
  renderLostFound();
  e.target.reset();
  showToast('Laporan Lost & Found berhasil ditambahkan!');
}

function resolveLostFound(id) {
  appState.lostFound = appState.lostFound.filter(item => item.id !== id);
  saveState();
  renderLostFound();
  showToast('Laporan ditandai selesai dan diarsipkan.');
}

/* =========================================
   MODAL, TOAST & RESET
   ========================================= */
function openGithubModal() {
  document.getElementById('githubModal').classList.remove('hidden');
}

function closeGithubModal(e, force = false) {
  if (force || e.target.id === 'githubModal') {
    document.getElementById('githubModal').classList.add('hidden');
  }
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

function resetDemoData() {
  localStorage.removeItem(STORAGE_KEY);
  appState = loadState();
  renderPiket();
  renderInventory();
  renderAnnouncements();
  renderLostFound();
  showToast('Data simulasi berhasil dikembalikan ke pengaturan awal.');
}

/* =========================================
   BOOTSTRAP APP
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
  initDateAndDay();
  renderPiket();
  renderInventory();
  renderAnnouncements();
  renderLostFound();
  lucide.createIcons();
});
