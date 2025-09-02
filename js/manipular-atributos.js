
    //manipular los atributos 

    const btnFacebook = document.getElementById('btn-facebook')
    const imgUnica = document.querySelector('#imagen-unica')

    imgUnica.setAttribute('alt', 'texto alternativo agregado con js');
    btnFacebook.innerHTML = '<img src="img/facebook.png" alt="Facebook">'
    btnFacebook.setAttribute("href", "https://www.facebook.com/")
