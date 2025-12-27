// public/js/patient.app.js
const patientListBody = document.getElementById('patientListBody');
const patientForm = document.getElementById('patientForm');
const newPatientNameInput = document.getElementById('newPatientName');
const searchInput = document.getElementById('searchPatient'); 

// Inisialisasi Modal Bootstrap
const detailModalElement = document.getElementById('patientDetailModal');
// Pastikan Modal hanya diinisialisasi jika elemen ada di DOM
const detailModal = detailModalElement ? new bootstrap.Modal(detailModalElement) : null; 

let allPatients = []; // Menyimpan semua data pasien untuk filtering


// ----------------------------------------------------
// FUNGSI 1 & 2: MENGAMBIL, FILTER, DAN RENDER TABEL
// ----------------------------------------------------
async function fetchPatients() {
    try {
        const response = await fetch('/api/patients'); 
        allPatients = await response.json(); 
        filterPatients();
    } catch (error) {
        console.error('Error fetching patients:', error);
        patientListBody.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Gagal terhubung ke server Antrian.</td></tr>';
    }
}

function filterPatients() {
    const searchTerm = searchInput.value ? searchInput.value.toLowerCase() : '';
    
    const filteredPatients = allPatients.filter(patient =>
        patient.name.toLowerCase().includes(searchTerm) || 
        String(patient.id).includes(searchTerm)
    );
    
    renderPatientTable(filteredPatients);
}

function renderPatientTable(patientsToRender) {
    patientListBody.innerHTML = ''; 
    
    if (patientsToRender.length === 0) {
        patientListBody.innerHTML = '<tr><td colspan="5" class="text-center">Tidak ada pasien dalam antrian yang cocok dengan pencarian.</td></tr>';
        return;
    }

    patientsToRender.forEach(patient => {
        const row = document.createElement('tr');
        let statusBadgeClass;
        
        switch (patient.status) {
            case 'Menunggu Dokter':
                statusBadgeClass = 'bg-warning text-dark';
                break;
            case 'Dalam Perawatan':
                statusBadgeClass = 'bg-info';
                break;
            case 'Selesai':
                statusBadgeClass = 'bg-success';
                break;
            default:
                statusBadgeClass = 'bg-secondary';
        }

        row.innerHTML = `
            <td>${patient.id}</td>
            <td>${patient.name}</td>
            <td>${patient.checkIn}</td>
            <td><span class="badge ${statusBadgeClass}">${patient.status}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-2" onclick="showPatientDetails(${patient.id})">Lihat</button>
                ${patient.status !== 'Selesai' ? 
                    `<button class="btn btn-sm btn-outline-success" onclick="updatePatientStatus(${patient.id}, 'Selesai')">Selesai</button>` 
                    : `<button class="btn btn-sm btn-outline-secondary" disabled>Selesai</button>`}
            </td>
        `;
        patientListBody.appendChild(row);
    });
}

// ----------------------------------------------------
// FUNGSI 3: MENAMPILKAN DETAIL PASIEN (Lihat)
// ----------------------------------------------------
async function showPatientDetails(id) {
    // Ambil detail pasien dari array lokal (simulasi cepat)
    const patient = allPatients.find(p => p.id === id);
    if (!patient) return alert('Pasien tidak ditemukan!');

    // Isi konten modal
    document.getElementById('modalPatientId').textContent = patient.id;
    document.getElementById('modalPatientName').textContent = patient.name;
    document.getElementById('modalPatientStatus').textContent = patient.status;
    document.getElementById('modalPatientComplaint').textContent = patient.complaint || 'Tidak ada keluhan tercatat.';
    document.getElementById('modalPatientCheckIn').textContent = patient.checkIn;

    // Tampilkan modal
    if (detailModal) {
        detailModal.show();
    }
}

// ----------------------------------------------------
// FUNGSI 4: UPDATE STATUS PASIEN (Selesai)
// ----------------------------------------------------
async function updatePatientStatus(id, newStatus) {
    if (!confirm(`Yakin ingin mengubah status Pasien ID ${id} menjadi "${newStatus}"?`)) {
        return;
    }
    
    try {
        const response = await fetch(`/api/patients/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        
        if (response.ok) {
            // Update array lokal dan render ulang
            const patientIndex = allPatients.findIndex(p => p.id === id);
            if (patientIndex !== -1) {
                allPatients[patientIndex].status = newStatus;
            }
            fetchPatients(); // Muat ulang data
            alert(`Status Pasien ID ${id} berhasil diupdate menjadi ${newStatus}.`);
        } else {
            alert('Gagal mengupdate status.');
        }

    } catch (error) {
        console.error('Error updating status:', error);
        alert('Terjadi kesalahan koneksi saat mengupdate status.');
    }
}


// ----------------------------------------------------
// FUNGSI 5: MENAMBAHKAN PASIEN BARU
// ----------------------------------------------------
patientForm.addEventListener('submit', async function(e) {
    e.preventDefault(); 
    const name = newPatientNameInput.value.trim();
    
    try {
        const response = await fetch('/api/patients', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: name, complaint: document.getElementById('patientComplaint').value })
        });

        if (response.ok) {
            newPatientNameInput.value = ''; 
            document.getElementById('patientComplaint').value = '';
            fetchPatients(); 
            alert('Pasien berhasil ditambahkan ke antrian!');
        } else {
            alert('Gagal menambahkan pasien. Cek server.');
        }
    } catch (error) {
        console.error('Error saat menambah pasien:', error);
    }
});

// ----------------------------------------------------
// INISIALISASI
// ----------------------------------------------------
fetchPatients(); 
setInterval(fetchPatients, 10000); // Refresh data tiap 10 detik 