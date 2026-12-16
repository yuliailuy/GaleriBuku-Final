
const express = require("express");
const mysql = require("mysql2/promise");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Koneksi ke database MySQL
const db = mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1",
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "galeri_buku",
    waitForConnections: true,
    connectionLimit: 10,
    // ssl: undefined,
    allowPublicKeyRetrieval: true
});


// Halaman utama API
app.get("/", (req, res) => {
    res.json({
        message: "API Galeri Buku berhasil berjalan!"
    });
});

// Mengecek backend
app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Backend Galeri Buku aktif"
    });
});

// Mengecek koneksi database
app.get("/api/db-check", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.json({
            status: "success",
            message: "Koneksi MySQL berhasil"
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
});

// Mengambil seluruh data buku
app.get("/api/books", async (req, res) => {
    try {
        const [books] = await db.query(
            "SELECT * FROM books ORDER BY id ASC"
        );

        res.json(books);
    } catch (error) {
        console.error("Gagal mengambil data buku:", error);

        res.status(500).json({
            message: "Gagal mengambil data buku"
        });
    }
});

// Menjalankan server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Backend berjalan di port ${PORT}`);
});
