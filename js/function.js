function salam(nama, alamat) {
    console.log(`nama saya, ${nama}.
        anda berasal dari ,${alamat}`)
}
function penambahan(nilai1, nilai2) {
    return nilai1 + nilai2
}

let nilai1 = 1;
let nilai2 = 2;
let hasil = penambahan(nilai1, nilai2)
console.log(`hasil dari penambahan ${nilai1} + ${nilai2} = ${hasil}`);

const penambahan = (nilai1, nilai2) => nilai1 + nilai2;

console.log(`hasil dari penambahan 3 + 5 = ${penambahan(3, 5)}`);


salam("dika","jepang" ) 