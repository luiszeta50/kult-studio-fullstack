package com.kult.tienda.service;

import com.kult.tienda.model.Categoria;
import com.kult.tienda.repository.CategoriaRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;

    public CategoriaService(CategoriaRepository c) {
        this.categoriaRepository = c;
    }

    public List<Categoria> ListarCategorias() {
        return categoriaRepository.findAll();
    }

    public Categoria unaCategoria(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Categoría no encontrada"));
    }

    public Categoria guardarCategoria(Categoria categoria) {
        return categoriaRepository.save(categoria);
    }

    public Categoria actualizarCategoria(Long id, Categoria datosNuevos) {
        Categoria existente = unaCategoria(id);
        existente.setNombre(datosNuevos.getNombre()); // Ajusta según los atributos de tu modelo Categoria
        return categoriaRepository.save(existente);
    }

    public void eliminarCategoria(Long id) {
        Categoria existente = unaCategoria(id);
        categoriaRepository.delete(existente);
    }
}
