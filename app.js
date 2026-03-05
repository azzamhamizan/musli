/**
 * Muslim Daily - Main Application
 * Islamic Daily Toolkit PWA
 */

'use strict';

// ============================================================
// DATA STORE
// ============================================================
const DATA = {
  hadiths: [
    { id: 1, arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ", text: "Sesungguhnya setiap amalan tergantung pada niatnya. Dan setiap orang akan mendapatkan apa yang ia niatkan.", source: "HR. Bukhari & Muslim" },
    { id: 2, arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ", text: "Muslim yang baik adalah yang orang-orang muslim lainnya selamat dari gangguan lisan dan tangannya.", source: "HR. Bukhari" },
    { id: 3, arabic: "الدِّينُ النَّصِيحَةُ", text: "Agama itu adalah nasihat.", source: "HR. Muslim" },
    { id: 4, arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ", text: "Sebaik-baik kalian adalah orang yang belajar Al-Quran dan mengajarkannya.", source: "HR. Bukhari" },
    { id: 5, arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ", text: "Barangsiapa yang beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam.", source: "HR. Bukhari & Muslim" },
    { id: 6, arabic: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ", text: "Tidaklah beriman seseorang di antara kalian sampai ia mencintai saudaranya seperti ia mencintai dirinya sendiri.", source: "HR. Bukhari & Muslim" },
    { id: 7, arabic: "الطَّهُورُ شَطْرُ الْإِيمَانِ", text: "Bersuci adalah separuh dari keimanan.", source: "HR. Muslim" },
    { id: 8, arabic: "أَفْضَلُ الصِّيَامِ بَعْدَ رَمَضَانَ شَهْرُ اللَّهِ الْمُحَرَّمُ", text: "Puasa yang paling utama setelah Ramadan adalah puasa di bulan Allah, yaitu Muharram.", source: "HR. Muslim" },
    { id: 9, arabic: "مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ", text: "Barangsiapa melapangkan satu kesusahan seorang mukmin di dunia, Allah akan melapangkan darinya satu kesusahan di hari kiamat.", source: "HR. Muslim" },
    { id: 10, arabic: "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا", text: "Bertakwalah kepada Allah di mana pun kamu berada, ikutilah keburukan dengan kebaikan niscaya kebaikan itu akan menghapusnya.", source: "HR. Tirmidzi" },
    { id: 11, arabic: "الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ", text: "Mukmin yang kuat lebih baik dan lebih dicintai Allah daripada mukmin yang lemah.", source: "HR. Muslim" },
    { id: 12, arabic: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ", text: "Barangsiapa menempuh jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan menuju surga.", source: "HR. Muslim" },
    { id: 13, arabic: "إِنَّ الْحَلَالَ بَيِّنٌ وَإِنَّ الْحَرَامَ بَيِّنٌ", text: "Sesungguhnya yang halal itu jelas dan yang haram pun jelas.", source: "HR. Bukhari & Muslim" },
    { id: 14, arabic: "كُلُّ مَعْرُوفٍ صَدَقَةٌ", text: "Setiap kebaikan adalah sedekah.", source: "HR. Bukhari" },
    { id: 15, arabic: "ارْحَمُوا مَنْ فِي الْأَرْضِ يَرْحَمُكُمْ مَنْ فِي السَّمَاءِ", text: "Sayangilah mereka yang ada di bumi, niscaya Dia yang ada di langit akan menyayangi kalian.", source: "HR. Abu Dawud & Tirmidzi" },
    { id: 16, arabic: "الصَّلَاةُ عِمَادُ الدِّينِ", text: "Sholat adalah tiang agama.", source: "HR. Baihaqi" },
    { id: 17, arabic: "أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ", text: "Amalan yang paling dicintai Allah adalah yang paling rutin (kontinu) dilakukan meskipun sedikit.", source: "HR. Bukhari & Muslim" },
    { id: 18, arabic: "مَنْ لَا يَشْكُرُ النَّاسَ لَا يَشْكُرُ اللَّهَ", text: "Barangsiapa yang tidak bersyukur kepada manusia, ia tidak bersyukur kepada Allah.", source: "HR. Abu Dawud & Tirmidzi" },
    { id: 19, arabic: "الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ", text: "Ucapan yang baik adalah sedekah.", source: "HR. Bukhari & Muslim" },
    { id: 20, arabic: "إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الْأَمْرِ كُلِّهِ", text: "Sesungguhnya Allah itu Maha Lembut, Dia mencintai kelembutan dalam segala urusan.", source: "HR. Bukhari & Muslim" },
    { id: 21, arabic: "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ", text: "Barangsiapa berpuasa Ramadan dengan penuh keimanan dan mengharap pahala, dosanya yang telah lalu akan diampuni.", source: "HR. Bukhari & Muslim" },
    { id: 22, arabic: "الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى", text: "Tangan di atas lebih baik daripada tangan di bawah (memberi lebih baik daripada meminta).", source: "HR. Bukhari & Muslim" },
    { id: 23, arabic: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ", text: "Orang kuat bukanlah orang yang pandai bergulat, tetapi orang yang dapat menahan dirinya ketika marah.", source: "HR. Bukhari & Muslim" },
    { id: 24, arabic: "مَنْ حَسُنَ إِسْلَامُهُ حَسُنَ عَمَلُهُ", text: "Barangsiapa yang baik keislamannya, maka baik pula amalannya.", source: "HR. Malik" },
    { id: 25, arabic: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ صَدَقَةٌ", text: "Senyummu kepada saudaramu adalah sedekah.", source: "HR. Tirmidzi" },
    { id: 26, arabic: "أَكْثِرُوا ذِكْرَ هَاذِمِ اللَّذَّاتِ", text: "Perbanyaklah mengingat penghancur kelezatan, yaitu kematian.", source: "HR. Tirmidzi" },
    { id: 27, arabic: "النَّدَمُ تَوْبَةٌ", text: "Penyesalan adalah taubat.", source: "HR. Ibnu Majah" },
    { id: 28, arabic: "مَنْ أَحَبَّ لِقَاءَ اللَّهِ أَحَبَّ اللَّهُ لِقَاءَهُ", text: "Barangsiapa yang rindu bertemu Allah, Allah pun rindu bertemu dengannya.", source: "HR. Bukhari" },
    { id: 29, arabic: "خَيْرُ الناس أنفعهم للناس", text: "Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lainnya.", source: "HR. Ahmad" },
    { id: 30, arabic: "أَعِنِّي عَلَى نَفْسِكَ بِكَثْرَةِ السُّجُودِ", text: "Bantulah aku (Allah) untuk (mendekatkan) dirimu dengan memperbanyak sujud.", source: "HR. Muslim" }
  ],

  dzikir: {
    pagi: [
      { id: "p1", name: "Ayat Kursi", arabic: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ", translation: "Allah, tidak ada Tuhan (yang berhak disembah) melainkan Dia Yang Hidup kekal lagi terus menerus mengurus (makhluk-Nya)...", count: 1 },
      { id: "p2", name: "Istighfar Pagi", arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ", translation: "Aku memohon ampun kepada Allah Yang Maha Agung, yang tidak ada Tuhan selain Dia, Yang Maha Hidup dan Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya.", count: 3 },
      { id: "p3", name: "Doa Pagi", arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ", translation: "Ya Allah, dengan rahmat-Mu kami memasuki waktu pagi, dan dengan rahmat-Mu kami memasuki waktu sore, dengan rahmat-Mu kami hidup dan mati, dan kepada-Mu kami kembali.", count: 1 },
      { id: "p4", name: "Sayyidul Istighfar", arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ", translation: "Ya Allah, Engkau adalah Tuhanku, tidak ada Tuhan yang berhak disembah selain Engkau. Engkau telah menciptakanku dan aku adalah hamba-Mu.", count: 1 },
      { id: "p5", name: "Sholawat Pagi", arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ", translation: "Ya Allah, limpahkanlah rahmat atas Muhammad dan atas keluarga Muhammad.", count: 10 },
      { id: "p6", name: "Tasbih, Tahmid, Takbir", arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", translation: "Maha Suci Allah dan segala puji bagi-Nya.", count: 100 },
      { id: "p7", name: "Doa Perlindungan", arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", translation: "Dengan nama Allah yang bersama nama-Nya tidak ada yang dapat memberi mudharat di bumi maupun di langit, dan Dia Maha Mendengar lagi Maha Mengetahui.", count: 3 }
    ],
    petang: [
      { id: "e1", name: "Doa Petang", arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ", translation: "Ya Allah, dengan rahmat-Mu kami memasuki waktu sore, dan dengan rahmat-Mu kami memasuki waktu pagi, dengan rahmat-Mu kami hidup dan mati, dan kepada-Mu kami kembali.", count: 1 },
      { id: "e2", name: "Istighfar Petang", arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", translation: "Aku memohon ampunan Allah dan bertaubat kepada-Nya.", count: 100 },
      { id: "e3", name: "Doa Perlindungan Malam", arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", translation: "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan apa yang Dia ciptakan.", count: 3 },
      { id: "e4", name: "Sholawat Petang", arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ", translation: "Ya Allah, curahkanlah shalawat, salam dan berkah atas Nabi kami Muhammad.", count: 10 },
      { id: "e5", name: "Subhanallah wa Bihamdih", arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ", translation: "Maha Suci Allah dan segala puji bagi-Nya sebanyak bilangan makhluk-Nya.", count: 3 },
      { id: "e6", name: "Al-Ikhlas, Falaq, Nas", arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ", translation: "Katakanlah (Muhammad), Dialah Allah Yang Maha Esa, Allah tempat meminta segala sesuatu...", count: 3 },
      { id: "e7", name: "Doa Sebelum Tidur", arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", translation: "Dengan nama-Mu ya Allah, aku mati dan aku hidup.", count: 1 }
    ]
  },

  islamicEvents: [
    { name: "Tahun Baru Islam (1 Muharram)", icon: "🌙", date: "2025-07-27", hijri: "1 Muharram 1447 H" },
    { name: "Maulid Nabi Muhammad SAW", icon: "🌹", date: "2025-09-05", hijri: "12 Rabiul Awal 1447 H" },
    { name: "Isra Mi'raj", icon: "✨", date: "2026-01-28", hijri: "27 Rajab 1447 H" },
    { name: "Nisfu Sya'ban", icon: "⭐", date: "2026-03-04", hijri: "15 Sya'ban 1447 H" },
    { name: "Ramadan 1447 H", icon: "🌙", date: "2026-03-19", hijri: "1 Ramadan 1447 H" },
    { name: "Lailatul Qadar", icon: "💫", date: "2026-04-14", hijri: "27 Ramadan 1447 H" },
    { name: "Idul Fitri 1447 H", icon: "🎊", date: "2026-04-18", hijri: "1 Syawal 1447 H" },
    { name: "Puasa Dzulhijjah", icon: "📿", date: "2026-06-18", hijri: "1 Dzulhijjah 1447 H" },
    { name: "Hari Arafah", icon: "🕌", date: "2026-06-27", hijri: "9 Dzulhijjah 1447 H" },
    { name: "Idul Adha 1447 H", icon: "🐑", date: "2026-06-28", hijri: "10 Dzulhijjah 1447 H" }
  ],

  tasbihDzikir: {
    subhanallah: { arabic: "سُبْحَانَ اللّهِ", translation: "Maha Suci Allah", max: 33 },
    alhamdulillah: { arabic: "اَلْحَمْدُ لِلّهِ", translation: "Segala Puji Bagi Allah", max: 33 },
    allahuakbar: { arabic: "اَللّهُ أَكْبَرُ", translation: "Allah Maha Besar", max: 34 },
    custom: { arabic: "لَا إِلَهَ إِلَّا اللَّهُ", translation: "Tidak ada Tuhan selain Allah", max: 100 }
  }
};

// ============================================================
// STATE MANAGEMENT
// ============================================================
const state = {
  currentPage: 'home',
  theme: localStorage.getItem('md-theme') || 'dark',
  prayerTimes: null,
  prayerLocation: null,
  nextPrayer: null,
  countdownInterval: null,
  currentHadisIndex: 0,
  tasbih: {
    type: 'subhanallah',
    count: parseInt(localStorage.getItem('md-tasbih-count') || '0'),
    rounds: parseInt(localStorage.getItem('md-tasbih-rounds') || '0'),
    total: parseInt(localStorage.getItem('md-tasbih-total') || '0')
  },
  dzikirTab: 'pagi',
  compassHeading: 0,
  qiblaAngle: 0,
  deferredInstall: null
};

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
function $(id) { return document.getElementById(id); }

function showToast(msg, duration = 2500) {
  const toast = $('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

function formatTime(date) {
  return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false });
}

function formatCountdown(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getDayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now - start;
  return Math.floor(diff / 86400000);
}

function vibrate(pattern = [30]) {
  if (navigator.vibrate) navigator.vibrate(pattern);
}

// ============================================================
// THEME
// ============================================================
function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  $('dark-mode-toggle').querySelector('span').textContent = state.theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('md-theme', state.theme);
  initTheme();
}

// ============================================================
// NAVIGATION
// ============================================================
function navigateTo(pageId) {
  if (state.currentPage === pageId) return;

  // Hide current
  const current = document.querySelector('.page.active');
  if (current) current.classList.remove('active');

  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === pageId);
  });

  // Show new page
  const target = $(`page-${pageId}`);
  if (target) {
    target.classList.add('active');
    state.currentPage = pageId;
  }

  // Page-specific init
  if (pageId === 'sholat' && !state.prayerTimes) fetchPrayerTimes();
  if (pageId === 'kiblat') initKiblat();
  if (pageId === 'dzikir') renderDzikir();
  if (pageId === 'kalender') renderKalender();
  if (pageId === 'hadis') renderHadis();
}

// ============================================================
// HOME PAGE
// ============================================================
function initHome() {
  updateHomeDate();
  renderHomeHadis();
  renderHomeEvents();
  updateNextPrayerHome();
}

function updateHomeDate() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  $('home-date').textContent = now.toLocaleDateString('id-ID', options);
}

function renderHomeHadis() {
  const idx = getDayOfYear() % DATA.hadiths.length;
  state.currentHadisIndex = idx;
  const hadis = DATA.hadiths[idx];
  $('home-hadis-text').textContent = hadis.text;
  $('home-hadis-source').textContent = hadis.source;
}

function renderHomeEvents() {
  const container = $('home-events-list');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = DATA.islamicEvents
    .map(e => ({ ...e, dateObj: new Date(e.date) }))
    .sort((a, b) => a.dateObj - b.dateObj)
    .filter(e => e.dateObj >= today)
    .slice(0, 3);

  container.innerHTML = upcoming.map(e => {
    const diffDays = Math.ceil((e.dateObj - today) / 86400000);
    const badge = diffDays === 0 ? 'Hari Ini' : `${diffDays} hari lagi`;
    const cls = diffDays === 0 ? 'today' : 'upcoming';
    return `<div class="event-item ${cls}">
      <span class="event-icon">${e.icon}</span>
      <div class="event-info">
        <div class="event-name">${e.name}</div>
        <div class="event-date">${new Date(e.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
      </div>
      <span class="event-badge">${badge}</span>
    </div>`;
  }).join('');
}

function updateNextPrayerHome() {
  if (!state.nextPrayer) {
    $('next-prayer-name').textContent = 'Memuat...';
    $('next-prayer-time').textContent = '--:--';
    return;
  }
  $('next-prayer-name').textContent = state.nextPrayer.name;
  $('next-prayer-time').textContent = state.nextPrayer.time;
}

// ============================================================
// PRAYER TIMES
// ============================================================
const PRAYER_NAMES = {
  Fajr: { name: 'Subuh', arabic: 'الفَجْر', icon: '🌅' },
  Dhuhr: { name: 'Dzuhur', arabic: 'الظُّهْر', icon: '☀️' },
  Asr: { name: 'Ashar', arabic: 'العَصْر', icon: '🌤️' },
  Maghrib: { name: 'Maghrib', arabic: 'الْمَغْرِب', icon: '🌆' },
  Isha: { name: 'Isya', arabic: 'العِشَاء', icon: '🌙' }
};

async function fetchPrayerTimes() {
  // Show loading
  $('loading-sholat').classList.remove('hidden');
  $('error-sholat').classList.add('hidden');
  $('sholat-list').classList.add('hidden');
  $('sholat-countdown-section').classList.add('hidden');

  try {
    const position = await getLocation();
    const { latitude, longitude } = position.coords;

    // Reverse geocode (approximate)
    state.prayerLocation = `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`;

    // Fetch prayer times
    const now = new Date();
    const url = `https://api.aladhan.com/v1/timings/${Math.floor(now.getTime()/1000)}?latitude=${latitude}&longitude=${longitude}&method=11`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('API error');

    const data = await response.json();
    if (data.code !== 200) throw new Error('Invalid response');

    state.prayerTimes = data.data.timings;
    const hijri = data.data.date.hijri;

    // Update hijri date
    const hijriStr = `${hijri.day} ${hijri.month.en} ${hijri.year} H`;
    $('hijri-date').textContent = hijriStr;
    $('kal-hijri-date').textContent = `${hijri.day} ${hijri.month.ar}`;
    $('kal-hijri-month').textContent = `${hijri.month.en} ${hijri.year} H`;

    // Try to get city name
    try {
      const geoUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=id`;
      const geoRes = await fetch(geoUrl);
      const geoData = await geoRes.json();
      state.prayerLocation = geoData.city || geoData.locality || geoData.countryName || state.prayerLocation;
    } catch { /* use coordinates */ }

    $('sholat-location').textContent = `📍 ${state.prayerLocation}`;

    renderPrayerTimes();
    startCountdown();

    $('loading-sholat').classList.add('hidden');
    $('sholat-list').classList.remove('hidden');
    $('sholat-countdown-section').classList.remove('hidden');

  } catch (err) {
    $('loading-sholat').classList.add('hidden');
    $('error-sholat').classList.remove('hidden');

    if (err.code === 1) {
      $('error-sholat-msg').textContent = 'Akses lokasi ditolak. Mohon aktifkan GPS.';
    } else {
      $('error-sholat-msg').textContent = 'Gagal mengambil waktu sholat. Periksa koneksi internet.';
    }
  }
}

function getLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) reject(new Error('Geolocation not supported'));
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      timeout: 10000,
      maximumAge: 300000
    });
  });
}

function renderPrayerTimes() {
  if (!state.prayerTimes) return;
  const now = new Date();
  const prayerKeys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const prayers = prayerKeys.map(key => {
    const [h, m] = state.prayerTimes[key].split(':').map(Number);
    return { key, ...PRAYER_NAMES[key], minutes: h * 60 + m, time: `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}` };
  });

  // Find active and next
  let activeIdx = -1;
  let nextIdx = 0;

  for (let i = 0; i < prayers.length; i++) {
    if (nowMinutes >= prayers[i].minutes) {
      activeIdx = i;
    }
  }

  if (activeIdx === prayers.length - 1) {
    nextIdx = 0; // Next day's Fajr
  } else if (activeIdx === -1) {
    nextIdx = 0;
  } else {
    nextIdx = activeIdx + 1;
  }

  state.nextPrayer = { name: prayers[nextIdx].name, time: prayers[nextIdx].time, minutes: prayers[nextIdx].minutes };
  updateNextPrayerHome();
  $('sholat-next-name').textContent = prayers[nextIdx].name;

  const list = $('sholat-list');
  list.innerHTML = prayers.map((p, i) => {
    const isActive = i === activeIdx;
    const isNext = i === nextIdx && i !== activeIdx;
    const badge = isActive ? '<span class="sholat-badge badge-active">Waktu Ini</span>' :
                  isNext ? '<span class="sholat-badge badge-next">Berikutnya</span>' : '';
    return `<div class="sholat-item ${isActive ? 'active-prayer' : ''} ${isNext ? 'next-prayer' : ''}">
      <span class="sholat-icon">${p.icon}</span>
      <div class="sholat-info">
        <div class="sholat-name">${p.name} ${badge}</div>
        <div class="sholat-arabic">${p.arabic}</div>
      </div>
      <div class="sholat-time">${p.time}</div>
    </div>`;
  }).join('');
}

function startCountdown() {
  if (state.countdownInterval) clearInterval(state.countdownInterval);

  function update() {
    if (!state.nextPrayer) return;
    const now = new Date();
    const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const targetSec = state.nextPrayer.minutes * 60;

    let diff = targetSec - nowSec;
    if (diff < 0) diff += 86400; // Next day

    const cd = formatCountdown(diff);
    const cdEl = $('home-countdown');
    const cdEl2 = $('sholat-countdown');
    if (cdEl) cdEl.textContent = cd;
    if (cdEl2) cdEl2.textContent = cd;
  }

  update();
  state.countdownInterval = setInterval(update, 1000);
}

// ============================================================
// QIBLA COMPASS
// ============================================================
const KAABA = { lat: 21.4225, lng: 39.8262 };

function calcQiblaAngle(lat, lng) {
  const dLng = (KAABA.lng - lng) * Math.PI / 180;
  const lat1 = lat * Math.PI / 180;
  const lat2 = KAABA.lat * Math.PI / 180;
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  const angle = Math.atan2(y, x) * 180 / Math.PI;
  return (angle + 360) % 360;
}

function initKiblat() {
  if (state.qiblaAngle === 0) return;
}

async function startKiblat() {
  $('kiblat-permission').classList.add('hidden');
  $('kiblat-error').classList.add('hidden');

  try {
    const position = await getLocation();
    const { latitude, longitude } = position.coords;
    state.qiblaAngle = calcQiblaAngle(latitude, longitude);
    $('kiblat-degree').textContent = `${Math.round(state.qiblaAngle)}°`;
    $('kiblat-main').classList.remove('hidden');

    // Request device orientation
    if (typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        const perm = await DeviceOrientationEvent.requestPermission();
        if (perm === 'granted') {
          window.addEventListener('deviceorientationabsolute', handleOrientation, true);
          window.addEventListener('deviceorientation', handleOrientation, true);
        } else {
          showCompassFallback();
        }
      } catch {
        showCompassFallback();
      }
    } else if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientationabsolute', handleOrientation, true);
      window.addEventListener('deviceorientation', handleOrientation, true);
    } else {
      showCompassFallback();
    }

  } catch (err) {
    $('kiblat-main').classList.add('hidden');
    $('kiblat-error').classList.remove('hidden');
    if (err.code === 1) {
      $('kiblat-error-msg').textContent = 'Akses lokasi ditolak. Aktifkan GPS untuk menentukan arah kiblat.';
    } else {
      $('kiblat-error-msg').textContent = 'Gagal mendapatkan lokasi. Coba lagi.';
    }
  }
}

function handleOrientation(event) {
  let heading = 0;

  if (event.webkitCompassHeading !== undefined) {
    heading = event.webkitCompassHeading;
  } else if (event.alpha !== null) {
    heading = event.absolute ? 360 - event.alpha : 360 - event.alpha;
  }

  state.compassHeading = heading;
  $('compass-degree').textContent = `${Math.round(heading)}°`;

  // Rotate compass face (shows geographic north)
  const compassFace = $('compass-face');
  compassFace.style.transform = `rotate(${-heading}deg)`;

  // Qibla arrow relative to compass
  const relativeQibla = (state.qiblaAngle - heading + 360) % 360;
  const kiblatWrap = $('kiblat-arrow-wrap');
  kiblatWrap.style.transform = `rotate(${relativeQibla}deg)`;
  kiblatWrap.style.transformOrigin = '50% 50%';
}

function showCompassFallback() {
  $('kiblat-hint').textContent = `Sensor kompas tidak tersedia. Arah kiblat: ${Math.round(state.qiblaAngle)}° dari Utara. Gunakan kompas manual sebagai acuan.`;
  $('compass-degree').textContent = `${Math.round(state.compassHeading)}°`;
}

// ============================================================
// TASBIH
// ============================================================
const TASBIH_CIRCUMFERENCE = 2 * Math.PI * 88;

function initTasbih() {
  // Inject SVG gradient
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.style.position = 'absolute';
  svg.style.width = '0';
  svg.style.height = '0';
  svg.innerHTML = `<defs>
    <linearGradient id="tasbih-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1E7F4B"/>
      <stop offset="100%" style="stop-color:#C9A84C"/>
    </linearGradient>
  </defs>`;
  document.body.prepend(svg);

  updateTasbihDisplay();
  renderTasbihHistory();
}

function updateTasbihDisplay() {
  const { type, count, rounds, total } = state.tasbih;
  const dzikir = DATA.tasbihDzikir[type];
  const max = dzikir.max;

  $('tasbih-count').textContent = count;
  $('tasbih-target').textContent = `/ ${max}`;
  $('tasbih-arabic').textContent = dzikir.arabic;
  $('tasbih-translation').textContent = dzikir.translation;
  $('tasbih-rounds').textContent = rounds;
  $('tasbih-total').textContent = total;

  // Update progress circle
  const progress = count / max;
  const offset = TASBIH_CIRCUMFERENCE * (1 - progress);
  const circle = $('tasbih-progress-circle');
  if (circle) {
    circle.style.strokeDasharray = TASBIH_CIRCUMFERENCE;
    circle.style.strokeDashoffset = offset;
  }
}

function tasbihClick() {
  const max = DATA.tasbihDzikir[state.tasbih.type].max;
  state.tasbih.count++;
  state.tasbih.total++;

  if (state.tasbih.count >= max) {
    state.tasbih.rounds++;
    state.tasbih.count = 0;
    vibrate([80, 30, 80]);
    showToast(`Putaran ${state.tasbih.rounds} selesai! 🎉`);
  } else {
    vibrate([20]);
  }

  saveTasbih();
  updateTasbihDisplay();
}

function resetTasbih() {
  state.tasbih.count = 0;
  state.tasbih.rounds = 0;
  state.tasbih.total = 0;
  saveTasbih();
  updateTasbihDisplay();
  showToast('Tasbih direset');
}

function saveTasbihHistory() {
  const dzikir = DATA.tasbihDzikir[state.tasbih.type];
  const history = JSON.parse(localStorage.getItem('md-tasbih-history') || '[]');
  const entry = {
    name: dzikir.arabic.substring(0, 20),
    count: state.tasbih.total,
    time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    date: new Date().toLocaleDateString('id-ID')
  };
  history.unshift(entry);
  localStorage.setItem('md-tasbih-history', JSON.stringify(history.slice(0, 10)));
  renderTasbihHistory();
  showToast('Dzikir tersimpan ✓');
}

function renderTasbihHistory() {
  const history = JSON.parse(localStorage.getItem('md-tasbih-history') || '[]');
  const container = $('tasbih-history');
  if (!history.length) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = `<div class="history-title">Riwayat Dzikir</div>` +
    history.slice(0, 5).map(h => `
      <div class="history-item">
        <span class="history-name">${h.name}</span>
        <span class="history-count">${h.count}x</span>
        <span class="history-time">${h.time}</span>
      </div>
    `).join('');
}

function saveTasbih() {
  localStorage.setItem('md-tasbih-count', state.tasbih.count);
  localStorage.setItem('md-tasbih-rounds', state.tasbih.rounds);
  localStorage.setItem('md-tasbih-total', state.tasbih.total);
}

function switchDzikirType(type, maxEl) {
  state.tasbih.type = type;
  state.tasbih.count = 0;
  state.tasbih.rounds = 0;
  state.tasbih.total = 0;
  saveTasbih();
  updateTasbihDisplay();
}

// ============================================================
// DZIKIR HARIAN
// ============================================================
function renderDzikir() {
  const tab = state.dzikirTab;
  const items = DATA.dzikir[tab];
  const savedKey = `md-dzikir-${tab}`;
  const checked = JSON.parse(localStorage.getItem(savedKey) || '[]');

  const list = $('dzikir-list');
  list.innerHTML = items.map(item => {
    const isChecked = checked.includes(item.id);
    return `<div class="dzikir-item ${isChecked ? 'checked' : ''}" data-id="${item.id}" role="checkbox" aria-checked="${isChecked}">
      <div class="dzikir-header">
        <div class="dzikir-check">✓</div>
        <div class="dzikir-title-wrap">
          <span class="dzikir-name">${item.name}</span>
          <span class="dzikir-count-badge">${item.count}x</span>
        </div>
      </div>
      <div class="dzikir-arabic-text">${item.arabic}</div>
      <div class="dzikir-translation">${item.translation}</div>
    </div>`;
  }).join('');

  updateDzikirProgress();

  // Add click handlers
  list.querySelectorAll('.dzikir-item').forEach(el => {
    el.addEventListener('click', () => toggleDzikir(el.dataset.id));
  });
}

function toggleDzikir(id) {
  const savedKey = `md-dzikir-${state.dzikirTab}`;
  const checked = JSON.parse(localStorage.getItem(savedKey) || '[]');
  const idx = checked.indexOf(id);

  if (idx === -1) {
    checked.push(id);
    vibrate([20]);
  } else {
    checked.splice(idx, 1);
  }

  localStorage.setItem(savedKey, JSON.stringify(checked));
  renderDzikir();
}

function updateDzikirProgress() {
  const tab = state.dzikirTab;
  const total = DATA.dzikir[tab].length;
  const checked = JSON.parse(localStorage.getItem(`md-dzikir-${tab}`) || '[]');
  const done = checked.length;
  const pct = total > 0 ? (done / total * 100) : 0;

  $('dzikir-progress-fill').style.width = `${pct}%`;
  $('dzikir-progress-text').textContent = `${done}/${total}`;

  if (done === total && total > 0) {
    showToast(`Dzikir ${tab} selesai! MasyaAllah 🎉`);
  }
}

function resetAllDzikir() {
  localStorage.removeItem(`md-dzikir-${state.dzikirTab}`);
  renderDzikir();
  showToast('Dzikir direset');
}

// ============================================================
// KALENDER ISLAM
// ============================================================
function renderKalender() {
  const today = new Date();
  $('kal-masehi-date').textContent = today.toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  // Render events
  const container = $('kal-events-list');
  today.setHours(0, 0, 0, 0);

  container.innerHTML = DATA.islamicEvents.map(e => {
    const d = new Date(e.date);
    const isPast = d < today;
    const diffDays = Math.ceil((d - today) / 86400000);
    const countdown = diffDays === 0 ? 'Hari Ini' :
                      diffDays > 0 ? `${diffDays} hari lagi` : 'Sudah berlalu';

    return `<div class="kal-event-item ${isPast ? 'past' : 'upcoming'}">
      <span class="kal-event-icon">${e.icon}</span>
      <div class="kal-event-info">
        <div class="kal-event-name">${e.name}</div>
        <div class="kal-event-masehi">${d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
        <div class="kal-event-hijri">${e.hijri}</div>
      </div>
      ${!isPast ? `<span class="kal-countdown">${countdown}</span>` : ''}
    </div>`;
  }).join('');
}

// ============================================================
// HADIS HARIAN
// ============================================================
function renderHadis(idx) {
  if (idx === undefined) idx = state.currentHadisIndex;
  state.currentHadisIndex = Math.max(0, Math.min(idx, DATA.hadiths.length - 1));

  const hadis = DATA.hadiths[state.currentHadisIndex];
  $('hadis-num').textContent = `#${hadis.id}`;
  $('hadis-arabic').textContent = hadis.arabic;
  $('hadis-text').textContent = hadis.text;
  $('hadis-source-full').textContent = hadis.source;

  // Update bookmark state
  const bookmarks = JSON.parse(localStorage.getItem('md-hadis-bookmarks') || '[]');
  const isBookmarked = bookmarks.some(b => b.id === hadis.id);
  $('hadis-bookmark').classList.toggle('bookmarked', isBookmarked);
  $('hadis-bookmark').textContent = isBookmarked ? '⭐' : '🔖';

  renderHadisBookmarks();
}

function toggleHadisBookmark() {
  const hadis = DATA.hadiths[state.currentHadisIndex];
  const bookmarks = JSON.parse(localStorage.getItem('md-hadis-bookmarks') || '[]');
  const idx = bookmarks.findIndex(b => b.id === hadis.id);

  if (idx === -1) {
    bookmarks.push(hadis);
    showToast('Hadis disimpan ⭐');
  } else {
    bookmarks.splice(idx, 1);
    showToast('Bookmark dihapus');
  }

  localStorage.setItem('md-hadis-bookmarks', JSON.stringify(bookmarks));
  renderHadis(state.currentHadisIndex);
}

function renderHadisBookmarks() {
  const bookmarks = JSON.parse(localStorage.getItem('md-hadis-bookmarks') || '[]');
  const container = $('hadis-bookmarks-list');
  const section = $('hadis-bookmarks-section');

  if (!bookmarks.length) {
    section.style.display = 'none';
    return;
  }

  section.style.display = 'block';
  container.innerHTML = bookmarks.map(h => `
    <div class="hadis-bookmark-item" data-id="${h.id}" role="button">
      <div class="hbi-text">${h.text}</div>
      <div class="hbi-source">${h.source}</div>
    </div>
  `).join('');

  container.querySelectorAll('.hadis-bookmark-item').forEach(el => {
    el.addEventListener('click', () => {
      const idx = DATA.hadiths.findIndex(h => h.id === parseInt(el.dataset.id));
      if (idx !== -1) renderHadis(idx);
      el.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// ============================================================
// PWA - SERVICE WORKER & INSTALL
// ============================================================
function initPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js')
        .then(reg => console.log('SW registered:', reg.scope))
        .catch(err => console.log('SW error:', err));
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstall = e;
    $('install-btn').classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    $('install-btn').classList.add('hidden');
    showToast('Muslim Daily berhasil diinstall! 🎉');
  });
}

// ============================================================
// EVENT LISTENERS
// ============================================================
function initEventListeners() {
  // Dark mode
  $('dark-mode-toggle').addEventListener('click', toggleTheme);

  // Install button
  $('install-btn').addEventListener('click', async () => {
    if (state.deferredInstall) {
      state.deferredInstall.prompt();
      const { outcome } = await state.deferredInstall.userChoice;
      if (outcome === 'accepted') state.deferredInstall = null;
    }
  });

  // Bottom nav
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });

  // Quick nav home
  document.querySelectorAll('.quick-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });

  // Text btns
  document.querySelectorAll('.text-btn').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });

  // Sholat retry
  $('retry-sholat').addEventListener('click', fetchPrayerTimes);

  // Kiblat
  $('start-kiblat').addEventListener('click', startKiblat);
  $('retry-kiblat').addEventListener('click', startKiblat);

  // Tasbih chips
  document.querySelectorAll('.dzikir-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.dzikir-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      switchDzikirType(chip.dataset.dzikir);
    });
  });

  // Tasbih btn
  $('tasbih-btn').addEventListener('click', tasbihClick);
  $('tasbih-reset').addEventListener('click', resetTasbih);
  $('tasbih-save').addEventListener('click', saveTasbihHistory);

  // Dzikir tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.dzikirTab = btn.dataset.tab;
      renderDzikir();
    });
  });

  $('dzikir-reset-all').addEventListener('click', resetAllDzikir);

  // Hadis nav
  $('hadis-prev').addEventListener('click', () => {
    renderHadis(state.currentHadisIndex - 1);
  });

  $('hadis-next').addEventListener('click', () => {
    renderHadis(state.currentHadisIndex + 1);
  });

  $('hadis-bookmark').addEventListener('click', toggleHadisBookmark);

  // Handle hash navigation
  function handleHash() {
    const hash = window.location.hash.replace('#', '');
    if (hash && ['home','sholat','kiblat','tasbih','dzikir','kalender','hadis'].includes(hash)) {
      navigateTo(hash);
    }
  }

  window.addEventListener('hashchange', handleHash);
  handleHash();

  // Touch swipe
  let touchStartX = 0;
  const pages = document.querySelector('.pages-container');
  pages.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
}

// ============================================================
// INIT
// ============================================================
function init() {
  initTheme();
  initPWA();

  // Show splash then app
  setTimeout(() => {
    const splash = $('splash-screen');
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.style.display = 'none';
      $('app').classList.remove('hidden');
      initEventListeners();
      initHome();
      initTasbih();

      // Auto-fetch prayer times if on sholat page
      if (state.currentPage === 'sholat') fetchPrayerTimes();

      // Set daily hadis index
      const dayIdx = getDayOfYear() % DATA.hadiths.length;
      state.currentHadisIndex = dayIdx;

    }, 500);
  }, 1800);
}

document.addEventListener('DOMContentLoaded', init);
