// Initialize theme
if (
  localStorage.theme === "dark" ||
  (!("theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}

// Initialize AOS
if (typeof AOS !== "undefined") {
  AOS.init({ mirror: true });
}

// Navbar Fixed
window.onscroll = function () {
  const header = document.querySelector("header");
  const fixedNav = header.offsetTop;
  const toTop = document.querySelector("#to-top");

  if (window.pageYOffset > fixedNav) {
    header.classList.add("navbar-fixed");
    toTop.classList.remove("hidden");
    toTop.classList.add("flex");
  } else {
    header.classList.remove("navbar-fixed");
    toTop.classList.remove("flex");
    toTop.classList.add("hidden");
  }
};

// Hamburger
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");

hamburger.addEventListener("click", function () {
  hamburger.classList.toggle("hamburger-active");
  navMenu.classList.toggle("hidden");
});

// Klik di luar hamburger
window.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
    hamburger.classList.remove("hamburger-active");
    navMenu.classList.add("hidden");
  }
});

// Tutup menu mobile saat link navigasi diklik
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("hamburger-active");
    navMenu.classList.add("hidden");
  });
});

// Darkmode toggle
const darkToggle = document.querySelector("#dark-toggle");
const html = document.querySelector("html");

darkToggle.addEventListener("click", function () {
  if (darkToggle.checked) {
    html.classList.add("dark");
    localStorage.theme = "dark";
  } else {
    html.classList.remove("dark");
    localStorage.theme = "light";
  }
});

// pindahkan posisi toggle sesuai mode
if (
  localStorage.theme === "dark" ||
  (!("theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  darkToggle.checked = true;
} else {
  darkToggle.checked = false;
}

// Contact form submission (Notifikasi Email via Web3Forms)
// Dapatkan Access Key gratis di https://web3forms.com menggunakan email stikeppnijabarbem@gmail.com
const WEB3FORMS_ACCESS_KEY = "4da77ded-f492-476d-8b65-dff0f5f77085";
const form = document.forms["BEM Contact form"];
const btnKirim = document.querySelector(".btn-kirim");
const btnLoading = document.querySelector(".btn-loading");
const successAlert = document.querySelector("#success-alert");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (WEB3FORMS_ACCESS_KEY === "GANTI_DENGAN_ACCESS_KEY_ANDA") {
    alert(
      "Access Key Web3Forms belum diisi di script.js. Buka https://web3forms.com, masukkan email stikeppnijabarbem@gmail.com untuk dapat Access Key gratis, lalu tempel di script.js."
    );
    return;
  }

  btnLoading.classList.remove("hidden");
  btnKirim.classList.add("hidden");
  successAlert.classList.add("hidden");

  const formData = new FormData(form);
  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: "Pesan Baru dari Website BEM STIKep PPNI Jabar",
    from_name: "Website BEM STIKep PPNI Jabar",
    replyto: formData.get("email"),
    nama: formData.get("nama"),
    email: formData.get("email"),
    pesan: formData.get("pesan"),
  };

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.message || "Gagal mengirim pesan.");
    }

    successAlert.classList.remove("hidden");
    form.reset();
    console.log("Success!", result);
  } catch (error) {
    console.error("Error!", error.message);
    alert("Maaf, terjadi kesalahan saat mengirim pesan. Silakan coba lagi.");
  } finally {
    btnLoading.classList.add("hidden");
    btnKirim.classList.remove("hidden");
  }
});

// Article Modal
const iconPaths = {
  settings: '<path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>',
  layers: '<path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>',
  volume: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>',
  monitor: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
  check: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  palette: '<path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/>',
  film: '<path stroke-linecap="round" stroke-linejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"/>',
  scissors: '<path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"/>',
  export: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>',
  code: '<path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
  sparkles: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>',
  plus: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/>',
  studioMode: '<rect x="3" y="5" width="8" height="14" rx="1"/><rect x="13" y="5" width="8" height="14" rx="1"/>',
  split: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18M8 7l-4 5 4 5M16 7l4 5-4 5"/>',
  ratio: '<rect x="4" y="6" width="16" height="12" rx="2"/><path stroke-linecap="round" d="M8 10h2v4H8z"/>',
  textIcon: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 6h14M12 6v12M9 18h6"/>',
  sliders: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M8 4v6M4 17h16M15 14v6"/>',
  upload: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 14V4m0 0l-4 4m4-4l4 4"/>',
  broadcast: '<path stroke-linecap="round" stroke-linejoin="round" d="M8.5 16.5a5 5 0 010-9m7 0a5 5 0 010 9M5.5 19.5a9 9 0 010-15m13 0a9 9 0 010 15M12 12h.01"/>',
};

function iconSvg(name) {
  return `<svg class="article-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">${iconPaths[name] || ""}</svg>`;
}

function uiBtn(name, label) {
  return `<span class="ui-badge"><svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">${iconPaths[name] || ""}</svg>${label}</span>`;
}

const articles = {
  operator: {
    title: "Jadi Operator: Panduan Mudah vMix & OBS dari Awal Sampai Siap Acara",
    body: `
      <p>Operator bertugas mengatur apa yang tampil di layar proyektor/TV dan suara yang keluar selama acara. Kamu tidak perlu jago IT untuk memulainya. Ikuti langkah mudah menggunakan <strong>vMix</strong> atau <strong>OBS Studio</strong> berikut dari awal buka aplikasi sampai siap acara:</p>
      <p class="article-step-title">${iconSvg("settings")} 1. Buka Aplikasi &amp; Atur Ukuran Layar</p>
      <ul>
        <li><strong>Di OBS Studio:</strong> Buka OBS &rarr; klik menu <em>Profile &rarr; New</em> (ketik nama acara) dan <em>Scene Collection &rarr; New</em>. Klik tombol ${uiBtn("settings", "Settings")} di pojok kanan bawah &rarr; pilih <em>Video</em>, lalu pilih ukuran layar standar <code>1920x1080</code> agar gambar tidak pecah di proyektor.</li>
        <li><strong>Di vMix:</strong> Buka vMix &rarr; saat muncul pilihan awal, pilih <code>HD 1080 30p</code> lalu klik <em>OK</em>. Langsung klik ikon ${uiBtn("export", "Save As")} di kiri atas untuk menyimpan proyek agar aman kalau laptop tiba-tiba mati.</li>
      </ul>
      <p class="article-step-title">${iconSvg("layers")} 2. Masukkan Bahan Acara Sesuai Susunan (Rundown)</p>
      <ul>
        <li>Siapkan daftar tampilan secara berurutan: <em>1. Gambar Pembuka</em>, <em>2. Video Lagu Indonesia Raya</em>, <em>3. Kamera Panggung</em>, <em>4. Slide Presentasi (PPT)</em>, dan <em>5. Penutup</em>.</li>
        <li>Klik ikon ${uiBtn("plus", "Add Source (+)")} di OBS atau ${uiBtn("plus", "Add Input")} di kiri bawah vMix untuk memasukkan bahan: pilih <em>Media/Video</em> untuk video &amp; lagu, <em>Window Capture</em> untuk menampilkan PPT, dan <em>Camera</em> untuk kamera.</li>
        <li>Di vMix, kamu bisa membuat tulisan nama pembicara lewat tombol ${uiBtn("textIcon", "Title")} lalu menekan angka <code>1–4</code> di bawahnya agar namanya muncul di bagian bawah layar.</li>
      </ul>
      <p class="article-step-title">${iconSvg("volume")} 3. Cek Suara Supaya Jelas &amp; Tidak Berdengung</p>
      <ul>
        <li>Lihat panel ${uiBtn("volume", "Audio Mixer")} di OBS atau bar suara di kanan kotak vMix. Pastikan garis warna hijaunya bergerak saat musik/video diputar, tapi jangan sampai penuh merah (suara pecah).</li>
        <li>Klik ikon ${uiBtn("settings", "Gear")} di sebelah mixer OBS atau ikon headphone di vMix jika ingin mendengar suara lewat headset lebih dulu. Matikan suara (klik ikon speaker) pada bahan yang belum waktunya diputar agar suara tidak bocor.</li>
      </ul>
      <p class="article-step-title">${iconSvg("monitor")} 4. Sambungkan ke Proyektor &amp; Zoom Meeting</p>
      <ul>
        <li><strong>Ke Proyektor:</strong> Colokkan kabel HDMI ke proyektor, tekan tombol keyboard <strong>Windows + P</strong> lalu pilih <strong>Extend</strong>. Di OBS aktifkan ${uiBtn("studioMode", "Studio Mode")} lalu klik kanan layar kanan &rarr; <em>Fullscreen Projector</em>. Di vMix klik ${uiBtn("monitor", "Fullscreen")} lalu pakai tombol <strong>Cut</strong> / <strong>Fade</strong>.</li>
        <li><strong>Menampilkan Pemateri dari Zoom:</strong> Buka Zoom &rarr; masuk ke room, lalu di OBS klik ${uiBtn("plus", "Add Source (+)")} &rarr; pilih <em>Window Capture</em> dan arahkan ke jendela Zoom (di vMix klik ${uiBtn("plus", "Add Input")} &rarr; <em>Desktop Capture</em>).</li>
        <li><strong>Mengirim Tampilan OBS/vMix ke Zoom:</strong> Klik tombol ${uiBtn("monitor", "Start Virtual Camera")} di OBS (atau tombol <em>External</em> di vMix). Lalu di aplikasi Zoom, klik panah kecil di sebelah ikon kamera <em>Start Video</em> &rarr; pilih <strong>OBS Virtual Camera</strong> / <strong>vMix Video</strong>.</li>
      </ul>
      <p class="article-step-title">${iconSvg("broadcast")} 5. Cara Live Streaming ke YouTube</p>
      <ul>
        <li><strong>Di YouTube Studio:</strong> Buka YouTube di browser &rarr; klik ikon kamera ${uiBtn("plus", "Buat &rarr; Live Streaming")} di pojok kanan atas. Beri judul acara, pilih privasi (<em>Publik</em> atau <em>Tidak Publik</em> untuk tes), lalu salin kode <strong>Stream Key</strong> (Kunci Siaran).</li>
        <li><strong>Di OBS Studio:</strong> Klik ${uiBtn("settings", "Settings")} &rarr; pilih menu <em>Stream</em> &rarr; pada <em>Service</em> pilih <strong>YouTube - RTMPS</strong> &rarr; tempel (Paste) <strong>Stream Key</strong> tadi &rarr; klik <em>OK</em>. Saat siap tayang, tekan tombol ${uiBtn("broadcast", "Start Streaming")}.</li>
        <li><strong>Di vMix:</strong> Klik ikon gear di sebelah tombol ${uiBtn("broadcast", "Stream")} di bagian bawah &rarr; pilih <em>YouTube</em> &rarr; tempel <strong>Stream Key</strong> &rarr; klik <em>Save</em>, lalu tekan tombol ${uiBtn("broadcast", "Stream")} sampai menyala merah.</li>
        <li>Cek kembali halaman YouTube Studio: jika preview video sudah muncul dan status tertulis <em>Koneksi Baik</em>, artinya siaran langsung sudah berjalan.</li>
      </ul>
      <p class="article-step-title">${iconSvg("check")} 6. Latihan (Gladi Bersih) Sebelum Acara</p>
      <ul>
        <li>Coba jalankan dari awal sampai akhir bersama MC untuk memastikan urutan sudah pas.</li>
        <li>Colokkan charger laptop, matikan notifikasi WhatsApp/Windows agar tidak muncul di proyektor, dan simpan salinan materi di flashdisk untuk berjaga-jaga.</li>
      </ul>
    `,
  },
  pdd: {
    title: "Jadi PDD: Panduan Mudah Canva & CapCut dari Awal Sampai Siap Acara",
    body: `
      <p>Divisi PDD bertugas membuat poster pengumuman, hiasan acara, serta foto dan video kenang-kenangan. Dengan <strong>Canva</strong> dan <strong>CapCut</strong>, pemula pun bisa menghasilkan karya yang rapi. Ini langkah-langkahnya dari awal buka aplikasi sampai siap dipakai:</p>
      <p class="article-step-title">${iconSvg("palette")} A. Bikin Poster &amp; Spanduk di Canva</p>
      <ul>
        <li><strong>1. Buka Canva &amp; Pilih Ukuran Kertas:</strong> Buka Canva, lalu klik ${uiBtn("plus", "Buat Desain")} &rarr; ${uiBtn("ratio", "Ukuran Khusus")}. Pakai ukuran <code>1080x1350 px</code> untuk postingan Instagram, <code>1080x1920 px</code> untuk IG Story, atau satuan <code>cm/m</code> jika mau cetak spanduk.</li>
        <li><strong>2. Masukkan Logo, Gambar &amp; Tulisan:</strong> Di menu sebelah kiri, klik ${uiBtn("upload", "Unggahan (Uploads)")} untuk memasukkan logo kampus/acara, ${uiBtn("sparkles", "Elemen (Elements)")} untuk hiasan kotak/ikon, dan ${uiBtn("textIcon", "Teks (T)")} untuk menulis nama acara, tanggal, tempat, dan kontak panitia.</li>
        <li><strong>3. Rapikan Tampilan:</strong> Pilih 2–3 warna yang senada saja agar poster nyaman dibaca. Gunakan menu <em>Posisi</em> di atas untuk menaruh tulisan di tengah atau di depan gambar.</li>
        <li><strong>4. Simpan Hasil Desain:</strong> Klik tombol ${uiBtn("export", "Bagikan &rarr; Unduh")} di pojok kanan atas. Pilih format <code>PNG</code> untuk dikirim ke media sosial, atau pilih <code>PDF Cetak</code> jika file mau dibawa ke percetakan agar hasilnya tidak buram.</li>
      </ul>
      <p class="article-step-title">${iconSvg("film")} B. Edit Video Dokumentasi di CapCut</p>
      <ul>
        <li><strong>1. Buka CapCut &amp; Masukkan Video:</strong> Buka CapCut di HP atau laptop &rarr; tekan ${uiBtn("plus", "New Project / Proyek Baru")}, pilih video dan foto acara yang sudah direkam, lalu tekan <em>Add</em>.</li>
        <li><strong>2. Sesuaikan Bentuk Layar:</strong> Tekan menu ${uiBtn("ratio", "Aspect Ratio / Rasio")} di bagian bawah: pilih <code>9:16</code> (berdiri/tegak) untuk Reels/TikTok, atau <code>16:9</code> (mendatar) untuk layar proyektor/YouTube.</li>
        <li><strong>3. Potong Bagian yang Tidak Perlu:</strong> Geser garis putih ke bagian video yang goyang atau terlalu lama, tekan ikon ${uiBtn("split", "Split / Bagi")}, lalu hapus potongan yang tidak terpakai dengan ikon tempat sampah.</li>
        <li><strong>4. Tambah Musik, Efek Pindah &amp; Tulisan:</strong> Tekan ikon ${uiBtn("volume", "Audio")} untuk memberi lagu latar, tekan kotak putih di antara dua video untuk efek perpindahan halus, dan ikon ${uiBtn("textIcon", "Text (T)")} untuk menulis judul acara.</li>
        <li><strong>5. Terangkan Video &amp; Simpan:</strong> Jika video agak gelap, masuk ke menu ${uiBtn("sliders", "Adjust / Sesuaikan")} untuk menaikkan cahaya. Terakhir, tekan ikon ${uiBtn("upload", "Export (Panah Atas)")} di pojok kanan atas dan pilih kualitas <code>1080p</code> agar video jernih saat ditonton.</li>
      </ul>
      <p>${iconSvg("check")} Dengan langkah di atas, seluruh poster, spanduk, dan video dokumentasi acara bisa selesai tepat waktu dan terlihat rapi.</p>
    `,
  },
  antigravity: {
    title: "Cara Membuat Web dari Awal: Kode Editor, Database, sampai Hosting Gratis",
    body: `
      <p>Membuat website sekarang tidak lagi sesulit dulu. Bahkan untuk pemula yang belum paham pemrograman, kamu bisa mengikuti alur dari awal membuka kode editor, menyiapkan tempat simpan data (database), sampai mengonlinekannya lewat hosting gratis.</p>
      <p class="article-step-title">${iconSvg("code")} 1. Buka Kode Editor &amp; Gunakan Bantuan AI</p>
      <ul>
        <li>${uiBtn("code", "Antigravity / Cursor / VS Code")} <strong>Pilih Editor:</strong> Buka salah satu aplikasi editor kode gratis (seperti <strong>Antigravity</strong>, <strong>Cursor</strong>, atau <strong>VS Code</strong>). Buat 1 folder baru di komputer, lalu buka folder tersebut lewat menu <em>File &rarr; Open Folder</em>.</li>
        <li>${uiBtn("sparkles", "ChatGPT / Gemini / Claude")} <strong>Minta AI Membuatkan Kode:</strong> Ketik perintah dengan bahasa sehari-hari—misalnya buatkan halaman Beranda, Profil, Artikel, dan Kontak. Minta AI memisahkan file menjadi <code>index.html</code> (isi halaman), <code>style.css</code> (warna &amp; desain), dan <code>script.js</code> (tombol &amp; interaksi).</li>
        <li>${uiBtn("monitor", "Cek di Browser")} <strong>Lihat Hasilnya:</strong> Klik dua kali file <code>index.html</code> (atau klik tombol <em>Go Live</em> di VS Code) untuk melihat tampilan website langsung di Chrome/Edge.</li>
      </ul>
      <p class="article-step-title">${iconSvg("layers")} 2. Menyiapkan Database Gratis (Tempat Simpan Data)</p>
      <ul>
        <li>Jika website punya form pendaftaran, kontak, atau daftar anggota, kamu butuh tempat menyimpan data agar tidak hilang. Untuk pemula, pilih layanan yang gratis dan mudah:</li>
        <li>${uiBtn("settings", "Google Sheets + Apps Script")} <strong>Paling Mudah:</strong> Buat tabel di Google Sheets (misal kolom <em>Nama, Email, Pesan</em>) lalu buat link penerima data lewat menu <em>Extensions &rarr; Apps Script</em>. Data yang diisi pengunjung langsung masuk otomatis ke spreadsheet.</li>
        <li>${uiBtn("layers", "Supabase / Firebase")} <strong>Database Modern Gratis:</strong> Cocok jika website butuh fitur login akun atau menyimpan banyak data/foto. Cukup daftar akun gratis, buat proyek baru, lalu minta AI menyambungkan kodenya.</li>
      </ul>
      <p class="article-step-title">${iconSvg("upload")} 3. Upload ke Hosting Gratis (Supaya Bisa Dibuka Online)</p>
      <ul>
        <li>Agar website bisa dibuka orang lain lewat link internet (tidak hanya di laptop sendiri), unggah folder websitemu ke layanan hosting gratis berikut:</li>
        <li>${uiBtn("upload", "Netlify (Drag &amp; Drop)")} <strong>Cara Paling Cepat:</strong> Buka <em>app.netlify.com/drop</em>, daftar gratis, lalu seret (<em>drag &amp; drop</em>) folder websitemu ke halaman tersebut. Dalam hitungan detik website langsung online!</li>
        <li>${uiBtn("broadcast", "GitHub Pages / Vercel")} <strong>Alternatif Populer:</strong> Buat akun gratis di <strong>GitHub</strong>, unggah file website ke dalam satu <em>Repository</em>, lalu aktifkan <em>Pages</em> di menu Settings—atau hubungkan langsung ke <strong>Vercel</strong> untuk mendapatkan link gratis (misal <code>namaweb.vercel.app</code>).</li>
      </ul>
      <p class="article-step-title">${iconSvg("sparkles")} 4. Tips &amp; Trik Menulis Prompt (Perintah AI) agar Hasilnya Bagus</p>
      <ul>
        <li>${iconSvg("palette")} <strong>Sebutkan Menu &amp; Warna dengan Jelas:</strong> Jangan hanya tulis <em>"buatkan web"</em>. Contoh yang bagus: <em>"Buatkan website BEM warna dasar krem, mode gelap abu-abu, tombol oren, dengan menu Beranda, Tentang Kami, Kegiatan, Artikel, dan Kontak."</em></li>
        <li>${iconSvg("layers")} <strong>Minta Bertahap (Satu per Satu):</strong> Buat kerangka websitenya dulu, setelah tampilannya oke baru minta tambah fitur—misalnya: <em>"Tambahkan popup saat artikel diklik"</em> atau <em>"Tambahkan ikon-ikon tombol aplikasinya"</em>.</li>
        <li>${iconSvg("settings")} <strong>Sebutkan Target Pembaca &amp; Gaya Bahasa:</strong> Jika websitenya untuk pemula, tambahkan kalimat <em>"gunakan bahasa untuk orang awam IT"</em> agar tulisan di website mudah dipahami siapa saja.</li>
        <li>${iconSvg("check")} <strong>Selalu Minta Cek Ulang:</strong> Setelah beberapa kali ubah desain, akhiri dengan prompt seperti <em>"cek apakah ada bug atau tidak"</em> atau <em>"pisahkan jadi HTML, CSS, dan JS"</em> supaya kode tetap rapi dan tidak ada tombol yang macet.</li>
      </ul>
      <p>${iconSvg("check")} Dengan urutan <strong>Kode Editor + AI &rarr; Database Gratis &rarr; Hosting Gratis</strong> serta prompt yang jelas, siapa pun bisa punya website organisasi yang aktif di internet tanpa biaya sewa server.</p>
    `,
  },
};

const articleModal = document.querySelector("#article-modal");
const articleModalTitle = document.querySelector("#article-modal-title");
const articleModalBody = document.querySelector("#article-modal-body");
const articleModalClose = document.querySelector("#article-modal-close");

document.querySelectorAll(".article-open").forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    const key = trigger.getAttribute("data-article");
    const article = articles[key];
    if (!article) return;

    articleModalTitle.textContent = article.title;
    articleModalBody.innerHTML = article.body;
    articleModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });
});

function closeArticleModal() {
  articleModal.classList.add("hidden");
  document.body.style.overflow = "";
}

articleModalClose.addEventListener("click", closeArticleModal);
articleModal.addEventListener("click", (e) => {
  if (e.target === articleModal) {
    closeArticleModal();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !articleModal.classList.contains("hidden")) {
    closeArticleModal();
  }
});
