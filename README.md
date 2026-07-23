# 📖 Buku Kas — Pencatat Keuangan Bulanan

Aplikasi web untuk mencatat pemasukan dan pengeluaran bulanan, lengkap dengan
visualisasi data (grafik garis, pie, dan batang). Dibangun dengan tampilan
bergaya "buku kas / ledger" klasik — angka rapi dalam font monospace, garis
pemisah seperti kertas akuntansi.

![tech](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=fff)
![tech](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=fff)
![tech](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=fff)

## ✨ Fitur

- **Input transaksi** — catat pemasukan/pengeluaran dengan tanggal, kategori,
  jumlah, dan catatan bebas.
- **Navigasi bulan & tahun** — pilih bulan dan tahun mana pun untuk melihat
  riwayat transaksi pada periode tersebut.
- **Buku besar (ledger)** — daftar transaksi terurut per tanggal lengkap
  dengan saldo berjalan (running balance), seperti buku kas manual.
- **Ringkasan otomatis** — total pemasukan, pengeluaran, dan saldo bersih
  bulan berjalan.
- **Visualisasi data**:
  - 📈 **Grafik garis** — tren saldo kumulatif sepanjang tahun.
  - 📊 **Grafik batang** — perbandingan pemasukan vs pengeluaran per bulan.
  - 🥧 **Grafik pie** — rincian pengeluaran per kategori pada bulan terpilih.
- **Data tersimpan lokal** — semua data disimpan di `localStorage` browser,
  tidak ada server/backend, privasi terjaga.
- **Contoh data** — tombol "Muat contoh data" untuk mencoba aplikasi tanpa
  input manual dulu.

## 🚀 Menjalankan secara lokal

Prasyarat: [Node.js](https://nodejs.org) versi 18 ke atas.

```bash
# 1. Install dependencies
npm install

# 2. Jalankan mode development
npm run dev

# 3. Buka http://localhost:5173 di browser
```

Build untuk produksi:

```bash
npm run build   # hasil ada di folder dist/
npm run preview # preview hasil build
```

## 🛠️ Tech stack

- [React 19](https://react.dev) + [Vite](https://vite.dev) — UI & tooling
- [Tailwind CSS v4](https://tailwindcss.com) — styling (via plugin Vite)
- [Recharts](https://recharts.org) — grafik garis, batang, dan pie
- [date-fns](https://date-fns.org) — utilitas tanggal
- [lucide-react](https://lucide.dev) — ikon

## 📁 Struktur project

```
src/
├── components/
│   ├── Charts.jsx           # grafik garis, batang, pie
│   ├── MonthTabs.jsx        # navigasi bulan/tahun
│   ├── SummaryCards.jsx     # kartu ringkasan
│   ├── TransactionForm.jsx  # form input transaksi
│   └── TransactionList.jsx  # daftar transaksi bergaya ledger
├── lib/
│   ├── categories.js        # daftar kategori pemasukan/pengeluaran
│   ├── format.js            # format Rupiah & tanggal
│   ├── seed.js               # generator contoh data
│   ├── storage.js           # penyimpanan localStorage
│   └── theme.js              # konstanta warna untuk grafik
├── App.jsx                  # layout & logika utama
└── index.css                 # design tokens (warna, font)
```

## 💡 Ide pengembangan lanjutan

- Ekspor data ke CSV/Excel.
- Filter berdasarkan rentang tanggal kustom.
- Multi-akun / multi-dompet.
- Anggaran (budget) per kategori dengan notifikasi saat mendekati batas.
- Sinkronisasi ke backend (Supabase/Firebase) agar data lintas perangkat.

## 📄 Lisensi

MIT — bebas dipakai, dimodifikasi, dan dikembangkan lebih lanjut.
