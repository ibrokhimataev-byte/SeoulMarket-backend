console.log("Hello World");

// TASK ZI

// Shundan function yozing, bu function 3 soniydan so'ng
// "Hello World!" so'zini qaytarsin.
// MASALAN: delayHelloWorld("Hello World"); return "Hello World";
function delayHelloWorld(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Hello World!");
    }, 3000);
  });
}


// TEST
delayHelloWorld().then(result => {
  console.log(result); 
});









// TASK-ZH:

// Shunday function yozing, u berilgan array parametrni ichidagi eng katta raqamgacha tushib qolgan raqamlarni bir arrayda qaytarsin. 
// // MASALAN: findDisappearedNumbers([1, 3, 4, 7]) return [2, 5, 6]
// function findDisappearedNumbers(arr: number[]): number[] {
//   const result: number[] = [];
//   const max = Math.max(...arr);

//   for (let i = 1; i <= max; i++) {
//     if (!arr.includes(i)) {
//       result.push(i);
//     }
//   }

//   return result;
// }


// // TEST
// console.log(findDisappearedNumbers([1, 3, 4, 7]));








// TASK-ZF:
// Shunday function yozing, uni string parametri bolsin. String ichidagi har bir sozni bosh harflarini katta harf qilib qaytarsin lekin 1 yoki 2 harfdan iborat sozlarni esa oz holicha qoldirsin.
// MASALAN: capitalizeWords('name should be a string') return 'Name Should be a String'

// function capitalizeWords(str: string): string {
//   return str
//     .split(" ")
//     .map(word => {
//       if (word.length <= 2) return word;
//       return word[0].toUpperCase() + word.slice(1);
//     })
//     .join(" ");
// }

// // TEST
// console.log(capitalizeWords('name should be a string'));




// TASK ZE:
// Shunday function yozing, uni  string parametri bolsin.
// String ichida takrorlangan harflarni olib tashlab qolganini qaytarsin
// MASALAN: removeDuplicate('stringg') return 'string'

// function removeDuplicate(str: string): string {
//   return [...new Set(str)].join("");
// }
// // TEST
// console.log(removeDuplicate("stringg"));

// TASK ZD

// Shunday function yozing. Bu function o'ziga, parametr sifatida
// birinchi oddiy number, keyin yagona array va uchinchi bo'lib oddiy number
// qabul qilsin. Berilgan birinchi number parametr, arrayning tarkibida indeks bo'yicha hisoblanib,
// shu aniqlangan indeksni uchinchi number parametr bilan alashtirib, natija sifatida
// yangilangan arrayni qaytarsin.

// MASALAN: changeNumberInArray(1, [1,3,7,2], 2) return [1,2,7,2];

// Yuqoridagi misolda, birinchi raqam bu '1' va arrayning '1'chi indeksi bu 3.
// Bizning function uchinchi berilgan '2' raqamini shu '3' bilan almashtirib,
// yangilangan arrayni qaytarmoqda.

// function changeNumberInArray(index: number, arr: number[], newValue: number): number[] {
//   arr[index] = newValue;
//   return arr;
// }

// // TEST
// console.log(changeNumberInArray(1, [1, 3, 7, 2], 2));

// TASK ZC
// Selisy (°C) shkalasi bo'yicha raqam qabul qilib, uni
// Ferenhayt (°F) shkalisaga o'zgaritib beradigan function yozing.
// MASALAN: celsiusToFahrenheit(0) return 32;
// MASALAN: celsiusToFahrenheit(10) return 50;
// Yuqoridagi misolda, 0°C, 32°F'ga teng.
// Yoki 10 gradus Selsiy, 50 Farenhaytga teng.
// °C va °F => Tempraturani o'lchashda ishlatiladigan o'lchov birligi.

// function celsiusToFahrenheit(celsius: number): number {
//   return (celsius * 9) / 5 + 32;
// }

// // TESTLAR
// console.log(celsiusToFahrenheit(0));   // 32
// console.log(celsiusToFahrenheit(10));  // 50
// console.log(celsiusToFahrenheit(25));  // 77

// TASK-ZB:
// Shunday function yozing, uni 2 ta number parametri bolsin va berilgan sonlar orasidan random raqam return qilsin
// MASALAN: randomBetween(30, 50) return 45

// function randomBetween(min: number, max: number): number {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// // TEST
// console.log(randomBetween(30, 50));
// console.log(randomBetween(30, 50));
// console.log(randomBetween(30, 50));

// TASK Z

// Shunday function yozing. Bu function sonlardan iborat array
// qabul qilsin. Function'ning vazifasi array tarkibidagi juft
// sonlarni topib ularni yig'disini qaytarsin.

// MASALAN:
// sumEvens([1, 2, 3]); return 2;
// sumEvens([1, 2, 3, 2]); return 4;

// Yuqoridagi misolda, bizning funktsiya
// berilayotgan array tarkibidagi sonlar ichidan faqatgina juft bo'lgan
// sonlarni topib, ularni hisoblab yig'indisini qaytarmoqda.

// function sumEvens(arr: number[]): number {
//   let sum = 0;

//   for (let num of arr) {
//     if (num % 2 === 0) {
//       sum += num;
//     }
//   }

//   return sum;
// }

// console.log(sumEvens([1, 2, 3]));
// console.log(sumEvens([1, 2, 3, 2]));

// TASK Y
// Shunday function yozing, uni 2'ta array parametri bo'lsin.
// Bu function ikkala arrayda ham ishtirok etgan bir xil
// qiymatlarni yagona arrayga joylab qaytarsin.

// MASALAN: findIntersection([1,2,3], [3,2,0]) return [2,3]

// Yuqoridagi misolda, argument sifatida berilayotgan array'larda
// o'xshash sonlar mavjud. Function'ning vazifasi esa ana shu
// ikkala array'da ishtirok etgan o'xshash sonlarni yagona arrayga
// joylab return qilmoqda.

// function findIntersection(arr1: number[], arr2: number[]): number[] {
//   const result: number[] = [];

//   for (let i = 0; i < arr1.length; i++) {
//     if (arr2.includes(arr1[i]) && !result.includes(arr1[i])) {
//       result.push(arr1[i]);
//     }
//   }

//   return result;
// }

// const array1 = [1, 2, 3];
// const array2 = [3, 2, 0];

// const intersection = findIntersection(array1, array2);

// console.log("Natija:", intersection);

// TASK X

// Shunday function yozing, uni object va string parametrlari bo'lsin.
// Bu function, birinchi object parametri tarkibida, kalit sifatida ikkinchi string parametri
// necha marotaba takrorlanganlini sanab qaytarsin.
// Eslatma => Nested object'lar ham sanalsin
// MASALAN: countOccurrences({model: 'Bugatti', steer: {model: 'HANKOOK', size: 30}}, 'model') return 2
// Yuqoridagi misolda, birinchi argument object, ikkinchi argument 'model'.
// Funktsiya, shu ikkinchi argument 'model', birinchi argument object
// tarkibida kalit sifatida 2 marotaba takrorlanganligi uchun 2 soni return qilmoqda

// function countOccurrences(obj: any, keyName: string): number {
//   let count = 0;

//   for (let key in obj) {
//     if (key === keyName) {
//       count++;
//     }

//     if (typeof obj[key] === "object" && obj[key] !== null) {
//       count += countOccurrences(obj[key], keyName);
//     }
//   }

//   return count;
// }

// console.log(
//   countOccurrences(
//     { model: "Bugatti", steer: { model: "HANKOOK", size: 60 } },
//     "model",
//   ),
//);

// TASK W
// Shunday function yozing, u o'ziga parametr sifatida
// yagona array va number qabul qilsin. Siz tuzgan function
// arrayni numberda berilgan uzunlikda kesib bo'laklarga
// ajratgan holatida qaytarsin.
// MASALAN: chunkArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3);
// return [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10]];
// Yuqoridagi namunada berilayotgan array ikkinchi parametr 3'ga
// asoslanib 3 bo'lakga bo'linib qaytmoqda. Qolgani esa o'z holati qolyapti

// function chunkArray(arr: any[], size: number): any[][] {
//   const result = [];

//   for (let i = 0; i < arr.length; i += size) {
//     result.push(arr.slice(i, i + size));
//   }

//   return result;
// }
// console.log(chunkArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3));
// //[[1,2,3],[4,5,6],[7,8,9],[10]]

// TASK V
// Shunday function yozing, uni string parametri bo'lsin.
// Va bu function stringdagi har bir harfni o'zi bilan
// necha marotaba taktorlanganligini ko'rsatuvchi object qaytarsin.
//   MASALAN: countChars("hello") return {h: 1, e: 1, l: 2, o: 1}
// Yuqoridagi misolda, 'hello' so'zi tarkibida
// qatnashgan harflar necha marotaba takrorlangini bilan
// object sifatida qaytarilmoqda.

// function countChars(str: string): Record<string, number> {
//   return str.split("").reduce((acc, char) => {
//     acc[char] = (acc[char] || 0) + 1;
//     return acc;
//   }, {} as Record<string, number>);
// }

// console.log(countChars("hello"));
// { h: 1, e: 1, l: 2, o: 1 }

//TASK U
// Shunday function tuzing, uni number parametri bo'lsin.
// Va bu function berilgan parametrgacha, 0'dan boshlab
// oraliqda nechta toq sonlar borligini aniqlab return qilsi.
// MASALAN: sumOdds(9) return 4; sumOdds(11) return 5;
// Yuqoridagi birinchi misolda, argument sifatida, 9 berilmoqda.
// Va 0'dan boshlab sanaganda 9'gacha 4'ta toq son mavjud.
// Keyingi namunada ham xuddi shunday xolat takrorlanmoqda.

// function sumOdds(n: number): number {
//   return Math.floor(n / 2);
// }

// console.log(sumOdds(9));
// console.log(sumOdds(11));

// TASK T
// Shunday function tuzing, u sonlardan tashkil topgan 2'ta array qabul qilsin.
// Va ikkala arraydagi sonlarni tartiblab bir arrayda qaytarsin.
// MASALAN: mergeSortedArrays([0, 3, 4, 31], [4, 6, 30]); return [0, 3, 4, 4, 6, 30, 31];
// Yuqoridagi misolda, ikkala arrayni birlashtirib, tartib raqam bo'yicha tartiblab qaytarmoqda.

// function mergeSortedArrays(arr1: number[], arr2: number[]): number[] {
//   return [...arr1, ...arr2].sort((a, b) => a - b);
// }
// console.log(mergeSortedArrays([0, 3, 4, 31], [4, 6, 30]));

// TASK-S:
// Shunday function yozing, u numberlardan tashkil topgan array qabul qilsin va osha numberlar orasidagi tushib qolgan sonni topib uni return qilsin
// MASALAN: missingNumber([3, 0, 1]) return 2

// function missingNumber(arr: number[]): number {
//   const n = arr.length;
//   const expectedSum = (n * (n + 1)) / 2;
//   const actualSum = arr.reduce((sum, num) => sum + num, 0);
//   return expectedSum - actualSum;
// }

// console.log(missingNumber([3, 0, 1]));

//TASK R
// Shunday function yozing, u string parametrga ega bo'lsin.
// Agar argument sifatida berilayotgan string, "1 + 2" bo'lsa,
// string ichidagi sonlarin yig'indisni hisoblab, number holatida qaytarsin
// MASALAN: calculate("1 + 3"); return 4;
// 1 + 3 = 4, shu sababli 4 natijani qaytarmoqda.

// function calculate(expression: string): number {
//   const [a, b] = expression.split("+").map(s => Number(s.trim()));
//   return a + b;
// }

// console.log(calculate("1 + 3"));
// console.log(calculate("10+5"));

// TASK Q:

// // Shunday function yozing, u 2 ta parametrga ega bo'lib
// // birinchisi object, ikkinchisi string bo'lsin.
// // Agar qabul qilinayotgan ikkinchi string, objectning
// // biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.
// // MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
// // Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda

// function hasProperty(obj: object, key: string): boolean {
//   return key in obj;
// }

// console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));

// TASK P:
// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin
// MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

// function objectToArray(obj: Record<string, any>) {
//   return Object.entries(obj);
// }
// console.log(objectToArray({ a: 10, b: 20 }));

// TASK O:
// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin
// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45
// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
// Qolganlari nested bo'lib yoki type'lari number emas.

// function calculateSumOfNumbers(arr: any[]): number {
//   return arr.reduce((sum, item) => {
//     return typeof item === "number" ? sum + item : sum;
//   }, 0);
// }

// console.log(calculateSumOfNumbers([11, 15]));

// TASK N:
// Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.
// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

// function palindromCheck(str: string): boolean {
//   return str === str
//   .split("")
//   .reverse()
//   .join("");
// };

// console.log(palindromCheck("level"));
// console.log(palindromCheck("apple"));

// TASK M:
// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

// function getSquareNumbers(arr: number[]) {
//   return arr.map(n => ({
//     number: n,
//     square: n * n
//   }));
// }

// console.log(getSquareNumbers([1, 2, 3]));

// TASK L:
// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

// function reverseSentence(str: string): string {
//   return str
//     .split(" ")
//     .map(word =>
//       word.split("").reverse().join("")
//     )
//     .join(" ");
// }

// console.log(reverseSentence("we like coding!"));

// TASK K:
// Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
// MASALAN: countVowels("string") return 1;

// function countVowels(text: string): number {
//   let count: number = 0;
//   let vowels: string = "aeiouAEIOU";

//   for (let i = 0; i < text.length; i++) {
//     if (vowels.includes(text[i])) {
//       count++;
//     }
//   }

//   return count;
// }
// console.log(countVowels("variable"));

// TASK J:

// Shunday function tuzing, u string qabul qilsin.
// Va string ichidagi eng uzun so'zni qaytarsin.
// MASALAN: findLongestWord("I came from Uzbekistan!"); return "Uzbekistan!"
// Yuqoridagi text tarkibida 'Uzbekistan'
// eng uzun so'z bo'lganligi uchun 'Uzbekistan'ni qaytarmoqda

// function findLongestWord(text: string): string {
//   let words: string[] = text.split(" ");
//   let longest: string = "";

//   for (let i: number = 0; i < words.length; i++) {
//     if (words[i].length > longest.length) {
//       longest = words[i];
//     }
//   }

//   return longest;
// }
// console.log(findLongestWord("I came from Uzbekistan!"));

// TASK-I:

// Shunday function tuzing, u parametrdagi array ichida eng ko'p
// takrorlangan raqamni topib qaytarsin.
// MASALAN: majorityElement([1, 2, 3, 4, 5, 4, 3, 4]); return 4
// Yuqoridag misolda argument sifatida kiritilayotgan array tarkibida 4 soni ko'p takrorlanganligi uchun 4'ni return qilmoqda.

// function majorityElement(arr: number[]): number {
//   let maxCount: number = 0;
//   let mostRepeated: number = arr[0];

//   for (let i: number = 0; i < arr.length; i++) {
//     let count: number = 0;

//     for (let j: number = 0; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         count++;
//       }
//     }

//     if (count > maxCount) {
//       maxCount = count;
//       mostRepeated = arr[i];
//     }
//   }

//   return mostRepeated;
// }
// console.log(majorityElement([1, 2, 3, 4, 5, 5, 5, 4, 3,]));

/* Prohect Standarts:
- Logging Standarts
- Naming Standarts
    function, methods, variable => CAMEL       goHome
    class => PASCAL                            MemberService 
    folder, file => KEBAB
    css => SNAKE                               button_style
- ERROR handling
*/

/*
Traditional Api
REST API
GraphQL
gRPC
SOAP
*/

// CRUD
// Create => POST
// Read   => GET
// Update => PUT, PATCH
// Delete => DELETE

/*
    Trditional FD => BSSR => EJS
    Modern FD     => SPA (User's application) => React
*/

// TASK H2:

// Shunday function tuzing, unga string argument pass bolsin. Function ushbu agrumentdagi digitlarni yangi stringda return qilsin

// MASALAN: getDigits("m14i1t") return qiladi "141"

// function getDigits(str: string): string {
//   let result = "";

//   for (let i = 0; i < str.length; i++) {
//     const ch = str[i];

//     if (ch >= '0' && ch <= '9') {
//       result += ch;
//     }
//   }

//   return result;
// }

// console.log( getDigits("m14i1t"));

// TASK H:
// shunday function tuzing, u integerlardan iborat arrayni argument sifatida qabul qilib, faqat positive qiymatlarni olib string holatda return qilsin
// MASALAN: getPositive([1, -4, 2]) return qiladi "12"

// function getPositive(arr: number[]): string {
//   let result: string = "";

//   for (let i: number = 0; i < arr.length; i++) {
//     if (arr[i] > 0) {
//       result += arr[i];
//     }
//   }

//   return result;
// }

// console.log(getPositive([1, -4, 2, 5, 6, 7]));
