


function suivant() {
    var brut = Number(document.getElementById("salaire").value);
                
    var calculImpot = brut * 0.18;
    var calculMaladie = brut * 0.07;
    var calculRetraite = brut * 0.05;
    var calculNet = brut - calculImpot - calculMaladie - calculRetraite;

    document.getElementById("impot").innerHTML = calculImpot;
    document.getElementById("maladie").innerHTML = calculMaladie;
    document.getElementById("retraite").innerHTML = calculRetraite;
    document.getElementById("net").innerHTML = calculNet;
}

var b = document.getElementById("valide");
b.addEventListener("click", suivant);


function change() {
    var R = Math.random() * 255;
    var V = Math.random() * 255;
    var B = Math.random() * 255;

    document.body.style.background = "rgb(" + R + "," + V + "," + B + ")";
}


setInterval(function () {
    var d = new Date();
    document.getElementById("heure").innerHTML =
        String(d.getHours()).padStart(2, "0") + ":" +
        String(d.getMinutes()).padStart(2, "0") + ":" +
        String(d.getSeconds()).padStart(2, "0");
}, 1000);


b.addEventListener("click", change);


