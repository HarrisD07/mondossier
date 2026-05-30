
var a = 0;
var b = 0;
var r = 0;

var span = document.getElementById("calcule");

a = Number(window.prompt("Entrer a ?"));
b = Number(window.prompt("Entrer b ?"));

do {
    r = a % b;
    a = b;
    b = r;
} while (b !== 0);

span.innerHTML = a;
