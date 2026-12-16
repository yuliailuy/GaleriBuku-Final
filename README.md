# Galeri Buku

**Sistem Informasi Galeri Buku Berbasis Web**

Project Ujian Akhir Praktikum (UAP) Cloud Computing
Program Studi Ilmu Komputer
Universitas Lampung

---

## 1. Deskripsi Project

Galeri Buku adalah aplikasi web katalog buku digital. Pengguna dapat melihat koleksi buku, mencari buku berdasarkan judul, penulis, kategori, atau penerbit, menyaring berdasarkan kategori, dan melihat detail setiap buku.

Project ini dibuat untuk memenuhi UAP mata kuliah Cloud Computing dengan fokus pada **Dockerization**: seluruh komponen aplikasi (frontend, backend, dan database) dikemas dalam container dan dijalankan bersama menggunakan Docker Compose.

## 2. Fitur Aplikasi

- Menampilkan koleksi buku (sampul, judul, penulis, kategori) yang diambil dari database MySQL melalui REST API.
- Menampilkan jumlah total buku dan jumlah kategori.
- Pencarian berdasarkan judul, penulis, kategori, atau penerbit.
- Filter berdasarkan kategori.
- Modal detail buku (tahun terbit, penerbit, ISBN, deskripsi).
- Gambar sampul cadangan (placeholder) jika gambar gagal dimuat.
- Tampilan responsif.

## 3. Arsitektur Sistem

Aplikasi terdiri dari tiga container yang berjalan dalam satu jaringan Docker Compose.

```text
Browser ──► Nginx (web-kelompok)  ──► Express.js (backend) ──► MySQL (db)
            port 8091 -> 80           port 3000 (internal)      port 3306
            file statis + proxy /api/                           volume mysql_data
```

| Service | Container | Peran | Akses |
|---|---|---|---|
| `web-kelompok` | `galeri-buku-final` | Menyajikan HTML/CSS/JS dan meneruskan request `/api/` ke backend (reverse proxy) | `localhost:8091` |
| `backend` | `galeri-buku-backend` | REST API Node.js + Express yang membaca data dari MySQL | Hanya internal (`expose 3000`) |
| `db` | `galeri-buku-db` | Database MySQL 8.4, diisi otomatis oleh `init.sql` | `localhost:3307` (opsional, untuk akses manual) |

Alur kerja:
1. Browser membuka `http://localhost:8091` dan menerima halaman statis dari Nginx.
2. `script.js` memanggil `GET /api/books`.
3. Nginx meneruskan request tersebut ke `http://backend:3000` (nama service Docker dipakai sebagai hostname).
4. Backend mengambil data dari tabel `books` di MySQL dan mengembalikannya dalam format JSON.

## 4. Teknologi yang Digunakan

| Teknologi | Keterangan |
|---|---|
| HTML, CSS, JavaScript | Frontend aplikasi |
| Nginx (Alpine) | Web server dan reverse proxy |
| Node.js 22 (Alpine) + Express 5 | Backend REST API |
| MySQL 8.4 | Database |
| Docker | Mengemas aplikasi ke dalam container |
| Docker Compose | Mengatur dan menjalankan banyak container sekaligus |
| Git dan GitHub | Version control |

## 5. Struktur Folder

```text
GaleriBuku-Final/
├── backend/
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── database/
│   └── init.sql
├── web-kelompok/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .vscode/
│   └── launch.json
├── docker-compose.yml
├── .gitignore
├── .gitattributes
├── LICENSE
└── README.md
```

| Berkas | Fungsi |
|---|---|
| `backend/Dockerfile` | Membangun image backend Node.js |
| `backend/server.js` | API Express dan koneksi ke MySQL |
| `database/init.sql` | Membuat tabel `books` dan mengisi data awal |
| `web-kelompok/Dockerfile` | Membangun image frontend berbasis Nginx |
| `web-kelompok/nginx.conf` | Konfigurasi Nginx, termasuk proxy `/api/` ke backend |
| `docker-compose.yml` | Mendefinisikan dan menghubungkan ketiga service |

## 6. Konfigurasi Docker

### 6.1 Dockerfile Frontend (`web-kelompok/Dockerfile`)

```dockerfile
FROM nginx:alpine

COPY index.html /usr/share/nginx/html/index.html
COPY style.css /usr/share/nginx/html/style.css
COPY script.js /usr/share/nginx/html/script.js

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
```

- `FROM nginx:alpine`: base image Nginx yang ringan.
- `COPY ... /usr/share/nginx/html/`: menyalin berkas website ke direktori web Nginx.
- `COPY nginx.conf ...`: mengganti konfigurasi default Nginx agar request `/api/` diteruskan ke backend.
- `EXPOSE 80`: dokumentasi bahwa container mendengarkan port 80.

### 6.2 Konfigurasi Nginx (`web-kelompok/nginx.conf`)

```nginx
server {
    listen 80;
    server_name _;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    location /api/ {
        proxy_pass http://backend:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

- `location /` menyajikan berkas statis.
- `location /api/` meneruskan request ke service `backend` pada port 3000. Nama `backend` dikenali karena Docker Compose menyediakan DNS internal antar service.

### 6.3 Dockerfile Backend (`backend/Dockerfile`)

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=dev

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
```

- `COPY package*.json` dan `RUN npm install` dilakukan sebelum `COPY . .` agar layer dependensi dapat di-cache oleh Docker. Jika hanya `server.js` yang berubah, `npm install` tidak diulang.
- `--omit=dev` tidak memasang dependensi pengembangan (nodemon).
- `.dockerignore` mengecualikan `node_modules` dan `.env` dari proses build.

### 6.4 Docker Compose (`docker-compose.yml`)

```yaml
services:
  web-kelompok:
    build:
      context: ./web-kelompok
      dockerfile: Dockerfile
    container_name: galeri-buku-final
    ports:
      - "8091:80"
    depends_on:
      - backend
    restart: unless-stopped

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: galeri-buku-backend
    environment:
      PORT: 3000
      DB_HOST: db
      DB_PORT: 3306
      DB_USER: galeri_user
      DB_PASSWORD: galeri_password
      DB_NAME: galeri_buku
    depends_on:
      db:
        condition: service_healthy
    expose:
      - "3000"
    restart: unless-stopped

  db:
    image: mysql:8.4
    container_name: galeri-buku-db
    environment:
      MYSQL_ROOT_PASSWORD: root_password
      MYSQL_DATABASE: galeri_buku
      MYSQL_USER: galeri_user
      MYSQL_PASSWORD: galeri_password
    ports:
      - "3307:3306"
    volumes:
      - mysql_data:/var/lib/mysql
      - ./database/init.sql:/docker-entrypoint-initdb.d/01-init.sql:ro
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost", "-proot_password"]
      interval: 5s
      timeout: 5s
      retries: 20
    restart: unless-stopped

volumes:
  mysql_data:
```

| Konfigurasi | Penjelasan |
|---|---|
| `build.context` | Folder tempat Dockerfile dan source code berada |
| `ports: "8091:80"` | Port 8091 di komputer diteruskan ke port 80 container Nginx |
| `expose: "3000"` | Port backend hanya terbuka di jaringan Docker, tidak ke komputer host |
| `environment` | Variabel koneksi database yang dibaca oleh `server.js` |
| `depends_on` + `service_healthy` | Backend baru dijalankan setelah MySQL lolos healthcheck |
| `healthcheck` | Memeriksa kesiapan MySQL dengan `mysqladmin ping` |
| `volumes: mysql_data` | Data MySQL tetap tersimpan walaupun container dihapus |
| `init.sql:/docker-entrypoint-initdb.d/` | Skrip SQL dijalankan otomatis saat database pertama kali dibuat |
| `restart: unless-stopped` | Container dijalankan ulang otomatis kecuali dihentikan manual |

## 7. API Backend

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/health` | Memeriksa apakah backend aktif |
| GET | `/api/db-check` | Memeriksa koneksi backend ke MySQL |
| GET | `/api/books` | Mengambil seluruh data buku (JSON) |

## 8. Persiapan

Pastikan sudah terpasang:
- Docker Desktop (sudah dalam keadaan berjalan) dengan Docker Compose.
- Git.
- Port `8091` dan `3307` tidak sedang dipakai aplikasi lain.

## 9. Cara Menjalankan Aplikasi

```bash
# 1. Clone repository
git clone https://github.com/yuliailuy/GaleriBuku-Final.git
cd GaleriBuku-Final

# 2. (Opsional) Validasi konfigurasi compose
docker compose config

# 3. Build image dan jalankan seluruh container di background
docker compose up -d --build

# 4. Periksa status container
docker compose ps
```

Hasil yang diharapkan pada `docker compose ps`: tiga container (`galeri-buku-final`, `galeri-buku-backend`, `galeri-buku-db`) berstatus `Up`, dan `galeri-buku-db` berstatus `healthy`.

Pada saat pertama kali dijalankan, MySQL membutuhkan waktu sekitar 20 hingga 60 detik untuk inisialisasi. Backend akan menunggu sampai database siap.

Buka browser dan akses:

**http://localhost:8091**

### Pemeriksaan Tambahan

| Alamat | Hasil yang diharapkan |
|---|---|
| `http://localhost:8091/api/health` | `{"status":"OK","message":"Backend Galeri Buku aktif"}` |
| `http://localhost:8091/api/db-check` | `{"status":"success","message":"Koneksi MySQL berhasil"}` |
| `http://localhost:8091/api/books` | Daftar 8 buku dalam format JSON |

Melihat log container:

```bash
docker compose logs backend
docker compose logs db
```

### Menghentikan Aplikasi

```bash
# Hentikan dan hapus container serta network (data database TETAP tersimpan)
docker compose down

# Hentikan dan hapus juga volume (data database DIHAPUS, init.sql dijalankan ulang saat start berikutnya)
docker compose down -v
```

> Catatan: `init.sql` hanya dijalankan ketika volume `mysql_data` masih kosong. Jika data awal di `init.sql` diubah, jalankan `docker compose down -v` terlebih dahulu agar perubahan diterapkan.

## 10. Tahapan Build dan Menjalankan Container

1. **Build image**: Docker membaca `Dockerfile` pada `web-kelompok/` dan `backend/` untuk membuat image `web-kelompok` dan `backend`. Image `mysql:8.4` diunduh dari Docker Hub.
2. **Membuat network dan volume**: Compose membuat jaringan internal dan volume `mysql_data`.
3. **Menjalankan `db`**: MySQL dijalankan dan `init.sql` dieksekusi untuk membuat tabel serta data awal.
4. **Menunggu healthcheck**: Compose menunggu `db` berstatus `healthy`.
5. **Menjalankan `backend`**: Express terhubung ke `db` melalui hostname `db`.
6. **Menjalankan `web-kelompok`**: Nginx siap melayani halaman dan meneruskan `/api/` ke backend.
7. **Akses melalui browser**: `http://localhost:8091`.

Perintah pendukung:

```bash
docker compose build          # build image saja
docker images                 # melihat daftar image
docker compose up -d          # menjalankan container
docker compose ps             # melihat status container
```

## 11. Pengujian

| No | Pengujian | Cara | Hasil yang diharapkan |
|---|---|---|---|
| 1 | Validasi konfigurasi | `docker compose config` | Tanpa error |
| 2 | Build dan run | `docker compose up -d --build` | Image terbangun, container berjalan |
| 3 | Status container | `docker compose ps` | Ketiga container `Up`, `db` `healthy` |
| 4 | Backend | Buka `/api/health` | Status `OK` |
| 5 | Database | Buka `/api/db-check` | Koneksi MySQL berhasil |
| 6 | Data | Buka `/api/books` | 8 data buku tampil |
| 7 | Aplikasi web | Buka `http://localhost:8091` | Katalog tampil, pencarian, filter, dan detail berfungsi |
| 8 | Persistensi data | `docker compose down` lalu `up -d` | Data buku tetap ada |

## 12. Pemecahan Masalah

| Masalah | Penyebab dan solusi |
|---|---|
| Port 8091 atau 3307 sudah dipakai | Ubah angka di sebelah kiri pada `ports` di `docker-compose.yml` |
| Halaman muncul tetapi data kosong | Cek `docker compose logs backend` dan buka `/api/db-check` |
| Data awal tidak berubah setelah edit `init.sql` | Jalankan `docker compose down -v`, lalu `up -d --build` |
| Container `backend` terus restart | Database belum siap atau kredensial tidak cocok. Cek `docker compose logs db` |
| Gambar sampul tidak tampil | Gambar dimuat dari internet. Jika offline, placeholder sampul akan ditampilkan |

## 13. Identitas Kelompok

**Mata Kuliah:** Cloud Computing
**Program Studi:** Ilmu Komputer
**Universitas:** Universitas Lampung
**Nama Project:** Galeri Buku

**Anggota Kelompok:**

1. Karina Aini - 2417051063
2. Yulia Nuritnasari - 2457051008
3. Andhika Akbar Pratama - 2417051056
4. M. Raffa Hidayatullah - 2457051012
5. Yusuf Alif Bahari - 2417051043

---

**Galeri Buku - Ujian Akhir Praktikum Cloud Computing**
Universitas Lampung - 2026/2027