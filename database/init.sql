
CREATE DATABASE IF NOT EXISTS galeri_buku;

USE galeri_buku;

CREATE TABLE IF NOT EXISTS books (
    id INT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(150) NOT NULL,
    category VARCHAR(100) NOT NULL,
    year INT NOT NULL,
    publisher VARCHAR(150),
    isbn VARCHAR(30) UNIQUE,
    description TEXT,
    image TEXT
);

INSERT INTO books
(id, title, author, category, year, publisher, isbn, description, image)
VALUES
(1, 'Laskar Pelangi', 'Andrea Hirata', 'Novel', 2005, 'Bentang Pustaka', '9789793062792',
'Kisah inspiratif sepuluh anak dari Belitung yang berjuang mendapatkan pendidikan dan meraih impian mereka.',
'https://covers.openlibrary.org/b/isbn/9789793062792-L.jpg'),

(2, 'Bumi Manusia', 'Pramoedya Ananta Toer', 'Novel', 1980, 'Hasta Mitra', '9789798659126',
'Novel yang mengisahkan Minke, seorang pemuda pribumi pada masa kolonial, serta perjuangannya menghadapi ketidakadilan dan perubahan sosial.',
'https://books.google.com/books/content?id=lxoTAAAAMAAJ&img=1&printsec=frontcover&zoom=1'),

(3, 'Atomic Habits', 'James Clear', 'Pengembangan Diri', 2018, 'Avery', '9780735211292',
'Buku tentang bagaimana perubahan kecil dan kebiasaan sederhana dapat menghasilkan perubahan besar dalam kehidupan.',
'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg'),

(4, 'Filosofi Teras', 'Henry Manampiring', 'Filsafat', 2018, 'Penerbit Buku Kompas', '9786233469319',
'Pengantar filsafat Stoisisme yang membahas cara mengelola emosi negatif dan membangun ketangguhan mental dalam menghadapi kehidupan.',
'https://image.gramedia.net/rs%3Afit%3A0%3A0/f%3Awebp/plain/https%3A/cdn.gramedia.com/uploads/picture_meta/2023/11/27/kjf6cgigkomf6sy9o5qauu.jpg'),

(5, 'Rich Dad Poor Dad', 'Robert T. Kiyosaki', 'Bisnis', 1997, 'Warner Books', '9781612680194',
'Buku yang membahas pemahaman dasar mengenai keuangan, aset, kewajiban, dan pola pikir dalam mengelola uang.',
'https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg'),

(6, 'Pemrograman Python Komplet', 'Jubilee Enterprise', 'Teknologi', 2024, 'Elex Media Komputindo', '9786230060137',
'Panduan mempelajari Python dari dasar hingga tingkat lanjut, meliputi variabel, struktur data, fungsi, pemrograman berorientasi objek, regular expression, dan Flask.',
'https://img.elexmedia.id/images/books/204/kzfuf5b9ha_1766473763.png'),

(7, 'Think Again', 'Adam Grant', 'Pengembangan Diri', 2021, 'Viking', '9781984878106',
'Buku yang mengajak pembaca untuk mempertanyakan kembali asumsi, terbuka terhadap sudut pandang baru, dan mengembangkan kemampuan berpikir ulang.',
'https://covers.openlibrary.org/b/isbn/9781984878106-L.jpg'),

(8, 'Sebuah Seni untuk Bersikap Bodo Amat', 'Mark Manson', 'Pengembangan Diri', 2016, 'HarperOne', '9780062457714',
'Buku yang membahas pentingnya menentukan prioritas dan memilih hal-hal yang benar-benar berarti dalam kehidupan.',
'https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg');
