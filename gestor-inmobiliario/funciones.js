const API_URL = "http://localhost:8080/api/inmuebles";

function formatoPrecio(precio) {
    return Number(precio).toLocaleString("es-ES", {
        useGrouping: "always"
    }) + " €";
}

function buscarLocalidad(localidad, busqueda) {
    return localidad.toLowerCase().includes(busqueda.toLowerCase().trim());
}

function filtrarOperacion(operacion, filtro) {
    return filtro === "" || operacion === filtro;
}

function filtrarTipo(tipo, filtro) {
    return filtro === "" || tipo === filtro;
}

if (typeof module !== "undefined" ) {
    module.exports= {
        formatoPrecio,
        buscarLocalidad,
        filtrarOperacion,
        filtrarTipo
    };
}


