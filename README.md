# Galeri Buku

**Sistem Informasi Galeri Buku Berbasis Web**

Project Ujian Akhir Praktikum (UAP) Cloud Computing  
Program Studi Ilmu Komputer  
Universitas Lampung

---

## 1. Deskripsi Project

Galeri Buku merupakan aplikasi berbasis web yang dirancang untuk menampilkan koleksi buku secara terstruktur dan menarik. Aplikasi ini memungkinkan pengguna melihat informasi buku, mencari koleksi berdasarkan judul atau penulis, serta menyaring buku berdasarkan kategori.

Project ini dikembangkan sebagai pemenuhan Ujian Akhir Praktikum (UAP) mata kuliah Cloud Computing dengan menerapkan konsep **Dockerization**, yaitu proses mengemas dan menjalankan aplikasi menggunakan Docker agar aplikasi dapat dijalankan dalam lingkungan container.

Aplikasi menggunakan Nginx sebagai web server untuk menyajikan halaman website yang dibangun menggunakan HTML, CSS, dan JavaScript.

## 2. Fitur Aplikasi

Beberapa fitur yang tersedia pada Galeri Buku meliputi:

- Menampilkan koleksi buku beserta cover, judul, penulis, dan kategori.
- Menampilkan jumlah koleksi buku.
- Menampilkan jumlah kategori buku.
- Pencarian buku berdasarkan judul atau nama penulis.
- Penyaringan koleksi berdasarkan kategori.
- Menampilkan detail informasi buku.
- Tampilan responsif yang dapat menyesuaikan ukuran layar perangkat.

## 3. Teknologi yang Digunakan

Project ini menggunakan beberapa teknologi berikut:

| Teknologi | Keterangan |
|---|---|
| HTML | Membuat struktur halaman website. |
| CSS | Mengatur tampilan dan desain website. |
| JavaScript | Mengimplementasikan interaksi dan fitur aplikasi. |
| Nginx Alpine | Web server untuk menyajikan aplikasi. |
| Docker | Mengemas aplikasi ke dalam container. |
| Docker Compose | Mengatur konfigurasi dan menjalankan container. |
| Git dan GitHub | Mengelola versi dan menyimpan source code project. |

## 4. Struktur Folder Project

Berikut struktur direktori project Galeri Buku:

```text
GaleriBuku-Final/
|
|-- .vscode/
|   |-- launch.json
|
|-- web-kelompok/
|   |-- Dockerfile
|   |-- index.html
|   |-- style.css
|   |-- script.js
|
|-- docker-compose.yml
|-- .gitignore
|-- .gitattributes
|-- LICENSE
|-- README.md
```

Keterangan:

- `.vscode/` merupakan direktori konfigurasi editor Visual Studio Code.
- `web-kelompok/` merupakan direktori yang berisi source code aplikasi.
- `Dockerfile` berisi instruksi untuk membangun Docker image.
- `index.html` merupakan file utama halaman website.
- `style.css` mengatur tampilan dan tata letak website.
- `script.js` mengatur interaksi dan fungsi aplikasi.
- `docker-compose.yml` berisi konfigurasi untuk membangun dan menjalankan container.
- `.gitignore` menentukan file yang tidak perlu disertakan dalam repository Git.
- `.gitattributes` mengatur atribut file pada Git.
- `LICENSE` berisi informasi lisensi project.
- `README.md` berisi dokumentasi project.

## 5. Konfigurasi Docker

### 5.1 Dockerfile

Dockerfile digunakan untuk membangun image aplikasi dengan menggunakan Nginx Alpine sebagai base image.

Konfigurasi Dockerfile:

```dockerfile
FROM nginx:alpine

COPY index.html /usr/share/nginx/html/index.html
COPY style.css /usr/share/nginx/html/style.css
COPY script.js /usr/share/nginx/html/script.js
```

Penjelasan:

1. `FROM nginx:alpine` menggunakan image Nginx berbasis Alpine Linux sebagai lingkungan web server.
2. `COPY index.html` menyalin halaman utama aplikasi ke direktori web Nginx.
3. `COPY style.css` menyalin file stylesheet ke direktori web Nginx.
4. `COPY script.js` menyalin file JavaScript ke direktori web Nginx.

Dengan konfigurasi tersebut, Nginx dapat menyajikan file website Galeri Buku melalui container Docker.

### 5.2 Docker Compose

Docker Compose digunakan untuk mendefinisikan konfigurasi layanan aplikasi agar proses pembangunan dan menjalankan container dapat dilakukan melalui satu konfigurasi.

Konfigurasi `docker-compose.yml`:

```yaml
services:
  web-kelompok:
    build:
      context: ./web-kelompok
      dockerfile: Dockerfile
    container_name: galeri-buku-final
    ports:
      - "8091:80"
    restart: unless-stopped
```

Penjelasan:

1. `services` mendefinisikan layanan yang akan dijalankan.
2. `web-kelompok` merupakan nama layanan aplikasi.
3. `build` menentukan lokasi direktori yang digunakan untuk membangun Docker image.
4. `dockerfile` menentukan file Dockerfile yang digunakan.
5. `container_name` memberikan nama container, yaitu `galeri-buku-final`.
6. `ports` menghubungkan port `8091` pada komputer dengan port `80` pada container.
7. `restart: unless-stopped` membuat container otomatis dijalankan kembali ketika diperlukan, kecuali jika dihentikan secara manual.

## 6. Persiapan Menjalankan Aplikasi

Sebelum menjalankan project, pastikan perangkat telah memiliki:

- Docker Desktop.
- Docker Compose.
- Git (jika mengambil project melalui GitHub).

Pastikan Docker Desktop sudah berjalan sebelum menjalankan perintah Docker.

## 7. Cara Menjalankan Aplikasi

### 7.1 Mengambil Source Code

Clone repository project menggunakan perintah:

```bash
git clone https://github.com/yuliailuy/GaleriBuku-Final.git
```

Masuk ke direktori project:

```bash
cd GaleriBuku-Final
```

### 7.2 Memvalidasi Konfigurasi Docker Compose

Jalankan perintah berikut untuk memeriksa konfigurasi Docker Compose:

```bash
docker compose config
```

Jika konfigurasi valid, Docker Compose akan menampilkan hasil konfigurasi tanpa pesan error.

### 7.3 Membangun Image dan Menjalankan Container

Jalankan perintah:

```bash
docker compose up -d --build
```

Perintah tersebut digunakan untuk membangun Docker image berdasarkan Dockerfile dan menjalankan container dalam mode background.

### 7.4 Memeriksa Status Container

Untuk melihat status container yang sedang berjalan, gunakan:

```bash
docker compose ps
```

Container aplikasi akan ditampilkan dengan nama `galeri-buku-final` dan status `Up` apabila berhasil berjalan.

### 7.5 Mengakses Aplikasi

Setelah container berhasil dijalankan, buka browser dan akses alamat berikut:

**http://localhost:8091**

Website Galeri Buku dapat digunakan melalui browser selama container berjalan.

### 7.6 Menghentikan Container

Untuk menghentikan dan menghapus container beserta network yang dibuat oleh Docker Compose, jalankan:

```bash
docker compose down
```

Perintah tersebut tidak menghapus Docker image maupun volume yang tidak diminta untuk dihapus.

## 8. Pengujian Aplikasi

Pengujian dilakukan untuk memastikan aplikasi dapat dibangun dan dijalankan menggunakan Docker.

Tahapan pengujian meliputi:

1. Memvalidasi konfigurasi Docker Compose menggunakan `docker compose config`.
2. Membangun Docker image menggunakan `docker compose up -d --build`.
3. Memeriksa status container menggunakan `docker compose ps`.
4. Mengakses aplikasi melalui browser menggunakan alamat `http://localhost:8091`.
5. Memastikan halaman website dan fitur aplikasi dapat digunakan.

Berdasarkan pengujian yang telah dilakukan, Docker image berhasil dibangun, container berhasil dijalankan dengan status `Up`, dan website Galeri Buku berhasil diakses melalui browser menggunakan alamat `http://localhost:8091`.

## 9. Identitas Kelompok

**Mata Kuliah:** Cloud Computing  
**Program Studi:** Ilmu Komputer  
**Universitas:** Universitas Lampung  
**Nama Project:** Galeri Buku

**Anggota Kelompok:**

1. Nama: Karina Aini - NPM: 2417051063
2. Nama: Yulia Nuritnasari - NPM: 2457051008
3. Nama: Andhika Akbar Pratama - NPM: 2417051056
4. Nama: M. Raffa Hidayatullah - NPM: 2457051012
5. Nama: Yusuf Alif Bahari - NPM: 2417051043

---

**Galeri Buku - Ujian Akhir Praktikum Cloud Computing**  
Universitas Lampung - 2026/2027