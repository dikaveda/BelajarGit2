class mobil {
    #stok;
    constructor(nama, stok) {
        this.nama = nama;
        this.#stok = stok;
    }

    getStok() {
        return this.#stok;
    }

    setStok(jumlah) {
        if (jumlah < 0) {
            console.log("Stok tidak boleh negatif");
        } else {
            this.#stok = jumlah;
        }
    }
}

const honda = new mobil("honda", 15);
honda.setStok(-20);

honda.setStok(25);
console.log(honda.getStok());   