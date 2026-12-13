
package com.gestorinmuebles.gestorinmuebles;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.gestorinmuebles.gestorinmuebles.model.Inmueble;
import com.gestorinmuebles.gestorinmuebles.repository.InmuebleRepository;

@SpringBootTest
class InmuebleTest {

    @Autowired
    private InmuebleRepository inmuebleRepository;

    @Test
    void eliminarInmueble() {

        Inmueble inmueble = new Inmueble();

        inmueble.setTitulo("Inmueble temporal");
        inmueble.setDescripcion("Inmueble creado para probar la eliminacion");
        inmueble.setPrecio(100000.0);
        inmueble.setTipo("Piso");
        inmueble.setOperacion("Venta");
        inmueble.setHabitaciones(2);
        inmueble.setBanos(1);
        inmueble.setSuperficie(70.0);
        inmueble.setLocalidad("Marbella");
        inmueble.setEstado("Disponible");
        inmueble.setImagen("");

        Inmueble inmuebleGuardado = inmuebleRepository.save(inmueble);

        Long id = inmuebleGuardado.getId();

        assertNotNull(id);

        inmuebleRepository.deleteById(id);

        assertFalse(inmuebleRepository.existsById(id));
    }
}
