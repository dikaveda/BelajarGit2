class buah {
  constructor(Warna, rasa, nama) {
    this.Warna = Warna;
    this.rasa = rasa;
    this.nama = nama;
  }

  jenis() {
    // Tambahkan tanda kurung ( ) di sini
    console.log(`buah ini berwarna ${this.Warna}, rasanya ${this.rasa}, dan bernama ${this.nama}`);
  }
}

const buah1 = new buah("kuning", "asem", "jeruk");
const buah2 = new buah("ungu", "manis", "manggis");

buah1.jenis();
buah2.jenis();