
age = window.prompt("Quel est votre âge ?");
while (age < 18) {
age = prompt("Quel est votre âge ?");
}


var elements = document.getElementsByClassName("alterne");

for (var i = 0; i < elements.length; i++) {
    
    if (i % 2 === 0) {
        elements[i].style.backgroundColor = "red";
    } else {
        elements[i].style.backgroundColor = "yellow";
    }
}


