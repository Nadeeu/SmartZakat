# SmartZakat 🌙

<div align="center">

![SmartZakat Banner](https://img.shields.io/badge/SmartZakat-Asisten%20Cerdas%20Zakat%20%26%20Sedekah-10b981?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMzAiIGZpbGw9IiMwNjVGNDYiLz48dGV4dCB4PSIzMiIgeT0iNDIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtc2l6ZT0iMjgiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjRjVFNkM4IiBmb250LWZhbWlseT0ic2VyaWYiPlo8L3RleHQ+PC9zdmc+)

**Asisten Cerdas Pengelola Zakat & Sedekah untuk Ramadhan**

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.4-646CFF?logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Demo Live](https://smartzakat.vercel.app) · [Dokumentasi](#fitur) · [Kontribusi](#kontribusi)

</div>

---

## 📖 Tentang SmartZakat

**SmartZakat** adalah aplikasi web yang membantu umat Muslim menghitung dan mengelola zakat serta sedekah selama bulan Ramadhan. Aplikasi ini menyediakan:

- **Kalkulator Zakat** yang presisi sesuai syariat (Fitrah, Penghasilan, Maal)
- **Dashboard Finansial Ramadhan** dengan visualisasi dan analisis budget
- **AI Financial Advisor** untuk konsultasi zakat dan perencanaan sedekah
- **Integrasi Payment Gateway** dengan berbagai metode pembayaran

> 🏆 Dibuat untuk kompetisi yang diselenggarakan oleh **Mayar** - Platform Payment Gateway Indonesia.

---

## ✨ Fitur

### 1. Kalkulator Zakat 🧮
Hitung kewajiban zakat dengan akurat berdasarkan aturan fiqih:

| Jenis Zakat | Rumus |
|-------------|-------|
| **Zakat Fitrah** | Jumlah jiwa × 3.5 liter × Harga beras |
| **Zakat Penghasilan** | (Gaji + Tambahan) × 12 bulan × 2.5% (jika ≥ nisab) |
| **Zakat Maal** | (Total Aset - Hutang) × 2.5% (jika ≥ nisab & haul) |

- Nisab dihitung berdasarkan harga 85 gram emas
- Validasi input (tidak boleh minus)
- Preview hasil sebelum bayar

### 2. Dashboard Finansial Ramadhan 📊
- **Pie Chart** proporsi ideal budget (40% kebutuhan, 30% sedekah, 30% tabungan)
- **Bar Chart** rencana sedekah harian 30 hari
- **AI Dynamic Alert** berdasarkan pengeluaran harian
- Tracking progress sedekah real-time

### 3. AI Financial Advisor 🤖
- Konsultasi interaktif tentang zakat dan sedekah
- Saran perencanaan sedekah harian
- Rekomendasi alokasi budget tanpa mengganggu arus kas
- Informasi nisab dan haul terkini

### 4. Pembayaran Multi-Channel 💳
Integrasi dengan berbagai metode pembayaran:

| Kategori | Metode |
|----------|--------|
| **E-Wallet** | GoPay, OVO, DANA, ShopeePay |
| **Bank Transfer** | BCA, Mandiri, BNI, BRI (Virtual Account) |
| **QRIS** | Scan QR Universal |
| **Payment Gateway** | Mayar |

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v18 atau lebih baru
- npm atau yarn

### Instalasi

```bash
# Clone repository
git clone https://github.com/username/smartzakat.git
cd smartzakat

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build untuk Production

```bash
npm run build
npm run preview
```

---

## 🏗️ Struktur Project

```
SmartZakat/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Layout.jsx          # Layout utama dengan sidebar
│   │   └── Sidebar.jsx         # Navigasi sidebar
│   ├── pages/
│   │   ├── KalkulatorZakat.jsx # Kalkulator zakat
│   │   ├── DashboardRamadhan.jsx # Dashboard dengan charts
│   │   ├── Pembayaran.jsx      # Halaman pembayaran
│   │   └── AIAdvisor.jsx       # Chat AI advisor
│   ├── services/
│   │   └── api.js              # API service (axios)
│   ├── utils/
│   │   └── helpers.js          # Helper functions
│   ├── App.jsx                 # Router setup
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── backend/                    # FastAPI backend (opsional)
│   ├── main.py
│   ├── calculator.py
│   ├── ai_advisor.py
│   ├── mayar_integration.py
│   └── requirements.txt
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🎨 Tech Stack

### Frontend
- **React 19** - UI Library
- **Vite** - Build tool & dev server
- **React Router v7** - Client-side routing
- **TailwindCSS** - Utility-first CSS
- **Recharts** - Data visualization
- **Lucide React** - Icon library
- **Axios** - HTTP client

### Backend (Opsional)
- **FastAPI** - Python web framework
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

---

## ⚙️ Konfigurasi

### Harga & Nisab
Edit file `src/utils/helpers.js`:

```javascript
export const CONFIG = {
  HARGA_EMAS_PER_GRAM: 1_200_000,  // Update sesuai harga terkini
  HARGA_BERAS_PER_LITER: 15_000,
  NISAB_GRAM_EMAS: 85,
  PERSENTASE_ZAKAT: 0.025,
  TAKARAN_FITRAH_LITER: 3.5,
};
```

### Environment Variables
Buat file `.env` (opsional):

```env
VITE_API_URL=http://localhost:8000
```

---

## 🌐 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/username/smartzakat)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/username/smartzakat)

### Manual Build

```bash
npm run build
# Upload folder 'dist' ke hosting
```

---

## 📱 Screenshots

<div align="center">

| Kalkulator Zakat | Dashboard | AI Advisor |
|:---:|:---:|:---:|
| ![Kalkulator](https://via.placeholder.com/250x400/1e293b/10b981?text=Kalkulator) | ![Dashboard](https://via.placeholder.com/250x400/1e293b/10b981?text=Dashboard) | ![AI](https://via.placeholder.com/250x400/1e293b/10b981?text=AI+Advisor) |

</div>

---

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan:

1. Fork repository ini
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 🙏 Acknowledgments

- [Mayar](https://mayar.id) - Payment Gateway Indonesia
- [Recharts](https://recharts.org) - React charting library
- [Lucide](https://lucide.dev) - Beautiful icons
- [TailwindCSS](https://tailwindcss.com) - CSS framework

---

<div align="center">

**Dibuat dengan ❤️ untuk Ramadhan 1447 H**

🌙 *"Sedekah tidak akan mengurangi harta."* - HR. Muslim

</div>
