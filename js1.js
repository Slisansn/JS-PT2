document.write("Cits kods!");

// šis ir komentārs
console.log("tests");

//
// var int1;
let int2;
let pirmaisSkaitlis;

//  camelCase

//  Datu tipi
//  int, float(double)
let sk1 = 25.45;
// string
let teksts = "Teksts1"
let teksts2 = '<h1>Virsraksts</h1>'
let teksts3 = `<img src=">`

// Boolean
let bool1= true;
let bool2 = false;

// Saliktie datu tipi

// Masīvs
let arr1 = [sk1, teksts2, bool1, ["balta", "melna", {}]];

// Objekts
let obj1 = {

    marka:"Ford",
    modelis:teksts3,
    cena: 2500,
    jauna: false,
    krāsas: ["balta", "melna"]
}


// JSON formāts - Javascript Object Notation

// Fatu izvade

// Pašā dokumentā
document.write(teksts2);
document.write(obj1.marka, ' ', obj1.cena);
document.write("<br>", arr1);
document.write("<br>", arr1[3]);

// Konsole
console.log(arr1, obj1);

// Operatori

// Matemātiskie operatori
// + - * / % ** += -= *= /= ++ --

let garums = 25, platums = 45;
document.write(garums*platums);
garums+=10;
platums--;
document.write(garums, platums);

// Konkatinācija
//  +

document.write(teksts+"<br>"+"Teksts2");
document.write('<img src="https://picsum.photos/200/300">');

let address = "https://picsum.photos/200/300";
document.write("<img src="+address+">");
document.write(`<img src="${address}" width="400px">`);

// Skaitļu funkcijas
let skaitlis4 = 23.567;
console.log(skaitlis4.toFixed(2));
let jauns = skaitlis4.toString();


// Math
jauns = Math.trunc(skaitlis4);
console.log(jauns);

// Datu ielāde no lietotāja ievades

// let ievade2 = +prompt("Ievadiet otro skaitli!");
// let ievade1 = +prompt("Ievadiet pirmo skaitli!");

// document.writeln(ievade1+ievade2);

// teksta funkcijas

console.log(teksts.toUpperCase());
console.log(teksts.toLowerCase());
console.log(teksts.charAt(5));

console.log(teksts.slice(2,4));
teksts = teksts.replace('Teksts1', 'Explain Console errors by using Copilot in Edge:');
console.log(teksts);
console.log(teksts.search("Copilot"));
let result = teksts.split(' ');
console.log(result.length);
console.log(teksts.length);











