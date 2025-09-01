//cambiar contenidos a elementos unicos

const caja = document.getElementById('caja-unica');
const tt = document.querySelector('#tt');
caja.innerText="cambio en el texto n1 con innerText";
caja.innerHTML="cambio en el texto n2 con innerHtml";
caja.textContent="cambio en el texto n3 con textContent";

tt.textContent="Manipulacion de estilos css y clases"; 


//cambiar contenidos a elementos multiplessssssssssssssssssszzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz

const cajas = document.querySelectorAll('.caja-contenidos');


cajas.forEach((caja, index) => {
    caja.textContent="caja multiple N " + index
    caja.style.color ="#444"
    caja.style.fontSize = "45px"
    caja.style.textAlign = "right"
});