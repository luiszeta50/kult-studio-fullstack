package com.kult.tienda.controller;

import com.kult.tienda.model.Direccion;
import com.kult.tienda.service.DireccionService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/direcciones")
@CrossOrigin(origins = "http://localhost:5173")
public class DireccionController {

    @Autowired
    private DireccionService direccionService;

    @GetMapping
    public List<Direccion> listar() {
        return direccionService.listarTodas();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Direccion> obtener(@PathVariable Long id) {
        return direccionService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Direccion crear(@RequestBody Direccion direccion) {
        return direccionService.guardar(direccion);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Direccion> actualizar(@PathVariable Long id, @RequestBody Direccion direccion) {
        return direccionService.buscarPorId(id)
                .map(existente -> {
                    direccion.setId(id); // Ajusta si tu setter se llama distinto (ej. setIdDireccion)
                    return ResponseEntity.ok(direccionService.guardar(direccion));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        direccionService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
