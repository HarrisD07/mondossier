var animaux = ["Chat", "Chien", "Lapin", "Mouton"];
var fleurs = ["Marguerite", "Rose", "Narcisse", "Jonquille", "Camélia"];
var liste = document.getElementById("liste");


function afficherAnimaux() {
    liste.innerHTML = ""; 
    
    for (var i = 0; i < animaux.length; i++) {
        var li = document.createElement("li");
        li.textContent = animaux[i];
        liste.appendChild(li);
    }
}
var boutonAnimaux = document.getElementById("animaux");
boutonAnimaux.addEventListener("click", afficherAnimaux);

function afficherFleurs() {
    liste.innerHTML = ""; 
    
    for (var i = 0; i < fleurs.length; i++) {
        var li = document.createElement("li");
        li.textContent = fleurs[i];
        liste.appendChild(li);
    }
}

var boutonFleurs = document.getElementById("fleurs");
boutonFleurs.addEventListener("click", afficherFleurs);





window.onload = function() {
    var areneCombat = document.getElementById("arene-combat");
    var areneEnfer = document.getElementById("arene-enfer");
    var harris = document.getElementById("harris");
    var transitionMsg = document.getElementById("transition-message");
    var containerSorts = document.getElementById("sorts-container");
    
    var combatActif = true;

    // 1. FONCTION POUR LES TIRS DES ADVERSAIRES
    function tirerSort(xDepart, couleur) {
        if (!combatActif) return;
        var sort = document.createElement("div");
        sort.style.position = "absolute";
        sort.style.width = "25px";
        sort.style.height = "25px";
        sort.style.borderRadius = "50%";
        sort.style.background = couleur;
        sort.style.boxShadow = "0 0 15px " + couleur;
        sort.style.left = xDepart + "px";
        sort.style.bottom = "150px";
        containerSorts.appendChild(sort);

        var pos = xDepart;
        function anim() {
            pos += 10;
            sort.style.left = pos + "px";
            // Si le sort arrive vers Harris
            if (pos > window.innerWidth - 250) {
                sort.remove();
                // Petit effet de bouclier sur Harris
                harris.style.filter = "drop-shadow(0 0 30px white)";
                setTimeout(() => harris.style.filter = "drop-shadow(0 0 15px #ff0055)", 100);
            } else if (combatActif) {
                requestAnimationFrame(anim);
            } else {
                sort.remove();
            }
        }
        anim();
    }

    // Intervalle de combat : les 3 tirent
    var combatInterval = setInterval(function() {
        tirerSort(100, "cyan"); // Kadmiel
        setTimeout(() => tirerSort(200, "cyan"), 300); // Maurel
        setTimeout(() => tirerSort(300, "cyan"), 600); // Elie
    }, 1500);

    // 2. DÉCLENCHEMENT DE L'EXTENSION DU TERRITOIRE (Après 7 secondes)
    setTimeout(function() {
        combatActif = false;
        clearInterval(combatInterval);
        
        // Affichage du message épique
        transitionMsg.style.transform = "translate(-50%, -50%) scale(1.2)";
        areneCombat.style.filter = "grayscale(100%) brightness(50%)";
        
        // Transition vers l'Enfer
        setTimeout(function() {
            areneCombat.style.display = "none";
            areneEnfer.style.display = "block";
            lancerExplosionsEnfer();
        }, 2000);

    }, 7000);

    // 3. PHASE FINALE : LE TERRAIN D'ENFER
    function lancerExplosionsEnfer() {
        var container = document.getElementById("explosions-finales");
        var hVainqueur = document.getElementById("harris-vainqueur");
        
        var count = 0;
        var intervalExp = setInterval(function() {
            var exp = document.createElement("div");
            exp.innerHTML = "💥";
            exp.style.position = "absolute";
            exp.style.fontSize = "80px";
            exp.style.left = Math.random() * 90 + "%";
            exp.style.top = Math.random() * 80 + "%";
            container.appendChild(exp);
            
            count++;
            if (count > 20) {
                clearInterval(intervalExp);
                hVainqueur.style.transform = "translateX(-50%) scale(1.5)";
            }
        }, 150);
    }
};