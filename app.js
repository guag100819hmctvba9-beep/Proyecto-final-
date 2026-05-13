var descripcion = "";

function cargarDatos() {
    document.getElementById("resultado").innerHTML = "<p>Cargando...</p>";

    fetch("https://es.wikipedia.org/api/rest_v1/page/summary/Soda_Stereo")
        .then(function(respuesta) {
            return respuesta.json();
        })
        .then(function(datos) {
            descripcion = datos.extract;

            document.getElementById("resultado").innerHTML =
                "<h2>" + datos.title + "</h2>" +
                "<img src='" + datos.thumbnail.source + "' alt='Soda Stereo'>" +
                "<p>" + datos.extract + "</p>" +
                "<p id='mensaje'>Escribe una palabra para buscar.</p>";
        })
        .catch(function(error) {
            document.getElementById("resultado").innerHTML =
                "<p>Error al cargar la información.</p>";
        });
}

document.getElementById("buscador").addEventListener("input", function() {
    var palabra = document.getElementById("buscador").value.toLowerCase();
    var mensaje = document.getElementById("mensaje");

    if (!mensaje) {
        return;
    }

    if (palabra === "") {
        mensaje.innerHTML = "Escribe una palabra para buscar.";
        return;
    }

    if (descripcion.toLowerCase().includes(palabra)) {
        mensaje.innerHTML = "La palabra '" + palabra + "' sí aparece.";
    } else {
        mensaje.innerHTML = "La palabra '" + palabra + "' no aparece.";
    }
});