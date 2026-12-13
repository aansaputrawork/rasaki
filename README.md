# Rasaki POS

Aplikasi kasir restoran (soto, gorengan, minuman) dalam satu file HTML statis.
Tanpa build, tanpa backend, tanpa database.

## Isi
- `Rasaki_POS.html` : seluruh aplikasi (HTML + CSS + JavaScript). Gambar menu digambar sebagai SVG di dalam kode.
- `assets/logo.png`  : salinan logo untuk referensi. Aplikasi memakai logo yang sudah tertanam di `Rasaki_POS.html`.

## Menjalankan
Cara tercepat: klik dua kali `Rasaki_POS.html` untuk membukanya di browser.

Lewat server lokal (disarankan untuk dipakai di tablet/HP satu jaringan):

    python3 -m http.server 8080
    # lalu buka http://localhost:8080/Rasaki_POS.html

## Catatan
- Font Inter dimuat dari Google Fonts, jadi perlu internet saat pertama dibuka. Tanpa internet tampilan memakai font sistem.
- Data (menu, pesanan, pengaturan) tersimpan di localStorage browser dengan kunci `rasaki-v2`. Berpindah browser atau perangkat berarti data baru dari awal.
- Tidak ada variabel lingkungan, jadi tidak ada `.env.example`. Tidak ada `package.json`, lockfile, maupun skema/migrasi database karena aplikasi tidak memakainya.
- Fitur: kasir dengan jenis pesanan dan nomor meja, kupon, pembayaran tunai/debit/e-wallet, riwayat, rekap harian/mingguan/bulanan, serta pengelolaan menu di Pengaturan.
