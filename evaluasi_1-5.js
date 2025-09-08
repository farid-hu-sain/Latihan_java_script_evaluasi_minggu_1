// 1.
function hitunghasil (makanan){

const harganasigudeg = 8000;
const hargaayamgoreng = 12000;
const hargaesteh = 3000;

let nasigudeg = prompt("masukkan jumlah gudeg yang terjual") 
let ayamgoreng = prompt("masukkan jumlah ayam goreng yang terjual")
let esteh = prompt("masukkan jumlah esteh yang terjual")

let totalnasigudeg = nasigudeg * harganasigudeg;
let totalayamgoreng = ayamgoreng * hargaayamgoreng;
let totalesteh = esteh * hargaesteh;

let totalOmzet = totalayamgoreng + totalesteh + totalnasigudeg;

return totalOmzet
}
console.log(hitunghasil());


// 2.
function diskonpascabayar(){
let beli = Number(prompt("masukkan nominal barang yang dibeli"))
    if (beli > 50000){
        let totaldiskon = beli * 0.9
        return "total harga setelah diskon adalah " + totaldiskon 
    }
    else{
       return "total harga setelah diskon adalah " + beli +
       ". anda masih perlu belanja lagi untuk mendapatkan diskon"
    }        
}console.log(diskonpascabayar());

// 3.
function menuTerlaris(penjualan) {
  if (penjualan.length === 0) return "Data penjualan kosong.";

  let frekuensi = {};
  let maxCount = 0;
  let menuTerbanyak = null;

  for (let menu of penjualan) {
    frekuensi[menu] = (frekuensi[menu] || 0) + 1;

    if (frekuensi[menu] > maxCount) {
      maxCount = frekuensi[menu];
      menuTerbanyak = menu;
    }
  }
  return `Menu terlaris: "${menuTerbanyak}" terjual ${maxCount} kali.`;
}
let dataPenjualan = [
  "ayam goreng",
  "ayam bakar",
  "ayam sayur",
  "ayam goreng",
  "ayam goreng",
  "ayam goreng",
  "ayam sayur",
  "ayam bakar",
  "ayam sayur",
  "Ayam goreng",
  "es teh",
  "es teh"
];

console.log(menuTerlaris(dataPenjualan));

// 4. 
function hitungdiskon(kasta){
    let pesanan = 100000
    let total = pesanan;
   if (kasta === "biasa"){
     total = pesanan * 0.95
     return "total harga setelah diskon adalah " + pesanan
   }
   else if (kasta === "member"){
    total = pesanan * 0.9
    return "total harga setelah diskon adalah " + pesanan
   }
    else if (kasta === "VIP"){
     total =pesanan * 0.85
     return "total harga setelah diskon adalah " + pesanan
    }
    else{
    return "total harga tidak mendapatkan diskon" 
   }
}
console.log(hitungdiskon("VIP"));

// 5.
function penjualan(){
let day_1 = 145000;
let day_2 = 190000;
let day_3 = 165000;
let day_4 = 180000;
let day_5 = 175000;
let day_6 = 200000;
let day_7 = 150000;

let totalratarata = (day_1 + day_2 + day_3 + day_4 + day_5 + day_6 + day_7) / 7
return totalratarata
}
console.log(penjualan());


