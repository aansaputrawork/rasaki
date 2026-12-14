<p align="center"><img src="assets/logo.webp" alt="Logo Rasaki" width="120"></p>

# Rasaki POS

Aplikasi kasir restoran (soto, gorengan, minuman) berbahasa Indonesia yang berjalan langsung di browser.
Tanpa build atau backend.

## Fitur
- Kasir dengan pencarian dan kategori menu, ukuran, tambahan, serta catatan dapur
- Jenis pesanan: makan di sini (dengan nomor meja), bawa pulang, atau antar
- Kupon diskon, plus potongan Rp5.000 untuk subtotal mulai Rp100.000
- Pembayaran tunai (dengan hitung kembalian), debit, atau e-wallet (dicatat saja, tidak terhubung ke payment gateway)
- Riwayat, filter transaksi, cetak struk melalui browser, ekspor CSV, dan rekap harian, mingguan, serta bulanan
- Backup dan pemulihan riwayat melalui Pengaturan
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
├── Rasaki_POS.html   # tampilan dan alur kasir
├── order-store.js    # penyimpanan transaksi di IndexedDB
├── assets/logo.webp  # logo aplikasi
├── .gitignore
├── .nojekyll
└── README.md
```

## Catatan
- Riwayat tersimpan di IndexedDB. Keranjang dan pengaturan tersimpan di browser. Riwayat lama `rasaki-v2` diimpor saat pertama membuka versi ini.
- Backup JSON mencakup riwayat transaksi dan menggabungkan pesanan berdasarkan ID. Pengaturan, foto menu, dan keranjang tidak termasuk. Simpan backup sebelum menghapus data situs atau pindah perangkat.
- Jika masih ada tab yang membuka versi lama, muat ulang sebelum melanjutkan transaksi.
- Belum ada login: siapa pun yang membuka aplikasi bisa mengakses Pengaturan.
- Font Inter dimuat dari Google Fonts. Tanpa internet dipakai font sistem.
