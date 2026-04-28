class motor {
    constructor(nama) {
        this.nama = nama
    }
    manfaat() {
        throw new Error("Method manfaat() harus diimplementasikan")
    }
}

class Honda extends motor {
    manfaat() {
        console.log(`${this.nama} Baik untuk kecepatan`)
    }
}

class Harley extends motor {
}

const honda = new Honda("Honda CBR 250 RR")
const harley = new Harley("Harley Davidson")

honda.manfaat()
harley.manfaat()