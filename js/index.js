// Conditions systems

// 1
let number = prompt('Raqam kiriting');
if (number < 0) {

    console.log('Manfiy son');

}
else {

    console.log('Musbat son');
}

//2

let son = prompt('Son kiriting');
// if (son % 2 == 1) => toq son qidirish
// if (son % 2 == 0) => juft son qidirish
if (son % 2 == 0) {
    console.log('Juft son');
}
else {
    console.log('Toq son');
}

// 3
let a = 300;
let b = 1005;
let c = 176;


if (a > b && a > c) {

    console.log('a katta son');
}

else if (b > a && b > c) {

    console.log('b katta son');
}

else {

    console.log('c katta son');
}


//home
let user = prompt("toplagan balingiz")
if (90 <= user) {
    console.log("alo")
}
else if (user >= 80 && user <=  89) {
console.log("Yaxshi");

}
else if (user >= 70 && user <= 79) {
    console.log("Qoniqarli");
}
else if (user >= 0 && user <= 50) {
    console.log("Qoniqarsiz");

}
else {
    console.log("yiqildizgiz");

}

let discount = prompt ("Xarid qilgan summangiz")
if (discount >= 100 ){
    console.log("10% chegirma");
}
else if ( discount>= 50 && discount<=100){
    console.log("5% chegirma");
}
else if (discount < 50){
     console.log("chegirmasiz");

}
else {
    console.log("chegirma yoq");

}

let birthday = prompt("tugulgan yiliz")
let age = 2025 - birthday
if (   age >= 18  ) {
    console.log("voyaga yetgan");
}
else {
    console.log("voyaga yetmagan");

}

let login = prompt("login ")
let parol = prompt("parol")
if (login === "admin" && parol === "1234") {
    console.log("xushkelibsz");

}
else {
    console.log("malumot xato");

} 
//  3ta  === nmagaaaaaaaaaaaa

let temperature = prompt ("haroratni kiriting ")
if (  temperature <= 0    ){
    console.log("muzlik");

}
else if ( temperature >= 0 && temperature <= 30){
    console.log("yoqimlii harorat");

}
else if ( temperature > 30 ){
    console.log("juda issiq");

}
else {
    console.log("kuyib ol ");

}

let time = Number(prompt("Soatni kirit"));

if (time >= 6 && time < 12) {
    console.log("Ertalab");
}
else if (time >= 12 && time < 19) {
    console.log("Kunduzi");
}
else if (time >= 19 || time <= 5) {
    console.log("Kechasi");
}
else {
    console.log("UXLAAAAAAAAAAAAAAAAAAA");
}
// //nmaga || ishladi

let month = prompt("Nechanchi oy?");

if (month === 12 && month >= 1 && month <= 2) {
    console.log("Qish");
}
else if (month >= 3 && month <= 5) {
    console.log("Bahor");
}
else if (month >= 6 && month <= 8) {
    console.log("Yoz");
}
else if (month >= 9 && month <= 11) {
    console.log("Kuz");
}
else {
    console.log("jonga tegdi");
}
//  3ta === nmaga kereeee