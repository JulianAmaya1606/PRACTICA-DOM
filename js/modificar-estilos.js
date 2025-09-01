//manipulacion de estilos de un elemento unico 
   
const elemento = document.getElementById('estilo-unico')

 elemento.style.color = "white"
 elemento.style.background="red"
 elemento.style.textAlign="center"
 elemento.style.fontSize="40px"

 //cambiar estilos a elementos multiples con foreach 

 const elemnt = document.querySelectorAll('#estilos .caja')

 elemnt.forEach((caja, index) => {

    caja.style.border ="2px dashed blue"


 } )

 //manipulacion de clases

 elemento.classList.add("active")