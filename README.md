<p align="center"><img src="assets/logo.png" alt="Logo Rasaki" width="90"></p>

# Rasaki POS

Aplikasi kasir restoran (soto, gorengan, minuman) berbahasa Indonesia dalam satu file HTML.
Tanpa build, tanpa backend, tanpa database.

## Fitur
- Kasir dengan pencarian dan kategori menu, ukuran, tambahan, serta catatan dapur
- Jenis pesanan: makan di sini (dengan nomor meja), bawa pulang, atau antar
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
├── assets/logo.png   # logo (aplikasi memakai salinan yang tertanam di HTML)
├── .gitignore
├── .nojekyll
└── README.md
```

## Catatan
- Data tersimpan di `localStorage` browser (kunci `rasaki-v2`). Tiap perangkat punya data sendiri, dan data hilang jika data situs dihapus.
- Belum ada login: siapa pun yang membuka aplikasi bisa mengakses Pengaturan.
- Font Inter dimuat dari Google Fonts. Tanpa internet dipakai font sistem.
