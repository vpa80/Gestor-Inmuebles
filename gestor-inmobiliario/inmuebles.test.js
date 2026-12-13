const { formatoPrecio, buscarLocalidad, filtrarOperacion, filtrarTipo } = require("./funciones.js");

test("Precio de 3000 euros", function() {
    expect(formatoPrecio(3000)).toBe("3.000 €");
});

test("Precio de 160000 euros", function() {
    expect(formatoPrecio(160000)).toBe("160.000 €");
});

test("Precio de 950 euros", function() {
    expect(formatoPrecio(950)).toBe("950 €");
});
test("Precio de 1000000 euros", function() {
    expect(formatoPrecio(1000000)).toBe("1.000.000 €");
});
test("Precio de 0 euros", function() {
    expect(formatoPrecio(0)).toBe("0 €");
});
test("Precio de 1234567 euros", function() {
    expect(formatoPrecio(1234567)).toBe("1.234.567 €");
});
test("Precio de 9999999 euros", function() {
    expect(formatoPrecio(9999999)).toBe("9.999.999 €");
}); 
test("Buscar localidad registrada", function() {
    expect(buscarLocalidad("Marbella", "Marbella")).toBe(true);
});

test("Buscar localidad no registrada", function() {
    expect(buscarLocalidad("Marbella", "Sevilla")).toBe(false);
});

test("Buscar localidad en minúsculas", function() {
    expect(buscarLocalidad("Marbella", "marbella")).toBe(true);
});

test("Buscar sin introducir localidad", function() {
    expect(buscarLocalidad("Marbella", "")).toBe(true);
});

test("Filtrar inmueble en venta", function() {
    expect(filtrarOperacion("Venta", "Venta")).toBe(true);
});

test("Filtrar inmueble en alquiler cuando buscamos venta", function() {
    expect(filtrarOperacion("Alquiler", "Venta")).toBe(false);
});
test("Filtrar inmueble de tipo Piso", function() {
    expect(filtrarTipo("Piso", "Piso")).toBe(true);
});

test("Filtrar un piso cuando buscamos garaje", function() {
    expect(filtrarTipo("Piso", "Garaje")).toBe(false);
});

