import { useState } from "react";

export default function FichaDeProductos({ producto, onAgregarCarrito, onVolver }) {
  const [cantidad, setCantidad] = useState(1);

  if (!producto) {
    return (
      <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
        <p>Selecciona un producto de la colección para ver su ficha técnica.</p>
        {onVolver && <button onClick={onVolver}>Volver a la colección</button>}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto", padding: "1.5rem", border: "1px solid #ddd", borderRadius: "8px", fontFamily: "sans-serif" }}>
      {onVolver && (
        <button onClick={onVolver} style={{ marginBottom: "1rem" }}>
          ← Volver
        </button>
      )}
      <h2>{producto.nombre}</h2>
      <p><strong>Categoría:</strong> {producto.categoria?.nombre || "General"}</p>
      <p>{producto.descripcion || "Sin descripción disponible."}</p>
      <h3>Precio: ${producto.precio}</h3>

      <div style={{ display: "flex", gap: "10px", alignItems: "center", marginTop: "1rem" }}>
        <input
          type="number"
          min="1"
          value={cantidad}
          onChange={(e) => setCantidad(Number(e.target.value))}
          style={{ width: "60px", padding: "6px" }}
        />
        {onAgregarCarrito && (
          <button
            onClick={() => onAgregarCarrito(producto, cantidad)}
            style={{ padding: "8px 16px", cursor: "pointer" }}
          >
            Agregar al carrito
          </button>
        )}
      </div>
    </div>
  );
}
