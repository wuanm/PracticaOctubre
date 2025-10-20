document.getElementById('rsvp-form').addEventListener('submit', function(e){
    e.preventDefault(); // Evita que el form haga submit normal

    // Captura los valores
    const nombre = document.getElementById('name').value;
    const invitados = document.getElementById('guests').value;

    // URL del form de Google (tu formResponse)
    const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSeydqolGTwMTrNuKOdtbZVD1gP4pkZMuVBPmBUaok_S5Dhjxw/formResponse';

    // Creamos un objeto FormData para enviar los datos
    const formData = new FormData();
    formData.append('entry.2086771654', nombre); // tu campo Nombre
    formData.append('entry.1375097321', invitados); // tu campo Número de invitados

    // Enviamos con fetch
    fetch(googleFormUrl, {
        method: 'POST',
        mode: 'no-cors', // Importante para no tener errores de CORS
        body: formData
    }).then(() => {
        alert('Confirmación enviada correctamente 🎉');
        // Opcional: limpiar el formulario
        document.getElementById('rsvp-form').reset();
    }).catch((error) => {
        console.error('Error enviando la confirmación', error);
    });
});
//este es mi ejemplo de como enviar un email con la informacion de la invitacion