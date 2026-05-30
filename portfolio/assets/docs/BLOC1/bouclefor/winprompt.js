
age = window.prompt("Quel est votre âge ?");

span=document.getElementById("suite")
while ( age>1){
    
    if (age % 2 === 0) {
        age = age/2;
    } else {
        age = 3*age+1;
    } 
    span.innerHTML+=age+" ";
}; 
