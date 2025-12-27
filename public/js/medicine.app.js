// public/js/medicine.app.js
const medicineListBody = document.getElementById('medicineListBody');
const medicineForm = document.getElementById('medicineForm');

// ----------------------------------------------------
// FUNGSI 1: MENGAMBIL DAN MENAMPILKAN DATA OBAT
// ----------------------------------------------------
async function fetchMedicines() {
    medicineListBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Mengambil data obat...</td></tr>';
    try {
        const response = await fetch('/api/medicines'); 
        const medicines = await response.json();
        renderMedicineTable(medicines);
    } catch (error) {
        console.error('Error fetching medicines:', error);
        medicineListBody.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Gagal terhubung ke server Obat.</td></tr>';
    }
}

function renderMedicineTable(medicines) {
    medicineListBody.innerHTML = ''; 
    medicines.forEach(medicine => {
        const row = document.createElement('tr');
        
        let stockClass = '';
        if (medicine.stock < 100) {
            stockClass = 'table-warning'; // Stok menipis
        } else if (medicine.stock === 0) {
            stockClass = 'table-danger'; // Stok habis
        }
        
        row.className = stockClass;

        row.innerHTML = `
            <td>${medicine.id}</td>
            <td>${medicine.name}</td>
            <td><span class="fw-bold">${medicine.stock}</span></td>
            <td>${medicine.unit}</td>
            <td>${medicine.expiryDate}</td>
        `;
        medicineListBody.appendChild(row);
    });
}

// ----------------------------------------------------
// FUNGSI 2: MENAMBAHKAN OBAT BARU
// ----------------------------------------------------
medicineForm.addEventListener('submit', async function(e) {
    e.preventDefault(); 
    
    const newMedicine = {
        name: document.getElementById('medicineName').value,
        stock: parseInt(document.getElementById('initialStock').value),
        unit: document.getElementById('unit').value,
        expiryDate: document.getElementById('expiryDate').value
    };

    try {
        // Karena API /api/medicines kita hanya memiliki GET dan PUT,
        // kita perlu membuat POST di server.js (atau simulasi POST di sini)
        // Untuk saat ini, kita akan simulasikan sukses:
        
        alert(`Simulasi sukses: Obat ${newMedicine.name} dengan stok ${newMedicine.stock} ditambahkan.`);
        medicineForm.reset(); 
        fetchMedicines(); 

    } catch (error) {
        console.error('Error submitting medicine data:', error);
        alert('Terjadi kesalahan koneksi saat mengirim data.');
    }
});

// ----------------------------------------------------
// INISIALISASI
// ----------------------------------------------------
fetchMedicines();