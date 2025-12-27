const doctorListBody = document.getElementById('doctorListBody');
const doctorForm = document.getElementById('doctorForm');

// ----------------------------------------------------
// FUNGSI 1: MENGAMBIL DAN MENAMPILKAN DAFTAR DOKTER
// ----------------------------------------------------
async function fetchDoctors() {
    doctorListBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Mengambil data dokter dari server...</td></tr>';
    try {
        const response = await fetch('/api/doctors');
        if (!response.ok) {
            throw new Error('Gagal mengambil data dokter.');
        }
        const doctors = await response.json();
        renderDoctorTable(doctors);
    } catch (error) {
        console.error('Error fetching doctors:', error);
        doctorListBody.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Gagal terhubung ke server Data Dokter.</td></tr>';
    }
}

function renderDoctorTable(doctors) {
    doctorListBody.innerHTML = '';
    if (doctors.length === 0) {
        doctorListBody.innerHTML = '<tr><td colspan="5" class="text-center">Tidak ada data dokter yang terdaftar.</td></tr>';
        return;
    }

    doctors.forEach(doctor => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${doctor.id}</td>
            <td>${doctor.name}</td>
            <td><span class="badge bg-secondary">${doctor.specialization}</span></td>
            <td>${doctor.schedule}</td>
            <td>${doctor.phone || '-'}</td>
        `;
        doctorListBody.appendChild(row);
    });
}


// ----------------------------------------------------
// FUNGSI 2: MENAMBAHKAN DOKTER BARU
// ----------------------------------------------------
doctorForm.addEventListener('submit', async function(e) {
    e.preventDefault(); // Mencegah reload halaman

    const newDoctor = {
        name: document.getElementById('doctorName').value,
        specialization: document.getElementById('specialization').value,
        schedule: document.getElementById('schedule').value,
        phone: document.getElementById('phone').value
    };

    try {
        const response = await fetch('/api/doctors', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newDoctor)
        });

        if (response.ok) {
            alert('Data Dokter berhasil ditambahkan!');
            doctorForm.reset(); // Reset form
            fetchDoctors(); // Muat ulang daftar dokter
        } else {
            alert('Gagal menambahkan Dokter. Silakan coba lagi.');
        }
    } catch (error) {
        console.error('Error submitting doctor data:', error);
        alert('Terjadi kesalahan koneksi saat mengirim data.');
    }
});


// ----------------------------------------------------
// INISIALISASI
// ----------------------------------------------------
fetchDoctors();