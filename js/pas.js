const hargaAwal =  200000;
const diskon = 0.2; // 20%
const diskonMember = 0.1 // 10%
const hargaAkhir = hargaAwal - (hargaAwal * diskon);
const hargaAkhirMember = hargaAkhir - (hargaAkhir * diskonMember);


const IsMember = true;

if (IsMember === true) {
    console.log(`Harga awal ${hargaAwal}`);
    console.log(`diskon utama ${diskon}`)
    console.log(`harga setelah diskon utama Rp ${hargaAkhir}`);
    console.log(`diskon tambahan 10% diberikan ${IsMember}` );
    console.log(`harga akhir adalah Rp ${hargaAkhirMember}`);
} else {
    console.log(`Harga awal ${hargaAwal}`);
    console.log(`diskon utama ${diskon}`)
    console.log(`harga setelah diskon utama Rp ${hargaAkhir}`);
    console.log(`diskon tambahan 10% diberikan ${IsMember}` );
    console.log(`harga akhir adalah Rp ${hargaAkhir}`);
}