require('dotenv').config();

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000; 

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error('Gagal terhubung ke database:', err.message);
        return;
    }
    console.log('Anjay akhirnya terhubung ke database MySQL di Google Cloud SQL!');
});

app.get('/api/notes', (req, res) => {
    db.query('SELECT * FROM notes ORDER BY tanggal_dibuat DESC', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

app.post('/api/notes', (req, res) => {
    const { judul, isi } = req.body;
    db.query('INSERT INTO notes (judul, isi) VALUES (?, ?)', [judul, isi], (err, results) => {
        if (err) return res.status(500).send(err);
        res.json({ id: results.insertId, judul, isi, message: 'Berhasil ditambahkan' });
    });
});

app.put('/api/notes/:id', (req, res) => {
    const { judul, isi } = req.body;
    const { id } = req.params;
    db.query('UPDATE notes SET judul = ?, isi = ? WHERE id = ?', [judul, isi, id], (err, results) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Berhasil diupdate' });
    });
});

app.delete('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM notes WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Berhasil dihapus' });
    });
});

app.listen(port, () => {
    console.log(`Backend API berjalan di http://localhost:${port}`);
});