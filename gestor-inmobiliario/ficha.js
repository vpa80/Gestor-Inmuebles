let fichaInmueble = document.getElementById("fichaInmueble");
let mensaje = document.getElementById("mensaje");

let parametros = new URLSearchParams(window.location.search);
let idInmueble = parametros.get("id");

let direccionAPI = "http://localhost:8080/api/inmuebles";

// Obtener y mostrar el inmueble desde Spring Boot

async function mostrarFicha() {
  if (!idInmueble) {
    mensaje.textContent = "No se ha indicado un inmueble.";
    return;
  }

  try {
    let respuesta = await fetch(direccionAPI + "/" + idInmueble);

    if (!respuesta.ok) {
      throw new Error("No se ha encontrado el inmueble.");
    }

    let inmueble = await respuesta.json();

    let tarjeta = document.createElement("div");
    tarjeta.classList.add("ficha-inmueble");

    // Mostrar el título

    let titulo = document.createElement("h2");
    titulo.textContent = inmueble.titulo || inmueble.tipo || "Inmueble";
    tarjeta.appendChild(titulo);

    // Mostrar la fotografía si existe

    if (inmueble.imagen) {
      let imagen = document.createElement("img");
      imagen.src = inmueble.imagen;
      imagen.alt = "Fotografía del inmueble";
      imagen.classList.add("fotografia-ficha");

      tarjeta.appendChild(imagen);
    }

    // Mostrar el precio

    let precio = document.createElement("p");
    precio.classList.add("precio-ficha");
    precio.textContent =
      "Precio: " +
      Number(inmueble.precio).toLocaleString("es-ES", {
        useGrouping: "always",
      }) +
      " €";

    tarjeta.appendChild(precio);

    // Crear el apartado con los datos

    let datos = document.createElement("div");
    datos.classList.add("datos-ficha");

    function crearDato(etiqueta, valor) {
      let apartado = document.createElement("div");
      apartado.classList.add("dato-ficha");

      let tituloDato = document.createElement("strong");
      tituloDato.textContent = etiqueta;

      let textoDato = document.createElement("p");
      textoDato.textContent =
        valor === null || valor === undefined || valor === ""
          ? "No indicado"
          : valor;

      apartado.appendChild(tituloDato);
      apartado.appendChild(textoDato);

      datos.appendChild(apartado);
    }

    crearDato("Tipo", inmueble.tipo);
    crearDato("Localidad", inmueble.localidad);
    crearDato("Operación", inmueble.operacion);
    crearDato("Estado", inmueble.estado);
    crearDato("Superficie", inmueble.superficie + " m²");
    crearDato("Habitaciones", inmueble.habitaciones);
    crearDato("Baños", inmueble.banos);
    crearDato("Descripción", inmueble.descripcion);

    tarjeta.appendChild(datos);

    // Añadir el botón para volver al listado

    let botonVolver = document.createElement("a");
    botonVolver.href = "inmuebles.html";
    botonVolver.textContent = "Volver a los inmuebles";
    botonVolver.classList.add("boton-volver");

    tarjeta.appendChild(botonVolver);

    fichaInmueble.replaceChildren(tarjeta);
  } catch (error) {
    console.error(error);
    mensaje.textContent =
      "No se ha podido cargar la ficha. Comprueba que el servidor funciona.";
  }
}

// Cargar la ficha al abrir la página

mostrarFicha().catch(function (error) {
  console.error(error);
});
