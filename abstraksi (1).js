class Buah {
    constructor(nama) {
        this.nama = nama
    }
    manfaat() {
        throw new Error("Method manfaat() harus diimplementasikan")
    }
}

class Apel extends Buah {
    manfaat() {
        console.log(`${this.nama} Baik untuk pencernaan`)
    }
}

class Pisang extends Buah {
    manfaat() {
        console.log(`${this.nama} Menambah nergi`)
    }
}

const apel = new Apel("Apel")
const pisang = new Pisang("Pisang")

apel.manfaat()
pisang.manfaat()