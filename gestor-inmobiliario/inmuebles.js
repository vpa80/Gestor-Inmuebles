let listaViviendas = document.getElementById("listaViviendas");
let buscador = document.getElementById("buscarInmueble");
let filtroOperacion = document.getElementById("filtroOperacion");
let filtroTipo = document.getElementById("filtroTipo");
let ordenPrecio = document.getElementById("ordenPrecio");
let mensaje = document.getElementById("mensaje");

let direccionAPI = "http://localhost:8080/api/inmuebles";

// Obtener los inmuebles desde Spring Boot

async function obtenerInmuebles() {
  try {
    let respuesta = await fetch(direccionAPI);

    if (!respuesta.ok) {
      throw new Error("Error al obtener los inmuebles.");
    }

    return await respuesta.json();
  } catch (error) {
    console.error(error);
    mensaje.textContent = "No se ha podido conectar con el servidor.";
    return null;
  }
}

// Mostrar los inmuebles

async function mostrarInmuebles() {
  let inmuebles = await obtenerInmuebles();

  listaViviendas.replaceChildren();

  if (inmuebles === null) {
    return;
  }
  // Cargar las localidades registradas

  let localidades = document.getElementById("localidades");
  localidades.innerHTML = "";

  inmuebles.forEach(function (inmueble) {
    if (
      inmueble.localidad &&
      !Array.from(localidades.options).some(function (opcion) {
        return opcion.value === inmueble.localidad;
      })
    ) {
      let opcion = document.createElement("option");
      opcion.value = inmueble.localidad;
      localidades.appendChild(opcion);
    }
  });

  let textoBuscar = buscador.value.trim().toLowerCase();
  let operacionElegida = filtroOperacion.value;
  let tipoElegido = filtroTipo.value;
  let ordenElegido = ordenPrecio.value;

  // Filtrar por localidad, operación y tipo

  let inmueblesFiltrados = inmuebles.filter(function (inmueble) {
    let localidad = (inmueble.localidad || "").toLowerCase();

    if (!localidad.includes(textoBuscar)) {
      return false;
    }

    if (operacionElegida !== "" && inmueble.operacion !== operacionElegida) {
      return false;
    }

    if (tipoElegido !== "" && inmueble.tipo !== tipoElegido) {
      return false;
    }

    return true;
  });

  // Ordenar por precio

  if (ordenElegido === "menor") {
    inmueblesFiltrados.sort(function (a, b) {
      return Number(a.precio) - Number(b.precio);
    });
  }

  if (ordenElegido === "mayor") {
    inmueblesFiltrados.sort(function (a, b) {
      return Number(b.precio) - Number(a.precio);
    });
  }

  // Crear las tarjetas

  inmueblesFiltrados.forEach(function (inmueble) {
    let tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta-inmueble");

    let datos = document.createElement("div");
    datos.classList.add("datos-inmueble");

    let titulo = document.createElement("h3");
    titulo.textContent = inmueble.titulo || inmueble.tipo || "Inmueble";
    datos.appendChild(titulo);

    function crearDato(etiqueta, valor) {
      let parrafo = document.createElement("p");
      let textoEtiqueta = document.createElement("strong");

      textoEtiqueta.textContent = etiqueta + ": ";
      parrafo.appendChild(textoEtiqueta);
      parrafo.appendChild(
        document.createTextNode(
          valor === null || valor === undefined ? "" : valor,
        ),
      );

      datos.appendChild(parrafo);
    }

    crearDato("Localidad", inmueble.localidad);
    crearDato("Operación", inmueble.operacion);
    crearDato("Tipo", inmueble.tipo);

    let precio = document.createElement("p");
    precio.classList.add("precio-inmueble");
    precio.textContent =
      "Precio: " +
      Number(inmueble.precio).toLocaleString("es-ES", {
        useGrouping: "always",
      }) +
      " €";
    datos.appendChild(precio);

    crearDato("Superficie", inmueble.superficie + " m²");
    crearDato("Habitaciones", inmueble.habitaciones);
    crearDato("Baños", inmueble.banos);
    crearDato("Estado", inmueble.estado);
    let descripcion = document.createElement("p");
    let textoCompleto = inmueble.descripcion || "";
    let palabras = textoCompleto.split(" ");

    if (palabras.length > 8) {
      descripcion.textContent =
        "Descripción: " + palabras.slice(0, 8).join(" ") + "... ";

      let leerMas = document.createElement("a");
      leerMas.textContent = "Leer más";
      leerMas.classList.add("leer-mas");

      leerMas.addEventListener("click", function () {
        if (leerMas.textContent === "Leer más") {
          descripcion.textContent = "Descripción: " + textoCompleto + " ";
          leerMas.textContent = "Leer menos";
        } else {
          descripcion.textContent =
            "Descripción: " + palabras.slice(0, 8).join(" ") + "... ";
          leerMas.textContent = "Leer más";
        }

        descripcion.appendChild(leerMas);
      });

      descripcion.appendChild(leerMas);
    } else {
      descripcion.textContent = "Descripción: " + textoCompleto;
    }

    datos.appendChild(descripcion);

    tarjeta.appendChild(datos);

    // Mostrar la fotografía

    if (inmueble.imagen) {
      let imagen = document.createElement("img");
      imagen.classList.add("fotografia-inmueble");
      imagen.src = inmueble.imagen;
      imagen.alt = "Fotografía de " + (inmueble.titulo || "un inmueble");
      imagen.loading = "lazy";

      imagen.onerror = function () {
        imagen.remove();
      };

      tarjeta.appendChild(imagen);
    }

    // Crear los botones

    let botones = document.createElement("div");
    botones.classList.add("botones-inmueble");

    let botonVer = document.createElement("button");
    botonVer.type = "button";
    botonVer.textContent = "Ver ficha";

    let botonEditar = document.createElement("button");
    botonEditar.type = "button";
    botonEditar.textContent = "Editar";

    let botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("boton-eliminar");

    botones.appendChild(botonVer);
    botones.appendChild(botonEditar);
    botones.appendChild(botonEliminar);

    datos.appendChild(botones);

    // Abrir la ficha

    botonVer.addEventListener("click", function () {
      window.location.href = "ficha.html?id=" + inmueble.id;
    });

    // Editar el inmueble

    botonEditar.addEventListener("click", function () {
      window.location.href = "registrar.html?id=" + inmueble.id;
    });

    // Eliminar el inmueble de MySQL mediante la API

    botonEliminar.addEventListener("click", async function () {
      let confirmar = confirm("¿Seguro que quieres eliminar este inmueble?");

      if (!confirmar) {
        return;
      }

      botonEliminar.disabled = true;

      try {
        let respuesta = await fetch(direccionAPI + "/" + inmueble.id, {
          method: "DELETE",
        });

        if (!respuesta.ok) {
          throw new Error("No se ha podido eliminar el inmueble.");
        }

        await mostrarInmuebles();
      } catch (error) {
        console.error(error);
        alert("No se ha podido eliminar el inmueble. Comprueba el servidor.");

        botonEliminar.disabled = false;
      }
    });

    listaViviendas.appendChild(tarjeta);
  });

  // Mostrar el resultado

  if (inmueblesFiltrados.length === 0) {
    mensaje.textContent = "No se han encontrado inmuebles.";
  } else {
    mensaje.textContent = "Inmuebles encontrados: " + inmueblesFiltrados.length;
  }
}

// Actualizar al cambiar los filtros

buscador.addEventListener("input", mostrarInmuebles);
filtroOperacion.addEventListener("change", mostrarInmuebles);
filtroTipo.addEventListener("change", mostrarInmuebles);
ordenPrecio.addEventListener("change", mostrarInmuebles);

// Cargar el listado al abrir la página

mostrarInmuebles().catch(function (error) {
  console.error(error);
});
