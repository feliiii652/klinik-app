const patientListBody = document.getElementById('patientListBody');
const addPatientBtn = document.getElementById('addPatientBtn');
const patientNameInput = document.getElementById('patientName');

// ----------------------------------------------------
// FUNGSI 1: MENGAMBIL DAN MENAMPILKAN DATA PASIEN
// ----------------------------------------------------
async function fetchPatients() {
    patientListBody.innerHTML = '<tr><td colspan="4" class="loading">Mengambil data dari server...</td></tr>';
    try {
        // Menggunakan jalur relatif, otomatis mengarah ke http://localhost:3004/api/patients
        const response = await fetch('/api/patients'); 
        if (!response.ok) {
            throw new Error('Gagal mengambil data pasien.');
        }
        const patients = await response.json();
        renderPatientTable(patients);
    } catch (error) {
        console.error('Error:', error);
        patientListBody.innerHTML = `<tr><td colspan="4" class="error">❌ Gagal terhubung ke server. (${error.message})</td></tr>`;
    }
}

// Fungsi untuk merender/menampilkan data di tabel HTML
function renderPatientTable(patients) {
    patientListBody.innerHTML = ''; 
    if (patients.length === 0) {
        patientListBody.innerHTML = '<tr><td colspan="4">Tidak ada pasien dalam antrian.</td></tr>';
        return;
    }

    patients.forEach(patient => {
        const row = document.createElement('tr');
        row.className = `status-${patient.status.toLowerCase().replace(/\s/g, '-')}`; 

        row.innerHTML = `
            <td>${patient.id}</td>
            <td>${patient.name}</td>
            <td>${patient.checkIn}</td>
            <td><span class="status-badge">${patient.status}</span></td>
        `;
        patientListBody.appendChild(row);
    });
}

// ----------------------------------------------------
// FUNGSI 2: MENAMBAH PASIEN BARU
// ----------------------------------------------------
async function addPatient() {
    const name = patientNameInput.value.trim();
    if (!name) {
        alert('Nama pasien tidak boleh kosong!');
        return;
    }

    try {
        const response = await fetch('/api/patients', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name: name })
        });

        if (!response.ok) {
            throw new Error('Gagal menambahkan pasien.');
        }

        patientNameInput.value = ''; 
        fetchPatients(); 

    } catch (error) {
        console.error('Error saat menambah pasien:', error);
        alert('Gagal menambahkan pasien. Cek koneksi server.');
    }
}

// ----------------------------------------------------
// INISIALISASI
// ----------------------------------------------------
fetchPatients(); 
addPatientBtn.addEventListener('click', addPatient);
setInterval(fetchPatients, 10000);