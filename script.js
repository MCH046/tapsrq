let ad = prompt("Adı daxil edin:")
let ad2 = document.getElementById("ad")
if (ad === null || ad.trim() === "") {
    ad2.innerHTML = "Ad: Zehmet olmasa adınızı yazın"
} else {
    ad2.innerHTML = "Ad: " + ad
}

let soyad = prompt("Soyadı daxil edin:")
let soyad2 = document.getElementById("soyad")
if (soyad === null || soyad.trim() === "") {
    soyad2.innerHTML = "Soyad: Zehmet olmasa soyadınızı qeyd edin"
} else {
    soyad2.innerHTML = "Soyad: " + soyad
}

let yas = prompt("Yaş daxil edin:")
let yas2 = document.getElementById("yas")
if (yas === null || yas.trim() === "") {
    yas2.innerHTML = "Yaş: Zehmet olmasa yaşınızı yazın"
} else {
    yas2.innerHTML = "Yaş: " + yas
}
