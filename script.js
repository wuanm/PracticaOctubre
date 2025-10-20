//favor no me crees nada sin avisarme antes ia 

const eventDate = new Date('2026-09-25T20:00:00');
const eventCloseDate = new Date('2025-10-23T20:00:00');
const fecha = new Date();
const countdownTitle = document.getElementById('countdown-title');
const imagenes = document.querySelectorAll(".gallery img")//seleccionamos todas las images de la galería
const audio = document.getElementById('miAudio');
let reproduciendo = false;
const butonMusica = document.getElementById('botonDetenerMusica');
const botonInicioInvitacion = document.getElementById('botonInicio');
const botonConfirmacion = document.getElementById('confirmacion');
let enviado = false;


//vericar si ya confirma la invitacion
let confirmo= localStorage.getItem('confirmo')=='true';

//si ya confirmo, bloqueamos el boton
if (confirmo) {
    // Bloqueamos el botón y cambiamos texto
    botonConfirmacion.disabled = true;
    botonConfirmacion.innerHTML = 'Ya has enviado tu confirmación';
}


// Añadimos un evento de clic a cada imagen
imagenes.forEach(function( imagen) {
    imagen.addEventListener('click', function(){
        imagen.classList.add('zoomed');

        // damos un tiempo para que la imagen se mantenga ampliada
        setTimeout(function(){
            imagen.classList.remove('zoomed');
        }, 2000);
    });
});

showEventCloseDate();//llamos la funcion de confirmacion

//boton de  confirmacion de invitacion
document.getElementById('rsvp-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    
    botonConfirmacion.disabled = true;
    botonConfirmacion.innerHTML = 'Ya has enviado tu confirmación';

       
     const nombre = document.getElementById('name').value;
    const invitados = document.getElementById('guests').value;
    


    
      //guardamos la confirmacion en localStorage
    localStorage.setItem('confirmo', 'true');
    

     // 1️⃣ Enviar a Google Forms
    const googleFormUrl ='https://docs.google.com/forms/d/e/1FAIpQLSeydqolGTwMTrNuKOdtbZVD1gP4pkZMuVBPmBUaok_S5Dhjxw/formResponse';

    const formData = new FormData();//creamos un objeto FormData para enviar los datos
    formData.append('entry.2086771654', nombre);
    formData.append('entry.1375097321', invitados);

    fetch(googleFormUrl, { method: 'POST', mode: 'no-cors', body: formData });
//--------------------------------------------------------------------------------

    const phoneNumero= '5218448246758';
    const mensaje= `Gracias por la invitación, asistiré. soy ${nombre} y tengo ${invitados} invitados`;

    //armamos la URL de WhatsApp
    const url = `https://wa.me/${phoneNumero}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, '_blank');//abrimos la URL en una nueva pestaña

        //obtenemos el nombre del usuario
 
    
   
});


botonInicioInvitacion.addEventListener("click", function(){
    document.querySelector(".contenedor-total").style.display = "block";
    document.querySelector(".contenedor-portada").style.display = "none";
    audio.play();
    reproduciendo = true;
    
});

//boton dentro de la pagina para controlar la musica
butonMusica.addEventListener("click", function(){
    if(reproduciendo){
        audio.pause();
        reproduciendo = false;
    }else{
        audio.play();
        reproduciendo = true;
    }
    
});



// Cambiar el título del countdown
countdownTitle.textContent = 'Faltan pocos días para la gran fiesta';

function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance <= 0) {
        clearInterval(timer); // Detiene el intervalo
        document.getElementById('countdown').innerHTML = '¡El evento ha comenzado!';
        countdownTitle.textContent = '';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('countdown').innerHTML = `${days} días ${hours} horas ${minutes} minutos ${seconds} segundos`;
}

// Guardamos el intervalo en una variable para poder detenerlo
const timer = setInterval(updateCountdown, 1000);

// Ejecutar una vez al cargar la página para que no espere 1 segundo en mostrar algo
updateCountdown();


//funcion auxiliar para reiniciar el localStorage y poder enviar otra confirmacion
document.getElementById('resetLocalStorage').addEventListener('click', function() {
    localStorage.removeItem('confirmo');
    alert('LocalStorage reiniciado. Puedes enviar la confirmación otra vez.');
    location.reload(); // recarga la página para reflejar los cambios
});



// Función para mostrar la fecha de cierre del evento
function showEventCloseDate() {
    if ((fecha > eventCloseDate) &&  !confirmo) {
    document.body.innerHTML = `
    <h1 style="text-align:center; margin-top:50px;">   ❌ La confirmación al evento ya esta   cerrada
    </h1>`;

    document.querySelector(".contenedor-total").style.display = "none";
}

}

//localStorage.removeItem('confirmo')