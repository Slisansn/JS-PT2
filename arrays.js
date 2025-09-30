// Masīvu metodes
let arr1 = [];

arr1.push(10);
arr1.push("teksts");
arr1.push({
    username:"User1",
    email:"user1@gmail.com"});

    //  elementu dzēšana no beigām
arr1.pop() 

// pievieno sākumā
arr1.unshift(5);
arr1.shift(); // nodzēš no sākuma

let result = arr1.slice(2,3);
arr2=["Cars", "Toys",34];
result = arr1.concat(arr2); 
result = [...arr1,...arr2];

const texts = [
  "Sveiki, pasaule!",
  "Rīts sākas ar kafiju.",
  "Programmēšana ir interesanta.",
  "Mācos JavaScript katru dienu.",
  "Šodien spīd saule.",
  "Datu masīvi ir noderīgi.",
  "Regulārās izteiksmes ir jaudīgas.",
  "DOM manipulācija bez jQuery.",
  "Testēšana uzlabo kodu.",
  "Labrīt no Rīgas!",
  "Mācos makšķerēt"
];

texts.forEach(function(item,i,arr) {
    console.log("Nr: " +(i+1)+" "+item);
    document.body.innerHTML+=`<h3>${item}</h3>`;
})

result = texts.map(function(item,i) {
    return item.toUpperCase();
})

result = texts.filter((item)=> {
    return item=="mācos";
})

// result = texts.find((item)=> {
//     return item.matchAll("mācos");
// })
// console.log(result.length);

result = texts.sort();
console.log(result);

