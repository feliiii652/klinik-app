const express = require('express');
const router = express.Router();

// FAKE DATA Dokter
let doctors = [
    { id: 1, name: 'Dr. Ahmad', specialization: 'Umum', schedule: '08:00 - 15:00', phone: '0811223344' },
    { id: 2, name: 'Dr. Bunga', specialization: 'Gigi', schedule: '10:00 - 17:00', phone: '0855667788' },
];

// GET /api/doctors - Mengambil daftar semua dokter
router.get('/', (req, res) => {
    res.json(doctors);
});

// POST /api/doctors - Menambahkan dokter baru
router.post('/', (req, res) => {
    // Logika penambahan dokter
    res.status(201).json({ message: 'Dokter berhasil ditambahkan' });
});

module.exports = router;