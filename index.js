const express = require("express");
const { Pool } = require("pg");

const app = express();
const PORT = 3000;

app.use(express.json());

// Konfigurasi koneksi ke PostgreSQL
const pool = new Pool({
  user: "postgres",
  password: "Teknik123",
  host: "localhost",
  port: 5432,
  database: "mahasiswa",   // huruf kecil, sesuai instruksi
});

pool.connect()
  .then(() => console.log("Berhasil terhubung ke database mahasiswa"))
  .catch((err) => console.error("Gagal konek database:", err.message));

app.get("/", (req, res) => {
  res.send("Server Express berjalan!");
});

