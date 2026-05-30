

   function ecritRouge() {
    var elements = document.getElementsByTagName('p');
    for (var i = 0; i < elements.length; i++) {
    var element = elements[i]; // i-ème élément du tableau
    element.classList.toggle("vert");
    element.classList.toggle("rouge");
    }
   }
   
var bouton = document.getElementById("bouton");
bouton.addEventListener("click", ecritRouge);



//function ecritVert() {
  //  var elements = document.getElementsByTagName('p');
    //for (var i = 0; i < elements.length; i++) {
    //var element = elements[i]; // i-ème élément du tableau
    //element.classList.remove("rouge");
    //element.classList.add("vert");
    //}
   //}
   
//var bouton = document.getElementById("botton");
//bouton.addEventListener("click", ecritVert);