const express = require('express');
const router = express.Router();

// FAKE DATA Pasien/Antrian
let patients = [
    { id: 1, name: 'Budi Santoso', status: 'Menunggu Dokter', checkIn: '09:00', complaint: 'Sakit Kepala' },
    { id: 2, name: 'Siti Aisyah', status: 'Dalam Perawatan', checkIn: '09:15', complaint: 'Kontrol' },
    { id: 3, name: 'Joko Susilo', status: 'Selesai', checkIn: '09:30', complaint: 'Pemeriksaan' }
];
let nextPatientId = 4;

// POST /api/patients - Menambahkan pasien baru
router.post('/', (req, res) => {
    const { name, complaint } = req.body; // Ambil juga complaint
    if (!name) {
        return res.status(400).json({ message: 'Nama pasien wajib diisi.' });
    }
    const newPatient = {
        id: nextPatientId++,
        name: name,
        status: 'Menunggu Dokter',
        checkIn: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        complaint: complaint || '-'
    };
    patients.push(newPatient);
    res.status(201).json(newPatient); 
});

// GET /api/patients/:id - Mengambil detail pasien
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const patient = patients.find(p => p.id === id);
    if (!patient) {
        return res.status(404).json({ message: 'Pasien tidak ditemukan' });
    }
    res.json(patient);
});

// === BARU: PUT /api/patients/:id - Memperbarui status/data pasien ===
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body; // Hanya perlu status untuk aksi ini
    
    const patientIndex = patients.findIndex(p => p.id === id);
    
    if (patientIndex === -1) {
        return res.status(404).json({ message: 'Pasien tidak ditemukan' });
    }
    
    if (!status) {
        return res.status(400).json({ message: 'Status wajib diisi.' });
    }

    patients[patientIndex].status = status;
    res.json(patients[patientIndex]);
});
// ===================================================================

// GET /api/patients - Mengambil semua daftar pasien
router.get('/', (req, res) => {
    res.json(patients);
});

module.exports = router;