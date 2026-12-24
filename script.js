//const link = document.querySelector(".items_bar");
// link.addEventListener("click", function (){
//  console.log("você clicou em um link");
//});

//function banana(banana){
//   console.log("BariGAO di " + banana)
//}
//
//banana("banana");


//Code oficial da barra lateral
const link = document.querySelectorAll('.items_bar a');
link.forEach(element => {
    element.addEventListener('click', function() {
      link.forEach (function(element) 
        {element.classList.remove('selected')
     })
        element.classList.add('selected')})
});
