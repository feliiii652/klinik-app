const appointmentListBody = document.getElementById('appointmentListBody');
const appointmentForm = document.getElementById('appointmentForm');
const doctorSelect = document.getElementById('doctorName');

// ----------------------------------------------------
// FUNGSI 1: MENGISI DROPDOWN DOKTER
// ----------------------------------------------------
async function fetchDoctorsForDropdown() {
    try {
        const response = await fetch('/api/doctors');
        const doctors = await response.json();
        
        // Kosongkan dan isi ulang dropdown
        doctorSelect.innerHTML = '<option value="">-- Pilih Dokter --</option>';
        doctors.forEach(doctor => {
            const option = document.createElement('option');
            option.value = doctor.name;
            option.textContent = `${doctor.name} (${doctor.specialization})`;
            doctorSelect.appendChild(option);
        });
    } catch (error) {
        console.error('Gagal memuat daftar dokter:', error);
        doctorSelect.innerHTML = '<option value="">Gagal memuat</option>';
    }
}

// ----------------------------------------------------
// FUNGSI 2: MENGAMBIL DAN MENAMPILKAN JANJI TEMU
// ----------------------------------------------------
async function fetchAppointments() {
    appointmentListBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Mengambil data janji temu...</td></tr>';
    try {
        const response = await fetch('/api/appointments');
        const appointments = await response.json();
        renderAppointmentTable(appointments);
    } catch (error) {
        console.error('Error fetching appointments:', error);
        appointmentListBody.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Gagal terhubung ke server Janji Temu.</td></tr>';
    }
}

function renderAppointmentTable(appointments) {
    appointmentListBody.innerHTML = '';
    if (appointments.length === 0) {
        appointmentListBody.innerHTML = '<tr><td colspan="5" class="text-center">Tidak ada janji temu terjadwal.</td></tr>';
        return;
    }

    appointments.forEach(appt => {
        const row = document.createElement('tr');
        // Simulasikan status berdasarkan tanggal (sederhana)
        const statusClass = (new Date(appt.date) >= new Date()) ? 'badge bg-info' : 'badge bg-secondary';
        const statusText = (new Date(appt.date) >= new Date()) ? 'Terjadwal' : 'Selesai';
        
        row.innerHTML = `
            <td>${appt.id}</td>
            <td>${appt.patientName}</td>
            <td>${appt.doctorName}</td>
            <td>${appt.date} pukul ${appt.time}</td>
            <td><span class="${statusClass}">${statusText}</span></td>
        `;
        appointmentListBody.appendChild(row);
    });
}


// ----------------------------------------------------
// FUNGSI 3: MENAMBAHKAN JANJI TEMU BARU
// ----------------------------------------------------
appointmentForm.addEventListener('submit', async function(e) {
    e.preventDefault(); // Mencegah reload halaman

    const newAppointment = {
        patientName: document.getElementById('patientName').value,
        doctorName: doctorSelect.value,
        appointmentDate: document.getElementById('appointmentDate').value,
        appointmentTime: document.getElementById('appointmentTime').value,
        reason: document.getElementById('reason').value
    };

    try {
        const response = await fetch('/api/appointments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newAppointment)
        });

        if (response.ok) {
            alert('Janji Temu berhasil ditambahkan!');
            appointmentForm.reset(); // Reset form
            fetchAppointments(); // Muat ulang daftar
        } else {
            alert('Gagal menambahkan Janji Temu. Silakan coba lagi.');
        }
    } catch (error) {
        console.error('Error submitting appointment:', error);
        alert('Terjadi kesalahan koneksi saat mengirim data.');
    }
});


// ----------------------------------------------------
// INISIALISASI
// ----------------------------------------------------
fetchDoctorsForDropdown(); 
fetchAppointments();