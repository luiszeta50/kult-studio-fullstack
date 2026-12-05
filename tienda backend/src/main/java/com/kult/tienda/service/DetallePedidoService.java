package com.kult.tienda.service;

import com.kult.tienda.model.DetallePedido;
import com.kult.tienda.model.DetallePedidoId;
import com.kult.tienda.repository.DetallePedidoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DetallePedidoService {

    @Autowired
    private DetallePedidoRepository detallePedidoRepository;

    public List<DetallePedido> listarTodos() {
        return detallePedidoRepository.findAll();
    }

    public Optional<DetallePedido> buscarPorId(DetallePedidoId id) {
        return detallePedidoRepository.findById(id);
    }

    public DetallePedido guardar(DetallePedido detalle) {
        return detallePedidoRepository.save(detalle);
    }

    public void eliminar(DetallePedidoId id) {
        detallePedidoRepository.deleteById(id);
    }
}
