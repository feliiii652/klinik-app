const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const dotenv = require('dotenv');
const patientRoutes = require('./routes/patientRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const medicineRoutes = require('./routes/medicineRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');

// Muat variabel lingkungan dari file .env
dotenv.config();

const app = express();
// Mengambil PORT dari file .env (default ke 3004 jika tidak ditemukan)
const PORT = process.env.PORT || 3004; 

// Middleware
app.use(bodyParser.json());
// Melayani file statis dari folder 'public' (CSS, JS, HTML)
app.use(express.static(path.join(__dirname, '..', 'public')));

// === PERBAIKAN: Redirect Path Akar (/) ke landing.html ===
app.get('/', (req, res) => {
    // Mengarahkan pengguna ke halaman landing.html
    res.redirect('/landing.html'); 
});
// =======================================================


// Menggunakan Rute API
app.use('/api/patients', patientRoutes);
app.use('/api/doctors', doctorRoutes); 
app.use('/api/medicines', medicineRoutes);
app.use('/api/appointments', appointmentRoutes);

// Endpoint Tes Sederhana (Status Server)
app.get('/api/status', (req, res) => {
    res.json({
        status: 'Server berjalan',
        port: PORT,
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});

// Jalankan Server DENGAN ERROR HANDLING
app.listen(PORT, (err) => {
    if (err) {
        console.error('❌ Server gagal start:', err);
        return;
    }
    console.log(`✅ Server Klinik berjalan di http://localhost:${PORT}`);
    console.log(`Front-end dapat diakses di http://localhost:${PORT}`); // Sekarang cukup akses root path
}).on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
        console.error(`\n======================================================`);
        console.error(`❌ ERROR: PORT ${PORT} sudah digunakan!`);
        console.error(`Silakan ganti PORT di file .env atau tutup aplikasi lain yang menggunakan port ini.`);
        console.error(`======================================================\n`);
    } else {
        console.error(`❌ Terjadi error tak terduga:`, e);
    }
});