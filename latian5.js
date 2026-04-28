
function hitungLembur(shift, jamLembur, isHariLibur = false, posisi = "agent") {
    // Validasi jam lembur maksimal
    if (jamLembur > 4) {
        console.log(`⚠️ Peringatan: Lembur melebihi batas maksimal (4 jam)`);
        console.log(`Hanya 4 jam pertama yang akan dihitung`);
        jamLembur = 4;
    }
    
    let bonusPerJam;
    let namaShift;
    
    // Tentukan bonus per jam berdasarkan shift
    switch(shift) {
        case 1:
            namaShift = "Pagi (08:00 - 16:00)";
            bonusPerJam = 25000;
            break;
        case 2:
            namaShift = "Siang (16:00 - 00:00)";
            bonusPerJam = 35000;
            break;
        case 3:
            namaShift = "Malam (00:00 - 08:00)";
            bonusPerJam = 50000;
            break;
        default:
            return "Error: Shift tidak valid (1-3)";
    }
    
    // Bonus tambahan untuk posisi tertentu
    let bonusPosisi = 0;
    if (posisi === "team_leader") {
        bonusPosisi = 5000;
    } else if (posisi === "supervisor") {
        bonusPosisi = 10000;
    }
    
    // Hitung total bonus per jam dengan mempertimbangkan hari libur
    let totalBonusPerJam = bonusPerJam + bonusPosisi;
    if (isHariLibur) {
        totalBonusPerJam *= 2;
    }
    
    let totalBonusLembur = jamLembur * totalBonusPerJam;
    
    // Cek waktu istirahat untuk shift malam
    let peringatanIstirahat = "";
    if (shift === 3 && jamLembur >= 2) {
        peringatanIstirahat = "⚠️ Perhatian: Pastikan karyawan mendapat istirahat cukup setelah shift malam dengan lembur";
    }
    
    console.log("=== PERHITUNGAN LEMBUR ===");
    console.log(`Shift: ${namaShift}`);
    console.log(`Jam Lembur: ${jamLembur} jam`);
    console.log(`Status Hari: ${isHariLibur ? "LIBUR NASIONAL" : "HARI KERJA"}`);
    console.log(`Posisi: ${posisi.toUpperCase()}`);
    console.log(`Bonus per Jam: Rp ${totalBonusPerJam.toLocaleString()}`);
    console.log(`Total Bonus Lembur: Rp ${totalBonusLembur.toLocaleString()}`);
    if (peringatanIstirahat) console.log(peringatanIstirahat);
    
    return {
        shift: namaShift,
        jamLembur,
        bonusPerJam: totalBonusPerJam,
        totalBonus: totalBonusLembur,
        isHariLibur
    };
}

// Contoh penggunaan
hitungLembur(3, 3, true, "agent");
hitungLembur(1, 2, false, "team_leader");

