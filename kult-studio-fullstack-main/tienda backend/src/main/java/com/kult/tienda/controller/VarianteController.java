package com.kult.tienda.controller;

import com.kult.tienda.model.Variante;
import com.kult.tienda.service.VarianteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/variantes")
public class VarianteController {

    @Autowired
    private VarianteService varianteService;

    @GetMapping
    public List<Variante> listar() {
        return varianteService.listarTodas();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Variante> obtener(@PathVariable Long id) {
        return varianteService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Variante crear(@RequestBody Variante variante) {
        return varianteService.guardar(variante);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        varianteService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
