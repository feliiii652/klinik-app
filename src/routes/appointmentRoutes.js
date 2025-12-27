const express = require('express');
const router = express.Router();

// FAKE DATA Janji Temu
let appointments = [
    { id: 1, patientName: 'Siti Aisyah', doctorName: 'Dr. Ahmad', date: '2025-12-07', time: '11:00', reason: 'Kontrol Kehamilan' },
    { id: 2, patientName: 'Aliya Pranti', doctorName: 'Dr. Bunga', date: '2025-12-08', time: '14:30', reason: 'Scaling Gigi' },
];
let nextAppointmentId = 3;

// GET /api/appointments - Mengambil daftar janji temu
router.get('/', (req, res) => {
    res.json(appointments);
});

// POST /api/appointments - Menambahkan janjian baru
router.post('/', (req, res) => {
    // Logika menambah janjian
    res.status(201).json({ message: 'Janjian berhasil dibuat' });
});

module.exports = router;