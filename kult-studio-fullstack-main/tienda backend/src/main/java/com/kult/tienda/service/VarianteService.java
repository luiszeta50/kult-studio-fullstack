package com.kult.tienda.service;

import com.kult.tienda.model.Variante;
import com.kult.tienda.repository.VarianteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class VarianteService {

    @Autowired
    private VarianteRepository varianteRepository;

    public List<Variante> listarTodas() {
        return varianteRepository.findAll();
    }

    public Optional<Variante> buscarPorId(Long id) {
        return varianteRepository.findById(id);
    }

    public Variante guardar(Variante variante) {
        return varianteRepository.save(variante);
    }

    public void eliminar(Long id) {
        varianteRepository.deleteById(id);
    }
}
