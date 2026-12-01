# Katalog Digital Produk Mikro Pegadaian

Template website katalog statis yang bisa dipublikasikan melalui Vercel.

## Isi folder
- `index.html` — struktur halaman katalog
- `styles.css` — tampilan responsif untuk desktop dan HP
- `script.js` — daftar produk, pencarian, kategori, brosur, dan tautan WhatsApp
- `assets/brosur/` — tempat menyimpan file brosur PDF/JPG

## Cara memasukkan brosur
1. Salin file PDF/JPG ke folder `assets/brosur/`.
2. Buka `script.js`.
3. Cari daftar `const products = [...]`.
4. Pada produk yang sesuai, isi properti `brochure` dengan nama file persis, misalnya:
   `brochure: "brosur-kreasi.pdf"`
5. Untuk gambar JPG/PNG, file akan ditampilkan sebagai gambar. Untuk PDF, file akan dibuka di dalam jendela katalog.
6. Ganti `WHATSAPP_NUMBER` dengan nomor petugas resmi dalam format internasional, contoh `62812xxxxxxx`.

## Cara melihat di komputer
Buka `index.html` di browser. Untuk hasil paling konsisten, jalankan server lokal sederhana:
- Jika sudah memasang Node.js: `npx serve .`
- Atau gunakan ekstensi Live Server di Visual Studio Code.

## Cara deploy ke Vercel
1. Buat akun di https://vercel.com/ jika belum ada.
2. Buat repository baru di GitHub dan unggah seluruh isi folder ini.
3. Di Vercel pilih **Add New → Project**, lalu impor repository tersebut.
4. Karena ini website statis HTML/CSS/JS, pilih Framework Preset **Other**. Build Command dan Output Directory dapat dikosongkan; Root Directory gunakan `./`.
5. Klik **Deploy**. Vercel akan memberikan alamat website `*.vercel.app`.
6. Untuk perubahan brosur atau informasi, unggah perubahan ke GitHub; Vercel akan memperbarui website otomatis.

## Catatan penting
- Ini template awal, belum terhubung ke database atau panel admin.
- Isi produk dan uraian masih berupa contoh. Pastikan nama produk, persyaratan, biaya, simulasi, dan klaim pemasaran diverifikasi dengan materi resmi Pegadaian sebelum dipublikasikan.
- Ganti nomor WhatsApp contoh sebelum website dibagikan.
- Gunakan logo resmi hanya jika Anda memiliki file dan izin penggunaan yang sesuai.
