// public/js/report.app.js
const historyListBody = document.getElementById('historyListBody');
const prescriptionListBody = document.getElementById('prescriptionListBody');
const doctorFilterSelect = document.getElementById('filterDoctor');
const searchHistoryInput = document.getElementById('searchHistoryInput'); 

// ====================================================
// FAKE DATA (Simulasi Data dari Server)
// ====================================================

// FAKE DATA Riwayat Pertemuan (Disimpan global untuk filtering)
let allHistoryData = [
    { id: 1, date: '2025-11-28', patient: 'Rini Astuti', doctor: 'Dr. Ahmad', diagnosis: 'Flu Berat' },
    { id: 2, date: '2025-11-25', patient: 'Herman T.', doctor: 'Dr. Bunga', diagnosis: 'Scaling Gigi' },
    { id: 3, date: '2025-11-20', patient: 'Joko Susilo', doctor: 'Dr. Ahmad', diagnosis: 'Mata Lelah' },
    { id: 4, date: '2025-11-19', patient: 'Aliya Pranti', doctor: 'Dr. Bunga', diagnosis: 'Sakit Perut' },
];

// FAKE DATA Riwayat Resep
const fakePrescriptionData = [
    { id: 101, date: '2025-11-28', patient: 'Rini Astuti', doctor: 'Dr. Ahmad', totalMedicine: 3, notes: 'Paracetamol, Amoxicillin, Vitamin C' },
    { id: 102, date: '2025-11-25', patient: 'Herman T.', doctor: 'Dr. Bunga', totalMedicine: 1, notes: 'Ibuprofen' },
];


// ====================================================
// FUNGSI UTAMA UNTUK RIWAYAT PERTEMUAN (TAB 1)
// ====================================================

// FUNGSI 1: MEMUAT SEMUA RIWAYAT (Fetch Awal)
async function loadAllHistoryData() {
    // Simulasi fetch data dari server.
    await new Promise(resolve => setTimeout(resolve, 500)); 
    filterReports(); // Panggil filter untuk render pertama
}


// FUNGSI 2: FILTER DAN RENDER TABEL RIWAYAT
function filterReports() {
    // Pastikan input ada sebelum mencoba mengakses valuenya
    const searchTerm = searchHistoryInput && searchHistoryInput.value ? searchHistoryInput.value.toLowerCase() : '';
    const selectedDoctor = doctorFilterSelect.value;

    let filteredData = allHistoryData.filter(item => {
        // Logika Pencarian
        const matchesSearch = searchTerm === '' || 
                              item.patient.toLowerCase().includes(searchTerm) ||
                              item.doctor.toLowerCase().includes(searchTerm) ||
                              item.diagnosis.toLowerCase().includes(searchTerm);
                              
        // Logika Filter Dokter
        const matchesDoctor = selectedDoctor === '' || item.doctor === selectedDoctor;

        return matchesSearch && matchesDoctor;
    });

    renderHistoryTable(filteredData);
}

function renderHistoryTable(dataToRender) {
    historyListBody.innerHTML = '';
    if (dataToRender.length === 0) {
        historyListBody.innerHTML = '<tr><td colspan="5" class="text-center">Tidak ada riwayat yang cocok dengan filter.</td></tr>';
        return;
    }

    dataToRender.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.date}</td>
            <td>${item.patient}</td>
            <td>${item.doctor}</td>
            <td>${item.diagnosis}</td>
            <td><button class="btn btn-sm btn-outline-info" onclick="alert('Melihat detail diagnosis ID ${item.id}')">Detail</button></td>
        `;
        historyListBody.appendChild(row);
    });
}


// ====================================================
// FUNGSI UTAMA UNTUK RIWAYAT RESEP (TAB 2)
// ====================================================
async function fetchPrescriptions() {
    prescriptionListBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Memuat data resep...</td></tr>';
    await new Promise(resolve => setTimeout(resolve, 500)); 

    prescriptionListBody.innerHTML = '';
    if (fakePrescriptionData.length === 0) {
        prescriptionListBody.innerHTML = '<tr><td colspan="5" class="text-center">Tidak ada riwayat resep.</td></tr>';
        return;
    }

    fakePrescriptionData.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.date}</td>
            <td>${item.patient}</td>
            <td>${item.doctor}</td>
            <td><span class="badge bg-success">${item.totalMedicine} Jenis</span></td>
            <td><button class="btn btn-sm btn-outline-success" onclick="alert('${item.notes}')">Lihat Resep</button></td>
        `;
        prescriptionListBody.appendChild(row);
    });
}


// ====================================================
// FUNGSI INI TERKAIT DATA DOKTER DAN STATISTIK (TAB 3)
// ====================================================
async function fetchInitialData() {
    // 1. Isi filter dokter
    try {
        const docResponse = await fetch('/api/doctors');
        const doctors = await docResponse.json();
        
        doctors.forEach(doctor => {
            const option = document.createElement('option');
            option.value = doctor.name;
            option.textContent = doctor.name;
            doctorFilterSelect.appendChild(option);
        });
    } catch (error) {
        console.warn('Gagal memuat daftar dokter untuk filter.');
    }

    // 2. Isi data statistik (Simulasi)
    document.getElementById('statTotalVisit').textContent = '125';
    document.getElementById('statTopDoctor').textContent = 'Dr. Ahmad (45x)';
    document.getElementById('statCriticalStock').textContent = '4 Item';
}


// ====================================================
// INISIALISASI DAN EVENT LISTENERS
// ====================================================
// Event listener untuk pencarian dan filter
if (searchHistoryInput) searchHistoryInput.addEventListener('keyup', filterReports);
if (doctorFilterSelect) doctorFilterSelect.addEventListener('change', filterReports);


loadAllHistoryData(); // Mulai memuat dan merender riwayat pertemuan
fetchPrescriptions(); // Mulai memuat riwayat resep
fetchInitialData(); // Muat data inisial (statistik dan dropdown dokter)