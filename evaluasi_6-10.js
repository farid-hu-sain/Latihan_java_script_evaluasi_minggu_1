// 6.
function barang(){
    let data_Penjualan_kaos = Number(prompt("masukkan data penjualan kaos"))
    let data_Penjualan_celana = Number(prompt("masukkan data penjualan celana"))
    let data_Penjualan_jaket = Number(prompt("masukkan data penjualan jaket"))

    let kaos = 50
    let celana = 30
    let jaket = 15

    let total_kaos = kaos - data_Penjualan_kaos 
    let total_celana = celana - data_Penjualan_celana 
    let total_jaket = jaket - data_Penjualan_jaket 

    return "sisa stock " + 
    "kaos: " + total_kaos +
    ", celana: " + total_celana + 
    ", jaket: " + total_jaket
}
console.log(barang());

// 7.
let pelanggan = {};
function tambahPoin() {
  let nama = prompt("Masukkan nama pelanggan:");
  let belanja = Number(prompt("Masukkan total belanja (Rp):"));
  
  let poin = Math.floor(belanja / 10000);
  if (!pelanggan[nama]) {
    pelanggan[nama] = 0;
  }

  pelanggan[nama] += poin;

  console.log("Data Poin Pelanggan:");
  for (let n in pelanggan) {
    console.log(n + ": " + pelanggan[n] + " poin");
  }
}
tambahPoin();

// 8. 
function bonusdiskon(){
    let beli = Number(prompt("masukkan nominal barang yang dibeli"))
    let stok = 0
    if (stok < 10){
        let totaldiskon = beli * 0.9
        return "total harga setelah diskon adalah " + totaldiskon}
    else{
       return "harga normal" 
    }
}
console.log(bonusdiskon());

// 9. 
function peringatanstok() {
  let Stok = Number(prompt("Masukkan stok barang"));

  if (Stok < 20) {
    alert("Stok kurang dari 20!");
  } else {
    alert("Stok masih banyak");
  }
}
peringatanstok();


// 10.
function cekpoin(poin) {
    if (poin >= 0 && poin < 100) {
        return "Bronze";
    } else if (poin >= 100 && poin < 500) {
        return "Silver";
    } else if (poin >= 500 && poin < 999999999) {
        return "Gold";
    } else {
        return "Nilai poin tidak valid";
    }
}
console.log(cekpoin(90));   
console.log(cekpoin(250)); 
console.log(cekpoin(800));  







