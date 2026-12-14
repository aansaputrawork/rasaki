<p align="center"><img src="assets/logo.webp" alt="Logo Rasaki" width="120"></p>

# Rasaki POS

Aplikasi kasir restoran (soto, gorengan, minuman) berbahasa Indonesia dalam satu file HTML.
Tanpa build, tanpa backend, tanpa database.

## Fitur
- Kasir dengan pencarian dan kategori menu, ukuran, tambahan, serta catatan dapur
- Jenis pesanan: makan di sini, bawa pulang, atau antar
- Pesanan terbuka per meja 01–10. Ketuk meja untuk pindah, dan lihat tanda pada meja yang masih berisi pesanan.
- Kupon diskon, plus potongan Rp5.000 untuk subtotal mulai Rp100.000
- Pembayaran tunai (dengan hitung kembalian), debit, atau e-wallet (dicatat saja, tidak terhubung ke payment gateway)
- Riwayat pesanan dan rekap harian, mingguan, bulanan
- Pengaturan menu, foto menu, profil usaha, menu andalan, diskon, dan banner

## Menjalankan
Klik dua kali `Rasaki_POS.html`, atau lewat server lokal:

```bash
python3 -m http.server 8080
# buka http://localhost:8080
```

Untuk tablet/HP di jaringan yang sama, buka `http://<IP-komputer>:8080`.

## Online dengan GitHub Pages
1. Unggah semua file ke repository (branch `main`).
2. Buka **Settings → Pages**.
3. Pada **Source**, pilih **Deploy from a branch**, lalu `main` dan `/ (root)`. Simpan.
4. Tunggu beberapa menit, lalu buka `https://<username>.github.io/<nama-repo>/`.

## Struktur
```
.
├── index.html        # mengarahkan ke aplikasi (untuk GitHub Pages)
├── Rasaki_POS.html   # seluruh aplikasi (HTML, CSS, JavaScript)
├── assets/logo.webp  # logo aplikasi
├── .gitignore
├── .nojekyll
└── README.md
```

## Catatan
- Data tersimpan di `localStorage` browser (kunci `rasaki-v2`). Pesanan terbuka dan riwayat bisa dibuka lagi di browser yang sama. Data tidak tersinkron ke perangkat lain dan bisa hilang jika data situs dihapus.
- Belum ada login: siapa pun yang membuka aplikasi bisa mengakses Pengaturan.
- Font Inter dimuat dari Google Fonts. Tanpa internet dipakai font sistem.
