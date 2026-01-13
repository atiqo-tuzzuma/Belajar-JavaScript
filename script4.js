// jadi ini adalah komen, jadi bebas aja

// 1. variabel dengan let
let nama = "Atiqo Tuzzuma";

// tampilkan data 
console.log(nama);

// kita ubah nilai variabel nama
nama = "Tika Cantik";
console.log(nama);

// 2. variabel dengan var
var namaDepan = "Atiqo";
console.log(namaDepan);
namaDepan = "Tika";
console.log(namaDepan);

// kelakukan dari let
let namaBelakang = "Tuzzuma";
{
	let namaBelakang = "Cantik";
	console.log(namaBelakang);
}
console.log(namaBelakang);

// kelakukan dari var
var namaTengah = "Imut";
{
	var namaTengah = "Lucu";
	console.log(namaTengah);
}
console.log(namaTengah);

// kasus khusus tanpa keyword akan jadi var
gorengan = "Bala-bala";
{
	gorengan = "Combro";
}
console.log(gorengan);

// 3. const

const TTL = "17 september 2023";
console.log(TTL);
// TTL = "11 Maret 2054"; gak boleh dilakukan karena sudah janji konstan
