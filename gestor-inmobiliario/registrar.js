
let formulario = document.getElementById("formularioVivienda");
let mensaje = document.getElementById("mensaje");
let fotografia = document.getElementById("fotografia");
let mensajeFotografia = document.getElementById("mensajeFotografia");

let idEdicion = new URLSearchParams(window.location.search).get("id");
let imagenActual = "";

// Convertir la fotografía a texto para enviarla a la API

function leerFotografia(archivo) {
    return new Promise(function(resolve, reject) {
        let lector = new FileReader();

        lector.onload = function() {
            resolve(lector.result);
        };

        lector.onerror = function() {
            reject(new Error("No se ha podido leer la fotografía."));
        };

        lector.readAsDataURL(archivo);
    });
}

// Cargar los datos del inmueble cuando vamos a editarlo

async function cargarInmueble() {
    if (!idEdicion) {
        return;
    }

    try {
        let respuesta = await fetch(
            "http://localhost:8080/api/inmuebles/" + idEdicion
        );

        if (!respuesta.ok) {
            throw new Error("No se ha encontrado el inmueble.");
        }

        let inmueble = await respuesta.json();

        document.getElementById("titulo").value = inmueble.titulo || "";
        document.getElementById("tipo").value = inmueble.tipo || "";
        document.getElementById("localidad").value = inmueble.localidad || "";
        document.getElementById("operacion").value = inmueble.operacion || "";
        document.getElementById("precio").value = inmueble.precio ?? "";
        document.getElementById("superficie").value = inmueble.superficie ?? "";
        document.getElementById("habitaciones").value =
            inmueble.habitaciones ?? "";
        document.getElementById("banos").value = inmueble.banos ?? "";
        document.getElementById("estado").value = inmueble.estado || "";
        document.getElementById("descripcion").value =
            inmueble.descripcion || "";

        imagenActual = inmueble.imagen || "";

        if (imagenActual) {
            mensajeFotografia.textContent =
                "Este inmueble ya tiene una fotografía. Si eliges otra, se sustituirá.";
        } else {
            mensajeFotografia.textContent =
                "Este inmueble todavía no tiene fotografía.";
        }

        document.querySelector("main h2").textContent = "Editar inmueble";

        formulario.querySelector("button[type='submit']").textContent =
            "Guardar cambios";

    } catch (error) {
        console.error(error);
        mensaje.textContent =
            "No se ha podido cargar el inmueble. Comprueba que Spring Boot está funcionando.";
    }
}

// Registrar un inmueble o guardar los cambios

formulario.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    let archivo = fotografia.files[0];

    // Comprobar que el archivo seleccionado es una imagen

    if (archivo && !archivo.type.startsWith("image/")) {
        mensaje.textContent = "Selecciona un archivo de imagen válido.";
        return;
    }

    try {
        mensaje.textContent = "Guardando inmueble...";

        // Si se selecciona una fotografía nueva, leerla.
        // Si no, conservar la fotografía que ya tenía.

        if (archivo) {
            imagenActual = await leerFotografia(archivo);
        }

        let inmueble = {
            titulo: document.getElementById("titulo").value.trim(),
            tipo: document.getElementById("tipo").value,
            localidad: document.getElementById("localidad").value.trim(),
            operacion: document.getElementById("operacion").value,
            precio: Number(document.getElementById("precio").value),
            superficie: Number(document.getElementById("superficie").value),
            habitaciones: Number(
                document.getElementById("habitaciones").value
            ),
            banos: Number(document.getElementById("banos").value),
            estado: document.getElementById("estado").value,
            descripcion: document.getElementById("descripcion").value.trim(),
            imagen: imagenActual
        };

        let direccion = idEdicion
            ? "http://localhost:8080/api/inmuebles/" + idEdicion
            : "http://localhost:8080/api/inmuebles";

        let metodo = idEdicion ? "PUT" : "POST";

        let respuesta = await fetch(direccion, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(inmueble)
        });

        if (!respuesta.ok) {
            let detalle = await respuesta.text();
            throw new Error(detalle || "Error al guardar el inmueble.");
        }

        mensaje.textContent = "Inmueble guardado correctamente.";

        window.location.href = "inmuebles.html";

    } catch (error) {
        console.error(error);

        mensaje.textContent =
            "No se ha podido guardar el inmueble. Comprueba el servidor y el tamaño de la fotografía.";
    }
});

// Cargar los datos al abrir el formulario

cargarInmueble().catch(function(error) {
    console.error(error);
});
