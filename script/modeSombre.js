let modeSombreBouton = document.querySelector('.js-toggleMode-button'); 
let body = document.body;
let button = document.button;
let isActive = true;


addEventListener('click', () => {

   body.classList.toggle('modeSombreColor');


   modeSombreBouton.classList.toggle('modeSombreColorButton');
    

   
  if (isActive) {
    modeSombreBouton.innerHTML = "Desactiver le mode sombre"; 
    
    isActive = false;
  } else {
    modeSombreBouton.innerHTML = "Activer le mode sombre"; 
    isActive = true;
  }
  
});

