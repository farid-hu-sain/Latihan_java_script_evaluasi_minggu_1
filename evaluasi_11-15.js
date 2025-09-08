// 11.
function hitungRataRata(nilaiSiswa) {
  let total = 0;

  for (let i = 0; i < nilaiSiswa.length; i++) {
    total += nilaiSiswa[i];
  }
  let rataRata = total / nilaiSiswa.length;
  return rataRata;
}

let nilaiKelas = [80, 75, 90, 65, 100, 85, 70, 88, 92, 77,
                  69, 81, 74, 95, 60, 83, 79, 91, 72, 84,
                  78, 66, 89, 93, 87];

console.log("Rata-rata nilai kelas adalah: " + hitungRataRata(nilaiKelas));

// 12. 
function ceknilai(){
    let nilai = Number(prompt("masukkan nilai"))
    if (nilai >= 0 && nilai < 60){
        return "D";
    }
    else if (nilai > 60 && nilai < 69){
        return "C";
    }
    else if (nilai > 70 && nilai < 84){
        return "B";
    }
    else if (nilai >= 85 && nilai <= 100){
        return "A";
    }
    else{
        return "nilai tidak valid"
    } 
}
console.log(ceknilai());

// 13. 
let siswa = [
  { nama: "Ana", nilai: 88 },
  { nama: "Budi", nilai: 92 },
  { nama: "Citra", nilai: 76 }
];
function cari_siswa(nama) {
  let s = siswa.find(x => x.nama.toLowerCase() === nama.toLowerCase());
  return s ? `${s.nama}: ${s.nilai}` : "Tidak ditemukan";
}
console.log(cari_siswa("Budi"));  

// 14.
function hitungRataRata(nilaiSiswa) {
  let total = 0;

  for (let i = 0; i < nilaiSiswa.length; i++) {
    total += nilaiSiswa[i];
  }
  let rataRata = total / nilaiSiswa.length;

  if (rataRata >= 80){
    return "Kelas berhak mendapatkan reward"
  }
  else{
    return "Kelas tidak berhak mendapatkan reward"
  }
}

let nilai1kelas = [80, 75, 90, 65, 100, 85, 70, 88, 92, 77,
                  69, 81, 74, 95, 60, 83, 79, 91, 72, 84,
                  78, 66, 89, 93, 87];

console.log(hitungRataRata(nilai1kelas));

// 15.
function rankingKelas() {
  // Data siswa (nama + nilai)
  let siswa = [
    { nama: "Ana", nilai: 88 },
    { nama: "Budi", nilai: 92 },
    { nama: "Citra", nilai: 76 },
    { nama: "Dewi", nilai: 100 },
    { nama: "Eka", nilai: 85 }
  ];

  siswa.sort(function(a, b) {
    return b.nilai - a.nilai;
  });

  for (let i = 0; i < siswa.length; i++) {
    console.log((i + 1) + ". " + siswa[i].nama + " - " + siswa[i].nilai);
  }
}

rankingKelas();

