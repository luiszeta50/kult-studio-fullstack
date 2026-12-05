package com.kult.tienda.service;

import com.kult.tienda.model.Direccion;
import com.kult.tienda.repository.DireccionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DireccionService {

    @Autowired
    private DireccionRepository direccionRepository;

    public List<Direccion> listarTodas() {
        return direccionRepository.findAll();
    }

    public Optional<Direccion> buscarPorId(Long id) {
        return direccionRepository.findById(id);
    }

    public Direccion guardar(Direccion direccion) {
        return direccionRepository.save(direccion);
    }

    public void eliminar(Long id) {
        direccionRepository.deleteById(id);
    }
}
