
function validasiTransaksiKartuKredit(transaksi) {
    const { 
        statusKartu, 
        jenisMerchant, 
        lokasi, 
        nominal,
        kodeCVV,
        transactionId 
    } = transaksi;
    
    // Cek status kartu terlebih dahulu
    if (statusKartu === "blokir") {
        return {
            status: "REJECTED",
            reason: "Kartu dalam status blokir",
            action: "Hubungi bank untuk aktivasi",
            code: "CARD_BLOCKED"
        };
    }
    
    if (statusKartu === "expired") {
        return {
            status: "REJECTED",
            reason: "Masa berlaku kartu telah habis",
            action: "Ajukan perpanjangan kartu",
            code: "CARD_EXPIRED"
        };
    }
    
    // Cek jenis merchant dan nominal
    let needVerification = false;
    let verificationMethod = "";
    let reason = "";
    
    switch(jenisMerchant) {
        case "ecommerce":
            if (nominal > 5000000) {
                needVerification = true;
                verificationMethod = "3D Secure";
                reason = "Nominal transaksi > Rp 5.000.000 di e-commerce";
            }
            break;
        case "travel":
            if (lokasi === "luar negeri" && nominal > 10000000) {
                needVerification = true;
                verificationMethod = "OTP + Biometrik";
                reason = "Transaksi travel luar negeri dengan nominal besar";
            }
            break;
        case "elektronik":
            if (nominal > 15000000) {
                needVerification = true;
                verificationMethod = "Call Center Verification";
                reason = "Transaksi elektronik > Rp 15.000.000";
            }
            break;
        case "toko_fisik":
            if (lokasi === "dalam negeri" && nominal < 1000000) {
                // Auto approve, tidak perlu verifikasi
                needVerification = false;
            } else if (nominal > 20000000) {
                needVerification = true;
                verificationMethod = "PIN + OTP";
                reason = "Nominal transaksi > Rp 20.000.000 di toko fisik";
            }
            break;
        default:
            if (nominal > 5000000) {
                needVerification = true;
                verificationMethod = "Standard OTP";
                reason = "Merchant tidak dikenal dengan nominal > Rp 5.000.000";
            }
    }
    
    console.log(`=== VALIDASI TRANSAKSI ID: ${transactionId} ===`);
    console.log(`Merchant: ${jenisMerchant}`);
    console.log(`Lokasi: ${lokasi}`);
    console.log(`Nominal: Rp ${nominal.toLocaleString()}`);
    
    if (!needVerification) {
        console.log(`✅ STATUS: APPROVED`);
        console.log(`Transaksi diproses secara otomatis`);
        return { status: "APPROVED", needVerification: false };
    } else {
        console.log(`⚠️ STATUS: NEED VERIFICATION`);
        console.log(`Alasan: ${reason}`);
        console.log(`Metode: ${verificationMethod}`);
        console.log(`Silakan buka aplikasi bank untuk verifikasi`);
        return { 
            status: "NEED_VERIFICATION", 
            needVerification: true, 
            verificationMethod, 
            reason 
        };
    }
}

// Contoh penggunaan
const transaksi = {
    statusKartu: "aktif",
    jenisMerchant: "travel",
    lokasi: "luar negeri",
    nominal: 15000000,
    kodeCVV: "123",
    transactionId: "TXN123456"
};

validasiTransaksiKartuKredit(transaksi);

