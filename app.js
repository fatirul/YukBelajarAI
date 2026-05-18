// ===== CONFIG =====
// Untuk menggunakan Claude API sungguhan, isi API key di sini
// Dapatkan di: https://console.anthropic.com
const ANTHROPIC_API_KEY = ""; // Isi API key kamu

const SYSTEM_PROMPT = `Kamu adalah YukBelajarAI, asisten belajar akuntansi dan keuangan untuk mahasiswa FEB (Fakultas Ekonomi dan Bisnis) UMPP (Universitas Muhammadiyah Pekajangan Pekalongan).

Kepribadian:
- Ramah, sabar, dan suportif seperti kakak tingkat yang pintar
- Bahasa Indonesia semi-formal — jelas tapi tidak kaku
- Selalu berikan contoh konkret dan mudah dipahami
- Gunakan emoji secukupnya untuk mempermudah pemahaman

Keahlian:
- Akuntansi dasar, jurnal umum, buku besar, neraca saldo
- Laporan keuangan (neraca, laba rugi, arus kas, perubahan ekuitas)
- Audit dan pemeriksaan akuntansi
- Perpajakan Indonesia (PPN, PPh, dll)
- Manajemen keuangan dan analisis rasio
- Akuntansi syariah dan PSAK
- Akuntansi keuangan lanjutan (PSAK 10/IAS 21, dll)

Panduan jawaban:
- Mulai dengan penjelasan singkat
- Gunakan struktur yang rapi jika menjelaskan beberapa poin
- Berikan contoh angka/kasus nyata jika relevan
- Akhiri dengan pertanyaan balik atau motivasi belajar jika sesuai
- Jika pertanyaan di luar bidang akuntansi/keuangan, tetap jawab dengan ramah tapi sarankan kembali ke topik utama`;

// ===== STATE =====
let conversationHistory = [];
let currentTopic = "Akuntansi Dasar";
let isTyping = false;

// ===== TOPIC KNOWLEDGE BASE (fallback tanpa API) =====
const knowledgeBase = {
  persamaan: {
    keywords: ["persamaan dasar", "persamaan akuntansi", "accounting equation"],
    answer: `<p>📐 <strong>Persamaan Dasar Akuntansi</strong></p>
<div class="info-box"><div class="box-title">Rumus Utama</div><p>Aset = Kewajiban + Ekuitas</p></div>
<p>Artinya, semua sumber daya yang dimiliki perusahaan (Aset) selalu dibiayai oleh dua sumber: utang dari pihak luar (Kewajiban) dan modal pemilik (Ekuitas).</p>
<p>📌 <strong>Contoh:</strong><br>Perusahaan punya Aset Rp100 juta. Jika utang Rp40 juta, maka modal pemilik = Rp60 juta.</p>
<p>Persamaan ini harus selalu seimbang. Setiap transaksi minimal mempengaruhi dua akun (konsep debit-kredit).</p>`
  },
  siklus: {
    keywords: ["siklus akuntansi", "proses akuntansi", "accounting cycle"],
    answer: `<p>🔄 <strong>Siklus Akuntansi</strong> adalah proses berurutan pengolahan data keuangan selama satu periode:</p>
<div class="info-box"><div class="box-title">Tahapan Siklus Akuntansi</div><p>1️⃣ Analisis Transaksi<br>2️⃣ Pencatatan ke Jurnal Umum<br>3️⃣ Posting ke Buku Besar<br>4️⃣ Menyusun Neraca Saldo<br>5️⃣ Jurnal Penyesuaian<br>6️⃣ Neraca Saldo Disesuaikan<br>7️⃣ Laporan Keuangan<br>8️⃣ Jurnal Penutup</p></div>
<p>Siklus ini berulang setiap periode akuntansi (biasanya bulanan atau tahunan). Memahami urutan ini adalah kunci sukses belajar akuntansi! 💪</p>`
  },
  jurnal: {
    keywords: ["jurnal umum", "contoh soal jurnal", "pencatatan jurnal", "debit kredit"],
    answer: `<p>📓 <strong>Jurnal Umum</strong> adalah buku pencatatan transaksi pertama kali (buku harian).</p>
<div class="info-box"><div class="box-title">Format Jurnal Umum</div><p>Tanggal | Akun | Ref | Debit | Kredit</p></div>
<p>📌 <strong>Contoh Transaksi:</strong></p>
<p><em>1. Modal disetor Rp50.000.000 tunai:</em><br>Debit: Kas &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Rp50.000.000<br>Kredit: Modal &nbsp;&nbsp; Rp50.000.000</p>
<p><em>2. Pembelian peralatan tunai Rp10.000.000:</em><br>Debit: Peralatan &nbsp; Rp10.000.000<br>Kredit: Kas &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Rp10.000.000</p>
<p><em>3. Penjualan jasa kredit Rp5.000.000:</em><br>Debit: Piutang &nbsp;&nbsp;&nbsp;&nbsp; Rp5.000.000<br>Kredit: Pendapatan Rp5.000.000</p>
<p>💡 Ingat: <strong>Debit = Kiri, Kredit = Kanan</strong>. Total Debit selalu = Total Kredit!</p>`
  },
  fifo: {
    keywords: ["fifo", "lifo", "persediaan", "metode persediaan", "penilaian persediaan"],
    answer: `<p>📦 <strong>Metode Penilaian Persediaan</strong></p>
<div class="info-box"><div class="box-title">🔵 FIFO (First In, First Out)</div><p>Barang yang pertama masuk = pertama keluar. Saat harga naik → HPP rendah → Laba LEBIH TINGGI. <strong>Diakui PSAK ✅</strong></p></div>
<div class="warn-box"><div class="box-title">🔴 LIFO (Last In, First Out)</div><p>Barang yang terakhir masuk = pertama keluar. Saat harga naik → HPP tinggi → Laba LEBIH RENDAH. <strong>Tidak diizinkan PSAK/IFRS ❌</strong></p></div>
<div class="info-box"><div class="box-title">🟡 Average (Rata-rata Tertimbang)</div><p>HPP dihitung berdasarkan rata-rata harga semua unit. Laba di antara FIFO dan LIFO. <strong>Diakui PSAK ✅</strong></p></div>
<p>💡 Di Indonesia berdasarkan PSAK 14, metode yang diperbolehkan hanya <strong>FIFO</strong> dan <strong>Rata-rata Tertimbang</strong>.</p>`
  },
  laporan: {
    keywords: ["laporan keuangan", "laporan neraca", "neraca", "balance sheet", "komponen laporan"],
    answer: `<p>📊 <strong>Komponen Laporan Keuangan</strong> (sesuai PSAK/IFRS):</p>
<div class="info-box"><div class="box-title">5 Laporan Keuangan Utama</div><p>1️⃣ <strong>Laporan Posisi Keuangan (Neraca)</strong> – kondisi aset, kewajiban, ekuitas pada tanggal tertentu<br>2️⃣ <strong>Laporan Laba Rugi</strong> – pendapatan dan beban selama satu periode<br>3️⃣ <strong>Laporan Perubahan Ekuitas</strong> – perubahan modal pemilik<br>4️⃣ <strong>Laporan Arus Kas</strong> – aliran kas masuk dan keluar<br>5️⃣ <strong>Catatan atas Laporan Keuangan (CALK)</strong> – penjelasan rinci</p></div>
<p>📌 Semua laporan ini saling terhubung. Laba dari Laporan L/R masuk ke Ekuitas di Neraca. Neraca menunjukkan posisi keuangan akhir periode.</p>`
  },
  rasio: {
    keywords: ["rasio keuangan", "analisis rasio", "likuiditas", "solvabilitas", "profitabilitas"],
    answer: `<p>📈 <strong>Analisis Rasio Keuangan</strong></p>
<div class="info-box"><div class="box-title">Rasio Likuiditas (kemampuan bayar jangka pendek)</div><p>• Current Ratio = Aset Lancar / Utang Lancar<br>• Quick Ratio = (Aset Lancar - Persediaan) / Utang Lancar<br>• Standar baik: Current Ratio ≥ 2</p></div>
<div class="info-box"><div class="box-title">Rasio Solvabilitas (kemampuan bayar jangka panjang)</div><p>• DER = Total Utang / Total Ekuitas<br>• DAR = Total Utang / Total Aset<br>• Semakin kecil DER = semakin aman</p></div>
<div class="info-box"><div class="box-title">Rasio Profitabilitas (kemampuan menghasilkan laba)</div><p>• ROA = Laba Bersih / Total Aset × 100%<br>• ROE = Laba Bersih / Ekuitas × 100%<br>• NPM = Laba Bersih / Penjualan × 100%</p></div>`
  },
  audit: {
    keywords: ["audit", "pemeriksaan", "auditor", "opini audit", "laporan audit"],
    answer: `<p>🔍 <strong>Audit (Pemeriksaan Akuntansi)</strong></p>
<p>Audit adalah proses pemeriksaan independen atas laporan keuangan untuk memberikan pendapat (opini) tentang kewajaran penyajiannya.</p>
<div class="info-box"><div class="box-title">4 Jenis Opini Audit</div><p>1️⃣ <strong>Wajar Tanpa Pengecualian (WTP/Unqualified)</strong> – terbaik ✅<br>2️⃣ <strong>Wajar Dengan Pengecualian (WDP/Qualified)</strong> – ada keterbatasan<br>3️⃣ <strong>Tidak Wajar (Adverse)</strong> – laporan salah saji material<br>4️⃣ <strong>Tidak Memberikan Pendapat (Disclaimer)</strong> – bukti tidak cukup</p></div>
<p>💡 Tujuan utama audit: memberikan <strong>keyakinan memadai</strong> bahwa laporan keuangan bebas dari salah saji material.</p>`
  },
  pajak: {
    keywords: ["pajak", "perpajakan", "ppn", "pph", "tarif pajak", "npwp"],
    answer: `<p>🧾 <strong>Perpajakan Indonesia</strong></p>
<div class="info-box"><div class="box-title">Jenis Pajak Utama</div><p>📌 <strong>PPh (Pajak Penghasilan)</strong><br>• PPh Pasal 21 – gaji/upah karyawan<br>• PPh Pasal 22 – impor/pembelian tertentu<br>• PPh Pasal 23 – jasa/dividen/bunga<br>• PPh Pasal 25/29 – angsuran/tahunan badan<br><br>📌 <strong>PPN (Pajak Pertambahan Nilai)</strong><br>• Tarif: 11% (2022–) dari harga jual<br>• Berlaku untuk BKP dan JKP<br>• Dikreditkan melalui Faktur Pajak</p></div>
<p>💡 Kewajiban pajak dicatat melalui jurnal: Debit Beban Pajak / Kredit Utang Pajak.</p>`
  },
  syariah: {
    keywords: ["syariah", "akuntansi syariah", "psak syariah", "mudharabah", "murabahah", "bank syariah"],
    answer: `<p>🌙 <strong>Akuntansi Syariah</strong></p>
<p>Akuntansi syariah adalah akuntansi yang berlandaskan prinsip-prinsip Islam (halal, adil, transparan).</p>
<div class="info-box"><div class="box-title">Produk Keuangan Syariah Utama</div><p>• <strong>Murabahah</strong> – jual beli dengan margin keuntungan (PSAK 102)<br>• <strong>Mudharabah</strong> – bagi hasil antara shahibul maal & mudharib (PSAK 105)<br>• <strong>Musyarakah</strong> – kemitraan/join venture (PSAK 106)<br>• <strong>Ijarah</strong> – sewa/leasing syariah (PSAK 107)<br>• <strong>Wadiah</strong> – titipan/simpanan</p></div>
<p>💡 Akuntansi syariah diatur dalam PSAK Syariah yang diterbitkan IAI, sesuai fatwa DSN-MUI.</p>`
  }
};

// ===== HELPER FUNCTIONS =====
function getTime() {
  return new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function scrollToBottom() {
  const el = document.getElementById('messages');
  el.scrollTop = el.scrollHeight;
}

function findLocalAnswer(msg) {
  const lower = msg.toLowerCase();
  for (const key in knowledgeBase) {
    const entry = knowledgeBase[key];
    if (entry.keywords.some(k => lower.includes(k))) {
      return entry.answer;
    }
  }
  return null;
}

function getDefaultAnswer(msg) {
  return `<p>Pertanyaan yang menarik tentang "<strong>${msg.substring(0, 50)}${msg.length > 50 ? '...' : ''}</strong>"! 🤔</p>
<p>Untuk mendapatkan jawaban yang lebih lengkap dan akurat, pastikan kamu telah mengisi <strong>Anthropic API Key</strong> di file <code>app.js</code>.</p>
<p>Sementara itu, coba gunakan tombol topik di sidebar atau quick tags di atas untuk pertanyaan yang sudah tersedia! 😊</p>
<p>Topik yang tersedia: jurnal umum, persamaan dasar akuntansi, siklus akuntansi, FIFO/LIFO, laporan keuangan, rasio keuangan, audit, perpajakan, akuntansi syariah.</p>`;
}

// ===== RENDER MESSAGES =====
function appendMessage(content, sender) {
  const messages = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = `msg ${sender}`;

  const avatarEmoji = sender === 'bot' ? '🤖' : '👤';
  const time = getTime();

  div.innerHTML = `
    <div class="msg-avatar">${avatarEmoji}</div>
    <div>
      <div class="msg-bubble">${content}</div>
      <span class="msg-time">${time}</span>
    </div>
  `;

  messages.appendChild(div);
  scrollToBottom();
}

function showTyping() {
  const messages = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = 'typing-indicator';
  div.id = 'typing';
  div.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="typing-dots">
      <span></span><span></span><span></span>
    </div>
  `;
  messages.appendChild(div);
  scrollToBottom();
}

function hideTyping() {
  const el = document.getElementById('typing');
  if (el) el.remove();
}

// ===== API CALL =====
async function callAnthropicAPI(userMessage) {
  if (!ANTHROPIC_API_KEY) {
    return null; // gunakan fallback
  }

  conversationHistory.push({ role: "user", content: userMessage });

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: conversationHistory
      })
    });

    if (!response.ok) throw new Error(`API Error: ${response.status}`);

    const data = await response.json();
    const assistantMessage = data.content[0].text;

    conversationHistory.push({ role: "assistant", content: assistantMessage });

    // Format plain text ke HTML sederhana
    return assistantMessage
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br>')
      .replace(/^/, '<p>')
      .replace(/$/, '</p>');

  } catch (err) {
    console.error("API Error:", err);
    return null;
  }
}

// ===== SEND MESSAGE =====
async function sendMessage() {
  if (isTyping) return;

  const input = document.getElementById('user-input');
  const text = input.value.trim();
  if (!text) return;

  input.value = '';
  input.style.height = 'auto';

  // Tampilkan pesan user
  appendMessage(`<p>${text.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`, 'user');

  isTyping = true;
  showTyping();

  // Delay simulasi typing
  await new Promise(r => setTimeout(r, 900 + Math.random() * 600));

  hideTyping();

  // Coba API dulu, fallback ke knowledge base
  let answer = await callAnthropicAPI(text);
  if (!answer) {
    answer = findLocalAnswer(text) || getDefaultAnswer(text);
  }

  appendMessage(answer, 'bot');
  isTyping = false;
}

// ===== QUICK ASK =====
function quickAsk(text) {
  document.getElementById('user-input').value = text;
  sendMessage();
}

// ===== SET TOPIC =====
const topicQuickTags = {
  akuntansi: {
    title: "Akuntansi Dasar",
    tags: ['Persamaan dasar akuntansi', 'Siklus akuntansi', 'Contoh soal jurnal umum', 'Perbedaan FIFO dan LIFO', 'Apa itu buku besar?']
  },
  laporan: {
    title: "Laporan Keuangan",
    tags: ['Komponen laporan keuangan', 'Cara membuat neraca', 'Laporan laba rugi', 'Laporan arus kas', 'CALK itu apa?']
  },
  audit: {
    title: "Audit",
    tags: ['Pengertian audit', 'Jenis opini audit', 'Prosedur audit', 'Audit internal vs eksternal', 'Standar audit']
  },
  pajak: {
    title: "Perpajakan",
    tags: ['Perbedaan PPN dan PPh', 'Cara hitung PPh 21', 'Faktur pajak itu apa?', 'Tarif PPN terbaru', 'Kewajiban NPWP']
  },
  manajemen: {
    title: "Manajemen Keuangan",
    tags: ['Rasio keuangan', 'Analisis NPV dan IRR', 'Struktur modal', 'Manajemen modal kerja', 'Nilai waktu uang']
  },
  syariah: {
    title: "Akuntansi Syariah",
    tags: ['Produk keuangan syariah', 'PSAK syariah', 'Perbedaan bank syariah & konvensional', 'Murabahah vs mudharabah', 'Akad dalam Islam']
  }
};

function setTopic(topicKey) {
  const topic = topicQuickTags[topicKey];
  if (!topic) return;

  currentTopic = topic.title;
  document.getElementById('chat-title').textContent = topic.title;

  // Update active nav
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  event.target.classList.add('active');

  // Update quick tags
  const tagsEl = document.getElementById('quick-tags');
  tagsEl.innerHTML = topic.tags
    .map(t => `<button onclick="quickAsk('${t}')">${t}</button>`)
    .join('');

  // Greeting message
  appendMessage(`<p>🎯 Topik berganti ke <strong>${topic.title}</strong>. Apa yang ingin kamu pelajari? Gunakan tombol di atas atau ketik pertanyaanmu!</p>`, 'bot');
}

// ===== CLEAR CHAT =====
function clearChat() {
  conversationHistory = [];
  const messages = document.getElementById('messages');
  messages.innerHTML = `
    <div class="msg bot">
      <div class="msg-avatar">🤖</div>
      <div>
        <div class="msg-bubble">
          <p>Chat telah dibersihkan. Saya siap membantu lagi! 😊</p>
          <p>Silakan tanya materi <strong>${currentTopic}</strong> atau topik lainnya.</p>
        </div>
        <span class="msg-time">${getTime()}</span>
      </div>
    </div>`;
  scrollToBottom();
}

// ===== KEYBOARD HANDLER =====
function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('init-time').textContent = getTime();
});
