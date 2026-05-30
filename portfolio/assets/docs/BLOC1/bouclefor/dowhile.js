
var note = 0;
var notetotal = 0;
var nb = 0;
var moyenne = 0;

var span = document.getElementById("moyenne");

do {
    note = Number(window.prompt("Quelle est votre note ? "));

    if (note !== -1) {
        notetotal += note;
        nb++;
    }

} while (note !== -1);

if (nb > 0) {
    moyenne = notetotal / nb;
    span.innerHTML = moyenne;
} else {
    console.log("Erreur : aucune note saisie");
}
