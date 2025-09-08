// 16. 
function hitungService(ringan, sedang, berat) {
  const hargaRingan = 50000, waktuRingan = 2;
  const hargaSedang = 100000, waktuSedang = 4;
  const hargaBerat  = 200000, waktuBerat  = 8;

  let totalPendapatan = (ringan * hargaRingan) +
                        (sedang * hargaSedang) +
                        (berat  * hargaBerat);

  let totalWaktu = (ringan * waktuRingan) +
                   (sedang * waktuSedang) +
                   (berat  * waktuBerat);

  return "Total pendapatan: Rp" + totalPendapatan +
         " Total waktu: " + totalWaktu + " jam";
}

console.log(hitungService(3, 2, 1));

// 17. 
function cekBengkel(jamKerja, estimasiMotor) {
  let totalWaktu = 0;

  for (let i = 0; i < estimasiMotor.length; i++) {
    totalWaktu = totalWaktu + estimasiMotor[i];
  }

  console.log("Total waktu yang dibutuhkan:", totalWaktu, "jam");

  if (totalWaktu <= jamKerja) {
    return "Semua motor selesai hari ini";
  } else {
    return "Tidak cukup waktu, sebagian harus besok";
  }
}


let motorHariIni = [2, 1, 3, 2]; 
console.log(cekBengkel(8, motorHariIni));

// 18.
function antrian(orang){
    for (let i = 0; i <orang.length; i++ ){
    console.log("Daftar antrian ke-" + (i + 1) + ": " + orang[i]);
    }
}
let nama = ["bowo", "kowi", "bran"]
antrian(nama)

// 19.
function garansibengkel(garansi) {
  if (garansi > 30) {
    return "garansi berakhir";
  } else if (garansi > 14) {
    return "service berat";
  } else if (garansi > 7) {
    return "service sedang";
  } else if (garansi > 0) {
    return "service ringan";
  } else {
    return "garansi berakhir";
  }
}

console.log(garansibengkel(10)); 

// 20. 
let serviceHarian = [
  { motor: "Motor A", jenis: "ringan", biaya: 100000 },
  { motor: "Motor B", jenis: "sedang", biaya: 200000 },
  { motor: "Motor C", jenis: "berat", biaya: 300000 },
  { motor: "Motor D", jenis: "ringan", biaya: 120000 }
];

function hitungKomisi(serviceHarian) {
  let totalKomisi = 0;

  for (let i = 0; i < serviceHarian.length; i++) {
    let service = serviceHarian[i];
    let komisi = 0;
    if (service.jenis === "ringan") {
      komisi = service.biaya * 0.10; 
    } else if (service.jenis === "sedang") {
      komisi = service.biaya * 0.15; 
    } else if (service.jenis === "berat") {
      komisi = service.biaya * 0.20; 
    }
    totalKomisi = totalKomisi + komisi;
  }
  console.log("Total komisi hari ini: Rp " + totalKomisi);
}
hitungKomisi(serviceHarian);




