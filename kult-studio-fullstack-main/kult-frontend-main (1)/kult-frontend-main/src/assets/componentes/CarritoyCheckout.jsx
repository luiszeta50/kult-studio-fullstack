import { useState, useEffect } from "react";

export default function CarritoYCheckout({ carrito = [], setCarrito }) {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioId, setUsuarioId] = useState("");
  const [direccionId, setDireccionId] = useState("1");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    let activo = true;
    fetch("https://kult-studio-fullstack-production.up.railway.app/api/
usuarios")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (activo && Array.isArray(data)) {
          setUsuarios(data);
          if (data.length > 0) setUsuarioId(String(data[0].id));
        }
      })
      .catch(() => {});
    return () => {
      activo = false;
    };
  }, []);

  const total = carrito.reduce((acc, item) => {
    const precio = Number(item.precioBase ?? item.precio ?? 0);
    const cantidad = Number(item.cantidad ?? 1);
    return acc + precio * cantidad;
  }, 0);

  const handleFinalizarCompra = async (e) => {
    e.preventDefault();
    setMensaje("");

    if (carrito.length === 0) {
      setMensaje("El carrito está vacío.");
      return;
    }

    if (!usuarioId) {
      setMensaje("Selecciona primero un usuario registrado.");
      return;
    }

    // Envía usuario y direccion sin modificar la estructura de MySQL
    const payload = {
      usuario: { id: parseInt(usuarioId, 10) },
      direccion: { id: parseInt(direccionId, 10) },
      total: total,
      estado: "PENDIENTE",
    };

    try {
      const res = await fetch("https://kult-studio-fullstack-production.up.railway.app/api/
pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorTexto = await res.text();
        throw new Error(errorTexto || `Error HTTP ${res.status}`);
      }

      setMensaje("¡Pedido registrado correctamente en MySQL!");
      if (setCarrito) setCarrito([]);
    } catch (err) {
      setMensaje(`Error al guardar pedido: ${err.message}`);
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "2rem auto",
        padding: "24px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        fontFamily: "sans-serif",
        textAlign: "center",
      }}
    >
      <h2>Carrito y Checkout</h2>

      {mensaje && (
        <p style={{ padding: "8px", background: "#f0f0f0", marginBottom: "12px" }}>
          {mensaje}
        </p>
      )}

      {carrito.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, marginBottom: "16px" }}>
          {carrito.map((item, index) => {
            const precio = Number(item.precioBase ?? item.precio ?? 0);
            const cantidad = Number(item.cantidad ?? 1);
            return (
              <li key={index} style={{ marginBottom: "6px" }}>
                {item.nombre} ({cantidad}x) - ${precio.toLocaleString("es-CO")}
              </li>
            );
          })}
        </ul>
      )}

      <h3>Total: ${total.toLocaleString("es-CO")}</h3>

      <form onSubmit={handleFinalizarCompra} style={{ display: "grid", gap: "12px" }}>
        <select
          value={usuarioId}
          onChange={(e) => setUsuarioId(e.target.value)}
          required
          style={{ padding: "8px" }}
        >
          <option value="">Selecciona el cliente registrado</option>
          {usuarios.map((u) => (
            <option key={u.id} value={u.id}>
              {u.nombre} ({u.correo || u.email || `ID ${u.id}`})
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          placeholder="ID Dirección de envío (ej: 1)"
          value={direccionId}
          onChange={(e) => setDireccionId(e.target.value)}
          required
          style={{ padding: "8px" }}
        />

        <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>
          Finalizar Compra
        </button>
      </form>
    </div>
  );
}
