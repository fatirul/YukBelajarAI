# 📚 YukBelajarAI

> Chatbot Asisten Belajar Akuntansi & Keuangan berbasis AI untuk Mahasiswa FEB UMPP

![YukBelajarAI Banner](https://img.shields.io/badge/YukBelajarAI-Chatbot%20Edukasi-1D9E75?style=for-the-badge&logo=graduation-cap)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Claude AI](https://img.shields.io/badge/Claude%20AI-Anthropic-orange?style=flat)

---

## 🎯 Deskripsi Project

**YukBelajarAI** adalah chatbot berbasis AI yang dirancang untuk membantu mahasiswa FEB (Fakultas Ekonomi dan Bisnis) UMPP dalam mempelajari materi akuntansi dan keuangan. Chatbot ini menggunakan Claude AI (Anthropic) sebagai model bahasa untuk memberikan jawaban yang akurat, kontekstual, dan mudah dipahami.

**Nama Project:** YukBelajarAI  
**Target Pengguna:** Mahasiswa FEB UMPP (Universitas Muhammadiyah Pekajangan Pekalongan)  
**Use Case:** Education Bot — Asisten belajar akuntansi, keuangan, audit, perpajakan

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| 🤖 AI-Powered | Menggunakan Claude AI (Anthropic) untuk respons cerdas |
| 📚 Multi-Topik | 6 topik: Akuntansi, Laporan Keuangan, Audit, Pajak, Manajemen Keuangan, Syariah |
| ⚡ Quick Reply | Tombol pertanyaan cepat untuk setiap topik |
| 💬 Conversation History | Mempertahankan konteks percakapan |
| 📱 Responsive | Dapat diakses di desktop maupun mobile |
| 🔄 Fallback Mode | Berjalan tanpa API key menggunakan knowledge base lokal |

---

## 🗂 Struktur File

```
YukBelajarAI/
├── index.html      # Halaman utama / antarmuka chatbot
├── style.css       # Styling dan tampilan UI
├── app.js          # Logic chatbot + integrasi API
└── README.md       # Dokumentasi project
```

---

## 🚀 Cara Menjalankan

### Tanpa API Key (Demo Mode)
1. Clone/download repository ini
2. Buka file `index.html` di browser
3. Chatbot akan berjalan dengan knowledge base lokal

### Dengan Claude AI (Full Mode)
1. Daftar di [console.anthropic.com](https://console.anthropic.com)
2. Buat API key baru
3. Buka file `app.js`, isi pada baris berikut:
   ```javascript
   const ANTHROPIC_API_KEY = "sk-ant-xxxx..."; // Isi API key kamu
   ```
4. Buka `index.html` di browser
5. Chatbot siap digunakan dengan kemampuan AI penuh!

> ⚠️ **Catatan Keamanan:** Jangan commit API key ke GitHub publik. Gunakan environment variable untuk production.

---

## 🧠 Topik yang Didukung

- **Akuntansi Dasar** — Persamaan akuntansi, siklus akuntansi, jurnal umum, buku besar
- **Laporan Keuangan** — Neraca, laba rugi, arus kas, perubahan ekuitas, CALK
- **Audit** — Opini audit, prosedur, standar pemeriksaan
- **Perpajakan** — PPh, PPN, NPWP, kewajiban pajak badan
- **Manajemen Keuangan** — Rasio keuangan, NPV/IRR, modal kerja
- **Akuntansi Syariah** — PSAK syariah, murabahah, mudharabah, musyarakah

---

## 🛠 Teknologi

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **AI Model:** Claude Sonnet (Anthropic API)
- **Hosting:** Dapat di-deploy ke GitHub Pages, Netlify, atau Vercel

---

## 📋 Parameter Kreatif

| Parameter | Nilai |
|-----------|-------|
| Gaya Bahasa | Semi-formal, ramah, edukatif |
| Domain | Akuntansi & Keuangan (FEB) |
| Model AI | Claude Sonnet (claude-sonnet-4-20250514) |
| Fitur Memori | Conversation history per sesi |
| Target Usia | Mahasiswa 18–25 tahun |

---

## 👨‍💻 Dibuat untuk

**Project:** YukBelajarAI  
**Institusi:** FEB UMPP (Universitas Muhammadiyah Pekajangan Pekalongan)  
**Mata Kuliah:** Pengembangan Aplikasi Berbasis AI

---

## 📄 Lisensi

MIT License — bebas digunakan untuk keperluan edukasi.
