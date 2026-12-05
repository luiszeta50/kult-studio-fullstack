package com.kult.tienda.model;

import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class DetallePedidoId implements Serializable {

    private Long pedidoId;
    private Long varianteId;

    public DetallePedidoId() {
    }

    public DetallePedidoId(Long pedidoId, Long varianteId) {
        this.pedidoId = pedidoId;
        this.varianteId = varianteId;
    }

    public Long getPedidoId() {
        return pedidoId;
    }

    public void setPedidoId(Long pedidoId) {
        this.pedidoId = pedidoId;
    }

    public Long getVarianteId() {
        return varianteId;
    }

    public void setVarianteId(Long varianteId) {
        this.varianteId = varianteId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        DetallePedidoId that = (DetallePedidoId) o;
        return Objects.equals(pedidoId, that.pedidoId) && Objects.equals(varianteId, that.varianteId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(pedidoId, varianteId);
    }
}

