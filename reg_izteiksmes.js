// regulārās izteiksmes
// www.regex101.com

let izteiksme1 = /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/gm
let izteiksme2 = /.+\@.+\.(.+){2,3}/gm
let lietotaja_parole = prompt("Ievadi paroli");
if(lietotaja_parole.match(izteiksme2))
{
document.write("Parole ir droša")
}
else {
    document.write("Parole nav droša")
}

