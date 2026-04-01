/**
 * BLUEFORGE SYSTEMS - GYM ENGINE v1.0
 * Logic for BMI Analysis & WhatsApp Integration
 */

// 1. BMI CALCULATOR LOGIC
function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const heightCm = parseFloat(document.getElementById('height').value);
    const resultArea = document.getElementById('bmi-result-area');
    
    if (weight > 0 && heightCm > 0) {
        // Rumus OSN: BMI = kg / m^2
        const heightM = heightCm / 100;
        const bmi = (weight / (heightM * heightM)).toFixed(1);
        
        // Munculkan Result Area
        resultArea.style.display = 'block';
        document.getElementById('bmi-val').innerText = bmi;
        
        const statusText = document.getElementById('bmi-status');
        const pointer = document.getElementById('bmi-dot');
        
        let status = "";
        let color = "";
        let position = "";

        // Penentuan Status Berdasarkan Standar WHO
        if (bmi < 18.5) {
            status = "UNDERWEIGHT - GAIN PHASE REQUIRED";
            color = "#ffcc00"; // Kuning
            position = "15%";
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            status = "NORMAL - OPTIMAL COMPOSITION";
            color = "#ccff00"; // Electric Lime
            position = "50%";
        } else if (bmi >= 25 && bmi <= 29.9) {
            status = "OVERWEIGHT - CUT PHASE SUGGESTED";
            color = "#ff8800"; // Orange
            position = "75%";
        } else {
            status = "OBESE - INTENSIVE TRAINING REQUIRED";
            color = "#ff3300"; // Merah
            position = "95%";
        }

        // Update UI secara Real-time
        statusText.innerText = status;
        statusText.style.color = color;
        pointer.style.left = position;
        pointer.style.backgroundColor = color;
        pointer.style.boxShadow = `0 0 20px ${color}`;

        // Smooth Scroll ke hasil agar user tidak bingung
        resultArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
    } else {
        alert("Mohon masukkan angka berat dan tinggi yang valid, Warrior!");
    }
}

// 2. WHATSAPP ENROLLMENT SYSTEM
function sendToWhatsApp() {
    // Ambil input dari form pendaftaran
    const name = document.getElementById('memberName').value;
    const phone = document.getElementById('memberPhone').value;
    const pack = document.getElementById('memberPackage').value;
    const goal = document.getElementById('memberGoal').value;
    const note = document.getElementById('memberNote').value;

    // Validasi input wajib
    if (!name || !phone) {
        alert("Mohon lengkapi Nama dan Nomor WhatsApp Anda.");
        return;
    }

    // KONFIGURASI: Ganti dengan nomor WA admin gym (format: 628xxx)
    const adminWA = "628123456789"; 

    // Formatting Pesan (Gunakan %0A untuk Baris Baru)
    const text = `Halo *FORGE GYM*!%0A` +
                 `Saya ingin mendaftar sebagai member baru.%0A%0A` +
                 `*--- PROFIL PENDAFTAR ---*%0A` +
                 `*Nama:* ${name}%0A` +
                 `*No. HP:* ${phone}%0A` +
                 `*Paket:* ${pack}%0A` +
                 `*Goal:* ${goal}%0A` +
                 `*Catatan:* ${note || "-"}%0A%0A` +
                 `Mohon informasi jadwal kunjungan dan metode pembayarannya. Terima kasih!`;

    // Eksekusi Link WhatsApp API
    const waURL = `https://wa.me/${adminWA}?text=${text}`;
    
    // Buka di tab baru
    window.open(waURL, '_blank');
}

// 3. UI ENHANCEMENT (Optional)
// Menambahkan efek transparansi navbar saat scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = "15px 8%";
        nav.style.background = "rgba(5, 5, 5, 0.95)";
    } else {
        nav.style.padding = "20px 8%";
        nav.style.background = "rgba(10, 10, 10, 0.85)";
    }
});