class motor {
    constructor(merk, warna, tahun) {
        this.merk = merk;
        this.warna = warna;
        this.tahun = tahun;
    }
    jenis() {
        console.log(`motor ini bermerk ${this.merk}, warnanya ${this.warna}, dan tahun produksinya ${this.tahun}`);
    }
}

class motorSport extends motor {
    constructor(merk, warna, tahun, kecepatan) {
        super(merk, warna, tahun);
        this.kecepatan = kecepatan;
    }
    kecepatanMaksimal() {
        console.log(`motor ${this.merk} memiliki kecepatan maksimal ${this.kecepatan} km/h`);
    }
}

const cbr = new motorSport("honda cbr 250 rr", "merah", 2020, 180);
cbr.jenis();
cbr.kecepatanMaksimal();

const motor1 = new motor("honda cbr 250 rr", "merah", 2020);
const motor2 = new motor("yamaha r15", "biru", 2021);

motor1.jenis();
motor2.jenis();