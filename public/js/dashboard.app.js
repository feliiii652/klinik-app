// public/js/dashboard.app.js

// Fungsi simulasi untuk mendapatkan data statistik dari API
async function fetchDashboardStats() {
    // --- Memanggil API Janji Temu dan Dokter untuk Data Lebih Akurat ---
    // Di sini kita akan menggunakan data statis sementara:
    
    // 1. Total Pasien Hari Ini (misalnya dari endpoint patients)
    const totalPatients = 15; 
    
    // 2. Janji Temu Aktif
    const activeAppointmentsCount = 7;
    
    // 3. Status Antrian (Contoh data dari server)
    const antrianData = [
        { doctor: 'Dr. Ahmad', serving: 'Joko Susilo', waiting: 2, status: 'Active' },
        { doctor: 'Dr. Bunga', serving: 'Siti Aisyah', waiting: 1, status: 'Active' },
        { doctor: 'Dr. Candra', serving: 'Istirahat', waiting: 0, status: 'Rest' }
    ];

    // --- Mengupdate DOM ---
    
    // Update Statistik
    document.getElementById('totalPatientsToday').textContent = totalPatients;
    document.getElementById('activeAppointments').textContent = activeAppointmentsCount;

    // Update Antrian Dokter (Implementasi sederhana)
    // Di aplikasi nyata, Anda akan melakukan loop pada antrianData dan merender HTML
    
    // Antrian Ahmad
    document.getElementById('waitAhmad').textContent = `${antrianData[0].waiting} Pasien`;
    
    // Antrian Bunga
    document.getElementById('waitBunga').textContent = `${antrianData[1].waiting} Pasien`;
    
}

// Jalankan saat dashboard dimuat
fetchDashboardStats();

// Refresh data setiap 30 detik untuk simulasi real-time
setInterval(fetchDashboardStats, 30000);