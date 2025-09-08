// 21.
function biayaPerPertemuan() {
  let paket = [
    { nama: "Basic", harga: 500000, pertemuan: 4 },
    { nama: "Standard", harga: 800000, pertemuan: 8 },
    { nama: "Premium", harga: 1200000, pertemuan: 12 }
  ];

  for (let i = 0; i < paket.length; i++) {
    let biaya = paket[i].harga / paket[i].pertemuan;
    console.log(paket[i].nama + ": Rp" + biaya + " per pertemuan");
  }
}
biayaPerPertemuan();

// 22. 
function cicilan(paket, bayarSekarang, sudahBayar) {
  let paketKursus = [
    { nama: "Basic", harga: 500000, cicilan: 2 },
    { nama: "Standard", harga: 800000, cicilan: 3 },
    { nama: "Premium", harga: 1200000, cicilan: 4 }
  ];

  let pilih = null;
  for (let i = 0; i < paketKursus.length; i++) {
    if (paketKursus[i].nama.toLowerCase() === paket.toLowerCase()) {
      pilih = paketKursus[i];
      break;
    }
  }
  if (!pilih) return "Paket tidak ditemukan";

  let cicilanPerKali = pilih.harga / pilih.cicilan;
  let sisa = pilih.harga - (sudahBayar + bayarSekarang);

  return "Paket: " + pilih.nama +
         "\nCicilan per kali: Rp" + Math.round(cicilanPerKali) +
         "\nBayar sekarang: Rp" + bayarSekarang +
         "\nSisa bayar: Rp" + (sisa > 0 ? sisa : 0);
}
console.log(cicilan("Standard", 300000, 200000));

// 23. 
let kelas = [
  { nama: "A", kapasitas: 20, terisi: 0 },
  { nama: "B", kapasitas: 15, terisi: 0 },
  { nama: "C", kapasitas: 25, terisi: 0 }
];

function daftarPeserta(namaPeserta) {
  for (let i = 0; i < kelas.length; i++) {
    if (kelas[i].terisi < kelas[i].kapasitas) {
      kelas[i].terisi++;
      return namaPeserta + " ditempatkan di Ruang " + kelas[i].nama;
    }
  }
  return "Maaf, semua kelas penuh";
}
console.log(daftarPeserta("Andi"));
console.log(daftarPeserta("Budi"));
console.log(daftarPeserta("Citra"));


// 24.
let absensi = [
  { nama: "Andi", hadir: 18, totalPertemuan: 20 },
  { nama: "Budi", hadir: 15, totalPertemuan: 20 },
  { nama: "Citra", hadir: 20, totalPertemuan: 20 },
  { nama: "Dewi", hadir: 12, totalPertemuan: 20 }
];              
function persentaseKehadiran(data) {
  for (let i = 0; i < data.length; i++) {
    let siswa = data[i];
    let persentase = (siswa.hadir / siswa.totalPertemuan) * 100;
    console.log(siswa.nama + ": " + persentase.toFixed(2) + "% hadir");
  }
} 
persentaseKehadiran(absensi);

// 25.
let siswa = [];

function daftarSiswa(nama, paket) {
  let totalPertemuan = paket === "Basic" ? 4 : paket === "Standard" ? 8 : 12;
  siswa.push({ nama, paket, bayar: 0, kelas: null, hadir: 0, totalPertemuan });
  console.log(nama + " daftar paket " + paket);
}

function bayarSiswa(nama, jumlah) {
  for (let i = 0; i < siswa.length; i++) {
    if (siswa[i].nama === nama) {
      siswa[i].bayar += jumlah;
      let harga = siswa[i].paket === "Basic" ? 500000 : siswa[i].paket === "Standard" ? 800000 : 1200000;
      let sisa = harga - siswa[i].bayar;
      console.log(nama + " bayar: Rp" + jumlah + ", sisa: Rp" + (sisa > 0 ? sisa : 0));
      return;
    }
  }
}

function tempatkanSiswa(nama, kelasArray) {
  for (let i = 0; i < siswa.length; i++) {
    if (siswa[i].nama === nama && !siswa[i].kelas) {
      for (let j = 0; j < kelasArray.length; j++) {
        if (kelasArray[j].terisi < kelasArray[j].kapasitas) {
          kelasArray[j].terisi++;
          siswa[i].kelas = kelasArray[j].nama;
          console.log(nama + " masuk Ruang " + kelasArray[j].nama);
          return;
        }
      }
      console.log("Semua kelas penuh");
    }
  }
}

function absen(nama) {
  for (let i = 0; i < siswa.length; i++) {
    if (siswa[i].nama === nama) {
      siswa[i].hadir++;
      let persen = (siswa[i].hadir / siswa[i].totalPertemuan) * 100;
      console.log(nama + " hadir: " + siswa[i].hadir + "/" + siswa[i].totalPertemuan + " (" + persen.toFixed(2) + "%)");
      return;
    }
  }
}

function laporan() {
  console.log("=== Laporan Siswa ===");
  for (let i = 0; i < siswa.length; i++) {
    let s = siswa[i];
    let harga = s.paket === "Basic" ? 500000 : s.paket === "Standard" ? 800000 : 1200000;
    let sisa = harga - s.bayar;
    let persen = (s.hadir / s.totalPertemuan) * 100;
    console.log(
      s.nama + " | Paket: " + s.paket + " | Kelas: " + s.kelas +
      " | Bayar: Rp" + s.bayar + " | Sisa: Rp" + (sisa > 0 ? sisa : 0) +
      " | Kehadiran: " + persen.toFixed(2) + "%"
    );
  }
}

daftarSiswa("Andi", "Standard");
daftarSiswa("Budi", "Premium");

bayarSiswa("Andi", 300000);
tempatkanSiswa("Andi", kelas);
absen("Andi");
absen("Andi");

bayarSiswa("Budi", 500000);
tempatkanSiswa("Budi", kelas);
absen("Budi");

laporan();






