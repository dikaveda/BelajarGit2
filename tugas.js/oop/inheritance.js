class buah {
    constructor(Warna, rasa, nama) {
        this.Warna = Warna;
        this.rasa = rasa;
        this.nama = nama;
    }
    jenis() {
        console.log(`buah ini berwarna ${this.Warna}, rasanya ${this.rasa}, dan bernama ${this.nama}`);
    }
} 

class buahJeruk extends buah {
    constructor(Warna, rasa, nama, vitamin) {
        super(Warna, rasa, nama);
        this.vitamin = vitamin;
    }
    kandungan() {
        console.log(`buah ${this.nama} mengandung vitamin ${this.vitamin}`);
    }
}



const jeruk = new buahJeruk("oranye", "asem", "jeruk", "C");
jeruk.jenis();
jeruk.kandungan();

const buah1 = new buah("kuning", "asem", "jeruk");
const buah2 = new buah("ungu", "manis", "manggis");

buah1.jenis();
buah2.jenis();