            //MIT TASK D
function checkContent(first, second) {
    if (first.length !== second.length) return false;
    return first.split("").sort().join("") === second.split("").sort().join("");
}


//console.log(checkContent("hello", "world"));      // true
//console.log(checkContent("hello2", "world2"));   // false
console.log(checkContent("hello3", "word3"));     // true

             // MITASK-C 
// Shunday class tuzing tuzing nomi Shop, 
// va uni constructoriga 3 hil mahsulot pass bolsin,
//  hamda classning 3ta methodi bolsin, biri qoldiq,
//  biri sotish va biri qabul.
//  Har bir method ishga tushgan vaqt ham log qilinsin.
// MASALAN: const shop = new Shop(4, 5, 2); 
// shop.qoldiq() return hozir 20:40da 4ta non, 
// 5ta lagmon va 2ta cola mavjud! 
// shop.sotish('non', 
// 3) & shop.qabul('cola', 
// 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

// function vaqtHozir() {
//     return new Date().toLocaleTimeString("uz-Uz", {
//         hour: "2-digit",
//         minute: "2-digit",
//         hour12: false,
//     });
// }

// class Shop {
//     constructor(non, lagmon, cola) {
//         this.products = { non, lagmon, cola };
//     }

//     qoldiq() {
//         const natija = `Hozir ${vaqtHozir()}da ${this.products.non}ta non, ${this.products.lagmon}ta lagmon va ${this.products.cola}ta cola mavjud!`;
//         console.log(natija);
//         return natija;
//     }

//     sotish(mahsulot, miqdor) {
//         if (!Object.prototype.hasOwnProperty.call(this.products, mahsulot)) {
//             throw new Error("Bunday mahsulot do'konda yo'q");
//         }
//         if (!Number.isInteger(miqdor) || miqdor <= 0) {
//             throw new Error("Miqdor musbat butun son bo'lishi kerak");
//         }
//         if (this.products[mahsulot] < miqdor) {
//             const natija = `Hozir ${vaqtHozir()}da ${mahsulot} yetarli emas`;
//             console.log(natija);
//             return natija;
//         }

//         this.products[mahsulot] -= miqdor;
//         const natija = `Hozir ${vaqtHozir()}da ${miqdor}ta ${mahsulot} sotildi`;
//         console.log(natija);
//         return natija;
//     }

//     qabul(mahsulot, miqdor) {
//         if (!Object.prototype.hasOwnProperty.call(this.products, mahsulot)) {
//             throw new Error("Bunday mahsulot do'konda yo'q");
//         }
//         if (!Number.isInteger(miqdor) || miqdor <= 0) {
//             throw new Error("Miqdor musbat butun son bo'lishi kerak");
//         }

//         this.products[mahsulot] += miqdor;
//         const natija = `Hozir ${vaqtHozir()}da ${miqdor}ta ${mahsulot} qabul qilindi`;
//         console.log(natija);
//         return natija;
//     }
// }

// const shop = new Shop(4, 5, 2);
// shop.qoldiq();
// shop.sotish("non", 3);
// shop.qabul("cola", 4);
// shop.qoldiq();













 
 
 
 //NodeJS event loop va Callback functionlar
// console. log ("Jack Ma maslahatlari");
// const list = [
// "yahshi talaba boling", // 0-20
// "togri boshliq tanlang va koproq hato qiling", // 20-30
// "uzingizga ishlashingizni boshlang", // 30-40
// "siz kuchli bolgan narsalarni qiling", // 40-50
// "yoshlarga investitsiya qiling", // 50-60
// "endi dam oling, foydasi yoq endi", // 60
// ];

// function maslahatBering(a, callback) {
//     if(typeof a !== 'number') callback("insert a number", null);
//     else if(a <= 20) callback(null, list[0]);
//     else if (a >20 && a <=30) callback(null, list[1]);
//     else if (a >30 && a <=40) callback(null, list[2]);
//     else if (a >40 && a <=50) callback(null, list[3]);
//     else if (a >50 && a <=60) callback(null, list[4]);
//     else {
//         setTimeout(function ()  {
//             callback(null, list[5]);
//         }, 1000);
//      callback(null, list[5]);
//     }
// }


// console.log('passed here 0');
// maslahatBering(70, (err, data) => {
//     if(err) console.log('ERROR:', err);
//     //console.log('javob:', data);
//     console.log(data);
// });
// console.log('passed here 1');




          //Asynchronous functionlarni qo'llash
//  console. log ("Jack Ma maslahatlari");
// const list = [
// "yahshi talaba boling", // 0-20
// "togri boshliq tanlang va koproq hato qiling", // 20-30
// "uzingizga ishlashingizni boshlang", // 30-40
// "siz kuchli bolgan narsalarni qiling", // 40-50
// "yoshlarga investitsiya qiling", // 50-60
// "endi dam oling, foydasi yoq endi", // 60
// ];

// async function maslahatBering(a) {
//     if(typeof a !== 'number') throw new Error("insert a number");
//     else if(a <= 20) return list[0];
//     else if (a >20 && a <=30) return list[1];
//     else if (a >30 && a <=40) return list[2];
//     else if (a >40 && a <=50) return list[3];
//     else if (a >50 && a <=60) return list[4];
//     else {
//         // return list[5];
//         return new Promise((resolve, reject) => {
//             setTimeout(function ()  {
//                 resolve(list[5]);
//             }, 1000);
//         });  callback(null, list[5]);
//     }
// }

         // call via then/catch
// console. log ("passed here 0");
// maslahatBering (25)
// .then( (data) => {
// console. log ("javob:", data) ;
// })
// .catch( (err) => {
// console. log ("ERROR:", err) ;
// });
// console. log ("passed here 1");



         // call via asyn/await
// async function run() {
// let javob = await maslahatBering(25);
// console.log(javob);
// javob = await maslahatBering(70);
// console.log(javob);
// javob = await maslahatBering(41);
// console.log(javob);
//}
//run();

// console.log('train task ishga tushdi!');
//console.log('TRAIN AREA!');



//      A-TASk
// function countLetter(letter, word) {
// let count = 0;
// for (let i = 0; i < word.length; i++) {
// if (word[i] === letter) {
//    count++;
//   }
//  }
// return count;
// }
// console.log(countLetter("e", "engineer"));






// B-TASK
// function countDigits(str) {
//     let count = 0;

//     for (let i = 0; i < str.length; i++) {
//         if (str[i] >= "0" && str[i] <= "9") {
//             count++;
//         }
//     }

//     return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb9"));
