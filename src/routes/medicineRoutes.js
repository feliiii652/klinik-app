const express = require('express');
const router = express.Router();

// FAKE DATA Obat
let medicines = [
    { id: 101, name: 'Paracetamol', stock: 500, unit: 'tablet', expiryDate: '2026-05-01' },
    { id: 102, name: 'Amoxicillin', stock: 150, unit: 'kapsul', expiryDate: '2025-11-20' },
];

// GET /api/medicines - Mengambil daftar stok obat
router.get('/', (req, res) => {
    res.json(medicines);
});

// PUT /api/medicines/:id - Memperbarui stok obat (Contoh: setelah penjualan)
router.put('/:id', (req, res) => {
    const medicineId = parseInt(req.params.id);
    // Logika update stok
    res.json({ message: `Stok obat ID ${medicineId} berhasil diperbarui` });
});

module.exports = router;