
package com.gestorinmuebles.gestorinmuebles.controller;

import com.gestorinmuebles.gestorinmuebles.model.Inmueble;
import com.gestorinmuebles.gestorinmuebles.repository.InmuebleRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@CrossOrigin(origins = {
        "http://127.0.0.1:5500",
        "http://localhost:5500"
})
@RequestMapping("/api/inmuebles")
public class InmuebleController {

    private final InmuebleRepository inmuebleRepository;

    public InmuebleController(InmuebleRepository inmuebleRepository) {
        this.inmuebleRepository = inmuebleRepository;
    }

    @GetMapping
    public List<Inmueble> listarInmuebles() {
        return inmuebleRepository.findAll();
    }

    @GetMapping("/{id}")
    public Inmueble consultarInmueble(@PathVariable Long id) {
        return inmuebleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Inmueble no encontrado"));
    }

    @PostMapping
    public Inmueble registrarInmueble(@RequestBody Inmueble inmueble) {
        return inmuebleRepository.save(inmueble);
    }

    @PutMapping("/{id}")
    public Inmueble modificarInmueble(
            @PathVariable Long id,
            @RequestBody Inmueble datosInmueble) {

        Inmueble inmueble = inmuebleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Inmueble no encontrado"));

        inmueble.setTitulo(datosInmueble.getTitulo());
        inmueble.setDescripcion(datosInmueble.getDescripcion());
        inmueble.setPrecio(datosInmueble.getPrecio());
        inmueble.setTipo(datosInmueble.getTipo());
        inmueble.setOperacion(datosInmueble.getOperacion());
        inmueble.setHabitaciones(datosInmueble.getHabitaciones());
        inmueble.setBanos(datosInmueble.getBanos());
        inmueble.setSuperficie(datosInmueble.getSuperficie());
        inmueble.setLocalidad(datosInmueble.getLocalidad());
        inmueble.setEstado(datosInmueble.getEstado());
        inmueble.setImagen(datosInmueble.getImagen());

        return inmuebleRepository.save(inmueble);
    }

    @DeleteMapping("/{id}")
    public void eliminarInmueble(@PathVariable Long id) {
        if (!inmuebleRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Inmueble no encontrado");
        }

        inmuebleRepository.deleteById(id);
    }
}
